// ===== day 4：DNS、DHCP、ARP =====
Object.assign(KC,{K15:'DNS 與紀錄類型',K16:'DHCP 與 DORA',K17:'ARP：IP 找 MAC',K18:'區網三大冒充與防禦'});
Object.assign(M,{
M19:['把 DNS 和 DHCP 搞混','兩個都是 D 開頭、都是開機上網會用到的服務。','DNS 把「名字」換成 IP；DHCP 是「發 IP 給你」。一個是查電話簿，一個是發門牌。','DNS 查名字，DHCP 發地址。'],
M20:['以為 ARP 是把名字換成 IP','ARP、DNS 都是「查對照表」。','ARP 是在同一個區網裡，用 IP 問出 MAC 位址（第 3 層找第 2 層）；名字換 IP 是 DNS 的工作。','ARP：知道 IP，找 MAC。'],
M21:['防禦措施配錯對','DNSSEC、DHCP Snooping、DAI 名字都很像，很容易配錯。','DNS 被污染 → DNSSEC（簽章驗證回應）；冒牌 DHCP → DHCP Snooping；ARP 冒充 → DAI（Dynamic ARP Inspection）。','問題叫什麼，就找名字裡有它的防禦：DNS→DNSSEC、DHCP→DHCP Snooping、ARP→DAI。'],
M22:['以為 HTTPS 或加密 DNS 能驗證 DNS 答案的真假','加密聽起來就等於安全。','DoH 等加密只是讓路上的人看不到你查什麼；要確認「答案是不是真的」要靠 DNSSEC 的數位簽章。','加密是不讓人偷看，簽章是確認沒被換掉。'],
M23:['DNS 紀錄類型對錯','A、AAAA、MX、PTR 都是縮寫，看不出意思。','A＝IPv4、AAAA＝IPv6（四個 A，位址更長）、MX＝郵件伺服器、CNAME＝別名、TXT＝文字（SPF、DMARC）、PTR＝用 IP 反查名字。','MX 是 Mail eXchange；PTR 是 pointer 指回名字。']});
Object.assign(CARDS,{
K15:['DNS：網路的電話簿','你輸入 <span class="lat">www.example.com</span>，電腦其實要的是 IP。<b>DNS</b> 負責把名字查成 IP：<ol><li>先看自己有沒有記過（快取）。</li><li>沒有就問「代查的人」（遞迴解析器，例如網路業者或 8.8.8.8）。</li><li>代查的人一路往上問：根伺服器 → .com 伺服器 → 這個網域自己的權威伺服器，拿到答案後記起來。</li></ol>常見紀錄：<ul><li><b>A</b>：名字 → IPv4；<b>AAAA</b>：名字 → IPv6</li><li><b>CNAME</b>：別名</li><li><b>MX</b>：這個網域的郵件伺服器</li><li><b>TXT</b>：文字說明，SPF、DMARC 這些防偽造郵件的設定放這裡</li><li><b>PTR</b>：反過來，用 IP 查名字</li></ul>','DNS 查詢主要用 <b>UDP 53</b>。'],
K16:['DHCP：自動發門牌','電腦一接上網路，需要有人發給它 IP、子網遮罩、預設閘道（出去的大門）和 DNS 伺服器。這就是 <b>DHCP</b>，四個步驟叫 <b>DORA</b>：<ol><li><b>D</b>iscover：新電腦大喊「有人可以給我 IP 嗎？」</li><li><b>O</b>ffer：DHCP 伺服器說「這個給你用」</li><li><b>R</b>equest：電腦說「好，我要這個」</li><li><b>A</b>cknowledge：伺服器說「登記好了」</li></ol>','DHCP 用 UDP 67/68。昨天學的 169.254，就是 DORA 沒有完成時電腦自己取的位址。'],
K17:['ARP：知道 IP，問出 MAC','在同一個區網裡，真正送資料要靠第 2 層的 <b>MAC 位址</b>。電腦知道對方 IP 卻不知道 MAC 時，就用 <b>ARP</b> 對整個區網廣播：「誰是 192.168.1.1？請告訴我你的 MAC。」','重點：ARP <b>不驗證</b>回答的人是誰，誰回答都會被相信。這就是下一張卡的冒充問題的根源。'],
K18:['區網三大冒充，各有專屬防禦','這三種都是「冒充別人回答」，考試最愛配對：<div class="scroll"><table class="res"><thead><tr><th>被冒充的</th><th>結果</th><th>防禦</th></tr></thead><tbody><tr><td>DNS 回答（DNS 污染）</td><td>名字被導到假網站</td><td><b>DNSSEC</b>：用數位簽章驗證回答</td></tr><tr><td>DHCP 伺服器（冒牌 DHCP）</td><td>閘道被指到別人那裡</td><td><b>DHCP Snooping</b>：交換器只信任指定 port 的 DHCP 回應</td></tr><tr><td>ARP 回答（ARP 欺騙）</td><td>別人冒充閘道當中間人</td><td><b>DAI</b>（Dynamic ARP Inspection）：交換器核對 ARP 回答</td></tr></tbody></table></div>','只有一台電腦被導到假網站、其他人都正常時，也可能是那台電腦的 hosts 檔被改了。']});
Object.assign(MN,{K15:'DNS 查電話簿：A 給 IPv4、四個 A 給 IPv6、MX 收信、PTR 倒查。',K16:'DORA 像跟櫃台要號碼牌：問、給、要、好。（Discover, Offer, Request, Acknowledge）',K17:'ARP：知道 IP，喊 MAC；誰回答都信。',K18:'名字配名字：DNS→DNSSEC、DHCP→DHCP Snooping、ARP→DAI。'});
Object.assign(I,{
d4p1:C('DNS 的主要工作是？','K15',[['把網域名稱查成 IP',1],['自動發 IP 給電腦',0,'M19'],['用 IP 找 MAC',0,'M20'],['加密網頁',0]]),
d4p2:C('DHCP 四個步驟（DORA）的第一步是？','K16',[['Discover',1],['Offer',0],['Request',0],['Acknowledge',0]]),
d4p3:C('ARP 做的是什麼轉換？','K17',[['IP → MAC',1],['名字 → IP',0,'M20'],['MAC → 名字',0],['私有 IP → 公有 IP',0]]),
d4p4:C('能防止 ARP 欺騙的交換器功能是？','K18',[['DAI',1],['DHCP Snooping',0,'M21'],['DNSSEC',0,'M21'],['NAT',0,'M11']]),
r4k12:C('複習：/26 有幾個可用位址？','K12',[['62',1],['64',0,'M8'],['26',0,'M18'],['126',0,'M9']],{explain:'32 − 26 = 6，2⁶ = 64，減 2 = 62。'}),
r4k13:C('複習：電腦拿到 169.254.5.5，代表什麼？','K13',[['沒拿到 DHCP 分配的位址',1],['正常的私有 IP',0,'M12'],['本機迴路位址',0],['IPv6 位址',0]],{explain:'169.254 是 APIPA。'}),
r4k14:C('複習：「有 NAT 就不需要防火牆」對嗎？','K14',[['不對，NAT 只換地址，不判斷流量',1],['對，外面看不到內部 IP',0,'M11'],['對，私有 IP 本來就安全',0,'M13'],['不一定，要看用 TCP 還是 UDP',0,'M5']],{explain:'藏起地址不等於檢查包裹。'}),
d4k15a:C('你輸入 www.example.com，電腦第一件事通常是？','K15',[['先看自己的快取有沒有記過',1],['直接問根伺服器',0],['廣播 ARP',0,'M20'],['向 DHCP 要 IP',0,'M19']],{alt:'d4k15b',explain:'先查快取，沒有才問遞迴解析器，再一路往上問。'}),
d4k15b:C('「這個網域的郵件要送到哪台伺服器」記在哪種 DNS 紀錄？','K15',[['MX',1],['A',0,'M23'],['PTR',0,'M23'],['CNAME',0,'M23']],{explain:'MX = Mail eXchange。'}),
d4k15c:C('網址對應到 IPv6 位址，是哪種紀錄？','K15',[['AAAA',1],['A',0,'M23'],['MX',0,'M23'],['TXT',0,'M23']],{explain:'A 是 IPv4；IPv6 位址比較長，所以用四個 A。'}),
d4k15d:C('防止別人冒用你公司網域寄信的 SPF 設定，放在哪種紀錄？','K15',[['TXT',1],['MX',0,'M23'],['PTR',0,'M23'],['A',0,'M23']],{explain:'SPF、DMARC 都是寫在 TXT 紀錄裡的文字。'}),
d4k16o:{type:'seq',k:'K16',q:'排排看：DHCP 的 DORA 四步驟，依序點出來。',steps:[['Discover','新電腦：有人可以給我 IP 嗎？'],['Offer','伺服器：這個給你用'],['Request','電腦：好，我要這個'],['Acknowledge','伺服器：登記好了']],alt:'d4k16a',good:'順序完全正確：問、給、要、好。',bad:'記住 DORA：Discover 問、Offer 給、Request 要、Acknowledge 好。'},
d4k16a:C('DHCP 除了 IP，通常還會給電腦什麼？','K16',[['子網遮罩、預設閘道、DNS 伺服器',1],['網站的 SSL 憑證',0],['防毒軟體',0],['對方的 MAC 位址',0,'M20']],{explain:'DHCP 一次把上網需要的設定都發給你。'}),
d4k16b:C('DHCP 用哪個 port？','K16',[['UDP 67/68',1],['UDP 53',0,'M19'],['TCP 443',0],['TCP 23',0]],{explain:'53 是 DNS；67/68 是 DHCP。'}),
d4k17a:C('電腦知道閘道是 192.168.1.1，但要送 frame 還缺什麼？','K17',[['閘道的 MAC 位址，用 ARP 問',1],['閘道的網域名稱，用 DNS 問',0,'M20'],['閘道的 port 號',0],['什麼都不缺',0]],{alt:'d4k17b',explain:'區網裡送 frame 要 MAC，用 ARP 問。'}),
d4k17b:C('ARP 為什麼容易被冒充？','K17',[['它不驗證回答者的身分，誰回答都相信',1],['它的資料都有加密',0,'M5'],['它只在網際網路上運作',0],['它用 TCP 所以很慢',0]],{explain:'沒有驗證，就有人能搶著回答。'}),
d4k17c:Y('ARP 把第 3 層的 IP 對應到哪一層的位址？','K17',2,{3:'M2'},{explain:'MAC 是第 2 層位址。'}),
d4k18a:C('全公司打開銀行網址都被導到假網站，最該導入哪個防禦？','K18',[['DNSSEC',1],['DAI',0,'M21'],['DHCP Snooping',0,'M21'],['把 DNS 改用加密的 DoH 就能驗證真假',0,'M22']],{alt:'d4k18b',explain:'名字被導錯 → 驗證 DNS 回答 → DNSSEC。'}),
d4k18b:C('新電腦接上網路後，預設閘道變成一個陌生 IP。最可能的原因與防禦？','K18',[['冒牌 DHCP 伺服器；交換器開 DHCP Snooping',1],['ARP 欺騙；開 DNSSEC',0,'M21'],['DNS 污染；開 DAI',0,'M21'],['APIPA；換網路線',0,'M12']],{explain:'閘道是 DHCP 發的，所以是 DHCP 被冒充。'}),
d4k18c:C('有人在區網冒充閘道，讓大家的流量先經過他。交換器上哪個功能可以擋？','K18',[['DAI（Dynamic ARP Inspection）',1],['DHCP Snooping',0,'M21'],['DNSSEC',0,'M21'],['NAT',0,'M11']],{explain:'冒充閘道的 MAC 是 ARP 欺騙 → DAI。'}),
d4c1:C('情境：只有小美的電腦打開公司內網會跑到奇怪的頁面，其他同事都正常。最可能是？','K18',[['小美電腦的 hosts 檔被改了',1],['整個公司的 DNS 被污染',0],['公司的 DHCP 壞了',0,'M19'],['小美的電腦拿到 169.254',0,'M12']],{explain:'只影響一台時，先看那台電腦自己的設定。'}),
d4c2:C('情境：IT 說「我們用 DNS 發 IP 給新電腦」。哪裡不對？','K16',[['發 IP 是 DHCP，DNS 是查名字',1],['沒問題',0,'M19'],['發 IP 是 ARP',0,'M20'],['發 IP 是 NAT',0]],{explain:'DNS 查名字，DHCP 發地址。'}),
d4c3:C('情境：用 IP 192.0.2.10 查出它的名字，用的是？','K15',[['PTR 紀錄',1],['A 紀錄',0,'M23'],['ARP',0,'M20'],['MX 紀錄',0,'M23']],{explain:'PTR 是反查。'}),
d4c4:C('情境：DNS 查詢平常用哪一個？','K15',[['UDP 53',1],['TCP 25',0],['UDP 67',0,'M19'],['TCP 23',0]],{explain:'DNS 主要用 UDP 53；大型回應或區域轉送才用 TCP。'}),
d4c5:Y('情境：DHCP Snooping 和 DAI 都是在交換器上設定的。交換器在哪一層？','K4',2,{3:'M2'},{explain:'交換器看 MAC，第 2 層；這兩種冒充都發生在區網裡。'}),
d4q1:C('寄信伺服器的位置記在哪種 DNS 紀錄？','K15',[['MX',1],['A',0,'M23'],['PTR',0,'M23'],['CNAME',0,'M23']]),
d4q2:C('DORA 的第三步是？','K16',[['Request',1],['Offer',0],['Acknowledge',0],['Discover',0]]),
d4q3:C('ARP 的用途是？','K17',[['已知 IP，找出 MAC',1],['已知名字，找出 IP',0,'M20'],['發 IP 給新電腦',0,'M19'],['把私有 IP 換成公有 IP',0]]),
d4q4:C('能驗證 DNS 回應真假的是？','K18',[['DNSSEC',1],['DoH',0,'M22'],['DHCP Snooping',0,'M21'],['NAT',0,'M11']]),
d4x1:C('應用題：員工抱怨在公司打開 Email 網站時，瀏覽器偶爾跳出「憑證不符」。調查發現有人的筆電在區網裡回答「閘道的 MAC 是我」。哪個判斷與處理最完整？','X',[['這是 ARP 欺騙造成的中間人；在交換器開 DAI，並找出那台筆電',1],['這是 DNS 污染；導入 DNSSEC 就好',0,'M21'],['這是冒牌 DHCP；開 DHCP Snooping 就好',0,'M21'],['憑證不符代表網站本身壞了，等對方修',0]]),
d4x2:C('應用題：分公司的新電腦插上網路後全部拿到 169.254 開頭的位址，舊電腦都正常。最先懷疑什麼？','X',[['DHCP 伺服器沒回應（或新電腦到不了它），DORA 沒完成',1],['DNS 被污染了',0,'M19'],['有人在做 ARP 欺騙',0,'M20'],['這是正常的私有 IP，問題在別處',0,'M12']])});
Object.assign(MC,{
dnsA:{q:'名字 → IPv4 是哪種 DNS 紀錄？',a:'A',opts:['A','AAAA','PTR','CNAME']},
dnsAAAA:{q:'AAAA 紀錄指向什麼？',a:'IPv6 位址',opts:['IPv6 位址','IPv4 位址','郵件伺服器','別名']},
dnsMX:{q:'郵件伺服器記在哪種紀錄？',a:'MX',opts:['MX','TXT','A','PTR']},
dnsTXT:{q:'SPF、DMARC 放在哪種紀錄？',a:'TXT',opts:['TXT','MX','CNAME','AAAA']},
dnsPTR:{q:'用 IP 反查名字是哪種紀錄？',a:'PTR',opts:['PTR','A','CNAME','MX']},
dnsCN:{q:'CNAME 紀錄是什麼？',a:'別名',opts:['別名','反查','郵件伺服器','IPv6']},
dora:{q:'DORA 依序是？',a:'Discover → Offer → Request → Ack',opts:['Discover → Offer → Request → Ack','Discover → Request → Offer → Ack','Offer → Discover → Request → Ack','Request → Offer → Discover → Ack']},
def3:{q:'ARP 欺騙的交換器防禦？',a:'DAI',opts:['DAI','DHCP Snooping','DNSSEC','NAT']}});
DAYS[4]={title:'第四堂課：DNS、DHCP、ARP',sub:'DNS、DHCP、ARP',wk:1,hero:'今天我要學會問路！出門前先跟櫃台要號碼牌（DHCP），再查電話簿找地址（DNS），最後在社區裡大喊「誰是 1 號？」（ARP）。小心有人冒充回答喔。',ks:['K15','K16','K17','K18'],
PRE:['d4p1','d4p2','d4p3','d4p4'],REV:{base:['r4k12','r4k13','r4k14'],fix:{K11:'d3k11c',K12:'d3k12b',K13:'d3k13a',K14:'d3k14b'},cards:['s24','s26','s27','s28','s30','r1918','apipa']},
LESSON:['@K15','d4k15a','d4k15b','d4k15c','@K16','d4k16o','d4k16a','d4k16b','@K17','d4k17a','d4k17b','@K18','d4k18a','d4k18b','d4k18c'],
MIX:['d4c1','d4k17c','d4c2','d4c3','d4k15d','d4c4','d4c5'],
POST:['d4q1','d4q2','d4q3','d4q4','d4x1','d4x2'],next:'第 1 週總複習',nextKs:['K15','K16','K17','K18']};
Object.assign(LIFE,{
K15:'你在瀏覽器打 shopee.tw，電腦會先去問 DNS「這個名字的 IP 是多少」，就像手機通訊錄：你只記得「媽媽」，手機幫你查到真正的電話號碼。網站打不開但用 IP 可以連，常常就是 DNS 出問題。',
K16:'去咖啡廳連上 Wi-Fi，手機自動拿到 IP、閘道和 DNS，不用自己設定，這就是 DHCP。像住飯店，櫃台直接給你房卡和房號，不用自己找空房。',
K17:'你知道同事坐在「3 號桌」（IP），但要把文件遞過去還得知道是哪一個人（MAC）。ARP 就是在辦公室裡喊「誰坐 3 號桌？」，那個人舉手回答。',
K18:'在咖啡廳、機場用公共 Wi-Fi，同一個網路裡可能有人假冒分享器或假冒 DHCP，讓你的流量先經過他。所以公共 Wi-Fi 上盡量只用 HTTPS 網站、或開 VPN，公司網路則在交換器上開防護。'});
