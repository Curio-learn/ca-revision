// BofA Interview Floor offline cache. Bump VERSION on every deploy.
var VERSION = "floor-v1";
var FILES = ["./", "./index.html", "./manifest.webmanifest", "../icons/icon-192.png?v=2", "../icons/icon-512.png?v=2", "../icons/apple-touch-icon.png?v=2"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k.indexOf("floor-") === 0 && k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var req = e.request; if (req.method !== "GET") return;
  if (req.mode === "navigate") { e.respondWith(fetch(req).then(function (r) { var cp = r.clone(); caches.open(VERSION).then(function (c) { c.put("./index.html", cp); }); return r; }).catch(function () { return caches.match("./index.html"); })); return; }
  e.respondWith(caches.match(req).then(function (hit) { return hit || fetch(req); }));
});
