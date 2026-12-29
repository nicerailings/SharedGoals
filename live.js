/* Accounts, saving and sync. Screens change this.state straight away; collect() works out what changed and
   queues it for the server, and the server's reply (which includes friends' changes) becomes the new state. */
'use strict';
const DAY_MS = 86400000;

const TOKEN = 'sharedgoals-token';
const remembered = { get: (k) => { try { return localStorage.getItem(k); } catch (x) { return null; } }, set: (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (x) { /* private mode */ } } };

// One plain-text request with everything in the body, so the browser never needs a second one to ask permission.
async function api(what, body, file) {
  const json = JSON.stringify(Object.assign({}, body, { do: what, token: remembered.get(TOKEN) }));
  let send = json;
  if (file) { send = new FormData(); send.append('json', json); send.append('file', file, 'photo.jpg'); }
  const res = await fetch(API, { method: 'POST', body: send, credentials: 'omit' });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw Object.assign(new Error(data.error || 'Something went wrong. Try again'), { status: res.status });
  return data;
}

const SLICES = ['goals', 'challenges', 'posts', 'tasks', 'notifs', 'me', 'settings', 'badgeDates', 'badgeSeq', 'created', 'counters'];

class Live {
  constructor() { this.queue = []; this.sending = 0; this.synced = null; this._loads = 0; this._day = this.today(); }

  blankState() {
    const settings = { goalsVis: 'Friends', photosVis: 'Friends', cheers: true, updates: true, sharedAct: true, remind: true, time: '08:00', weight: 'kg', dist: 'km' };
    return {
      user: null, push: false, link: null, removing: null, leaving: null, friends: {}, stack: [{ s: 'loading' }], sheet: null, toast: null,
      me: { name: '', username: '', bio: '', photo: null }, settings, goals: [], invites: [], posts: [], tasks: [], challenges: [], notifs: [],
      goalFilter: 'Active', historyLimit: 10, todo: { view: 'Day', day: null }, form: this.blankForm(settings.goalsVis, {}),
      log: this.blankLog(), entryForm: { count: 1, value: '', note: '', photo: null, error: '', confirmDelete: false }, comment: '', taskForm: { title: '', goalId: null, day: 0, error: '' },
      reordering: false, reactFor: null, pauseOpt: '2w', cform: this.blankCForm(settings.goalsVis), chConfirm: null, showLocked: false,
      badgeDates: {}, badgeSeq: {}, created: { goals: 0, challenges: 0 }, counters: { cheers: 0, sweeps: [], early: [], late: [] },
      chTab: 'days', chDay: null, chDays: 7, chWho: 'all', chPhotos: 12, inviteStart: '', inviteError: '', celebrate: null,
      profile: { name: '', username: '', bio: '', photo: null, own: false, error: '' }, goalPhotos: 6, feedLimit: 30, postDel: null,
      login: { login: '', pass: '', code: '', stage: 'signin', error: '', peek: false }
    };
  }

  /* ---------- small helpers the screens use ---------- */
  today() { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
  plusDays(n) { return this.isoOf(this.tsOf(this.today()) + n * DAY_MS); }
  monthTs(ts, n) { const d = new Date(ts); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1); }
  monthEnd(n) { return this.isoOf(this.monthTs(this.tsOf(this.today()), n + 1) - DAY_MS); }
  newId(p) { return p + Array.from(crypto.getRandomValues(new Uint8Array(12)), (b) => (b % 36).toString(36)).join(''); }
  ago(at) {
    const m = Math.floor((Date.now() - at) / 60000);
    if (m < 1) return 'Just now';
    if (m < 60) return m + 'm';
    if (m < 1440) return Math.floor(m / 60) + 'h';
    const d = Math.floor(m / 1440);
    return d === 1 ? 'Yesterday' : d < 7 ? d + ' days ago' : d < 14 ? 'Last week' : d < 60 ? Math.floor(d / 7) + ' weeks ago' : Math.floor(d / 30) + ' months ago';
  }
  get FRIENDS() {
    if (this._fsrc === this.state.friends) return this._friends;
    const out = {};
    for (const [id, f] of Object.entries(this.state.friends)) {
      const first = f.name.trim().split(/\s+/)[0] || 'Friend';
      out[id] = { first, initials: f.name.trim() ? this.initials(f.name) : '?', bg: f.bg, photo: f.photo, bio: f.bio, badges: Object.keys(f.badges).sort((a, b) => (f.badges[a] < f.badges[b] ? -1 : 1)),
        goals: f.goals.map((g) => this.friendGoal(g)) };
    }
    this._fsrc = this.state.friends; this._friends = out;
    return out;
  }
  get FRIEND_BADGES() { const out = {}; for (const id in this.FRIENDS) out[id] = this.FRIENDS[id].badges; return out; }
  friendGoal(g) {
    const v = g.kind === 'measure' ? g.prog.best : g.prog.total;
    const st = Object.assign(this.stats(Object.assign({}, g, { entries: v == null ? [] : [{ v }] })), { count: g.prog.count });
    return { title: g.title, icon: g.icon, color: g.color, pct: g.kind === 'track' ? null : (g.status === 'completed' ? 1 : st.pct), status: g.status === 'completed' ? 'Completed' : this.statusText(g, st) };
  }

