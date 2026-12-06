# 資安證照考取：整個專案的交接文件

> **更新規則（Shane 2026-12-05 要求「每次都更新」）**
> 1. 開工前先讀這份文件和 [ROADMAP.md](/mnt/project-files/ROADMAP.md)（後續開發計畫）。
> 2. 做完任何一件工作（新課程、新講義、修 bug、改計畫、Shane 回答了問題），結束前都要更新：第 4 節「現況」相關那一行、ROADMAP 的勾選、最下面「更新紀錄」加一行。
> 3. 改之前重新讀一次檔案（其他 thread 也會寫，最後寫入的會蓋掉前面的）。
> 4. 有推東西到 repo 時，把這兩份也複製到 repo 根目錄一起推（repo 裡的是副本，**以專案資料夾這份為準**）。

最後更新：2026-12-06

---

## 1. 學習者：Shane

- 住台灣，用**繁體中文**溝通，時區台北（UTC+8）。
- **網路／IT 完全零基礎**（2026-12-04 確認）：先比喻、再術語，術語附英文；不要假設懂 OSI、子網路。
- **手機＋電腦都用**：互動內容要能在手機直式操作（用點的，不能只能拖拉），也要測桌機。
- **不用 Anki**（2026-12-04 決定）：不要推薦 Anki。背誦與間隔複習全部交給課程網站內建的「記憶卡」（1/3/7/14/30 天）。講義裡要提到背誦時說「學習網站記憶卡」。
- **超愛口訣**：每個重點都配口訣，最好中文口訣＋英文標準口訣（例：OSI = Please Do Not Throw Sausage Pizza Away）。答錯時再重複口訣；讓 Shane 寫自己的口訣，並優先顯示。
- **風格**：米色主題、8-bit 吉祥物「包包」（小信封／封包，開心／平靜／難過三種表情）。
- **用語**：要像上課、口語自然。不要生硬的 AI 用語（值班、工單、結案），也不要遊戲用語（關卡、混戰、挑戰）。
  課程流程固定叫：課前小測 → 上課（重點卡）→ 綜合練習 → 隨堂測驗 → 課後回顧；信心按鈕：穩了／應該是／用猜的。
- 所有重點都做成互動練習，不留「只看講義」的對照組；成效用延遲測驗門檻判斷。

### 還沒確認的假設（Shane 回答後要改學習計畫文件並更新這裡）
| 項目 | 目前假設 |
|---|---|
| 每週讀書時數 | 約 10 小時 |
| 預算 | 18 個月約 NT$100,000 |
| 目標 | 求職／轉職到資安 |

---

## 2. 證照路線與時間

| 階段 | 時間 | 備註 |
|---|---|---|
| 1. CompTIA Security+（SY0-701） | 2026-12-07 起 12 週，預計 2027-03 考 | 701 英文版 2027-06-11 退場；SY0-801 已於 2026-11-17 推出。進度延後就要改考 801 |
| 2. 滲透測試基礎 | 2027-03-08 起 12 週 | CEH 可選，第 12 週決定 |
| 3. OSCP+ | 2027-06-07 起 24 週，預計 2027-12 考 | 模擬考在第 17/19/20/23 週 |
| 4. CISSP | 約 2028 以後 | 需約 4–5 年工作經驗，講義不排日期 |

---

## 3. 所有成品與連結

### 計畫與設計（Claude Doc／artifact）
| 成品 | 連結 |
|---|---|
| 學習計畫 | https://claude.ai/artifact/QvHsNhzBjmfzEZKxmbz82h |
| 每週講義大綱（四個階段每週目標／概念／實作／自我檢查） | https://claude.ai/artifact/KfLNCL94oEF78CMwh5vUYE |
| 互動學習系統設計文件 | https://claude.ai/artifact/NH3HnLMgGu4aRbLfimfak1 |

