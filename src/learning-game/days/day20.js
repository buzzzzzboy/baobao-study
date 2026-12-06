// ===== day 20：第 4 週總複習 =====
Object.assign(KC,{K76:'跡象→攻擊→解藥'});
Object.assign(M,{
M87:['看到攻擊就選「最強」的設備','買越貴的東西越安全。','考題問「哪個措施最能解決」時，要找「專門對這個攻擊」的解藥，例如 SQLi 對參數化查詢、SSL stripping 對 HSTS、彩虹表對加鹽。萬用答案（多買防火牆）通常不是最佳解。','一把鑰匙開一把鎖。']});
Object.assign(CARDS,{
K76:['看到跡象 → 說出攻擊 → 選出解藥','這週考題幾乎都是這三步。整理成一張表：<div class="scroll"><table class="res"><thead><tr><th>看到什麼</th><th>是什麼攻擊</th><th>解藥</th></tr></thead><tbody><tr><td>輸入裡有 <code>\' OR 1=1</code></td><td>SQL Injection</td><td>參數化查詢</td></tr><tr><td>輸入裡有 <code>&lt;script&gt;</code></td><td>XSS</td><td>輸出編碼、CSP</td></tr><tr><td>使用者「被」轉帳</td><td>CSRF</td><td>Anti-CSRF token</td></tr><tr><td><code>../../</code></td><td>目錄穿越</td><td>輸入驗證、限制路徑</td></tr><tr><td>https 變 http</td><td>SSL stripping</td><td>HSTS</td></tr><tr><td>同 IP 的 MAC 變了</td><td>ARP poisoning</td><td>DAI</td></tr><tr><td>很多帳號各錯一次</td><td>Password spraying</td><td>MFA、禁常見密碼</td></tr><tr><td>hash 被偷</td><td>離線破解</td><td>加鹽、慢 hash、改密碼</td></tr><tr><td>同名 Wi-Fi 訊號特強</td><td>Evil twin</td><td>VPN、WPA3 企業版驗證</td></tr><tr><td>5 分鐘台北→德國</td><td>帳號被盜</td><td>停用帳號、MFA</td></tr><tr><td>勒索在網路裡擴散</td><td>橫向移動</td><td>隔離那台、分段</td></tr></tbody></table></div>','考試問「最能」時，選專門對症的解藥，不選萬用答案。']});
Object.assign(MN,{K76:'先看跡象，再叫名字，最後配專屬解藥；一把鑰匙開一把鎖。'});
Object.assign(I,{
d20p1:C('暖身：網址參數出現 ../../，是？','K59',[['Directory traversal',1],['SQL Injection',0,'M70'],['XSS',0,'M67'],['CSRF',0]]),
d20p2:C('暖身：DAI 用來防？','K62',[['ARP poisoning',1],['SSL stripping',0],['DNS tunneling',0],['XSS',0]]),
d20p3:C('暖身：帳號鎖定對哪種攻擊沒用？','K68',[['離線破解',1],['Brute force',0,'M79'],['線上字典攻擊',0],['都有用',0,'M79']]),
d20p4:C('暖身：同一帳號同時在兩地使用？','K74',[['Concurrent session usage',1],['Impossible travel',0,'M84'],['Account lockout',0],['Blocked content',0]]),
r20k71:C('複習：限制勒索軟體擴散最有效？','K71',[['分段',1],['加密',0,'M83'],['監控',0],['修補',0]],{explain:'蓋隔間。'}),
r20k73:C('複習：防員工執行未核准程式？','K73',[['Application allow list',1],['加密',0,'M83'],['除役',0],['Monitoring',0]],{explain:'只放熟人進來。'}),
r20k75:C('複習：日誌半夜出現缺口，最可能？','K75',[['攻擊者清痕跡',1],['正常輪替',0,'M86'],['系統休息',0,'M86'],['硬碟太大',0]],{explain:'該有的時候沒有。'}),
d20k76a:C('日誌出現大量 UNION SELECT，最「專門」的解藥？','K76',[['參數化查詢',1],['多買一台防火牆',0,'M87'],['HSTS',0],['加鹽',0]],{alt:'d20k76b',explain:'一把鑰匙開一把鎖。'}),
d20k76b:C('使用者回報網址從 https 被降成 http，最「專門」的解藥？','K76',[['HSTS',1],['換新電腦',0,'M87'],['參數化查詢',0],['DAI',0]],{explain:'只准 HTTPS。'}),
d20k76c:C('資料庫 hash 被偷走，最「專門」的處理？','K76',[['加鹽慢 hash 並強制改密碼',1],['把帳號鎖定改成 3 次',0,'M79'],['買更貴的防毒',0,'M87'],['CDN',0]],{explain:'離線攻擊只能讓 hash 難算，再讓偷走的失效。'}),
d20m1:C('XSS 主要的減輕方式？','K57',[['輸出編碼與 CSP',1],['Anti-CSRF token',0,'M67'],['ASLR',0,'M69'],['加鹽',0]]),
d20m2:C('讓記憶體位址隨機的是？','K58',[['ASLR',1],['DEP',0],['CSP',0],['HSTS',0]]),
d20m3:C('防重送攻擊？','K60',[['Nonce 與時間戳記',1],['參數化查詢',0],['ASLR',0,'M69'],['DAI',0]]),
d20m4:C('偽造受害者 IP 讓 DNS 伺服器回大封包給他？','K61',[['放大型 DDoS',1],['DNS tunneling',0],['ARP poisoning',0],['Replay',0,'M71']]),
d20m5:C('直接用 hash 登入？','K64',[['Pass-the-hash',1],['Rainbow table',0,'M75'],['Spraying',0,'M77'],['Brute force',0]]),
d20m6:C('偷藍牙資料？','K65',[['Bluesnarfing',1],['Bluejacking',0,'M74'],['Evil twin',0,'M73'],['Rogue AP',0,'M73']]),
d20m7:C('拿別家外洩帳密來試？','K67',[['Credential stuffing',1],['Brute force',0,'M78'],['Dictionary',0],['Replay',0]]),
d20m8:C('雲端儲存桶設成公開？','K69',[['Misconfiguration',1],['Zero-day',0,'M80'],['VM escape',0],['EOL',0]]),
d20m9:C('關掉不用的 port、改預設密碼？','K72',[['Hardening',1],['Isolation',0,'M82'],['Decommissioning',0],['Monitoring',0]]),
d20m10:C('已中毒的那台主機先？','K71',[['隔離',1],['分段',0,'M82'],['加密',0,'M83'],['除役',0]]),
d20q1:C('確保資料未被竄改屬於？','K20',[['完整性',1],['機密性',0,'M26'],['可用性',0,'M25'],['授權',0]]),
d20q2:C('補償性控制的例子？','K25',[['無法修補就隔離網段',1],['防火牆',0,'M33'],['備份',0,'M33'],['警衛',0,'M32']]),
d20q3:C('零信任中負責決策的元件？','K26',[['Policy Engine',1],['PEP',0,'M35'],['資料平面',0],['VPN',0,'M34']]),
d20q4:C('數位簽章能提供？','K32',[['不可否認性',1],['機密性',0,'M29'],['可用性',0],['匿名性',0]]),
d20q5:C('速度最快、適合大量資料的加密？','K29',[['AES',1],['RSA',0,'M38'],['ECC',0,'M38'],['SHA-256',0,'M36']]),
d20q6:C('憑證被撤銷的清單叫？','K34',[['CRL',1],['CSR',0,'M42'],['OCSP',0,'M42'],['SAN',0,'M43']]),
d20q7:C('新增假帳號，一被使用就告警？','K27',[['Honeytoken',1],['Honeypot',0],['Honeynet',0],['Sandbox',0]]),
d20q8:C('以理念為動機的攻擊者？','K38',[['Hacktivist',1],['Organized crime',0,'M46'],['Shadow IT',0,'M47'],['Nation-state',0,'M48']]),
d20q9:C('簡訊釣魚叫？','K45',[['Smishing',1],['Vishing',0,'M57'],['Whaling',0,'M56'],['Pharming',0]]),
d20q10:C('跟著員工進門禁叫？','K48',[['Tailgating',1],['Shoulder surfing',0],['Pretexting',0],['Dumpster diving',0]]),
d20q11:C('偽裝成正常軟體的惡意程式？','K50',[['Trojan',1],['Worm',0,'M62'],['Rootkit',0],['Logic bomb',0]]),
d20q12:C('日誌出現 \' OR 1=1 --？','K56',[['SQL Injection',1],['XSS',0,'M67'],['CSRF',0,'M67'],['Directory traversal',0,'M70']]),
d20q13:C('很多帳號各試一次相同密碼？','K66',[['Password spraying',1],['Brute force',0,'M77'],['Rainbow table',0],['Dictionary',0]]),
d20q14:C('防彩虹表？','K67',[['加鹽',1],['帳號鎖定',0,'M79'],['MFA',0],['HSTS',0]]),
d20q15:C('防 SSL stripping？','K63',[['HSTS',1],['DNSSEC',0,'M76'],['DAI',0],['WAF',0]]),
d20q16:C('假冒同名 Wi-Fi？','K65',[['Evil twin',1],['Rogue AP',0,'M73'],['Deauth',0],['Bluejacking',0,'M74']]),
d20q17:C('從 VM 逃到 Hypervisor？','K70',[['VM escape',1],['VM sprawl',0],['Side loading',0,'M81'],['Jailbreak',0,'M81']]),
d20q18:C('不從官方商店安裝 App？','K70',[['Side loading',1],['Rooting',0,'M81'],['Bloatware',0],['Sandboxing',0]]),
d20q19:C('最能限制攻擊擴散的架構措施？','K71',[['分段',1],['加密',0,'M83'],['監控',0],['修補',0]]),
d20q20:C('某帳號短時間內在兩個國家登入？','K74',[['Impossible travel',1],['Account lockout',0],['Missing logs',0,'M86'],['Resource consumption',0]]),
d20x1:C('應用題：一家網路書店一週內發生：①結帳頁被輸入 UNION SELECT ②會員回報帳戶被別人登入，帳密是別家外洩的 ③一台前台主機中了勒索並開始掃描其他主機。依序最對症的處理？','X',[['①參數化查詢 ②MFA 並要求不重複使用密碼 ③隔離那台主機並檢討網路分段',1],['①HSTS ②加鹽 ③加密硬碟',0,'M83'],['三件都多買防火牆',0,'M87'],['①CSP ②帳號鎖定 ③付贖金',0,'M78']],{explain:'每個跡象配專屬解藥。'}),
d20x2:C('應用題：主管問：「這個月學的東西，哪一句最能代表資安的思考方式？」最好的回答？','X',[['先認出威脅和跡象，再用分層的控制（預防、偵測、矯正）配合對症的解藥',1],['買最貴的設備就安全了',0,'M87'],['只要有防毒就好',0,'M80'],['只要員工訓練就好',0,'M59']],{explain:'認出來、分層防、對症下藥。'})});
Object.assign(MC,{
k76a:{q:'UNION SELECT 的解藥？',a:'參數化查詢',opts:['參數化查詢','HSTS','CSP','加鹽']},
k76b:{q:'https 被降成 http 的解藥？',a:'HSTS',opts:['HSTS','DAI','DNSSEC','CSP']},
k76c:{q:'同 IP 的 MAC 變了的解藥？',a:'DAI',opts:['DAI','HSTS','CDN','Nonce']}});
DAYS[20]={title:'第二十堂課：第 4 週總複習',sub:'第 4 週總複習',wk:4,hero:'第一個月的最後一堂課！這週看了好多攻擊，今天把它們整理成「看到什麼 → 是什麼 → 怎麼解」一張表。隨堂測驗是前兩個領域的 20 題小考，目標答對 16 題以上。',ks:['K56','K57','K63','K65','K66','K67','K70','K71','K74','K76'],
PRE:['d20p1','d20p2','d20p3','d20p4'],REV:{base:['r20k71','r20k73','r20k75'],fix:{K71:'d19k71b',K72:'d19k72b',K73:'d19k73b',K74:'d19k74b',K75:'d19k75b'},cards:['seg','iso','hard','allow','conc','ooc']},
LESSON:['@K76','d20k76a','d20k76b','d20k76c'],
MIX:['d20m1','d20m2','d20m3','d20m4','d20m5','d20m6','d20m7','d20m8','d20m9','d20m10'],
POST:['d20q1','d20q2','d20q3','d20q4','d20q5','d20q6','d20q7','d20q8','d20q9','d20q10','d20q11','d20q12','d20q13','d20q14','d20q15','d20q16','d20q17','d20q18','d20q19','d20q20','d20x1','d20x2'],next:'第 5 週：架構與雲端（第一個月完成！）',nextKs:['K56','K66','K74']};
Object.assign(LIFE,{
K76:'用醫生看病的方式想：先看症狀（跡象），判斷是什麼病（攻擊），再開藥（解藥）。收到「異常登入通知」是症狀，可能是撞庫，解藥是改密碼加開 MFA。'});
