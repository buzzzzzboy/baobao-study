# 跟著包包學資安

- `index.html`：學習進度主頁「包包的學習旅程」
- `learn/index.html`：每日互動課程「跟著包包學網路」

網址：https://buzzzzzboy.github.io/baobao-study/

作答紀錄只存在自己瀏覽器的 localStorage（key `baobao-course-v1`），不會上傳。主頁和課程放在同一個網站，主頁才讀得到進度。
課程檔要更新時，放到 `learn/index.html`，並在最前面保留 doctype、charset、viewport 加上 `<script src="../sync.js"></script>` 那一行。

雲端同步：`sync.js` 用使用者自己的 GitHub 密鑰（只有 gist 權限）把紀錄存在 secret gist，主頁和課程頁都會自動同步。