### 講義
| 成品 | 文件 | 網站 | 原始檔 |
|---|---|---|---|
| Security+ 每日講義（60 篇） | https://claude.ai/artifact/5gbq7HWroEhno64scBEJxL （doc id 25ec06ad-6f1d-4520-906d-79237462a475，各週 node id 用 Claude_Docs read 列出） | 沒上網站（內容已做成互動課程） | Claude Doc 本身 |
| 滲透測試基礎（每週一個分頁，第 1–2 週） | https://claude.ai/artifact/YPiMJv8woKRhcgbVqc4yMh | https://buzzzzzboy.github.io/baobao-study/pentest/ | Claude Doc → repo `pentest/src/wNN.html`；子交接文件 [pentest-handouts/HANDOFF.md](/mnt/project-files/pentest-handouts/HANDOFF.md) |
| OSCP+（互動頁，24 週） | https://claude.ai/artifact/U5MMSs9Gb59vawcWovsM78 | 還沒上網站 | 只有 artifact，專案資料夾沒有原始檔 |
| CISSP（互動頁，16 週 × 6 天） | https://claude.ai/artifact/JEAerniVdhtCxqDet5hYaZ | https://buzzzzzboy.github.io/baobao-study/cissp/ | /mnt/project-files/cissp-handouts/ ＝ repo `cissp/` |

### 課程網站（GitHub Pages）
| 成品 | 連結 |
|---|---|
| 進度主頁「包包的學習旅程」 | https://buzzzzzboy.github.io/baobao-study/ |
| Security+ 互動課程（60 堂） | https://buzzzzzboy.github.io/baobao-study/learn/ |
| Repo | https://github.com/buzzzzzboy/baobao-study （public，Pages 從 main 根目錄，有 `.nojekyll`） |
| 進度主頁預覽 artifact | https://claude.ai/artifact/J4M6qjq3FeQ3fBTopXW3a1 |
| 第 1 天舊版 artifact（已被網站取代，不用再更新） | https://claude.ai/artifact/L6qh2o7ccjE2v3ADRVrySP |

---

## 4. 各條工作線現況

| 工作線 | 狀態 | 下一步（詳見 ROADMAP） |
|---|---|---|
| 學習計畫／週大綱 | 完成（含未確認假設） | Shane 回答時數、預算、目標後調整 |
| Security+ 每日講義 | 完成 60 篇 | — |
| **Security+ 互動課程** | **完成 60 堂並上線**；每個重點卡都有「生活裡看得到」生活例子（K1–K239）（W01–W12，含 W11 模擬考、W12 PBQ 與考前一週）；重點 K1–K239、迷思 M1–M249；自動排程已停 | Shane 2026-12-07 開始上課，收回饋修正 |
| 進度主頁＋雲端同步 | 完成；真實進度、涵蓋 60 堂；有「講義」區塊連到 learn/、pentest/、cissp/ | 新增課程或講義時加連結 |
| 滲透測試講義 | 第 1–2 週完成，已上 /pentest/ | 第 3–12 週，**一次寫一週**，2027-03-08 前完成 |
| OSCP+ 講義 | 24 週 artifact 完成 | 搬上網站 /oscp/ |
| CISSP 講義 | 16 週完成，已上 /cissp/ | — |
| 滲透測試／OSCP+／CISSP **互動課程** | 尚未開始，也還沒問 Shane 要不要做 | 先問 Shane |

---

## 5. 架構與檔案位置

### Repo `buzzzzzboy/baobao-study`（main 分支 = 網站）
```
index.html            進度主頁（讀 localStorage，不要隨便改）
sync.js               雲端同步 BaoSync（不要隨便改）
README.md
.nojekyll
learn/index.html      Security+ 互動課程（建置產物，不要手改）
pentest/index.html    滲透測試講義（pentest/src/build.py 產生）
pentest/src/          build.py、w01.html、w02.html …
cissp/                index.html ＋ data/w01–w16.js、guide.js
src/learning-game/    Security+ 課程原始碼備份（base.html、build.py、test3.js、days/、wNN-notes.md）
HANDOFF.md, ROADMAP.md  本文件的副本
```