  /* ---------- state and drawing ---------- */
  setState(patch) {
    const p = typeof patch === 'function' ? patch(this.state) : patch;
    if (p) this.state = Object.assign({}, this.state, p);
    this.redraw();
  }
  redraw() {
    if (this._due) return;
    this._due = true;
    queueMicrotask(() => { this._due = false; this.draw(this.renderVals()); this.afterDraw(); });
  }
  afterDraw() {
    const s = this.state, cur = s.celebrate;
    if (cur && cur.key !== this._played) { this._played = cur.key; this.playConfetti(); }
    if (!s.user) return;
    const changed = this.collect();
    if (changed) this._check = true;
    if (this._check && !cur) {
      this._check = false;
      const td = this.todoVM(), day = this.today();
      if (td.todayAll > 0 && td.todayLeft === 0 && !s.counters.sweeps.includes(day)) this.setState((st) => ({ counters: Object.assign({}, st.counters, { sweeps: st.counters.sweeps.concat([day]) }) }));
      this.checkBadges();
      this.planAhead();
    }
  }

  /* ---------- what changed? ---------- */
  mark() { this.synced = {}; SLICES.forEach((k) => { this.synced[k] = this.state[k]; }); }
  collect() {
    const a = this.synced, b = this.state;
    if (!a || SLICES.every((k) => a[k] === b[k])) return false;
    this.mark();
    const byId = (list) => new Map(list.map((x) => [x.id, x]));
    const compare = (key, added, removed, edited) => {
      if (a[key] === b[key]) return;
      const old = byId(a[key]), now = byId(b[key]);
      for (const x of b[key]) { const o = old.get(x.id); if (!o) added(x); else if (o !== x) edited(x, o); }
      for (const x of a[key]) if (!now.has(x.id)) removed(x);
    };
    const without = (x, ...keys) => { const c = Object.assign({}, x); keys.forEach((k) => delete c[k]); return c; };

    const goalPut = (g) => this.send({ op: 'goal.put', goal: without(g, 'entries', 'memberProg', 'members') }, 'goal' + g.id);
    const entries = (g, old) => {
      if (g.entries === old) return;
      const was = byId(old), now = byId(g.entries);
      for (const e of g.entries) { const o = was.get(e.id); if (o !== e) this.send({ op: 'entry.put', goalId: g.id, entry: without(e, 'd') }, 'entry' + e.id); }
      for (const e of old) if (!now.has(e.id)) this.send({ op: 'entry.del', id: e.id });
    };
    compare('goals', (g) => { goalPut(g); entries(g, []); }, (g) => this.send({ op: 'goal.del', id: g.id }),
      (g, o) => { if (Object.keys(g).some((k) => k !== 'entries' && g[k] !== o[k])) goalPut(g); entries(g, o.entries); });
    const kept = (list, other) => { const ids = new Set(other.map((x) => x.id)); return list.map((x) => x.id).filter((id) => ids.has(id)).join(); };
    if (kept(a.goals, b.goals) !== kept(b.goals, a.goals)) this.send({ op: 'goal.order', ids: b.goals.map((g) => g.id) }, 'order');

    const chPut = (c) => this.send({ op: 'ch.put', challenge: without(c, 'logs', 'friendLogs', 'scores', 'members') }, 'ch' + c.id);
    compare('challenges', chPut, (c) => this.send({ op: 'ch.leave', id: c.id }), (c, o) => {
      if (c.createdBy === 'me' && Object.keys(c).some((k) => !['logs', 'halfSeen', 'finSeen'].includes(k) && c[k] !== o[k])) chPut(c);
      if (c.halfSeen !== o.halfSeen || c.finSeen !== o.finSeen) this.send({ op: 'ch.flag', id: c.id, half: !!c.halfSeen, fin: !!c.finSeen }, 'flag' + c.id);
      const was = byId(o.logs), now = byId(c.logs);
      for (const l of o.logs) if (!now.has(l.id)) this.send({ op: 'ch.unlog', id: l.id });
      for (const l of c.logs) {
        const w = was.get(l.id);
        if (!w) this.send({ op: 'ch.log', cid: c.id, log: l });
        else if (w.v !== l.v || w.photo !== l.photo || w.note !== l.note) this.send({ op: 'ch.log', cid: c.id, log: l }, 'chlog' + l.id);      // a corrected number
      }
    });

    compare('posts', (p) => this.send({ op: 'post.add', post: p }), (p) => { if (p.who === 'me') this.send({ op: 'post.del', id: p.id }); }, (p, o) => {
      if (!!p.cheered !== !!o.cheered) this.send({ op: 'post.react', id: p.id, emoji: '❤️', on: !!p.cheered }, 'heart' + p.id);
      for (const e of this.REACTIONS) {
        const mine = (x) => ((x.reactions || {})[e] || []).includes('me');
        if (mine(p) !== mine(o)) this.send({ op: 'post.react', id: p.id, emoji: e, on: mine(p) }, 'react' + p.id + e);
      }
      if (p.comments !== o.comments) {
        const was = byId(o.comments), now = byId(p.comments);
        for (const c of p.comments) if (!was.has(c.id)) this.send({ op: 'post.comment', id: p.id, cid: c.id, text: c.text });
        for (const c of o.comments) if (!now.has(c.id)) this.send({ op: 'post.uncomment', cid: c.id });
      }
      if (p.who === 'me' && ['goalId', 'note', 'photo', 'stat'].some((k) => p[k] !== o[k])) this.send({ op: 'post.edit', post: p }, 'post' + p.id);
    });

    const taskPut = (t) => this.send({ op: 'task.put', task: t }, 'task' + t.id);
    compare('tasks', taskPut, (t) => this.send({ op: 'task.del', id: t.id }), taskPut);
    const read = [];
    compare('notifs', (n) => this.send({ op: 'notif.add', notif: n }), () => {}, (n, o) => { if (o.unread && !n.unread) read.push(n.id); });
    if (read.length) this.send({ op: 'notif.read', ids: read });
    if (a.me !== b.me) this.send({ op: 'me.put', me: b.me }, 'me');
    if (a.settings !== b.settings) this.send({ op: 'settings.put', settings: b.settings }, 'settings');
    if (['badgeDates', 'badgeSeq', 'created', 'counters'].some((k) => a[k] !== b[k])) this.send({ op: 'progress.put', progress: { badgeDates: b.badgeDates, badgeSeq: b.badgeSeq, created: b.created, counters: b.counters } }, 'progress');
    return true;
  }

