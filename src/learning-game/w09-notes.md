# W09 事件應變與鑑識（第 41–45 堂）
- 41 事件應變七步驟：Preparation、Detection、Analysis、Containment（先圍堵再清除，拔網線/隔離 VLAN/停用帳號）、Eradication（移除惡意程式、後門帳號、關弱點）、Recovery（乾淨備份還原、持續監控）、Lessons learned（1–2 週內）。口訣「準偵分、圍根復、學」。CSIRT 成員含法務、公關、HR；通報時限（個資法、資通安全管理法）。勒索先拔網線不重灌。
- 42 演練、獵捕、RCA：tabletop（最低成本）、simulation（釣魚演練）、全面演練；threat hunting 主動假設已入侵；root cause analysis 五個為什麼（根因不只一個）；Cyber Kill Chain 偵察→武器化→傳遞→利用→安裝→C2→達成目標；MITRE ATT&CK；Diamond Model 攻擊者/能力/基礎設施/受害者。
- 43 數位鑑識：legal hold、chain of custody、acquisition bit-by-bit image + write blocker、hashing 前後、preservation、e-discovery、reporting；order of volatility：CPU 暫存器快取 → RAM/路由表/ARP/程序表 → swap/暫存 → 硬碟 → 遠端日誌 → 備份封存；不要先關機。
- 44 從日誌找攻擊（概念判讀，不教操作）：暴力破解 vs 密碼噴灑、SQLi（UNION SELECT）、目錄穿越（../）、port scan、beaconing C2、DNS tunneling 長子網域、impossible travel、事件 1102 日誌清除、權限提升（加入 Domain Admins）、勒索 .locked；分析步驟 時間→來源目的→動作→重複模式→對照特徵；SSH 暴力破解對策、儲存型 XSS 對策、大量外傳先圍堵。
- 45 總複習：Domain 4 小測 15 題答案 Rescanning; CYOD; FIDO2; ABAC; Degaussing; SOAR; DKIM; NAC; Containment; Threat hunting; Chain of custody; 記憶體; Beaconing; Legal hold; Lessons learned。Lab 勒索事件七步驟紀錄 → 排序/配對題。
