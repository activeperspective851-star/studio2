
const shell = "social-studio-d333367576e7fde8";
const files = ["./index.html","./manifest.webmanifest","./icon.svg","./icon-192.png","./icon-512.png","./assets/index-Cwbjq-Ok.css","./assets/index-OfJxIciD.js"];
self.addEventListener('install',event => event.waitUntil(caches.open(shell).then(cache => cache.addAll(files))));
self.addEventListener('activate',event => event.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith('social-studio-') && key !== shell) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener('fetch',event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const scope = new URL(self.registration.scope);
  if (event.request.mode === 'navigate' && [scope.pathname,scope.pathname+'index.html'].includes(url.pathname)) {
    event.respondWith(caches.open(shell).then(cache => cache.match(new URL('index.html',scope).href,{ignoreVary:true})).then(cached => cached || fetch(event.request)));
  } else if (files.some(file => new URL(file,scope).href === url.href)) {
    event.respondWith(caches.open(shell).then(cache => cache.match(url.href,{ignoreVary:true})).then(cached => cached || fetch(event.request)));
  }
});
