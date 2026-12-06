# W08 監控與日誌（第 36–40 堂）
- 36 SIEM 與 SOAR：aggregation、correlation（VPN 國外登入+5 分鐘後存取薪資檔）、alerting/dashboard/report/archiving（保存期限依法規）、NTP 對時；triage、quarantine、alert tuning / alert fatigue；SOAR playbook/runbook；自動化好處（省時、一致）與風險（複雜、成本、單點故障、技術債）。口訣 SIEM 看到、SOAR 動手。
- 37 日誌與資料來源：firewall/application/endpoint/OS（4624 成功、4625 失敗、Linux /var/log/auth.log）/IDS/network/metadata（郵件標頭）；NetFlow 無內容 vs PCAP 完整；SCAP、CIS benchmark、agent vs agentless、SNMP trap（v3）。
- 38 DLP、過濾與郵件：DLP（端點/網路/雲端）、FIM 雜湊；web filter、reputation、DNS filter（所有裝置有效）；SPF 誰能寄（IP，TXT）、DKIM 簽章（DNS 放公鑰）、DMARC 失敗怎麼辦 none/quarantine/reject + 報告；email gateway。
- 39 防火牆規則、NAC、安全協定：由上往下第一條符合、implicit deny、具體規則放上面；NAC 健康檢查、隔離補救網段、dissolvable agent；UEBA、GPO、SELinux；替代表 Telnet→SSH、FTP→SFTP/FTPS 990、HTTP→HTTPS、LDAP→LDAPS 636、SNMPv1/2→v3、DNS→DNSSEC、POP3/IMAP→995/993、SMTP→465/587。
- 40 總複習：週測答案 Correlation；SOAR；NetFlow；4625；SPF；DMARC；DLP；FIM；Implicit deny；SNMPv3。Lab（TryHackMe、dig、看日誌）改成概念題（讀 SPF/DMARC TXT 紀錄、辨認 Failed password 與 4625）。
