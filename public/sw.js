// Drop the precache worker. Writing its cache is what filled the 3 MB
// Cache Storage entry and left Chrome unable to open a WebSocket.
self.addEventListener("install", (event) => {
  event.waitUntil(self.skipWaiting());
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.registration.unregister());
});
