/* 雨山麻吉小檔案 — Firebase 設定檔（已填入 nccumusicfestival-362f2 專案）
   這些值可以公開，不是密碼；安全性靠 Firestore 規則。 */
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyDtXBNV33wYANtiiNFux6Q-kDlnRAG7icY",
  authDomain: "nccumusicfestival-362f2.firebaseapp.com",
  projectId: "nccumusicfestival-362f2",
  storageBucket: "nccumusicfestival-362f2.firebasestorage.app",
  messagingSenderId: "169784730945",
  appId: "1:169784730945:web:6d1a34d6b44ab66b6e6dc0"
};

/* 小冊子與管理頁最多載入「最新的 N 份」檔案（控制流量與費用）。
   100 ≈ 每天約 500 人可打開小冊子；人多就調小。 */
window.MAX_CARDS = 100;
