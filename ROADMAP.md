# 資安證照考取：後續開發計畫

> 搭配 [HANDOFF.md](/mnt/project-files/HANDOFF.md) 一起看。做完一項就打勾、寫日期，並在 HANDOFF 更新紀錄加一行。
> 順序是依 Shane 的上課時程排的：誰先要用到，誰先做。標「先問 Shane」的項目，開工前要先取得 Shane 同意。

最後更新：2026-12-06

## 時程對照

| 日期 | Shane 開始用 | 這之前要準備好 |
|---|---|---|
| 2026-12-07 | Security+ 互動課程第 1 堂 | 已完成 |
| 2027-02 前後 | Security+ 模擬考（W11–W12） | 確認考 701 還是 801 |
| 2027-03-08 | 滲透測試基礎第 1 週 | 滲透測試講義第 3–12 週（至少前幾週） |
| 2027-06-07 | OSCP+ 第 1 週 | OSCP+ 講義上網站；如要做互動課程要在這之前 |
| 約 2028 | CISSP | 已有講義 |

---

## 第 0 優先：維護（小、隨時可做）

- [ ] 修 `learning-game/src/push_gh.sh`、`deploy.sh`、`test3.js` 寫死的舊 session 路徑，改成用參數或相對路徑，讓新 thread 能直接跑。
- [ ] 把 `pentest-handouts/web/xml2html.py` 也放進 repo `pentest/src/`，讓轉檔工具跟著程式碼走。
- [x] repo `README.md` 加一行指向 HANDOFF.md、ROADMAP.md（2026-12-06）

## 第 1 優先：Security+ 上課期間支援（2026-12-07 起，持續 12 週）

- [ ] Shane 回報的錯字、題目錯誤、手機版面問題 → 改 `days/dayNN.js` 或 `base.html`，重建、測試、推上去。
- [ ] 問 Shane 三個未確認假設（每週時數、預算、職涯目標），回答後更新學習計畫文件和 HANDOFF 第 1 節。
- [ ] 約 2027-01 底：查 SY0-701 與 SY0-801 的最新狀況（考試日期、台灣考場、中文版），依 Shane 進度建議考哪一版。若改 801，列出 801 新增或改變的考點，評估要不要補課。

## 第 2 優先：滲透測試講義第 3–12 週（2027-03-08 前）

**一次寫一週**，照 [pentest-handouts/HANDOFF.md](/mnt/project-files/pentest-handouts/HANDOFF.md) 的格式與規則（概念層級、合法平台）。每寫完一週就轉成 html 推上 /pentest/，主頁講義區塊的「目前寫好第 X 週」也要改。

- [ ] 第 3 週 資訊蒐集與列舉
- [ ] 第 4 週 Web 漏洞（上）
- [ ] 第 5 週 Web 漏洞（下）
- [ ] 第 6 週 公開漏洞利用與 Metasploit
- [ ] 第 7 週 Linux 提權
- [ ] 第 8 週 Windows 提權
- [ ] 第 9 週 Active Directory 入門
- [ ] 第 10 週 密碼攻擊與橫向移動
- [ ] 第 11 週 HTB Easy 實戰（只寫進行方式，不寫機器解法）
- [ ] 第 12 週 Easy 與 Medium 混合（同上）

建議節奏：每週寫一篇，大約 2027-02 中完成，留時間給互動課程（如果要做）。

## 第 3 優先：OSCP+ 講義上網站

- [ ] 用 read_artifact 讀出 https://claude.ai/artifact/U5MMSs9Gb59vawcWovsM78 ，把原始檔存到 /mnt/project-files/oscp-handouts/（這樣以後才改得動）。
- [ ] 放到 repo `oscp/`（第一行加 doctype／viewport），主頁講義區塊加連結。

## 第 4 優先：其他階段的互動課程（先問 Shane）

Security+ 已證明「講義 → 互動課程」這條路可行。是否替後面階段也做，要先問 Shane，並問一下 Security+ 課程用起來的感想再決定。

- [ ] 問 Shane：滲透測試、OSCP+、CISSP 要不要做互動課程？優先哪一個？
- [ ] 如果要做，先決定架構（建議）：
  - 沿用 `base.html` 外殼與資料格式（KC／M／MN／CARDS／I／MC／DAYS），每個階段一個資料夾，例如 `pentest-learn/`、`oscp-learn/`、`cissp-learn/`。
  - localStorage 分開存（例如 `baobao-pentest-v1`），避免和 Security+ 的編號（K、M、d 編號）衝突；或改成帶前綴的編號（`P-K1`）。
  - `sync.js` 和主頁要能讀多個課程的進度：主頁路線、郵票、記憶卡信箱改成可切換課程。這是主頁的較大改動，先在設計文件寫好再做。
  - 實作部分（TryHackMe／HTB）互動課程只做概念題、辨識題、防禦題和「下一步該做什麼」的判斷題，不做攻擊指令填空。
- [ ] 滲透測試互動課程（若做，2027-03-08 前完成前幾週）
- [ ] OSCP+ 互動課程（若做，2027-06-07 前開始）
- [ ] CISSP 互動課程（若做，時間最寬裕，可放最後；CISSP 題目著重「經理人思維」情境題）

## 第 5 優先：可以考慮的改進（等 Shane 有需求再做）

- [ ] 學習計畫加上考試報名、費用、證照維持（CE 學分）提醒。
- [ ] Security+ 考後檢討：哪些重點的延遲測驗表現差，回頭修課程或補記憶卡。
- [ ] 主頁加「考試倒數」。

---

## 完成紀錄

| 日期 | 完成項目 |
|---|---|
| 2026-12-06 | 建立這份後續開發計畫 |
