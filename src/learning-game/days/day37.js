// ===== day 37：日誌與資料來源（第 8 週 Day 2）=====
Object.assign(KC,{K140:'日誌來源種類',K141:'作業系統日誌與事件 ID',K142:'NetFlow 與封包擷取',K143:'SCAP 與安全基準檢查',K144:'代理程式與 SNMP 告警'});
Object.assign(M,{
M150:['以為 NetFlow 看得到封包內容','流量紀錄應該什麼都有。','NetFlow 只記錄「誰跟誰、用什麼 port、傳了多少、什麼時間」這類中繼資料，沒有內容。要看實際傳了什麼，要用完整封包擷取（PCAP）。','NetFlow 是通話紀錄，PCAP 是錄音檔。'],
M151:['4624 和 4625 搞反','數字大的比較嚴重？','Windows 事件 ID 4624 是登入成功，4625 是登入失敗。短時間大量 4625 可能是暴力破解或密碼噴灑。','24 進得去，25 被擋下（尾數多 1 就失敗）。'],
M152:['以為郵件標頭屬於應用程式日誌','郵件是應用程式。','郵件標頭、檔案屬性、照片的拍攝資訊這類「描述資料的資料」叫 Metadata 中繼資料，可用來追查來源。','資料的身分證叫 metadata。'],
M153:['以為免代理（agentless）收集的資料一樣多','不用裝程式比較好。','Agent-based 在主機上裝代理程式，能收集更多、更即時的資料；Agentless 免安裝比較容易部署，但看到的資料比較少。','裝了住戶看得多，沒裝只能從門外看。'],
M154:['以為 SCAP 是一種掃描器','SCAP 聽起來像工具名稱。','SCAP 是一套「標準規範」，讓不同工具用同樣的格式描述弱點和設定檢查結果，方便自動化和比較；它本身不是某一款掃描軟體。','SCAP 是共同語言，不是某個人。']});
Object.assign(CARDS,{
K140:['日誌來源種類','<div class="scroll"><table class="res"><thead><tr><th>來源</th><th>看得到什麼</th><th>典型用途</th></tr></thead><tbody><tr><td>防火牆</td><td>允許／拒絕的連線、IP、port</td><td>找掃描、異常對外連線</td></tr><tr><td>應用程式</td><td>登入、錯誤、交易</td><td>找 SQL Injection、帳號濫用</td></tr><tr><td>端點</td><td>程序執行、檔案變更</td><td>找惡意程式</td></tr><tr><td>作業系統</td><td>登入成功或失敗</td><td>找暴力破解</td></tr><tr><td>IDS／IPS</td><td>觸發的特徵規則</td><td>已知攻擊</td></tr><tr><td>網路設備</td><td>交換器、路由器事件</td><td>設定變更</td></tr><tr><td><b>Metadata</b></td><td>郵件標頭、檔案屬性、手機資訊</td><td>追查來源</td></tr></tbody></table></div>','資料的身分證叫 metadata。'],
K141:['作業系統日誌與事件 ID','<ul><li><b>Windows</b>：事件檢視器 → 安全性記錄。<ul><li><b>4624</b>：登入成功</li><li><b>4625</b>：登入失敗</li></ul>短時間大量 4625 → 可能是暴力破解或密碼噴灑。</li><li><b>Linux</b>：登入相關紀錄在 <b>/var/log/auth.log</b>（有些版本是 /var/log/secure），失敗會出現「Failed password」。</li></ul>','24 進得去，25 被擋下。'],
K142:['NetFlow 與封包擷取','<div class="scroll"><table class="res"><thead><tr><th></th><th>NetFlow</th><th>PCAP 封包擷取</th></tr></thead><tbody><tr><td>內容</td><td>只有中繼資料：誰、對誰、port、量、時間</td><td>完整封包內容</td></tr><tr><td>空間</td><td>小</td><td>非常大</td></tr><tr><td>適合</td><td>看流量趨勢、異常大量外傳</td><td>鑑識、還原實際傳送的內容</td></tr><tr><td>工具</td><td>路由器、交換器匯出</td><td>Wireshark、tcpdump</td></tr></tbody></table></div>','NetFlow 是通話紀錄，PCAP 是錄音檔。'],
K143:['SCAP 與安全基準檢查','<ul><li><b>SCAP</b>：一套標準規範，讓弱點和設定檢查的結果有共同格式，方便自動化。</li><li><b>Benchmarks</b>：例如 CIS 基準，拿來檢查設定是否合規。</li><li>弱點掃描結果、防毒、DLP 的紀錄也都是監控的資料來源。</li></ul>','SCAP 是共同語言，不是某個人。'],
K144:['代理程式與 SNMP 告警','<ul><li><b>Agent-based</b>：主機上裝代理程式，資料多、即時。</li><li><b>Agentless</b>：不用安裝，部署容易，但資料較少。</li><li><b>SNMP trap</b>：網路設備發生事件時主動送出的告警。記得用 <b>SNMPv3</b>（有驗證和加密），v1／v2c 的 community string 是明文。</li></ul>','裝了住戶看得多，沒裝只能從門外看；SNMP 要用 v3。']});
Object.assign(MN,{K140:'防火牆看連線，應用看交易，端點看程序；資料的身分證叫 metadata。',K141:'24 進得去，25 被擋下；Linux 看 auth.log。',K142:'NetFlow 是通話紀錄，PCAP 是錄音檔。',K143:'SCAP 是共同語言，CIS 是檢查清單。',K144:'裝了住戶看得多，沒裝只能從門外看；SNMP 要用 v3。'});
Object.assign(I,{
d37p1:C('Windows 事件 ID 4625 代表？','K141',[['登入失敗',1],['登入成功',0,'M151'],['帳號建立',0],['日誌被清除',0]]),
d37p2:C('只記錄誰跟誰連線、傳了多少，不含內容的資料來源？','K142',[['NetFlow',1],['PCAP',0,'M150'],['FIM',0],['DLP',0]]),
d37p3:C('郵件標頭屬於哪一類資料？','K140',[['Metadata 中繼資料',1],['應用程式日誌',0,'M152'],['防火牆日誌',0],['PCAP',0]]),
d37p4:C('網路設備主動送出事件告警，建議用哪一版 SNMP？','K144',[['SNMPv3',1],['SNMPv1',0],['SNMPv2c',0],['都一樣',0]]),
r37k135:C('複習：把不同來源事件串起來找攻擊是？','K135',[['Correlation',1],['Aggregation',0,'M146'],['Archiving',0],['Dashboard',0]],{explain:'把拼圖拼起來。'}),
r37k138:C('複習：告警太多讓人麻木叫？','K138',[['Alert fatigue',1],['Alert tuning',0,'M147'],['Triage',0],['Escalation',0]],{explain:'狼來了喊太多次。'}),
r37k139:C('複習：依劇本自動處理的是？','K139',[['SOAR',1],['SIEM',0,'M145'],['NetFlow',0],['IDS',0]],{explain:'SOAR 動手。'}),
d37k142o:{type:'seq',k:'K142',q:'排排看：從資料最少、最省空間，到資料最完整、最占空間，依序點出來。',steps:[['NetFlow','只有連線中繼資料'],['防火牆日誌','允許或拒絕的連線紀錄'],['PCAP','完整封包內容']],alt:'d37k142a',good:'正確：NetFlow 最省，PCAP 最完整。',bad:'記住：通話紀錄最省，錄音檔最完整。'},
d37k140a:C('想找出有人對網站做 SQL Injection，最直接看哪種日誌？','K140',[['應用程式日誌',1],['交換器日誌',0],['SNMP trap',0,'M154'],['NetFlow',0,'M150']],{alt:'d37k140b',explain:'應用看交易和錯誤。'}),
d37k140b:C('想追查一封釣魚信實際經過哪些郵件伺服器，看？','K140',[['郵件標頭（metadata）',1],['防火牆日誌',0],['Windows 4624',0,'M151'],['CIS 基準',0]],{explain:'資料的身分證。'}),
d37k141a:C('5 分鐘內出現 800 筆 4625，最可能是？','K141',[['暴力破解或密碼噴灑',1],['大家都順利登入',0,'M151'],['日誌被清除',0],['新帳號建立',0]],{alt:'d37k141b',explain:'25 被擋下，而且很多次。'}),
d37k141b:C('Linux 系統登入相關的紀錄通常在？','K141',[['/var/log/auth.log',1],['/etc/passwd',0],['/home',0],['/tmp',0]],{explain:'auth 就是驗證。'}),
d37k142a:C('想知道某台主機凌晨是否大量外傳資料，又不需要看內容，最省空間的是？','K142',[['NetFlow',1],['PCAP',0],['FIM',0],['應用程式日誌',0]],{alt:'d37k142b',explain:'看通話紀錄就夠。'}),
d37k142b:C('鑑識需要還原攻擊者實際傳出的檔案內容，用？','K142',[['完整封包擷取 PCAP',1],['NetFlow',0,'M150'],['SNMP trap',0],['Windows 4624',0]],{explain:'要聽內容就要錄音檔。'}),
d37k143a:C('SCAP 是什麼？','K143',[['讓弱點和設定檢查有共同格式的標準規範',1],['一款掃描軟體',0,'M154'],['一種防火牆',0],['一種加密演算法',0]],{alt:'d37k143b',explain:'共同語言。'}),
d37k143b:C('想檢查伺服器設定是否符合業界建議，最常拿哪個來比？','K143',[['CIS Benchmarks',1],['CVE 編號',0],['NetFlow',0,'M150'],['4625',0]],{explain:'CIS 是檢查清單。'}),
d37k144a:C('想從主機收集最即時、最完整的資料，選？','K144',[['Agent-based',1],['Agentless',0,'M153'],['SNMPv1',0],['NetFlow',0]],{alt:'d37k144b',explain:'住戶看得多。'}),
d37k144b:C('網管用 SNMPv2c 監控交換器，主要風險？','K144',[['Community string 以明文傳送，可能被竊聽冒用',1],['速度太慢',0],['不支援告警',0],['只能用在 Linux',0]],{explain:'要用 v3。'}),
d37c1:C('情境：SIEM 發現同一帳號 10 分鐘內有 200 次 4625，接著一次 4624。最該做的？','K141',[['視為可能被破解成功，立即調查並鎖定帳號',1],['登入成功就沒事了',0,'M151'],['忽略，這是正常現象',0],['只要改成 SNMPv3',0]]),
d37c2:C('情境：資安主管想長期保存全公司流量紀錄看趨勢，但儲存空間有限。選？','K142',[['NetFlow',1],['全部 PCAP',0],['只看 Windows 事件',0],['不保存',0]]),
d37c3:C('情境：分公司有 500 台舊設備，不能安裝任何軟體，但還是要監控。選？','K144',[['Agentless 收集',1],['Agent-based',0,'M153'],['不監控',0],['只靠 PCAP',0]]),
d37c4:C('情境：客戶收到冒充公司的信，想知道信真正從哪台伺服器寄出。先看？','K140',[['郵件標頭',1],['CVSS 分數',0],['CIS 基準',0,'M154'],['4624',0,'M151']]),
d37q1:C('Windows 登入成功事件 ID？','K141',[['4624',1],['4625',0,'M151'],['4720',0],['1102',0]]),
d37q2:C('還原實際傳送內容用？','K142',[['PCAP',1],['NetFlow',0,'M150'],['Syslog',0],['SNMP',0]]),
d37q3:C('弱點與設定檢查的標準規範？','K143',[['SCAP',1],['CVSS',0],['SIEM',0],['SOAR',0]]),
d37q4:C('檔案屬性、郵件標頭屬於？','K140',[['Metadata',1],['Application log',0,'M152'],['Firewall log',0],['PCAP',0]]),
d37q5:C('裝在主機上的收集程式？','K144',[['Agent',1],['Agentless',0,'M153'],['Trap',0],['Benchmark',0]]),
d37q6:C('只有連線中繼資料、不含內容？','K142',[['NetFlow',1],['PCAP',0,'M150'],['Full capture',0],['Wireshark 錄的檔',0]]),
d37x1:C('應用題：SIEM 發現一台伺服器凌晨 3 點對外傳了 8 GB 到陌生 IP。要確認傳了什麼，以及以後怎麼及早發現。最好的組合？','X',[['用 NetFlow 長期監控異常外傳量、設 SIEM 告警；需要鑑識內容時再用 PCAP',1],['只看 NetFlow 就能知道檔案內容',0,'M150'],['全公司 24 小時 PCAP 永久保存',0],['只看 Windows 4624',0,'M151']],{explain:'NetFlow 找異常，PCAP 看內容。'}),
d37x2:C('應用題：新任分析師要找出「誰在嘗試猜密碼」，該看哪些來源？','X',[['Windows 安全性記錄的 4625、Linux 的 auth.log、應用程式登入失敗紀錄，再交給 SIEM 關聯',1],['只看 4624',0,'M151'],['只看 NetFlow 內容',0,'M150'],['只看 SCAP 掃描器',0,'M154']],{explain:'找失敗登入，再把來源串起來。'})});
Object.assign(MC,{
e4625:{q:'Windows 登入失敗事件 ID？',a:'4625',opts:['4625','4624','4720','1102']},
netflow:{q:'只有連線中繼資料、無內容？',a:'NetFlow',opts:['NetFlow','PCAP','Syslog','FIM']},
pcap:{q:'完整封包內容？',a:'PCAP',opts:['PCAP','NetFlow','SNMP trap','SCAP']},
metad:{q:'郵件標頭屬於？',a:'Metadata',opts:['Metadata','Application log','Firewall log','Endpoint log']},
scap:{q:'讓檢查結果有共同格式的規範？',a:'SCAP',opts:['SCAP','CVSS','SIEM','CIS']},
authlog:{q:'Linux 登入紀錄檔？',a:'/var/log/auth.log',opts:['/var/log/auth.log','/etc/passwd','/etc/shadow','/tmp/log']}});
DAYS[37]={title:'第三十七堂課：日誌與資料來源',sub:'日誌與資料來源',wk:8,hero:'昨天認識了 SIEM，今天看它「吃」什麼：防火牆、伺服器、端點的各種日誌，還有流量紀錄和封包。考試和面試都很愛問 4624、4625，還有 NetFlow 和 PCAP 差在哪。',ks:['K140','K141','K142','K143','K144'],
PRE:['d37p1','d37p2','d37p3','d37p4'],REV:{base:['r37k135','r37k138','r37k139'],fix:{K135:'d36k135b',K136:'d36k136b',K137:'d36k137b',K138:'d36k138b',K139:'d36k139b'},cards:['siem','soar','corr','fatigue','playbk','ntpsync']},
LESSON:['@K140','d37k140a','d37k140b','@K141','d37k141a','d37k141b','@K142','d37k142o','d37k142a','d37k142b','@K143','d37k143a','d37k143b','@K144','d37k144a','d37k144b'],
MIX:['d37c1','d37c2','d37c3','d37c4'],
POST:['d37q1','d37q2','d37q3','d37q4','d37q5','d37q6','d37x1','d37x2'],next:'DLP、過濾與郵件安全',nextKs:['K141','K142','K144']};
