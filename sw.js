// PAC - cache simples para abrir offline
var CACHE = 'pac-v2';
var ARQUIVOS = ['./', './index.html', './calculadorahe.html', './outra-pagina.html', './manifest.webmanifest'];
self.addEventListener('install', function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.addAll(ARQUIVOS); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(chaves){
    return Promise.all(chaves.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.clients.claim(); }));
});
self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  var url = new URL(e.request.url);
  if(url.origin !== self.location.origin) return;
  e.respondWith(
    caches.match(e.request, {ignoreSearch:true}).then(function(cache){
      var rede = fetch(e.request).then(function(resp){
        if(resp && resp.ok){
          var copia = resp.clone();
          caches.open(CACHE).then(function(c){ c.put(e.request, copia); });
        }
        return resp;
      }).catch(function(){ return cache; });
      return rede.then(function(resp){ return resp && resp.ok ? resp : cache; }).catch(function(){ return cache; });
    })
  );
});
