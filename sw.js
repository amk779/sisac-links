// PAC - remove cache antigo e se desregistra
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(caches.keys().then(function(chaves){
    return Promise.all(chaves.map(function(k){ return caches.delete(k); }));
  }).then(function(){ return self.registration.unregister(); }).then(function(){
    return self.clients.matchAll({type:'window'}).then(function(clientes){
      clientes.forEach(function(c){ c.navigate(c.url); });
    });
  }));
});
