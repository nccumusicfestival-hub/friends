/* 雨山麻吉小檔案：Firebase 設定（這些值可以公開，安全性靠 firestore.rules）。
   上傳整包時請一併上傳此檔，才會連到共用資料庫。 */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDtXBNV33wYANtiiNFux6Q-kDlnRAG7icY",
  authDomain: "nccumusicfestival-362f2.firebaseapp.com",
  projectId: "nccumusicfestival-362f2",
  storageBucket: "nccumusicfestival-362f2.firebasestorage.app",
  messagingSenderId: "169784730945",
  appId: "1:169784730945:web:6d1a34d6b44ab66b6e6dc0"
};

/* 每位訪客打開小冊子時，最多讀取「最新的 N 份」檔案（每份算 1 次讀取；Firestore 免費額度每天 5 萬次）。
   100 ≈ 每天約 500 人次可打開小冊子；調成 60 ≈ 830 人次；30 ≈ 1,660 人次。人多就調小。 */
window.MAX_CARDS = 100;
