// this file does all the work in a PWA, including caching and API integration for the WEB API
// the manifest loads necessary assets such as icons and screenshots to be accessed by outside platforms and functions such as desk top, desk trap, app stores, etc.

const assets = [
  "/",
  "/index.html",
  "/add-media.html",
  "/add-contact.html",
  "/catalogue.html",

  "/static/css/style.css",
  "/static/js/app.js",

  "/static/images/logo.png",
  "/static/images/favicon.png",

  "/static/icons/icon-128x128.png",
  "/static/icons/icon-192x192.png",
  "/static/icons/icon-384x384.png",
  "/static/icons/icon-512x512.png",

  "/static/icons/manifest-image-1.png",
  "/static/icons/manifest-image-2.png",
  "/static/icons/manifest-image-3.png",
  "/static/icons/manifest-image-4.png",
];

const CATALOGUE_ASSETS = "catalogue-assets";

self.addEventListener("install", (installEvt) => {
  installEvt.waitUntil(
    caches
      .open(CATALOGUE_ASSETS)
      .then((cache) => {
          console.log(cache);
          return cache.addAll(assets);
      })
      .then(() => self.skipWaiting())
      .catch((e) => {
        console.log(e);
      })
  );
});

self.addEventListener("activate", function (evt) {
  evt.waitUntil(
    caches
      .keys()
      .then((keyList) => {
        return Promise.all(
          keyList.map((key) => {
            if (key !== CATALOGUE_ASSETS) {
              console.log("Removed old cache from", key);
              return caches.delete(key);
            }
          })
        );
      })
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (evt) => {
    evt.respondWith(
      caches.match(evt.request).then((cachedResponse) => {
        return cachedResponse || fetch(evt.request);
      })
    );
  });

self.addEventListener("install", (event) => {
  console.log("INSTALLING");
});