  /* ---------- sending ---------- */
  send(op, key) {
    const item = { key: key || null, op };
    // Replace the latest unsent version. After a failed save there can be two, and the last one sent wins.
    let i = key ? this.queue.length - 1 : -1;
    while (i >= this.sending && this.queue[i].key !== key) i--;
    if (i >= 0 && i >= this.sending) this.queue[i] = item; else this.queue.push(item);
    this.remember();
    clearTimeout(this._flush); this._flush = setTimeout(() => this.flush(), 250);
  }
  // Unsent changes survive a reload or a lost connection.
  remember() {
    const k = this.state.user && 'sharedgoals-unsent-' + this.state.user.id; if (!k) return;
    try { if (this.queue.length) localStorage.setItem(k, JSON.stringify(this.queue)); else localStorage.removeItem(k); } catch (x) { /* private mode */ }
  }
  async flush() {
    if (this.sending || !this.queue.length || !this.state.user) return;
    clearTimeout(this._flush);
    const batch = this.queue.slice(0, 300); this.sending = batch.length;
    try {
      const r = await api('ops', { user: this.state.user.id, ops: batch.map((q) => q.op) });
      this.queue = this.queue.slice(batch.length); this.sending = 0; this._loads++; this._offline = false; this.remember();
      this.collect();
      if (r.errors.length) this.toast(r.errors[0]);
      if (this.queue.length) this.flush(); else this.load(r.state);
    } catch (e) {
      this.sending = 0;
      if (!this.state.user || (e.status === 401 && this._leaving)) return;      // the account was deleted while this was saving
      if (e.status === 401) { this.toLogin('Sign in again to save your changes'); return; }
      if (e.status === 409) { location.reload(); return; }
      if (!this._offline) this.toast('Can’t save right now. It’ll retry');
      this._offline = true;
      this._flush = setTimeout(() => this.flush(), 4000);
    }
  }
  async refresh() {
    if (!this.state.user || this.sending || this.queue.length) return;
    try {
      const n = this._loads, r = await api('state', { rev: Date.now() - (this._full || 0) > 12 * 3600000 ? -1 : this.rev });   // photo links need renewing now and then
      if (n !== this._loads) return;                     // a slow reply, older than what's on screen now
      if (r.state && this.state.user && r.state.user.id === this.state.user.id) this.load(r.state);
    } catch (e) { if (e.status === 401 && this.state.user && !this._leaving) this.toLogin('You’ve been signed out'); }
  }

