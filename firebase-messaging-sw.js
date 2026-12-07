
/* 무등산 산악구조 FCM 백그라운드 푸시 */

const APP_URL = new URL("./", self.registration.scope).href;

// 알림 클릭 처리
self.addEventListener("notificationclick", event => {

  event.notification.close();

  event.waitUntil(
    clients.matchAll({
      type: "window",
      includeUncontrolled: true
    }).then(async windowClients => {

      for (const client of windowClients) {
        if ("focus" in client) {
          return client.focus();
        }
      }

      return clients.openWindow(APP_URL);

    })
  );

});

// Firebase SDK
importScripts(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"
);

importScripts(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js"
);

// Firebase 설정
firebase.initializeApp({

  apiKey: "AIzaSyB3kkSHGKYBV3Xg25m6s4iEfcc20VCY-ac",

  authDomain:
    "mudeungrescue-chat.firebaseapp.com",

  databaseURL:
    "https://mudeungrescue-chat-default-rtdb.asia-southeast1.firebasedatabase.app",

  projectId:
    "mudeungrescue-chat",

  messagingSenderId:
    "167005457747",

  appId:
    "1:167005457747:web:40ea240d3a1c6fc848e5a6"

});

// 백그라운드 메시지 수신
// notification payload는 FCM이 자동으로 알림 표시
const messaging = firebase.messaging();
