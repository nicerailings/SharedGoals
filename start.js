'use strict';
(() => {
  const app = new SharedGoals();
  Render.src = (v) => app.photoSrc(v);
  app.draw = Render(document.getElementById('app'), document.getElementById('screens'));
  // Put a field back in step if typing was tidied up or rejected.
  document.addEventListener('input', () => app.redraw());
  // On a computer only the tiny calendar icon opens a date box, and "Earlier" hides it. Open it from anywhere on the box.
  document.addEventListener('click', (e) => {
    const el = e.target;
    if (el.localName === 'input' && (el.type === 'date' || el.type === 'time') && !el.disabled && el.showPicker) { try { el.showPicker(); } catch (x) { /* already open */ } }
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) app.flush(); else app.tick(); });
  window.addEventListener('online', () => app.flush());
  for (const n of ['pointerdown', 'keydown', 'focus']) window.addEventListener(n, () => { app._touched = Date.now(); }, { capture: true, passive: true });
  app._touched = Date.now();
  setInterval(() => { app.tick(); app.checkVersion().catch(() => {}); }, 3000);
  // After the phone's keyboard closes, put the page back where it was.
  document.addEventListener('focusout', () => setTimeout(() => { if (!/INPUT|TEXTAREA/.test((document.activeElement || {}).tagName)) window.scrollTo(0, 0); }, 50));
  if (navigator.serviceWorker) navigator.serviceWorker.addEventListener('message', async (e) => { if (!e.data || !e.data.open || !app.state.user) return; await app.refresh(); app.openNotif(e.data.open); });

  // The phone's back button closes a sheet or goes back a screen.
  const canGoBack = () => app.state.sheet || app.state.celebrate || app.state.stack.length > 1;
  const goBack = () => { if (app.state.celebrate) app.setState({ celebrate: null }); else if (app.state.sheet) app.closeSheet(); else app.back(); };
  history.pushState({ app: 1 }, '');
  const isLink = () => /^#(join|reset|n)=/.test(location.hash);          // a link opened while the app is already showing
  window.addEventListener('popstate', () => { if (isLink()) location.reload(); else if (canGoBack()) { goBack(); history.pushState({ app: 1 }, ''); } else history.back(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && (app.state.sheet || app.state.celebrate)) goBack(); });
  app.start();
})();
