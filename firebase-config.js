/* 填入你的 Firebase 設定後，網頁就會連到共用資料庫（所有人共用同一本小冊子）。
   取得方式見 FIREBASE_SETUP.md。這些值可以公開，安全性靠 firestore.rules。
   不填（維持 null）= 單機試玩模式。 */
window.FIREBASE_CONFIG = null;
/* 範例：
window.FIREBASE_CONFIG = {
  apiKey: "AIza...",
  authDomain: "你的專案.firebaseapp.com",
  projectId: "你的專案",
  appId: "1:123456789:web:abcdef"
};
*/

/* 每位訪客打開小冊子時，最多讀取「最新的 N 份」檔案（每份算 1 次讀取；Firestore 免費額度每天 5 萬次）。
   100 ≈ 每天約 500 人次可打開小冊子；調成 60 ≈ 830 人次；30 ≈ 1,660 人次。人多就調小。 */
window.MAX_CARDS = 100;
