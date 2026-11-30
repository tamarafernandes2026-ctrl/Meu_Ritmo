/* Funcionamento offline. Ao publicar uma atualização, mude o número da versão. */
const CACHE = 'meu-ritmo-v4';
const FILES = ['./','index.html','manifest.webmanifest','css/styles.css','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-512.png','vendor/pdf.min.mjs','vendor/pdf.worker.min.mjs',
  ...['core','ui','engine','onboarding','home','routine','focus','tasks','college','diary','wellbeing','garden','insights','work','ai','academic','ics','plan','guided','recover','help','panel','sensory','reports','profile','app'].map(n=>`js/${n}.js`)];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, {cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x=>x.startsWith('meu-ritmo-')&&x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, {ignoreSearch:true}).then(hit => hit || fetch(e.request).catch(() => e.request.mode === 'navigate' ? caches.match('index.html') : Response.error())));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window'}).then(l => l[0] ? l[0].focus() : self.clients.openWindow('./')));
});
