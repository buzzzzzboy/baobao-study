# 跟著包包學資安

- `index.html`：學習進度主頁「包包的學習旅程」
- `learn/index.html`：每日互動課程「跟著包包學網路」

網址：https://buzzzzzboy.github.io/baobao-study/

作答紀錄只存在自己瀏覽器的 localStorage（key `baobao-course-v1`），不會上傳。主頁和課程放在同一個網站，主頁才讀得到進度。
課程檔要更新時，放到 `learn/index.html`，並在最前面保留 doctype、charset、viewport 加上 `<script src="../sync.js"></script>` 那一行。

雲端同步：`sync.js` 用使用者自己的 GitHub 密鑰（只有 gist 權限）把紀錄存在 secret gist，主頁和課程頁都會自動同步。

## 講義

- `cissp/`：CISSP 每日講義（16 週）。內容在 `cissp/data/w01–w16.js`、`guide.js`；原稿在專案資料夾 cissp-handouts/，改完整個複製過來，`index.html` 第一行保留 doctype／viewport。
- `pentest/`：滲透測試基礎每日講義（12 週）。每週內容是 `pentest/src/wNN.html`（從 Claude Doc 轉出），新增一週後跑 `python3 pentest/src/build.py` 產生 `pentest/index.html`。

## 原始碼備份

- `src/learning-game/`：Security+ 互動課程的原始碼（`base.html`、`build.py`、`days/dayNN.js`、每週筆記）。`learn/index.html` 是它建置出來的。

## 交接與後續開發

- `HANDOFF.md`：整個專案的交接文件（學習者偏好、成品連結、架構、建置部署、寫作規則、更新紀錄）。
- `ROADMAP.md`：後續開發計畫與建議順序。
- 兩份的主要版本在專案資料夾，這裡是副本，每次推東西時一起更新。
