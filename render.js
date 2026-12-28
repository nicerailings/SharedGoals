/* Draws the screens in index.html. Understands three things: {{ value }}, <sc-if value> and <sc-for list as>.
   Text is always inserted as text, never as HTML. */
'use strict';
const Render = (() => {
  const HOLE = /\{\{\s*([^}]+?)\s*\}\}/;
  const EVENTS = { onclick: 'click', onchange: 'input', onkeydown: 'keydown' };

  const lookup = (path) => {
    if (path === 'true') return () => true;
    if (path === 'false') return () => false;
    const parts = path.split('.');
    return (scope) => { let v = scope; for (const p of parts) { if (v == null) return undefined; v = v[p]; } return v; };
  };
  const value = (src) => {
    const whole = /^\{\{\s*([^}]+?)\s*\}\}$/.exec(src);
    if (whole) return lookup(whole[1]);
    if (!HOLE.test(src)) return () => src;
    const bits = src.split(/\{\{\s*([^}]+?)\s*\}\}/).map((b, i) => (i % 2 ? lookup(b) : () => b));
    return (scope) => bits.map((b) => { const v = b(scope); return v == null ? '' : v; }).join('');
  };

  function compile(node, id) {
    if (node.nodeType === 3) {
      if (!node.data.trim() && node.data.includes('\n')) return null;
      const get = value(node.data), text = HOLE.test(node.data);
      return (scope, out, key) => { const v = get(scope); out.push({ key: key + id, text: text && v == null ? '' : String(v) }); };
    }
    if (node.nodeType !== 1) return null;
    const kids = Array.from(node.childNodes).map((c, i) => compile(c, '.' + i)).filter(Boolean);
    const inside = (scope, out, key) => { for (const k of kids) k(scope, out, key); };
    if (node.localName === 'sc-if') {
      const test = value(node.getAttribute('value'));
      return (scope, out, key) => { if (test(scope)) inside(scope, out, key + id); };
    }
    if (node.localName === 'sc-for') {
      const list = value(node.getAttribute('list')), as = node.getAttribute('as');
      return (scope, out, key) => (list(scope) || []).forEach((item, i) => {
        const inner = Object.create(scope); inner[as] = item;
        inside(inner, out, key + id + '#' + i);
      });
    }
    const attrs = [], events = []; let ref = null;
    for (const a of Array.from(node.attributes)) {
      const n = a.name.toLowerCase();
      if (EVENTS[n]) events.push([node.localName === 'input' && node.getAttribute('type') === 'file' ? 'change' : EVENTS[n], value(a.value)]);
      else if (n === 'ref') ref = value(a.value);
      else attrs.push([a.name, value(a.value)]);
    }
    return (scope, out, key) => {
      const v = { key: key + id, tag: node.localName, ns: node.namespaceURI, attrs: {}, on: {}, ref: ref && ref(scope), kids: [] };
      for (const [n, get] of attrs) v.attrs[n] = get(scope);
      for (const [n, get] of events) v.on[n] = get(scope);
      inside(scope, v.kids, '');
      out.push(v);
    };
  }

  const setAttr = (el, name, v, old) => {
    if (name === 'value' && el.localName === 'input') {
      const s = v == null ? '' : String(v);
      // Leave a half-typed date alone while the person is still in the field.
      if ((el.type === 'date' || el.type === 'time') && s === old && document.activeElement === el) return;
      if (el.value !== s) el.value = s;
      return;
    }
    if (v === old) return;
    if (name === 'src' && Render.src) v = Render.src(v);
    if (v == null || v === false) el.removeAttribute(name);
    else el.setAttribute(name, v === true ? '' : v);
  };

  function create(v) {
    if (v.tag === undefined) { v.el = document.createTextNode(v.text); return v.el; }
    const el = v.el = document.createElementNS(v.ns, v.tag);
    el._on = {};
    update(el, v, { attrs: {}, on: {}, kids: [] });
    return el;
  }
  function update(el, v, old) {
    patch(el, v.kids, old.kids);
    for (const n in v.attrs) if (n !== 'value') setAttr(el, n, v.attrs[n], old.attrs[n]);
    if ('value' in v.attrs) setAttr(el, 'value', v.attrs.value, old.attrs.value);
    for (const n in v.on) {
      if (!(n in el._on)) el.addEventListener(n, (e) => { const fn = el._on[n]; if (typeof fn === 'function') fn(e); });
      el._on[n] = v.on[n];
    }
    if (typeof v.ref === 'function') v.ref(el);
  }
  function patch(parent, next, prev) {
    const old = new Map(prev.map((p) => [p.key, p]));
    let at = parent.firstChild;
    for (const v of next) {
      const o = old.get(v.key);
      if (o && o.tag === v.tag) {
        old.delete(v.key);
        v.el = o.el;
        if (v.tag === undefined) { if (o.text !== v.text) v.el.data = v.text; } else update(v.el, v, o);
      } else create(v);
      if (v.el === at) at = at.nextSibling; else parent.insertBefore(v.el, at);
    }
    for (const o of old.values()) if (o.el.parentNode === parent) parent.removeChild(o.el);
  }

  return (root, template) => {
    const parts = Array.from(template.content.childNodes).map((c, i) => compile(c, '.' + i)).filter(Boolean);
    let prev = [];
    return (vals) => { const next = []; for (const p of parts) p(vals, next, ''); patch(root, next, prev); prev = next; };
  };
})();
