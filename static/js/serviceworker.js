// this file does all the work in a PWA, including caching and API integration for the WEB API
// the manifest loads necessary assets such as icons and screenshots to be accessed by outside platforms and functions such as desk top, desk trap, app stores, etc.
const CACHE_NAME = "catalogue-assets-v1"; 
const ASSETS = [ 
  "/", "/index.html", "/catalogue.html", "/add-contact.html", "/add-media.html",
  "/static/css/style.css", "/static/js/app.js", 
  "/static/manifest.json", 
  "/static/images/logo.png", "/static/images/favicon.png", 
]; 
 
self.addEventListener("install", (event) => { 
  event.waitUntil((async () => { 
    const cache = await caches.open(CACHE_NAME); 
    await cache.addAll(ASSETS); 
    await self.skipWaiting(); 
  })()); 
}); 
 
self.addEventListener("activate", (event) => { 
  event.waitUntil((async () => { 
    const keys = await caches.keys(); 
    const oldKeys = keys.filter((key) => 
      key.startsWith("catalogue-assets-v") && key !== CACHE_NAME 
    ); 
    await Promise.all(oldKeys.map((key) => caches.delete(key))); 
    await self.clients.claim(); 
  })()); 
}); 
 
self.addEventListener("fetch", (event) => { 
  const { request } = event; 
  const sameOrigin = new URL(request.url).origin === self.location.origin; 
  if (request.method !== "GET" || !sameOrigin) return; 
  event.respondWith(fetch(request).catch(async () => { 
    const cache = await caches.open(CACHE_NAME); 
    return (await cache.match(request)) ?? Response.error(); 
  })); 
}); 

self.addEventListener("install", (event) => {
  console.log("INSTALLING");
});
