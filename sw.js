const CACHE_PREFIX = 'aurora-planner:' + self.registration.scope + ':';
const CACHE = CACHE_PREFIX + '5.8.0';
const SHELL = ['./index.html', './cockpit-v58.js', './cockpit-v58.css', './performance-v58.js', './database-v58.js', './planner-v58.css', './planner-v58.js', './production-v58.js', './manifest.webmanifest', './icon-180.png', './icon-192.png', './icon-512.png'];
const absolute = p => new URL(p, self.registration.scope).href;
self.addEventListener('install', event => event.waitUntil((async () => {
  const c = await caches.open(CACHE);
  await c.addAll(SHELL.map(p => new Request(absolute(p), { cache: 'reload' })));
  await self.skipWaiting();
})()));
self.addEventListener('activate', event => event.waitUntil((async () => {
  await self.clients.claim();
  await Promise.all((await caches.keys()).filter(k => k.startsWith(CACHE_PREFIX) && k !== CACHE).map(k => caches.delete(k)));
})()));
self.addEventListener('fetch', event => {
  const r = event.request, u = new URL(r.url);
  if (r.method !== 'GET' || u.origin !== self.location.origin) return;
  const entry = absolute('./index.html');
  if (r.mode === 'navigate' && (u.pathname === new URL(entry).pathname || u.pathname === new URL(self.registration.scope).pathname)) {
    event.respondWith((async () => await caches.match(entry, { cacheName: CACHE }) || fetch(r))());
    return;
  }
  if (!SHELL.some(p => absolute(p) === r.url)) return;
  event.respondWith((async () => await caches.match(r, { cacheName: CACHE }) || fetch(r))());
});
