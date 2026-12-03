// Service worker da capa: guarda a capa e a página de prévias para abrirem sem internet.
// Ao mudar a lista de arquivos abaixo, aumente o número da VERSAO (ver README).
var VERSAO = "geral-v2";
var ARQUIVOS = [
  "./",
  "previas.html",
  "favicon.svg",
  "favicon-previas.svg",
  "manifest.webmanifest",
  "assets/fundo.webp",
  "assets/icone-180.png",
  "assets/icone-192.png",
  "assets/icone-512.png",
  "assets/icone-maskable-512.png"
];

self.addEventListener("install", function (e) {
  e.waitUntil(
    caches.open(VERSAO)
      .then(function (c) { return c.addAll(ARQUIVOS); })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (nomes) {
        return Promise.all(nomes
          .filter(function (n) { return n.indexOf("geral-") === 0 && n !== VERSAO; })
          .map(function (n) { return caches.delete(n); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET") return;
  var url = new URL(req.url);
  // Só cuida dos arquivos desta pasta. Menus e projetos seguem direto para a rede.
  if (url.origin !== location.origin || url.pathname.indexOf(self.registration.scope.replace(location.origin, "")) !== 0) return;

  if (req.mode === "navigate") {
    // Páginas: busca a versão nova primeiro; sem internet, usa a guardada.
    e.respondWith(
      fetch(req)
        .then(function (resp) {
          if (resp.ok) {
            var copia = resp.clone();
            caches.open(VERSAO).then(function (c) { c.put(req, copia); });
          }
          return resp;
        })
        .catch(function () {
          return caches.match(req, { ignoreSearch: true }).then(function (r) { return r || caches.match("./"); });
        })
    );
    return;
  }

  // Imagens e ícones: usa a cópia guardada e atualiza em segundo plano.
  e.respondWith(
    caches.match(req).then(function (guardado) {
      var rede = fetch(req).then(function (resp) {
        if (resp.ok) {
          var copia = resp.clone();
          caches.open(VERSAO).then(function (c) { c.put(req, copia); });
        }
        return resp;
      });
      if (guardado) { rede.catch(function () {}); return guardado; }
      return rede;
    })
  );
});
