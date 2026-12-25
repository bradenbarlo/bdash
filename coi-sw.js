var PROXY = 'https://bdash-proxy.bradenbarlo.workers.dev';

self.addEventListener('install', function() { self.skipWaiting(); });
self.addEventListener('activate', function(e) { e.waitUntil(self.clients.claim()); });

async function toProxy(r, u) {
  var opts = { method: r.method, credentials: 'omit' };
  if (r.method === 'POST') {
    opts.body = await r.arrayBuffer();
    opts.headers = { 'Content-Type': r.headers.get('Content-Type') || 'application/x-www-form-urlencoded' };
  }
  return fetch(PROXY + u.pathname + u.search, opts);
}

self.addEventListener('fetch', function(e) {
  var r = e.request;
  if (r.cache === 'only-if-cached' && r.mode !== 'same-origin') return;
  var u = new URL(r.url);
  var online = u.origin === self.location.origin && u.pathname.startsWith('/odproxy/');
  e.respondWith((online ? toProxy(r, u) : fetch(r)).then(function(res) {
    if (res.status === 0) return res;
    var h = new Headers(res.headers);
    h.set('Cross-Origin-Opener-Policy', 'same-origin');
    h.set('Cross-Origin-Embedder-Policy', 'require-corp');
    h.set('Cross-Origin-Resource-Policy', 'cross-origin');
    return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
  }));
});