  /* ---------- receiving ---------- */
  load(S) {
    if (this.state.user) this.collect();
    if (this.queue.length || this.sending) return;       // newer local changes: their reply will bring everything
    this.rev = S.rev; this._loads++;
    const patch = Object.assign({}, S); delete patch.rev; delete patch.photoLinks;
    this._full = Date.now();
    for (const k in S.photoLinks || {}) this.photo(k, S.photoLinks[k]);
    patch.goals = this.labelled(S.goals);
    this.state = Object.assign({}, this.state, patch);
    this.mark(); this._check = true;
    this.remindMe();
    this.redraw();
    if (this._after) { const f = this._after; this._after = null; f(); }
    this.finishChallenges();
  }
  labelled(goals) { return goals.map((g) => Object.assign({}, g, { entries: g.entries.map((e) => Object.assign({}, e, { d: this.labelFromIso(e.date) })) })); }
  // Posts the result and shows it full screen, once per person. Waits for a quiet moment, then takes one challenge at a time.
  finishChallenges() {
    const s = this.state, el = document.activeElement;
    if (!s.user || s.sheet || s.celebrate || s.leaving || document.hidden || ['loading', 'login', 'profile', 'new', 'newChallenge'].includes(s.stack[s.stack.length - 1].s) || (el && /INPUT|TEXTAREA|SELECT/.test(el.tagName))) return;
    const done = s.challenges.filter((c) => !c.finSeen && this.chInfo(c).ended).slice(0, 1);
    if (!done.length) return;
    const posts = done.filter((c) => c.vis !== 'Only me' && c.logs.length).map((c) => { const i = this.chInfo(c);
      return { id: 'fin-' + c.id + '-' + this.state.user.id, who: 'me', challengeId: c.id, goalTitle: c.title, icon: i.won ? 'trophy' : c.icon, color: c.color, text: i.won ? 'won a challenge' : 'finished a challenge', achievement: i.won,
        stat: c.competitive ? this.ordinal(i.rank) + ' of ' + i.people.length : c.days + ' days', statLabel: c.title, at: Date.now(), cheers: 0, cheered: false, comments: [] }; });
    this.setState((s) => ({ challenges: s.challenges.map((c) => (done.includes(c) ? Object.assign({}, c, { finSeen: true }) : c)), posts: posts.concat(s.posts.filter((p) => !posts.some((q) => q.id === p.id))) }));
    if (this.chInfo(done[0]).people.some((p) => p.score > 0)) this.celebrate({ kind: 'chEnd', cid: done[0].id });
  }
  remindMe() {
    const s = this.state, now = new Date(), hm = String(now.getHours()).padStart(2, '0') + ':' + String(now.getMinutes()).padStart(2, '0');
    if (!s.user || !s.settings.remind || hm < s.settings.time) return;
    const id = 'rem-' + s.user.id + '-' + this.today(), left = this.todoVM().todayLeft;
    if (!left || s.notifs.some((n) => n.id === id)) return;
    this.setState((st) => ({ notifs: [{ id, who: null, cat: 'remind', icon: 'clock', color: 'amber', name: 'Reminder', text: left + (left === 1 ? ' thing' : ' things') + ' left on your to-do', at: Date.now(), unread: true, to: { t: 'todo' } }].concat(st.notifs) }));
  }
  tick() {
    if (!this.state.user) return;
    if (this._day !== this.today()) {
      this._day = this.today();
      this.collect();
      this.state = Object.assign({}, this.state, { goals: this.labelled(this.state.goals), todo: Object.assign({}, this.state.todo, { day: null }) });
      this.mark(); this._check = true; this.redraw();
    }
    this.finishChallenges();
    this.remindMe();
    // Every 3 seconds while someone is using it, slower once they've stopped, never in the background.
    const quiet = Date.now() - (this._touched || 0), gap = quiet < 60000 ? 0 : quiet < 300000 ? 10000 : 30000;
    if (!document.hidden && Date.now() - (this._asked || 0) >= gap) { this._asked = Date.now(); this.refresh(); }
  }

