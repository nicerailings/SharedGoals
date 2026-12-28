// Shows notifications while the app is closed. It keeps no data and never gets in the way of loading the app.
'use strict';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  let m = {};
  try { m = e.data.json(); } catch (x) { /* shown with the standard wording */ }
  e.waitUntil(self.registration.showNotification(m.title || 'Shared goals', { body: m.body || 'Something new', tag: m.tag || 'news', renotify: true, icon: 'icon-192.png', badge: 'badge.png', data: { id: m.id || '' } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close();
  const id = e.notification.data && e.notification.data.id;
  e.waitUntil((async () => {
    const open = (await self.clients.matchAll({ type: 'window', includeUncontrolled: true })).find((c) => c.url.startsWith(self.registration.scope));
    if (!open) return self.clients.openWindow(self.registration.scope + (id ? '#n=' + encodeURIComponent(id) : ''));
    await open.focus();
    open.postMessage({ open: id });
  })());
});
