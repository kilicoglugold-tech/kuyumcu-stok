// Kılıçoğlu — servis çalışanı: SADECE bildirim. Sayfaları önbelleğe ALMAZ (her zaman en güncel sürüm açılır).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('push', e => {
  let v = {};
  try { v = e.data ? e.data.json() : {}; } catch (_) { v = { metin: e.data ? e.data.text() : '' }; }
  const baslik = v.baslik || 'Kılıçoğlu';
  e.waitUntil(self.registration.showNotification(baslik, {
    body: v.metin || '',
    icon: 'icon-192.png',
    badge: 'icon-192.png',
    tag: v.etiket || undefined,
    renotify: !!v.etiket,
    data: { url: v.url || './' }
  }));
});

self.addEventListener('notificationclick', e => {
  e.notification.close();
  const hedef = new URL((e.notification.data && e.notification.data.url) || './', self.registration.scope).href;
  e.waitUntil((async () => {
    const L = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of L) {
      if (c.url.startsWith(self.registration.scope) && !c.url.includes('bayi')) { await c.focus(); try { c.postMessage({ tur: 'bildirim', url: hedef }); } catch (_) {} return; }
    }
    await self.clients.openWindow(hedef);
  })());
});