  /* ---------- account ---------- */
  async start() {
    this.redraw();
    const link = /^#(join|reset|n)=([\w-]+)$/.exec(location.hash);
    if (link) history.replaceState(history.state, '', location.pathname + location.search);
    if (link && link[1] === 'n') this._open = link[2];
    else if (link) this._link = link[2];
    if (this._link && (this._link.length < 60 || !remembered.get(TOKEN))) {
      this.setState({ stack: [{ s: 'login' }], login: Object.assign({}, this.state.login, { stage: 'wait' }) });
      try {
        const r = await api('link', { code: this._link });
        if (r.kind === 'join' && remembered.get(TOKEN)) { this._link = null; this.toast('You’ve already joined on this phone'); }
        else { this.setLogin({ stage: r.kind, code: this._link, login: r.login || '' }); this._link = null; return; }
      } catch (e) {
        if (!e.status) { this.toast('Can’t connect. Trying again'); setTimeout(() => this.start(), 3000); return; }
        this._link = null;
        if (!remembered.get(TOKEN)) { this.setLogin({ stage: 'signin', error: e.message }); return; }
        this.toast(e.message);
      }
    }
    if (!remembered.get(TOKEN)) { this.setState({ stack: [{ s: 'login' }], login: Object.assign({}, this.state.login, { stage: 'signin' }) }); return; }
    try { this.enter((await api('state', {})).state, [{ s: 'goals' }]); }
    catch (e) {
      if (e.status === 401) { remembered.set(TOKEN, null); this.setState({ stack: [{ s: 'login' }], login: Object.assign({}, this.state.login, { stage: 'signin' }) }); }
      else { this.toast('Can’t connect. Trying again'); setTimeout(() => this.start(), 3000); }
    }
  }
  enter(S, stack) {
    if (S.me.done === false) stack = [{ s: 'profile' }];
    this.state = Object.assign(this.blankState(), { stack, push: false });
    Object.assign(this.state.profile, { name: S.me.name, username: S.me.username, bio: S.me.bio, photo: S.me.photo });
    this.queue = []; this.sending = 0; this._plan = '';
    this.load(S);
    this.setState((s) => ({ form: this.blankForm(s.settings.goalsVis, {}), cform: this.blankCForm(s.settings.goalsVis) }));
    try {
      const saved = JSON.parse(localStorage.getItem('sharedgoals-unsent-' + S.user.id) || '[]');
      if (saved.length) { this.queue = saved.concat(this.queue); this.flush(); }
    } catch (x) { /* nothing saved */ }
    this.checkPush();
    if (this._open) { const id = this._open; this._open = null; this.openNotif(id); }
  }
  toLogin(msg) {
    const name = this.state.user ? this.state.user.login : this.state.login.login;
    clearTimeout(this._flush);
    remembered.set(TOKEN, null);
    this.queue = []; this.sending = 0; this.synced = null; this._after = null;
    this.state = Object.assign(this.blankState(), { stack: [{ s: 'login' }] });
    this.state.login.login = name || '';
    this.redraw();
    if (msg) this.toast(msg);
  }
  setLogin(patch) { this.setState((s) => ({ login: Object.assign({}, s.login, patch) })); }
  async finishLogin(what, body) {
    if (this._busy) return; this._busy = true;
    try {
      const r = await api(what, body);
      remembered.set(TOKEN, r.token);
      this.enter(r.state, [{ s: 'goals' }]);
      if (r.state.me.done !== false) this.toast('Welcome back');
    } catch (e) { this.setLogin({ error: e.status ? e.message : 'Can’t connect. Check your signal and try again' }); }
    this._busy = false;
  }
  async signOut() {
    this.collect(); await this.flush();
    if (this.queue.length) { this.toast('Can’t sign out until your changes are saved'); return; }
    try {
      const sub = await this.pushSub();
      await api('logout', { endpoint: sub ? sub.endpoint : null });
      if (sub) sub.unsubscribe().catch(() => {});
      this.toLogin();
    } catch (e) { this.toast('Can’t sign out while offline'); }
  }

