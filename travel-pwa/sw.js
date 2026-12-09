self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('push', (e) => {
  const data = e.data ? e.data.text() : 'New travel update!';
  e.waitUntil(
    self.registration.showNotification('TravelAI', { body: data })
  );
});