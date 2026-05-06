importScripts("https://www.gstatic.com/firebasejs/12.12.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/12.12.1/firebase-messaging-compat.js");

let messaging = null;

try {
  firebase.initializeApp({
    apiKey: "AIzaSyC7235Xpzx_O4KVBnsRHMXHRnCty6fVvqA",
    authDomain: "brainbyte-e692f.firebaseapp.com",
    projectId: "brainbyte-e692f",
    storageBucket: "brainbyte-e692f.firebasestorage.app",
    messagingSenderId: "664462606969",
    appId: "1:664462606969:web:b65465737321ccb18acaa8",
    measurementId: "G-10TPKN51WR"
  });

  messaging = firebase.messaging();
} catch (error) {
  messaging = null;
}

if (messaging) {
  messaging.onBackgroundMessage((payload) => {
    const title = (payload.notification && payload.notification.title) || "🧠 BrainByte";
    const options = {
      body: (payload.notification && payload.notification.body) || "⚔️ Your next challenge is waiting. Solve it now.",
      icon: "/brainbyte-logo-removebg-preview.png",
      badge: "/brainbyte-logo-removebg-preview.png",
      tag: (payload.data && payload.data.tag) || "brainbyte-hourly-reminder",
      renotify: true,
      data: {
        url: (payload.fcmOptions && payload.fcmOptions.link) || (payload.data && payload.data.url) || self.location.origin
      }
    };

    self.registration.showNotification(title, options);
  });
}

self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  const targetUrl = (event.notification.data && event.notification.data.url) || self.location.origin;

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
      const existingClient = clientList.find((client) => client.url.startsWith(self.location.origin));

      if (existingClient) {
        existingClient.focus();
        existingClient.navigate(targetUrl);
        return;
      }

      return self.clients.openWindow(targetUrl);
    })
  );
});