  async deleteAccount() {
    const L = this.state.leaving;
    if (!L || this._busy) return;
    if (!L.pass) { this.setState({ leaving: { pass: '', error: 'Enter your passcode' } }); return; }
    const id = this.state.user.id;
    this._busy = this._leaving = true;                    // the regular checks may find the account gone before the reply arrives
    try {
      await api('leave', { pass: L.pass });
      try { localStorage.removeItem('sharedgoals-unsent-' + id); } catch (x) { /* nothing saved */ }
      this.pushSub().then((sub) => sub && sub.unsubscribe()).catch(() => {});
      this.state.user = null;
      this.state.login.login = '';
      this.toLogin('Your account was deleted');
    } catch (e) { this.setState({ leaving: { pass: '', error: e.status ? e.message : 'Can’t connect. Try again' } }); }
    this._busy = this._leaving = false;
  }

  /* ---------- updates ---------- */
  // Home Screen apps can stay open for days, so look for a new version now and then and reload when nothing is being typed.
  async checkVersion() {
    const at = Date.now(), el = document.activeElement;
    if (at - (this._looked || 0) > 600000) {
      this._looked = at;
      try { const m = /VERSION = '(\d+)'/.exec(await (await fetch('config.js?t=' + at, { cache: 'no-store' })).text()); if (m) this._newest = m[1]; } catch (e) { return; }
    }
    if (!this._newest || this._newest === VERSION || document.hidden) return;
    const s = this.state;
    if (s.sheet || s.celebrate || s.leaving || s.stack.length > 1 || !['goals', 'feed', 'todo'].includes(s.stack[0].s) || this.queue.length || this.sending || (el && /INPUT|TEXTAREA|SELECT/.test(el.tagName))) return;
    if (at - Number(sessionStorage.getItem('sharedgoals-updated') || 0) < 600000) return;      // GitHub can take a few minutes to catch up
    sessionStorage.setItem('sharedgoals-updated', String(at));
    location.reload();
  }

  /* ---------- people (for whoever runs the app) ---------- */
  async makeLink(id) {
    try {
      const r = await api('invite', { who: id });
      this.setState({ removing: null, link: { url: location.origin + location.pathname + '#' + (id ? 'reset' : 'join') + '=' + r.code, name: id ? this.friendFirst(id) : '' } });
    } catch (e) { this.toast(e.status ? e.message : 'Can’t connect. Try again'); }
  }
  async shareLink() {
    const url = this.state.link && this.state.link.url; if (!url) return;
    try {
      if (navigator.share) await navigator.share({ title: 'Shared goals', url });
      else { await navigator.clipboard.writeText(url); this.toast('Link copied'); }
    } catch (e) { if (e.name !== 'AbortError') this.toast('Press and hold the link to copy it'); }
  }
  async removePerson(id) {
    const name = this.friendFirst(id);
    try { await api('remove', { who: id }); this.setState({ removing: null, link: null }); this.toast(name + ' was removed'); this.rev = -1; this.refresh(); }
    catch (e) { this.toast(e.status ? e.message : 'Can’t connect. Try again'); }
  }

