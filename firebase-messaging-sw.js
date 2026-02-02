/* eslint-disable no-undef */

// Firebase libraries (compat version – service worker ke liye stable)
importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.23.0/firebase-messaging-compat.js");

// 🔥 SAME CONFIG jo firebase.js me hai
firebase.initializeApp({
  apiKey: "AIzaSyCfnUq7ObfSnE4z3SdV5vGhr0Aa2OuukyQ",
  authDomain: "homeizonwebsiteandvendor.firebaseapp.com",
  projectId: "homeizonwebsiteandvendor",
  messagingSenderId: "933841491068",
  appId: "1:933841491068:web:2d7832e59179bc762725f9",
});

// Messaging instance
const messaging = firebase.messaging();

// 📨 Background notification handler
messaging.onBackgroundMessage(function (payload) {
  console.log("📩 Background message received:", payload);

  const notificationTitle = payload.notification?.title || "New Notification";
  const notificationOptions = {
    body: payload.notification?.body || "",
    icon: "/logo192.png", // optional
  };

  self.registration.showNotification(
    notificationTitle,
    notificationOptions
  );
});