### 專案資料夾 /mnt/project-files/（所有 thread 共用，以這裡為準）
```
HANDOFF.md, ROADMAP.md       本文件、後續開發計畫
learning-game/src/           Security+ 課程原始碼（主要工作版本）
  base.html                  app 外殼：樣式、包包、課程表、記憶卡、各階段流程
  days/day03–day60.js        每堂內容（第 1–2 堂寫在 base.html 裡）
  build.py                   合成單一 html；T 表 = 每堂標題，SOON = 準備中清單
  test3.js                   Playwright 自動走完每堂（桌機＋手機）
  w02–w12-notes.md           每週內容筆記，寫新課前先讀
  deploy.sh, push_gh.sh      舊 session 腳本，寫死舊 /tmp 路徑，不能直接跑
learning-game/network-desk-day1.html  最後一次建置產物
progress-site/               主頁 index.html、sync.js、learn-header.txt
cissp-handouts/              CISSP 講義原始檔
pentest-handouts/            子交接文件、web/build.py、web/xml2html.py（Claude Doc XML → html）
```

### Security+ 課程的資料格式（新增一堂課照這個寫）
每個 `days/dayNN.js` 都用 `Object.assign` 往全域物件加資料：
- `KC`：重點（knowledge component），`K77:'IaaS、PaaS、SaaS'`。編號接續，下一個是 **K240**。
- `M`：常見迷思，`M88:[錯誤想法, 為什麼會這樣想, 正確說法, 一句話記法]`。下一個是 **M250**。
- `MN`：每個重點的口訣，`K77:'材料、外帶、內用：IaaS 自己烤，SaaS 坐著吃。'`
- `CARDS`：重點卡，`K77:[標題, HTML 內容, 補充]`。
- `LIFE`：每個重點的「生活裡看得到」例子，`K77:'用吃披薩來想…'`（2026-12-06 Shane 要求，顯示在重點卡講解下方、口訣上方；K1–K10 在 base.html，其餘寫在各 dayNN.js 最後）。新增重點時一定要一起寫。
- `I`：題目，`d21p1:C(題幹, 'K78', [[選項,1],[選項,0,'M89'],…])`（1 = 正解；錯誤選項可綁迷思）。
- `MC`：記憶卡，`iaas:{q, a, opts}`。
- `DAYS[NN]={title, sub, wk, hero, ks:[…], PRE:[課前小測], REV:{base, fix, cards}, LESSON:['@K77', 題…], MIX:[綜合練習], …}`。
- 新增後在 `build.py` 的 `T` 表加標題。
- 進度存在 localStorage `baobao-course-v1`（`mc` = 記憶卡排程、`log` = 作答紀錄）。

---

## 6. 建置與部署流程

### Security+ 互動課程
1. 把 /mnt/project-files/learning-game/src/ 複製到自己的工作目錄，`mkdir day1`，執行 `python3 build.py`，產出 `day1/network-desk-day1.html`。
2. 檢查：改 `test3.js` 開頭的 `URL`、`SP` 為自己的路徑，`node test3.js`（`FROM=NN` 只測第 NN 堂以後）。要看到每堂都走完、沒有 `stuck`、沒有 pageerror、手機 `scrollW` 不超過 390。
3. clone repo，開新分支（或依 session 規定的分支）。
4. `learn/index.html` = /mnt/project-files/progress-site/learn-header.txt 的第一行 ＋ 建置出的 html。
5. 原始檔同步到 repo `src/learning-game/`，也複製回 /mnt/project-files/learning-game/src/。
6. 開 PR → Shane 合併後 GitHub Pages 自動更新（約 1 分鐘）。

### 滲透測試講義
寫完新的一週（Claude Doc 新分頁）→ Claude_Docs read 該分頁存成 XML → `python3 /mnt/project-files/pentest-handouts/web/xml2html.py 檔.xml > wNN.html` → 放進 repo `pentest/src/` → `python3 pentest/src/build.py` → 推上去。細節見子交接文件。