  /* ---------- notifications while the app is closed ---------- */
  async pushSub() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return null;
    const reg = await navigator.serviceWorker.getRegistration();
    return reg ? await reg.pushManager.getSubscription() : null;
  }
  async checkPush() {
    try {
      const sub = window.Notification && Notification.permission === 'granted' ? await this.pushSub() : null;
      if (sub && this.state.user) { await api('subscribe', { sub: sub.toJSON() }); this.setState({ push: true }); this.planAhead(); }
    } catch (e) { /* tried again next time the app opens */ }
  }
  async togglePush() {
    if (this._pushing) return;
    this._pushing = true;
    try {
      if (this.state.push) {
        const sub = await this.pushSub();
        if (sub) { await api('unsubscribe', { endpoint: sub.endpoint }); await sub.unsubscribe(); }
        this.setState({ push: false }); this.toast('Notifications are off on this phone');
      } else await this.pushOn();
    } catch (e) { this.toast(e.status ? e.message : 'Couldn’t change notifications. Try again'); }
    this._pushing = false;
  }
  async pushOn() {
    if (!('serviceWorker' in navigator) || !('PushManager' in window) || !window.Notification) {
      this.toast(/iPhone|iPad/.test(navigator.userAgent) ? 'First tap Share, then Add to Home Screen, and open the app from there' : 'This browser can’t show notifications'); return;
    }
    if (await Notification.requestPermission() !== 'granted') { this.toast('Allow notifications for this app in your phone’s settings first'); return; }
    await navigator.serviceWorker.register('sw.js');
    const reg = await navigator.serviceWorker.ready, key = (await api('pushkey', {})).key;
    const raw = Uint8Array.from(atob(key.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
    const sub = await reg.pushManager.getSubscription() || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: raw });
    await api('subscribe', { sub: sub.toJSON(), hello: true });
    this.setState({ push: true }); this._plan = ''; this.planAhead();
    this.toast('Notifications are on');
  }
  // Tells the server how many to-dos are left on each of the next few days, for the daily reminder.
  planAhead() {
    if (!this.state.push || !this.state.user) return;
    const days = {}, real = this.today, base = this.tsOf(this.today());
    try { for (let i = 0; i < 7; i++) { const d = this.isoOf(base + i * DAY_MS); this.today = () => d; days[d] = this.todoVM().todayLeft; } }
    finally { this.today = real; if (Object.hasOwn(this, 'today')) delete this.today; }
    const op = { op: 'plan.put', tz: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Europe/London', days }, now = JSON.stringify(op);
    if (now === this._plan) return;
    this._plan = now; this.send(op, 'plan');
  }

  joinChallenge(inv) {
    this.setState((s) => ({ invites: s.invites.filter((i) => i.id !== inv.id), notifs: s.notifs.map((n) => (n.to && n.to.id === inv.id ? Object.assign({}, n, { unread: false }) : n)), stack: [{ s: 'goals' }], goalFilter: 'Active' }));
    this._after = () => { if (this.state.challenges.some((c) => c.id === inv.challenge.id)) { const s = this.state; if (!s.sheet && s.stack.length === 1 && s.stack[0].s === 'goals') this.go('challenge', inv.challenge.id); this.toast('You joined ' + this.friendFirst(inv.from) + '’s challenge'); } };
    this.send({ op: 'ch.join', inviteId: inv.id });
  }
  photo(path, link) { if (link) (this._photos ||= {})[path] = link; }
  photoSrc(v) { return typeof v === 'string' && v.startsWith('/photos/') ? (this._photos || {})[v] || '' : v; }
  async uploadPhoto(blob, done) {
    if (!blob) { this.toast('Couldn’t open that photo'); return; }
    try { const r = await api('photo', {}, blob); this.photo(r.url, r.link); done(r.url); }
    catch (e) { this.toast(e.status ? e.message : 'Couldn’t upload that photo. Try again'); }
  }
}
