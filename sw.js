// Bump VERSION on every deploy so phones fetch the new app.
var VERSION = "ca-rev-v5";
var CONTENT = ["./content/caf304-t1.js?v=3", "./content/caf304-t2.js?v=3", "./content/caf304-t3.js?v=3", "./content/caf304-t45.js?v=3", "./content/caf304-bank.js?v=3"];
var FILES = ["./", "./index.html", "./manifest.webmanifest?v=3", "./icons/icon-192.png?v=2", "./icons/icon-512.png?v=2", "./icons/apple-touch-icon.png?v=2"].concat(CONTENT);
self.addEventListener("install", function (e) { e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION && k.indexOf("floor-") !== 0; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var req = e.request; if (req.method !== "GET") return;
  var url = new URL(req.url);
  // side shoots (e.g. /floor/) have their own service worker and cache
  if (url.pathname.indexOf("/floor/") > -1) return;
  // network first for the app page and course content, cache as fallback offline
  if (req.mode === "navigate" || url.pathname.endsWith("/index.html") || (url.origin === location.origin && url.pathname.indexOf("/content/") > -1)) {
    e.respondWith(fetch(req).then(function (r) { var cp = r.clone(); caches.open(VERSION).then(function (c) { c.put(req.mode === "navigate" ? "./index.html" : req, cp); }); return r; }).catch(function () { return caches.match(req.mode === "navigate" ? "./index.html" : req); }));
    return;
  }
  e.respondWith(caches.match(req).then(function (hit) { return hit || fetch(req).then(function (r) { if (url.origin === location.origin || /fonts\.(googleapis|gstatic)\.com/.test(url.host)) { var cp = r.clone(); caches.open(VERSION).then(function (c) { c.put(req, cp); }); } return r; }); }));
});
