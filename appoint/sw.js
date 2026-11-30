// Minimal service worker so phones offer "Install". It caches nothing:
// every request goes to the network, so the page is always the latest version.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
