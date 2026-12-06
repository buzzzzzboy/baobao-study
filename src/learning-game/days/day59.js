// ===== day 59：縮寫衝刺（第 12 週 Day 4）=====
Object.assign(KC,{K234:'縮寫：身分與存取',K235:'縮寫：憑證、硬體與郵件',K236:'縮寫：偵測與回應',K237:'縮寫：網路、雲端與裝置',K238:'縮寫：風險與合約'});
Object.assign(M,{
M244:['MAC 只記得一種意思','MAC 就是網卡位址。','Security+ 裡 MAC 有兩個常見意思：Media Access Control 網卡的實體位址，和 Mandatory Access Control 強制存取控制。看題目情境判斷：講網路卡、交換器是位址；講機密等級、標籤是存取控制。','講網卡是位址，講標籤是強制存取。'],
M245:['HSM 和 TPM 搞混','都是存金鑰的晶片。','TPM 是焊在主機板上的晶片，保護這一台電腦（例如 BitLocker、開機完整性）；HSM 是獨立的硬體設備或卡，專門為伺服器大量產生和保管金鑰，例如 CA 的私鑰。','TPM 顧一台電腦，HSM 顧整個機房的金鑰。'],
M246:['SIEM 和 SOAR 搞混','都是看告警的。','SIEM 收集、關聯日誌並產生告警；SOAR 依劇本自動執行回應動作，例如封鎖 IP、隔離主機。','SIEM 看，SOAR 動手。'],
M247:['CASB 和 SASE 搞混','都是雲端安全。','CASB 夾在使用者和雲端服務中間，看雲端怎麼被使用、抓影子 IT；SASE 是把網路（SD-WAN）和多種安全功能（包含 CASB、SWG、ZTNA）整合成雲端服務的架構。','CASB 是一個功能，SASE 是一整包。'],
M248:['MOU 和 MSA 搞混','都是 M 開頭的合約。','MOU 合作備忘錄通常沒有法律拘束力，只表達意向；MSA 主服務合約是有拘束力的長期合作總框架。','MOU 是握手，MSA 是大傘。']});
Object.assign(CARDS,{
K234:['縮寫：身分與存取','<div class="scroll"><table class="res"><thead><tr><th>縮寫</th><th>全名</th><th>一句話</th></tr></thead><tbody><tr><td>AAA</td><td>Authentication, Authorization, Accounting</td><td>驗證、授權、記錄</td></tr><tr><td>MFA</td><td>Multifactor Authentication</td><td>跨類別的多因素驗證</td></tr><tr><td>SAML</td><td>Security Assertion Markup Language</td><td>用 XML 的企業 SSO</td></tr><tr><td>PAM</td><td>Privileged Access Management</td><td>管特權帳號、借用和錄影</td></tr><tr><td>RBAC</td><td>Role-Based Access Control</td><td>依職務角色給權限</td></tr><tr><td>ABAC</td><td>Attribute-Based Access Control</td><td>依部門、時間、裝置等屬性判斷</td></tr><tr><td>DAC</td><td>Discretionary Access Control</td><td>擁有者自己決定</td></tr><tr><td>MAC</td><td>Mandatory Access Control</td><td>系統依標籤強制決定</td></tr></tbody></table></div>','AAA 三個 A；R 看角色，A 看屬性，D 主人說了算，M 制度說了算。'],
K235:['縮寫：憑證、硬體與郵件','<div class="scroll"><table class="res"><thead><tr><th>縮寫</th><th>全名</th><th>一句話</th></tr></thead><tbody><tr><td>CSR</td><td>Certificate Signing Request</td><td>向 CA 申請憑證的檔案</td></tr><tr><td>CRL</td><td>Certificate Revocation List</td><td>整份撤銷清單</td></tr><tr><td>OCSP</td><td>Online Certificate Status Protocol</td><td>即時查一張憑證</td></tr><tr><td>TPM</td><td>Trusted Platform Module</td><td>主機板上的安全晶片</td></tr><tr><td>HSM</td><td>Hardware Security Module</td><td>伺服器用的金鑰保管設備</td></tr><tr><td>SPF</td><td>Sender Policy Framework</td><td>哪些 IP 能代表網域寄信</td></tr><tr><td>DKIM</td><td>DomainKeys Identified Mail</td><td>郵件數位簽章</td></tr><tr><td>DMARC</td><td>Domain-based Message Authentication, Reporting and Conformance</td><td>SPF、DKIM 沒過要怎麼處理</td></tr></tbody></table></div>','CSR 申請、CRL 黑名單、OCSP 打電話；TPM 顧一台，HSM 顧機房；SPF 查誰能寄、DKIM 查簽名、DMARC 定規則。'],
K236:['縮寫：偵測與回應','<div class="scroll"><table class="res"><thead><tr><th>縮寫</th><th>全名</th><th>一句話</th></tr></thead><tbody><tr><td>SIEM</td><td>Security Information and Event Management</td><td>收日誌、關聯、告警</td></tr><tr><td>SOAR</td><td>Security Orchestration, Automation and Response</td><td>依劇本自動回應</td></tr><tr><td>EDR</td><td>Endpoint Detection and Response</td><td>端點看行為並回應</td></tr><tr><td>IPS</td><td>Intrusion Prevention System</td><td>串接並阻擋</td></tr><tr><td>FIM</td><td>File Integrity Monitoring</td><td>重要檔案被改就告警</td></tr><tr><td>APT</td><td>Advanced Persistent Threat</td><td>長期潛伏的高階攻擊者</td></tr><tr><td>CVE</td><td>Common Vulnerabilities and Exposures</td><td>弱點編號</td></tr><tr><td>CVSS</td><td>Common Vulnerability Scoring System</td><td>弱點嚴重度分數 0 到 10</td></tr></tbody></table></div>','SIEM 看、SOAR 動手；CVE 是編號、CVSS 是分數。'],
K237:['縮寫：網路、雲端與裝置','<div class="scroll"><table class="res"><thead><tr><th>縮寫</th><th>全名</th><th>一句話</th></tr></thead><tbody><tr><td>ACL</td><td>Access Control List</td><td>允許或拒絕的規則清單</td></tr><tr><td>NAC</td><td>Network Access Control</td><td>接網路前先檢查裝置</td></tr><tr><td>DLP</td><td>Data Loss Prevention</td><td>防止敏感資料外流</td></tr><tr><td>MDM</td><td>Mobile Device Management</td><td>集中管理手機平板</td></tr><tr><td>CASB</td><td>Cloud Access Security Broker</td><td>看雲端怎麼被用、抓影子 IT</td></tr><tr><td>SASE</td><td>Secure Access Service Edge</td><td>網路加安全一整包的雲端服務</td></tr></tbody></table></div>','NAC 守門口、DLP 守出口、MDM 管手機；CASB 是一個功能，SASE 是一整包。'],
K238:['縮寫：風險與合約','<div class="scroll"><table class="res"><thead><tr><th>縮寫</th><th>全名</th><th>一句話</th></tr></thead><tbody><tr><td>SLE</td><td>Single Loss Expectancy</td><td>單次損失 = AV × EF</td></tr><tr><td>ARO</td><td>Annualized Rate of Occurrence</td><td>每年發生幾次</td></tr><tr><td>ALE</td><td>Annualized Loss Expectancy</td><td>每年損失 = SLE × ARO</td></tr><tr><td>BIA</td><td>Business Impact Analysis</td><td>業務停擺的影響分析</td></tr><tr><td>RTO</td><td>Recovery Time Objective</td><td>多久要恢復</td></tr><tr><td>RPO</td><td>Recovery Point Objective</td><td>最多能掉多久資料</td></tr><tr><td>SLA</td><td>Service Level Agreement</td><td>服務水準承諾</td></tr><tr><td>MOU</td><td>Memorandum of Understanding</td><td>意向，通常無拘束力</td></tr><tr><td>MSA</td><td>Master Service Agreement</td><td>長期合作總框架</td></tr><tr><td>BPA</td><td>Business Partners Agreement</td><td>商業夥伴的責任與分潤</td></tr></tbody></table></div>','單次乘次數；RTO 多久修好，RPO 掉多少資料；MOU 握手、SLA 承諾、MSA 大傘。']});
Object.assign(MN,{K234:'AAA 三個 A；R 看角色，A 看屬性，D 主人說了算，M 制度說了算。',K235:'CSR 申請、CRL 黑名單、OCSP 打電話；TPM 顧一台，HSM 顧機房；SPF 查誰能寄、DKIM 查簽名、DMARC 定規則。',K236:'SIEM 看、SOAR 動手；CVE 是編號、CVSS 是分數。',K237:'NAC 守門口、DLP 守出口、MDM 管手機；CASB 是一個功能，SASE 是一整包。',K238:'單次乘次數；RTO 多久修好，RPO 掉多少資料；MOU 握手、SLA 承諾、MSA 大傘。'});
Object.assign(I,{
d59p1:C('PAM 是？','K234',[['特權存取管理',1],['可插拔驗證模組',0],['密碼管理員',0],['實體存取管理',0]]),
d59p2:C('焊在主機板上、保護這一台電腦的安全晶片？','K235',[['TPM',1],['HSM',0,'M245'],['CSR',0],['FIM',0]]),
d59p3:C('依劇本自動封鎖 IP、隔離主機的是？','K236',[['SOAR',1],['SIEM',0,'M246'],['CVE',0],['FIM',0]]),
d59p4:C('RPO 指的是？','K238',[['最多能掉多久資料',1],['多久要恢復',0,'M220'],['每年損失',0],['單次損失',0]]),
r59k229:C('複習：三輪作答第一輪遇到不確定的題目？','K229',[['先選再標記',1],['空著',0,'M239'],['想到出來為止',0],['跳過不標記',0]],{explain:'先選再標記。'}),
r59k232:C('複習：Security+ 有倒扣嗎？','K232',[['沒有，每題都要答',1],['有，不會就空著',0,'M241'],['PBQ 才有',0],['看考場',0]],{explain:'沒倒扣，猜也要猜。'}),
r59k233:C('複習：什麼時候預約考試？','K233',[['兩次模擬都 85% 以上',1],['一次 85% 就好',0,'M243'],['一次 70%',0],['隨時',0]],{explain:'兩次 85 才預約。'}),
d59k234a:C('MAC 在「依機密等級和許可等級決定存取」的情境中是指？','K234',[['Mandatory Access Control',1],['Media Access Control',0,'M244'],['Message Authentication Code',0],['Mobile Access Control',0]],{alt:'d59k234b',explain:'講標籤是強制存取。'}),
d59k234b:C('依「部門＝財務、時間＝上班、裝置＝公司筆電」綜合判斷存取，是？','K234',[['ABAC',1],['RBAC',0,'M140'],['DAC',0],['MAC',0,'M244']],{explain:'A 看屬性。'}),
d59k234c:C('AAA 中最後一個 A 是？','K234',[['Accounting 記錄',1],['Availability',0],['Authorization',0],['Audit',0]],{explain:'驗證、授權、記錄。'}),
d59k235a:C('CA 用來保管根私鑰的專用硬體？','K235',[['HSM',1],['TPM',0,'M245'],['CSR',0],['MDM',0]],{alt:'d59k235b',explain:'HSM 顧機房的金鑰。'}),
d59k235b:C('規定 SPF 和 DKIM 沒過時要隔離或拒收的是？','K235',[['DMARC',1],['DKIM',0],['SPF',0,'M156'],['OCSP',0]],{explain:'DMARC 定規則。'}),
d59k236a:C('弱點的「編號」和「分數」分別是？','K236',[['CVE 和 CVSS',1],['CVSS 和 CVE',0],['CRL 和 CSR',0],['SIEM 和 SOAR',0,'M246']],{alt:'d59k236b',explain:'CVE 是編號，CVSS 是分數。'}),
d59k236b:C('系統設定檔被改動就發出告警的工具？','K236',[['FIM',1],['DLP',0],['NAC',0],['SOAR',0,'M246']],{explain:'File Integrity Monitoring。'}),
d59k236c:C('國家支持、長期潛伏的高階攻擊者叫？','K236',[['APT',1],['EDR',0],['IPS',0],['CVE',0]],{explain:'Advanced Persistent Threat。'}),
d59k237a:C('要找出員工私自使用的雲端服務（影子 IT），用？','K237',[['CASB',1],['SASE',0,'M247'],['MDM',0],['ACL',0]],{alt:'d59k237b',explain:'CASB 抓影子 IT。'}),
d59k237b:C('把 SD-WAN 和多種安全功能整合成雲端服務的架構？','K237',[['SASE',1],['CASB',0,'M247'],['NAC',0],['DLP',0]],{explain:'SASE 是一整包。'}),
d59k238a:C('ALE 的全名？','K238',[['Annualized Loss Expectancy',1],['Annual Loss Estimate',0],['Average Loss Expectancy',0],['Asset Loss Evaluation',0]],{alt:'d59k238b',explain:'每年損失期望值。'}),
d59k238b:C('通常沒有法律拘束力的是？','K238',[['MOU',1],['MSA',0,'M248'],['SLA',0],['BPA',0]],{explain:'MOU 是握手。'}),
d59c1:C('情境：公司要讓筆電開機時驗證開機程式沒被竄改，並保護磁碟加密金鑰。用？','K235',[['TPM',1],['HSM',0,'M245'],['CASB',0],['SIEM',0]]),
d59c2:C('情境：SOC 想讓釣魚告警自動查信譽、封鎖寄件網域、建工單。用？','K236',[['SOAR',1],['SIEM',0,'M246'],['FIM',0],['CVSS',0]]),
d59c3:C('情境：分公司很多、員工常在外，公司想把網路連線和安全功能都改成雲端服務。用？','K237',[['SASE',1],['CASB',0,'M247'],['ACL',0],['MDM',0]]),
d59c4:C('情境：交換器設定中看到一串 00:1A:2B:3C:4D:5E。這是？','K234',[['Media Access Control 位址',1],['Mandatory Access Control 標籤',0,'M244'],['CVE 編號',0],['憑證序號',0]]),
d59q1:C('RBAC？','K234',[['依角色給權限',1],['依屬性',0,'M140'],['擁有者決定',0],['依標籤',0,'M244']]),
d59q2:C('OCSP？','K235',[['即時查一張憑證狀態',1],['整份撤銷清單',0,'M216'],['申請憑證',0],['郵件簽章',0]]),
d59q3:C('EDR？','K236',[['端點偵測與回應',1],['郵件閘道',0],['弱點分數',0],['網路存取控制',0]]),
d59q4:C('DLP？','K237',[['防止資料外流',1],['管理手機',0],['控制網路接入',0],['雲端存取代理',0,'M247']]),
d59q5:C('BIA？','K238',[['業務衝擊分析',1],['商業夥伴協議',0],['年度損失',0],['弱點分數',0]]),
d59q6:C('BPA？','K238',[['商業夥伴協議',1],['業務衝擊分析',0],['主服務合約',0,'M248'],['服務水準協議',0]]),
d59x1:C('應用題：下列哪組縮寫配對全部正確？','X',[['SIEM 收日誌告警、SOAR 自動回應、TPM 主機板晶片、HSM 金鑰設備',1],['SIEM 自動回應、SOAR 收日誌',0,'M246'],['TPM 保管 CA 根金鑰、HSM 焊在主機板',0,'M245'],['CASB 是網路加安全一整包',0,'M247']],{explain:'SIEM 看、SOAR 動手；TPM 顧一台、HSM 顧機房。'}),
d59x2:C('應用題：主管要你把「多久恢復、能掉多少資料、每年損失、服務承諾」對上縮寫。正確？','X',[['RTO、RPO、ALE、SLA',1],['RPO、RTO、ALE、SLA',0,'M220'],['RTO、RPO、SLE、MOU',0,'M248'],['RTO、RPO、ARO、MSA',0]],{explain:'RTO 多久修好，RPO 掉多少資料。'})});
Object.assign(MC,{
acpam:{q:'PAM？',a:'特權存取管理',opts:['特權存取管理','密碼管理員','實體存取管理','可插拔驗證']},
achsm:{q:'伺服器用的金鑰保管硬體？',a:'HSM',opts:['HSM','TPM','CSR','FIM']},
acsoar:{q:'依劇本自動回應？',a:'SOAR',opts:['SOAR','SIEM','EDR','FIM']},
accasb:{q:'抓影子 IT 的雲端代理？',a:'CASB',opts:['CASB','SASE','NAC','DLP']},
acbpa:{q:'BIA？',a:'業務衝擊分析',opts:['業務衝擊分析','商業夥伴協議','年度損失','服務水準']},
acfim:{q:'檔案被改就告警？',a:'FIM',opts:['FIM','DLP','IPS','MDM']}});
DAYS[59]={title:'第五十九堂課：縮寫衝刺',sub:'縮寫衝刺',wk:12,hero:'Security+ 的題目到處都是縮寫，看不懂縮寫就算會概念也答不出來。今天把 40 個最常考的縮寫分成五組：身分與存取、憑證硬體與郵件、偵測與回應、網路雲端與裝置、風險與合約。最容易搞混的幾對，包包特別幫你標出來。',ks:['K234','K235','K236','K237','K238'],
PRE:['d59p1','d59p2','d59p3','d59p4'],REV:{base:['r59k229','r59k232','r59k233'],fix:{K229:'d58k229b',K230:'d58k230b',K231:'d58k231b',K232:'d58k232b',K233:'d58k233b'},cards:['threepass','nochange','elimin','noblank','bookexam']},
LESSON:['@K234','d59k234a','d59k234b','d59k234c','@K235','d59k235a','d59k235b','@K236','d59k236a','d59k236b','d59k236c','@K237','d59k237a','d59k237b','@K238','d59k238a','d59k238b'],
MIX:['d59c1','d59c2','d59c3','d59c4'],
POST:['d59q1','d59q2','d59q3','d59q4','d59q5','d59q6','d59x1','d59x2'],next:'最終 30 題與考前一週',nextKs:['K235','K236','K238']};
Object.assign(LIFE,{
K234:'縮寫像通訊錄的暱稱：AAA 是進公司刷卡、確認權限、記錄進出；MFA 是密碼加手機驗證碼。',
K235:'網址列鎖頭背後的憑證、iPhone 的 Secure Enclave、Gmail 判斷信件真假的 SPF 和 DKIM，這些縮寫你其實每天都在用。',
K236:'SIEM 是大樓中控室，SOAR 是自動廣播系統，EDR 是電腦裡的保全，CVE 是漏洞的身分證字號。',
K237:'公司網路門口檢查（NAC）、出口檢查（DLP）、管手機（MDM）、看雲端怎麼被用（CASB）。',
K238:'RTO 是手機多久修好，RPO 是最多掉多少照片，SLA 是電信公司的服務承諾，MOU 是合作意向書。'});