### CISSP 講義
改 /mnt/project-files/cissp-handouts/data/ → 整個資料夾複製到 repo `cissp/`（`index.html` 第一行保留 doctype／viewport）→ 推上去；artifact 也要帶全部檔案重新發佈到同一網址。

### 共通規則
- 主頁和所有課程必須在同一個網域（github.io），localStorage 才共用，進度才會顯示。
- 推到 Pages 的 html 要自己加 `<!doctype html><meta charset=utf-8><meta name=viewport ...>`（artifact 會自動包，Pages 不會）。
- 新的互動課程頁第一行也要載入 `../sync.js`，雲端同步才會涵蓋。
- 不要動 `sync.js`、根目錄 `index.html`、`README.md`，除非這次工作就是改它們。
- 雲端同步：進度存在 Shane 自己 GitHub 的私人 gist（`baobao-progress.json`），密鑰 = 只有 `gist` 權限的 classic token，存在各裝置 localStorage `baobao-sync-token`。合併規則：每堂取進度較後面的、記憶卡取較晚的到期日、口訣取聯集。進度碼（`BAO1:`＋base64）是備用。
- 雲端 session 不能建 repo、不能呼叫 Pages API；需要時請 Shane 自己在 GitHub 設定。

---

## 7. 內容寫作規則（所有講義與課程共用）

- 繁體中文、零基礎友善：先比喻再術語，術語附英文。
- 每個概念都要附一個 Shane 日常生活看得到的應用場景（手機、LINE、網購、網銀、家用 Wi-Fi、公司門禁等）。
- 每個概念配口訣；每週結尾有口訣總整理。
- 口吻像上課、輕鬆口語；避開第 1 節列的用語。
- 題目解析要講「為什麼對」也要講「每個錯選項為什麼錯」。
- 滲透測試／OSCP 相關：只用合法平台（TryHackMe、HackTheBox、OverTheWire、PortSwigger Academy、自己的 VM），保持概念層級（原理、怎麼辨識、怎麼防禦、平台房間名稱），不寫針對真實目標的逐步攻擊、不附完整 exploit／payload，提示只給方向。一次寫 12 週曾被安全檢查擋下，所以**一次一週**。
- 題目裡講 SQLi 等攻擊時用文字描述，不印 payload。

---

## 8. 更新紀錄（新的寫在最下面）

| 日期 | 做了什麼 |
|---|---|
| 2026-12-04 | 建立學習計畫、週大綱、Security+／OSCP+／CISSP 每日講義；確認 Shane 零基礎、手機＋電腦、不用 Anki、愛口訣、米色＋包包風格 |
| 2026-12-04 | 互動學習系統設計文件；第 1–3 堂互動課；建立 repo buzzzzzboy/baobao-study、進度主頁、雲端同步（gist 密鑰） |
| 2026-12-05 | Security+ 互動課程第 4–20 堂（W01–W04）完成並上線 |
| 2026-12-05 | Security+ 互動課程第 21–60 堂（W05–W12）完成並上線；排程停止 |
| 2026-12-05 | 進度主頁拿掉示範資料，改顯示真實進度，涵蓋 60 堂 |
| 2026-12-05 | 滲透測試講義第 1–2 週完成；建立 pentest-handouts/HANDOFF.md |
| 2026-12-05 | 建立這份整個專案的交接文件，並在專案記憶加上「每次做完都要更新」的規則 |
| 2026-12-06 | CISSP 與滲透測試講義放上網站（/cissp/、/pentest/），主頁加講義區塊，課程原始碼備份到 repo src/learning-game/；PR https://github.com/buzzzzzboy/baobao-study/pull/1 已合併上線 |
| 2026-12-06 | 交接文件改寫成完整版（架構、資料格式、建置部署、寫作規則），新增 ROADMAP.md 後續開發計畫，兩份都放進 repo（PR https://github.com/buzzzzzboy/baobao-study/pull/2 已合併） |
| 2026-12-06 | Security+ 互動課程 60 堂全部重點卡加上「生活裡看得到」生活例子（新增 LIFE 資料），PR 待合併 |
