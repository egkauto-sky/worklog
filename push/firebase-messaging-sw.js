importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.openWindow('https://egkauto-sky.github.io/xray/'))});
firebase.initializeApp({apiKey:"AIzaSyD9rP8Q-6AnAry4e7o74U2dEP8sb9AGKZg",authDomain:"jeonjataek-alarm.firebaseapp.com",projectId:"jeonjataek-alarm",storageBucket:"jeonjataek-alarm.firebasestorage.app",messagingSenderId:"458890503314",appId:"1:458890503314:web:5dbe35954d03cfa1dc324b"});
firebase.messaging().onBackgroundMessage(p=>{const d=p.data||{};
  return self.registration.showNotification(d.title||'세관전자택 X-Ray 판독정보',{body:d.body||'',icon:'/xray/icon-192.png',requireInteraction:true})});
