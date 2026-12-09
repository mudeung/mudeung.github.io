
/* =========================================
   무등산 산악구조 FCM 백그라운드 푸시
   ========================================= */

// 1. 채팅 주소
const APP_URL = new URL(
  "./",
  self.registration.scope
).href;


// 2. Firebase SDK
importScripts(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js"
);

importScripts(
  "https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js"
);


// 3. Firebase 설정
firebase.initializeApp({

  apiKey:
    "AIzaSyB3kkSHGKYBV3Xg25m6s4iEfcc20VCY-ac",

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


// 4. Firebase Messaging
const messaging = firebase.messaging();


// 5. 백그라운드 메시지 수신
// notification payload는 Firebase가 자동 표시
messaging.onBackgroundMessage(payload => {

  console.log(
    "백그라운드 메시지 수신:",
    payload
  );

  // notification payload가 있는 경우
  // 브라우저가 자동으로 알림을 표시하므로
  // 여기서 showNotification을 다시 호출하지 않습니다.

});


// 6. 알림 클릭 처리
self.addEventListener(
  "notificationclick",
  event => {

    event.notification.close();

    event.waitUntil(

      clients.matchAll({

        type: "window",
        includeUncontrolled: true

      }).then(async windowClients => {

        // 이미 열린 채팅창 확인
       
for (const client of windowClients) {

  if ("focus" in client) {

    if ("navigate" in client) {
      await client.navigate(APP_URL);
    }

    return client.focus();

  }

}

        // 열린 창이 없으면 채팅방 열기
        return clients.openWindow(APP_URL);

      })

    );

  }
);
