// ─────────────────────────────────────────────────────────────
// Otel Kaan · ayarlar
// Firebase bilgilerini doldurmadan site "demo modunda" çalışır:
// veriler sadece o tarayıcıda tutulur (deneme için).
// README.md'deki adımlarla Firebase projesini kurup aşağıyı doldur.
// ─────────────────────────────────────────────────────────────
export const CONFIG = {
  firebase: {
    apiKey: "AIzaSyBx1AesAOubuH0S8E5kH-wgfoOXxYg-khc",
    authDomain: "otel-kaan.firebaseapp.com",
    projectId: "otel-kaan",
    storageBucket: "otel-kaan.firebasestorage.app",
    messagingSenderId: "854574762813",
    appId: "1:854574762813:web:1822b5559a13e024455354"
  },
  // Yönetim paneline giren Google hesabı. E-posta koda düz yazılmasın diye
  // SHA-256 özeti tutulur (küçük harf e-postanın özeti). İstersen adminEmail'e
  // düz e-postayı da yazabilirsin. firestore.rules içindeki e-postayla AYNI hesap olmalı.
  adminEmail: "",
  adminEmailHash: "ceb3af96e695c360c13e59ed4349a1cc5377c8c4f26afedae5e7e60cbf429ed4",

  sdkVersion: "10.14.1",
  brand: "Otel Kaan",
  host: "Kaan",
  checkIn: "2026-12-25",
  checkOut: "2026-12-26",
  tz: "+03:00",

  // Demo modunda giriş için davet kodu ve admin şifresi
  demoInvite: "DEMO2026",
  demoAdminPassword: "demo"
};
