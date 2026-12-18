"use strict";
var CACHE = "workhours-v15";
var SHELL = ["./", "index.html", "manifest.webmanifest",
             "icon.svg"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); })
    .then(function () { return self.skipWaiting(); }));
});

self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) {
      return k === CACHE ? null : caches.delete(k);
    }));
  }).then(function () { return self.clients.claim(); }));
});

/* Navigations are network-first so a newly published version replaces the
   old one as soon as there is internet; the cached shell is the offline
   fallback. Other shell files are cache-first and refreshed in background. */
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  var isNav = e.request.mode === "navigate" ||
              /index\.html($|\?)/.test(new URL(e.request.url).pathname + new URL(e.request.url).search);
  if (isNav) {
    e.respondWith(fetch(e.request).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put("index.html", copy); });
      }
      return res;
    }).catch(function () {
      return caches.match("index.html", { ignoreSearch: true })
        .then(function (hit) { return hit || caches.match("./", { ignoreSearch: true }); });
    }));
    return;
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) {
    var net = fetch(e.request).then(function (res) {
      if (res && res.ok) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
      }
      return res;
    }).catch(function () { return hit; });
    return hit || net;
  }));
});
