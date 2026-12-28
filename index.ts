// Connection check only. Holds no real data and is removed once the real app is in place.
import postgres from "npm:postgres@3.4.7";

const env = (k: string) => Deno.env.get(k) ?? "";
const secret = () => env("SUPABASE_SECRET_KEYS") ? JSON.parse(env("SUPABASE_SECRET_KEYS")).default : env("SUPABASE_SERVICE_ROLE_KEY");
const SITES = ["https://nicerailings.github.io", "http://localhost:8430"];
const MAX_PHOTO = 100_000;
let sql: ReturnType<typeof postgres> | undefined;

async function database() {
  if (!sql) sql = postgres(env("SUPABASE_DB_URL"), { prepare: false, max: 1, idle_timeout: 20, connect_timeout: 10 });
  // Its own schema, which Supabase's public data API never exposes.
  await sql`create schema if not exists trial`;
  await sql`create table if not exists trial.notes(id bigint generated always as identity primary key, note text not null)`;
  await sql`alter table trial.notes enable row level security`;
  return sql;
}

async function storage(path: string, body: BodyInit, type: string) {
  const key = secret(), headers: Record<string, string> = { apikey: key, "content-type": type, "x-upsert": "true" };
  if (!key.startsWith("sb_")) headers.authorization = "Bearer " + key;
  const r = await fetch(env("SUPABASE_URL") + "/storage/v1/" + path, { method: "POST", headers, body });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, data };
}

async function answer(path: string, req: Request): Promise<unknown> {
  if (path === "hello") return { ok: true };
  if (path === "save") {
    const note = String((await req.json()).note ?? "").slice(0, 40);
    const db = await database();
    await db.begin(async (t) => {
      await t`insert into trial.notes(note) values(${note})`;
      await t`delete from trial.notes where id <= (select max(id) from trial.notes) - 20`;
    });
    return { ok: true };
  }
  if (path === "read") return { notes: (await (await database())`select note from trial.notes order by id desc limit 20`).map((r) => r.note) };
  if (path === "photo") {
    const raw = new Uint8Array(await req.arrayBuffer());
    if (raw.length > MAX_PHOTO || raw[0] !== 0xff || raw[1] !== 0xd8) throw new Error("That isn't the test photo");
    await storage("bucket", JSON.stringify({ id: "trial", name: "trial", public: false }), "application/json");   // fine if it's already there
    const up = await storage("object/trial/test.jpg", raw, "image/jpeg");
    if (!up.ok) throw new Error("Photo storage said: " + (up.data.message ?? "no"));
    const link = await storage("object/sign/trial/test.jpg", JSON.stringify({ expiresIn: 60 }), "application/json");
    if (!link.ok) throw new Error("Photo link said: " + (link.data.message ?? "no"));
    return { url: env("SUPABASE_URL") + "/storage/v1" + link.data.signedURL };
  }
  throw new Error("Unknown check");
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin") ?? "";
  const headers = { "access-control-allow-origin": SITES.includes(origin) ? origin : SITES[0], "access-control-allow-headers": "apikey, content-type", "vary": "origin", "content-type": "application/json" };
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (req.method !== "POST") return new Response('{"error":"Not found"}', { status: 404, headers });
  try {
    return new Response(JSON.stringify(await answer(new URL(req.url).pathname.split("/").pop()!, req)), { headers });
  } catch (e) {
    console.error(e);
    return new Response(JSON.stringify({ error: e instanceof Error ? e.message : "Something went wrong" }), { status: 500, headers });
  }
});
