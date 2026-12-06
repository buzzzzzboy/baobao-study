// ===== day 17：網路與無線攻擊（第 4 週 Day 2）=====
Object.assign(KC,{K61:'DDoS 與放大攻擊',K62:'DNS 與 ARP 攻擊',K63:'中間人與 SSL stripping',K64:'憑證重用與惡意腳本',K65:'無線攻擊'});
Object.assign(M,{
M72:['以為放大攻擊是攻擊者自己發大量流量','DDoS 就是很多流量。','放大（反射）攻擊是偽造「受害者的 IP」向 DNS、NTP 伺服器發小請求，伺服器把大很多倍的回應送給受害者。攻擊者出小力，別人的伺服器幫他出大力。','小問題寄給別人，大答案寄到受害者家。'],
M73:['Evil twin 和 Rogue AP 搞混','兩個都是「不該存在的 AP」。','Evil twin 是攻擊者假冒合法 Wi-Fi 名稱騙人連；Rogue AP 是未經授權接進公司網路的 AP，常是員工私接，不一定惡意。','雙胞胎是冒名頂替，Rogue 是偷接的。'],
M74:['Bluejacking 和 Bluesnarfing 搞混','名字很像。','Bluejacking 只是亂送訊息（惡作劇）；Bluesnarfing 是偷資料（聯絡人、檔案）。','Snarf 是偷吃，會拿走東西。'],
M75:['以為 Pass-the-hash 要先破解密碼','拿到 hash 好像還要解開。','Pass-the-hash 直接拿 hash 去登入，不需要知道明文密碼。防法是 MFA、Kerberos、限制 NTLM。','拿鑰匙的影子也能開門。'],
M76:['以為 DNSSEC 會加密 DNS 查詢','名字裡有 SEC。','DNSSEC 是用數位簽章驗證 DNS 回應「沒被竄改」，防快取污染；它不負責保密。','DNSSEC 驗真假，不負責藏內容。']});
Object.assign(CARDS,{
K61:['DDoS 與放大攻擊','<ul><li><b>DDoS</b>：很多來源（常是 Botnet）同時灌爆目標。特徵：流量暴增、服務中斷。緩解：雲端清洗、<b>CDN</b>、速率限制。</li><li><b>Amplified / Reflected DDoS 放大反射</b>：偽造受害者 IP，向 DNS 或 NTP 伺服器發小請求，換來大很多倍的回應全部湧向受害者。特徵：收到大量自己沒問過的 DNS／NTP 回應。緩解：關閉開放解析器、<b>BCP38</b>（ISP 過濾偽造來源 IP）。</li></ul>','放大攻擊：小問題寄出去，大答案寄到受害者家。'],
K62:['DNS 與 ARP 攻擊','<ul><li><b>DNS cache poisoning 快取污染</b>：讓 DNS 記錯答案，把人導到假網站。</li><li><b>Domain hijacking 網域劫持</b>：搶走網域的註冊控制權。</li><li><b>DNS tunneling</b>：把資料藏在 DNS 查詢裡偷偷外傳或當 C2 通道。特徵：大量奇怪的長子網域查詢。</li><li><b>ARP poisoning</b>：冒充閘道的 MAC。特徵：同一個 IP 對應的 MAC 變了。緩解：<b>DAI</b>（動態 ARP 檢查）、靜態 ARP。</li></ul>','DNS 防護：<b>DNSSEC</b>（驗證回應沒被竄改）加上監控 DNS 流量。'],
K63:['中間人與 SSL stripping','<ul><li><b>On-path 攻擊</b>（舊稱中間人 MitM）：攻擊者夾在兩端中間竊聽或竄改。特徵：憑證警告、ARP 異常。緩解：全程加密（TLS）並<b>驗證憑證</b>。</li><li><b>SSL stripping</b>：把 HTTPS 降級成 HTTP。特徵：網址從 https 變成 http。緩解：<b>HSTS</b>，讓瀏覽器只准用 HTTPS 連這個網站。</li></ul>','看到憑證警告別按「繼續」，那可能就是有人夾在中間。'],
K64:['憑證重用與惡意腳本','<ul><li><b>Credential replay / Pass-the-hash</b>：重用截到的帳密或密碼 hash，不用知道明文就能登入。特徵：同一個 hash 在很多台主機登入。緩解：<b>MFA</b>、Kerberos、限制 NTLM。</li><li><b>Malicious code 惡意腳本</b>：PowerShell、巨集等腳本。特徵：可疑的編碼指令。緩解：執行政策、EDR。</li></ul>','Hash 不是密碼，但拿著它也能開門。'],
K65:['無線攻擊','<ul><li><b>Evil twin 邪惡雙胞胎</b>：假冒同名 Wi-Fi，訊號常特別強，騙人連上。</li><li><b>Rogue AP</b>：沒經過核准就接進公司網路的 AP，常是員工私接。</li><li><b>Deauthentication</b>：把使用者踢下線，逼他重連（常配合 Evil twin）。</li><li><b>Bluejacking</b>：亂送藍牙訊息，惡作劇。</li><li><b>Bluesnarfing</b>：偷藍牙裝置的資料。</li><li><b>RFID cloning</b>：複製門禁卡。</li></ul>','雙胞胎冒名、Rogue 偷接；jack 送訊息、snarf 偷東西。']});
Object.assign(MN,{K61:'放大：小問題寄出、大答案砸向受害者；擋法 CDN、清洗、BCP38。',K62:'DNS 污染導假站，tunneling 藏資料；ARP 換 MAC 用 DAI 擋。',K63:'夾在中間用 TLS 加驗證書；https 變 http 用 HSTS。',K64:'Hash 也能開門：MFA、Kerberos、少用 NTLM。',K65:'雙胞胎冒名、Rogue 偷接、Deauth 踢人；jack 傳訊、snarf 偷吃。'});
Object.assign(I,{
d17p1:C('咖啡廳出現兩個同名的「Cafe_Free」，其中一個訊號特別強，最可能是？','K65',[['Evil twin',1],['Rogue AP',0,'M73'],['Bluejacking',0,'M74'],['DNS tunneling',0]]),
d17p2:C('使用者連線時網址從 https 變成 http，用什麼防？','K63',[['HSTS',1],['DNSSEC',0,'M76'],['DAI',0],['BCP38',0]]),
d17p3:C('防火牆看到大量 DNS 回應湧入，但公司根本沒發出這些查詢，是？','K61',[['放大／反射型 DDoS',1],['DNS tunneling',0],['ARP poisoning',0],['SSL stripping',0]]),
d17p4:C('偷藍牙裝置裡的聯絡人和檔案，叫？','K65',[['Bluesnarfing',1],['Bluejacking',0,'M74'],['RFID cloning',0],['Deauth',0]]),
r17k56:C('複習：SQL Injection 最有效的修補？','K56',[['參數化查詢',1],['過濾單引號',0,'M68'],['ASLR',0,'M69'],['CSP',0]],{explain:'輸入只能是資料。'}),
r17k57:C('複習：使用者登入網銀後點陌生網頁，帳戶「被」轉帳，是？','K57',[['CSRF',1],['XSS',0,'M67'],['Replay',0,'M71'],['SQLi',0]],{explain:'借你的手按按鈕。'}),
r17k60:C('複習：防重送攻擊？','K60',[['Nonce 與時間戳記',1],['ASLR',0,'M69'],['CSP',0],['參數化查詢',0]],{explain:'每句密語只能用一次。'}),
d17k61a:C('放大型 DDoS 為什麼要偽造來源 IP？','K61',[['讓伺服器把大回應送到受害者那裡',1],['為了加密流量',0],['因為攻擊者自己頻寬很大',0,'M72'],['為了繞過 HSTS',0]],{alt:'d17k61b',explain:'答案寄到受害者家。'}),
d17k61b:C('電商網站在週年慶被 DDoS 打掛，下列哪個最能吸收大量流量？','K61',[['CDN 與雲端清洗服務',1],['加長管理員密碼',0],['HSTS',0],['DAI',0]],{explain:'流量太大，就讓更大的網路幫你擋。'}),
d17k62a:C('IDS 發現某台主機一直查詢像 a8f3k2...x9.evil.com 這種又長又亂的子網域，最可能是？','K62',[['DNS tunneling 偷傳資料',1],['DNS 快取污染',0],['正常瀏覽',0],['ARP poisoning',0]],{alt:'d17k62b',explain:'把資料藏在查詢名稱裡。'}),
d17k62b:C('交換器上同一個閘道 IP 對應的 MAC 突然變了，用什麼防？','K62',[['DAI 動態 ARP 檢查',1],['DNSSEC',0,'M76'],['HSTS',0],['CDN',0]],{explain:'ARP 攻擊找 DAI。'}),
d17k62c:C('DNSSEC 主要提供什麼？','K62',[['驗證 DNS 回應沒被竄改',1],['加密 DNS 查詢內容',0,'M76'],['擋 DDoS',0,'M72'],['偵測 Evil twin',0]],{explain:'驗真假，不負責保密。'}),
d17k63a:C('On-path 攻擊最根本的防禦？','K63',[['全程加密並驗證憑證',1],['關閉 Wi-Fi',0],['加長密碼',0],['DAI 就夠了',0]],{alt:'d17k63b',explain:'夾在中間也看不懂、改不了。'}),
d17k63b:C('攻擊者把使用者的 HTTPS 連線偷偷降級成 HTTP，叫？','K63',[['SSL stripping',1],['DNS poisoning',0],['Replay',0,'M71'],['Evil twin',0,'M73']],{explain:'把 S 剝掉。'}),
d17k64a:C('Pass-the-hash 攻擊需要知道明文密碼嗎？','K64',[['不需要，直接用 hash 登入',1],['需要，要先破解',0,'M75'],['需要先做彩虹表',0,'M75'],['只對 Wi-Fi 有效',0]],{alt:'d17k64b',explain:'拿鑰匙的影子也能開門。'}),
d17k64b:C('同一個帳號的 hash 在 30 台主機上陸續登入，最適合的緩解組合？','K64',[['MFA、Kerberos、限制 NTLM',1],['HSTS 和 CDN',0],['加鹽就好',0,'M75'],['DAI',0]],{explain:'讓 hash 單獨拿著沒用。'}),
d17k65a:C('員工在辦公桌下私接了一台家用 AP 方便自己用，叫？','K65',[['Rogue AP',1],['Evil twin',0,'M73'],['Deauth',0],['Bluesnarfing',0,'M74']],{alt:'d17k65b',explain:'沒核准偷接的。'}),
d17k65b:C('使用者 Wi-Fi 一直被斷線、然後自動連到同名但訊號更強的 AP。這是哪兩個攻擊的組合？','K65',[['Deauthentication 加 Evil twin',1],['Bluejacking 加 Rogue AP',0,'M74'],['DNS tunneling 加 ARP',0],['Replay 加 CSRF',0]],{explain:'先踢下線，再騙你連假的。'}),
d17c1:C('情境：公司門禁卡被人用讀卡器偷偷靠近複製，叫？','K65',[['RFID cloning',1],['Bluesnarfing',0,'M74'],['Tailgating',0],['Evil twin',0]]),
d17c2:C('情境：使用者連銀行網站時跳出「憑證不受信任」，旁邊有陌生人用筆電。最該懷疑？','K63',[['On-path 攻擊',1],['DDoS',0,'M72'],['Bluejacking',0,'M74'],['Logic bomb',0]]),
d17c3:C('情境：員工手機突然收到陌生藍牙裝置傳來的怪訊息，但沒有資料外洩。這是？','K65',[['Bluejacking',1],['Bluesnarfing',0,'M74'],['Evil twin',0,'M73'],['RFID cloning',0]]),
d17c4:C('情境：DNS 伺服器被灌了假記錄，使用者打正確網址卻到了假網站。這是？','K62',[['DNS 快取污染',1],['Typosquatting',0,'M58'],['SSL stripping',0],['DNS tunneling',0]]),
d17c5:C('情境：EDR 發現 Word 巨集啟動 PowerShell 並執行一段編碼過的指令，這屬於？','K64',[['Malicious code 惡意腳本',1],['Pass-the-hash',0,'M75'],['DDoS',0],['Bluejacking',0]]),
d17q1:C('假冒同名 Wi-Fi？','K65',[['Evil twin',1],['Rogue AP',0,'M73'],['Deauth',0],['Bluejacking',0,'M74']]),
d17q2:C('防 SSL stripping？','K63',[['HSTS',1],['DNSSEC',0,'M76'],['DAI',0],['WAF',0]]),
d17q3:C('防 ARP poisoning？','K62',[['DAI',1],['HSTS',0],['CDN',0],['DNSSEC',0,'M76']]),
d17q4:C('偽造受害者 IP 向 NTP 伺服器發小請求？','K61',[['放大型 DDoS',1],['Replay',0,'M71'],['DNS tunneling',0],['On-path',0]]),
d17q5:C('不需明文密碼、直接用 hash 登入？','K64',[['Pass-the-hash',1],['Rainbow table',0,'M75'],['Brute force',0],['Replay token',0]]),
d17q6:C('把資料藏在 DNS 查詢裡外傳？','K62',[['DNS tunneling',1],['DNS poisoning',0],['Domain hijacking',0],['Typosquatting',0,'M58']]),
d17x1:C('應用題：飯店房客回報：Wi-Fi 一直斷線，重連後很多網站都跳憑證警告，而且網址都變成 http。哪個判斷最完整？','X',[['可能被 Deauth 後連上 Evil twin，攻擊者做 On-path 並嘗試 SSL stripping；改用行動網路或 VPN，網站端應啟用 HSTS',1],['只是飯店網路慢，重開機就好',0],['這是 Bluejacking',0,'M74'],['這是放大型 DDoS',0,'M72']],{explain:'把每個跡象對到一種攻擊。'}),
d17x2:C('應用題：公司 SOC 同時看到：大量奇怪長子網域的 DNS 查詢、某帳號 hash 在多台主機登入。最合適的優先處理？','X',[['懷疑已被入侵：調查 DNS tunneling 外傳，並對該帳號重設憑證、啟用 MFA、限制 NTLM',1],['這兩個都是正常流量',0],['加裝 CDN 擋 DDoS',0,'M72'],['開啟 DNSSEC 加密就解決',0,'M76']],{explain:'有人在裡面偷東西，還拿著 hash 到處走。'})});
Object.assign(MC,{
etwin:{q:'假冒同名 Wi-Fi？',a:'Evil twin',opts:['Evil twin','Rogue AP','Deauth','Bluejacking']},
rogue:{q:'員工私接的 AP？',a:'Rogue AP',opts:['Rogue AP','Evil twin','Bluesnarfing','RFID cloning']},
snarf:{q:'偷藍牙資料？',a:'Bluesnarfing',opts:['Bluesnarfing','Bluejacking','Deauth','Evil twin']},
hsts:{q:'防 SSL stripping？',a:'HSTS',opts:['HSTS','DNSSEC','DAI','CSP']},
pth:{q:'直接拿 hash 登入？',a:'Pass-the-hash',opts:['Pass-the-hash','Rainbow table','Replay','Brute force']},
dtun:{q:'把資料藏在 DNS 查詢裡？',a:'DNS tunneling',opts:['DNS tunneling','DNS poisoning','Domain hijacking','ARP poisoning']}});
DAYS[17]={title:'第十七堂課：網路與無線攻擊',sub:'網路與無線攻擊',wk:4,hero:'第一週學過的 DNS、ARP、HTTPS 又回來了，只是這次換壞人用！今天看網路上和 Wi-Fi、藍牙的攻擊長什麼樣，重點一樣是：認出跡象，說出解藥。',ks:['K61','K62','K63','K64','K65'],
PRE:['d17p1','d17p2','d17p3','d17p4'],REV:{base:['r17k56','r17k57','r17k60'],fix:{K56:'d16k56b',K57:'d16k57b',K58:'d16k58b',K59:'d16k59b',K60:'d16k60b'},cards:['prep','xss','csrf','aslr','toctou','nonce']},
LESSON:['@K61','d17k61a','d17k61b','@K62','d17k62a','d17k62b','d17k62c','@K63','d17k63a','d17k63b','@K64','d17k64a','d17k64b','@K65','d17k65a','d17k65b'],
MIX:['d17c1','d17c2','d17c3','d17c4','d17c5'],
POST:['d17q1','d17q2','d17q3','d17q4','d17q5','d17q6','d17x1','d17x2'],next:'密碼攻擊與弱點類型',nextKs:['K61','K64','K65']};
Object.assign(LIFE,{
K61:'演唱會開賣時網站被擠爆是正常的大流量；如果是有人故意操控幾十萬台被感染的裝置同時灌爆網站，讓真正的人買不到，就是 DDoS。',
K62:'DNS 被竄改就像有人偷改了你手機通訊錄裡「銀行」的電話號碼，你照常撥打，接起來的卻是詐騙集團。',
K63:'在咖啡廳連上名字很像店家的 Wi-Fi，結果所有流量先經過別人的電腦，這就是中間人。SSL stripping 會把 https 偷偷降成 http，所以網址列沒有鎖頭時要特別小心。',
K64:'很多人所有網站都用同一組密碼，一個小網站外洩，攻擊者就拿這組帳密去試網銀、Email、購物網站，這叫撞庫，也是為什麼要用密碼管理員和 MFA。',
K65:'公共場所的「Free_WiFi」可能是假熱點；藍牙一直開著也可能被陌生人亂傳東西過來。不用的時候把藍牙和自動連線 Wi-Fi 關掉，就少了很多麻煩。'});
