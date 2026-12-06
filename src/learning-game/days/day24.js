// ===== day 24：VPN、SASE 與部署屬性（第 5 週 Day 4）=====
Object.assign(KC,{K89:'VPN 種類與分流',K90:'IPsec 與 TLS',K91:'SD-WAN 與 SASE',K92:'Fail-open 與 Fail-closed',K93:'802.1X 連接埠驗證'});
Object.assign(M,{
M100:['AH 和 ESP 搞混','兩個都是 IPsec 的一部分。','AH（Authentication Header）只驗證完整性和來源，不加密；ESP（Encapsulating Security Payload）加密加驗證。考題問「能加密的」就是 ESP。','AH 只蓋章，ESP 裝進保險袋。'],
M101:['以為 Split tunnel 比較安全','分流看起來比較聰明。','Split tunnel 只讓公司流量走 VPN，其他直接上網，省頻寬但流量不經公司防護；Full tunnel 全部走 VPN，比較安全但耗頻寬。','分流省力，全走安心。'],
M102:['Fail-open 和 Fail-closed 用反','聽名字很難記哪個放行。','Fail-open：設備壞掉時「門打開」讓流量通過，保可用性（例如醫院維生設備）；Fail-closed：壞掉時「門關上」全部擋住，保機密性（例如銀行核心）。','Open 門開著，Closed 門關著；先問：停擺和外洩，哪個比較可怕？'],
M103:['以為 SASE 是一台設備','名字聽起來像設備。','SASE 是把 SD-WAN 和雲端資安服務（CASB、SWG、ZTNA、FWaaS）合在一起、從雲端提供的架構，不是放在機房的一台盒子。','SASE 是雲端上的一整套服務。'],
M104:['Tunnel mode 和 Transport mode 搞混','都在說 IPsec 怎麼包。','Tunnel mode 把整個原始封包（含標頭）包起來加密，常用在 site-to-site；Transport mode 只加密內容（payload），原本的 IP 標頭還看得到。','Tunnel 整個包起來，Transport 只包內容。']});
Object.assign(CARDS,{
K89:['VPN：在不安全的網路上挖一條加密隧道','<ul><li><b>Remote access VPN</b>：個人（在家、出差）連回公司。</li><li><b>Site-to-site VPN</b>：兩個據點（總公司和分公司）互連。</li><li><b>Split tunnel</b>：只有公司流量走 VPN，其他直接上網。省頻寬，但上網流量不經公司防護。</li><li><b>Full tunnel</b>：全部流量都走 VPN，比較安全。</li></ul>','員工在家看 YouTube 不想佔公司頻寬 → Split tunnel，風險是流量繞過公司防護。'],
K90:['IPsec 與 TLS','<ul><li><b>IPsec</b>：網路層加密。<ul><li><b>AH</b>：只驗證完整性，<b>不加密</b>。</li><li><b>ESP</b>：加密 + 驗證。</li><li><b>Tunnel mode</b>：加密整個封包，常用在 site-to-site。</li><li><b>Transport mode</b>：只加密內容。</li></ul></li><li><b>TLS</b>：應用層常用的加密，例如 HTTPS、SSL VPN。</li></ul>','AH 只蓋章，ESP 裝保險袋。'],
K91:['SD-WAN 與 SASE','<ul><li><b>SD-WAN</b>：用軟體管理多條廣域網路線路，分公司可以直接上雲，不用全部繞回總公司。</li><li><b>SASE</b>（Secure Access Service Edge）：<b>SD-WAN + 雲端資安服務</b>，從雲端提供：<ul><li>CASB（雲端存取控管）</li><li>SWG（安全網頁閘道）</li><li>ZTNA（零信任網路存取）</li><li>FWaaS（雲端防火牆）</li></ul></li></ul>','SASE = 網路（SD-WAN）+ 資安（雲端服務）一起打包。'],
K92:['設備部署屬性','<div class="scroll"><table class="res"><thead><tr><th>屬性</th><th>意思</th></tr></thead><tbody><tr><td><b>Active vs Passive</b></td><td>主動會阻擋（IPS）；被動只觀察（IDS）</td></tr><tr><td><b>Inline vs Tap/Monitor</b></td><td>串在流量路徑上；或從 TAP、SPAN port 複製流量來看</td></tr><tr><td><b>Fail-open</b></td><td>設備故障時<b>讓流量通過</b>，保可用性</td></tr><tr><td><b>Fail-closed</b></td><td>設備故障時<b>全部擋住</b>，保機密性</td></tr></tbody></table></div>','醫院維生設備 → Fail-open；銀行核心交易 → Fail-closed。'],
K93:['802.1X：插上網路孔也要先驗證','<ul><li><b>802.1X</b>：設備接上網路孔或 Wi-Fi 時，要先驗證身分才放行（Port security）。</li><li>通常搭配 <b>RADIUS</b> 伺服器檢查帳密或憑證。</li><li><b>EAP</b>：驗證的框架，有很多種方法（例如用憑證的 EAP-TLS）。</li></ul>','三個角色：使用者設備（求者）、交換器或 AP（門房）、RADIUS（查名單的人）。']});
Object.assign(MN,{K89:'Remote 個人回家、Site-to-site 據點相連；Split 分流省力、Full 全走安心。',K90:'AH 只蓋章、ESP 裝保險袋；Tunnel 整包、Transport 只包內容。',K91:'SASE = SD-WAN + CASB、SWG、ZTNA、FWaaS，全在雲上。',K92:'壞了門開著（Open）保可用，壞了門關著（Closed）保機密。',K93:'802.1X 插孔先驗證，名單找 RADIUS，方法靠 EAP。'});
Object.assign(I,{
d24p1:C('醫院維生設備網路的防火牆，故障時應該？','K92',[['Fail-open，讓流量通過',1],['Fail-closed，全部擋住',0,'M102'],['自動關機',0],['改成被動模式',0]]),
d24p2:C('IPsec 中能加密的是？','K90',[['ESP',1],['AH',0,'M100'],['IKE',0],['GRE',0]]),
d24p3:C('把 SD-WAN 與雲端資安服務整合在一起的是？','K91',[['SASE',1],['SDN',0],['CASB',0],['IaC',0]]),
d24p4:C('802.1X 通常搭配什麼伺服器？','K93',[['RADIUS',1],['DNS',0],['DHCP',0],['NTP',0]]),
r24k85:C('複習：對外網站應放在？','K85',[['DMZ',1],['內網',0,'M96'],['管理網段',0],['訪客網路',0]],{explain:'對外放門廳。'}),
r24k87:C('複習：只告警不阻擋、旁路部署的是？','K87',[['IDS',1],['IPS',0,'M97'],['WAF',0],['UTM',0]],{explain:'D 看到喊。'}),
r24k86:C('複習：擋 SQLi 和 XSS 要用？','K86',[['WAF',1],['傳統防火牆',0,'M98'],['Load balancer',0],['IDS',0]],{explain:'開後車廂檢查。'}),
d24k89a:C('總公司和分公司要長期互連，用？','K89',[['Site-to-site VPN',1],['Remote access VPN',0],['Split tunnel',0,'M101'],['802.1X',0]],{alt:'d24k89b',explain:'據點相連。'}),
d24k89b:C('員工在家連公司 VPN，但看 YouTube 不想佔公司頻寬，用什麼設定？風險是？','K89',[['Split tunnel；上網流量不經公司防護',1],['Full tunnel；沒有風險',0,'M101'],['Site-to-site；會斷線',0],['Split tunnel；完全沒風險',0,'M101']],{explain:'分流省力但繞過防護。'}),
d24k90a:C('只需要確認封包沒被竄改、來源正確，不需加密，用 IPsec 的？','K90',[['AH',1],['ESP',0,'M100'],['TLS',0],['SASE',0]],{alt:'d24k90b',explain:'AH 只蓋章。'}),
d24k90b:C('IPsec 加密整個原始封包（含標頭），常用於 site-to-site 的是？','K90',[['Tunnel mode',1],['Transport mode',0,'M104'],['AH mode',0,'M100'],['Split mode',0]],{explain:'整個包起來。'}),
d24k91a:C('SASE 包含下列哪些雲端服務？','K91',[['CASB、SWG、ZTNA、FWaaS',1],['RAID、UPS、HSM',0],['只有 VPN',0],['一台機房裡的 UTM',0,'M103']],{alt:'d24k91b',explain:'網路加資安，全在雲上。'}),
d24k91b:C('分公司想直接上雲、不用所有流量繞回總公司，用？','K91',[['SD-WAN',1],['Air gap',0],['Transport mode',0,'M104'],['Fail-closed',0,'M102']],{explain:'用軟體管理多條線路。'}),
d24k92a:C('銀行核心交易系統前的過濾設備，故障時應該？','K92',[['Fail-closed',1],['Fail-open',0,'M102'],['自動變被動',0],['自動重開機就好',0]],{alt:'d24k92b',explain:'寧可停，也不能讓沒檢查的流量過去。'}),
d24k92b:C('從 TAP 複製流量來分析、不在流量路徑上的部署叫？','K92',[['Tap/Monitor（被動）',1],['Inline（主動）',0,'M97'],['Fail-closed',0,'M102'],['Split tunnel',0,'M101']],{explain:'只看不擋。'}),
d24k93a:C('訪客把自己的筆電插進會議室網路孔就能上公司內網，該導入？','K93',[['802.1X 連接埠驗證',1],['Split tunnel',0,'M101'],['AH',0,'M100'],['Fail-open',0,'M102']],{alt:'d24k93b',explain:'插孔先驗證。'}),
d24k93b:C('802.1X 架構中，EAP 是什麼？','K93',[['驗證的框架，定義各種驗證方法',1],['一種防火牆',0],['一種 VPN',0],['一種加密演算法',0,'M100']],{explain:'EAP 是框架，EAP-TLS 是其中一種方法。'}),
d24c1:C('情境：出差的業務要安全連回公司系統，用？','K89',[['Remote access VPN',1],['Site-to-site VPN',0],['SD-WAN',0],['Load balancer',0]]),
d24c2:C('情境：公司要求員工 VPN 連線時，所有上網流量也要經過公司的防護，該設定？','K89',[['Full tunnel',1],['Split tunnel',0,'M101'],['Transport mode',0,'M104'],['Fail-open',0,'M102']]),
d24c3:C('情境：公司的 IPS 是串接部署，管理層最怕「IPS 壞掉時整個網站斷線」，該設定？','K92',[['Fail-open',1],['Fail-closed',0,'M102'],['改成 AH',0,'M100'],['Split tunnel',0]]),
d24c4:C('情境：100 個分店、很多遠端員工，公司想從雲端統一提供網路和資安防護，最適合？','K91',[['SASE',1],['每間分店放一台 UTM',0,'M103'],['Air gap',0],['只用 Split tunnel',0,'M101']]),
d24q1:C('故障時放行流量？','K92',[['Fail-open',1],['Fail-closed',0,'M102'],['Inline',0],['Passive',0]]),
d24q2:C('IPsec 提供加密的協定？','K90',[['ESP',1],['AH',0,'M100'],['IKE',0],['GRE',0]]),
d24q3:C('SD-WAN 加雲端資安服務？','K91',[['SASE',1],['SDN',0],['CASB',0],['IaC',0]]),
d24q4:C('兩個據點互連？','K89',[['Site-to-site VPN',1],['Remote access VPN',0],['Split tunnel',0,'M101'],['TLS',0]]),
d24q5:C('插網路孔先驗證？','K93',[['802.1X',1],['802.11',0],['SASE',0,'M103'],['ESP',0,'M100']]),
d24q6:C('只加密內容、保留原本 IP 標頭？','K90',[['Transport mode',1],['Tunnel mode',0,'M104'],['Full tunnel',0,'M101'],['AH',0,'M100']]),
d24x1:C('應用題：一家連鎖診所：①病人監測設備的網路 ②病歷系統前的過濾設備 ③護理師在家查班表。哪組設定最合理？','X',[['①Fail-open ②Fail-closed ③Remote access VPN',1],['①Fail-closed ②Fail-open ③Site-to-site VPN',0,'M102'],['全部 Fail-open',0,'M102'],['①Split tunnel ②AH ③SASE',0,'M100']],{explain:'人命看可用性，病歷看機密性，個人回家用 Remote access。'}),
d24x2:C('應用題：PBQ 題要你設定兩個據點的 IPsec，需求是「全部內容都要加密、標頭也要藏起來」。選哪一組？','X',[['ESP + Tunnel mode',1],['AH + Transport mode',0,'M100'],['AH + Tunnel mode',0,'M100'],['ESP + Transport mode',0,'M104']],{explain:'要加密找 ESP，要整包藏起來找 Tunnel。'})});
Object.assign(MC,{
esp:{q:'IPsec 能加密的是？',a:'ESP',opts:['ESP','AH','IKE','GRE']},
fopen:{q:'壞了放行、保可用性？',a:'Fail-open',opts:['Fail-open','Fail-closed','Inline','Passive']},
sase:{q:'SD-WAN + 雲端資安？',a:'SASE',opts:['SASE','SDN','CASB','UTM']},
split:{q:'只有公司流量走 VPN？',a:'Split tunnel',opts:['Split tunnel','Full tunnel','Tunnel mode','Site-to-site']},
dot1x:{q:'802.1X 搭配哪種伺服器？',a:'RADIUS',opts:['RADIUS','DHCP','DNS','NTP']}});
DAYS[24]={title:'第二十四堂課：VPN、SASE 與部署屬性',sub:'VPN、SASE 與部署屬性',wk:5,hero:'今天學怎麼在不安全的網路上挖一條加密隧道（VPN），還有設備壞掉時該「開門」還是「關門」。這兩個都是考試超愛問的情境題，先問自己：停擺比較可怕，還是外洩比較可怕？',ks:['K89','K90','K91','K92','K93'],
PRE:['d24p1','d24p2','d24p3','d24p4'],REV:{base:['r24k85','r24k87','r24k86'],fix:{K85:'d23k85b',K86:'d23k86b',K87:'d23k87b',K88:'d23k88b'},cards:['dmz','ips','waf','utm','jump']},
LESSON:['@K89','d24k89a','d24k89b','@K90','d24k90a','d24k90b','@K91','d24k91a','d24k91b','@K92','d24k92a','d24k92b','@K93','d24k93a','d24k93b'],
MIX:['d24c1','d24c2','d24c3','d24c4'],
POST:['d24q1','d24q2','d24q3','d24q4','d24q5','d24q6','d24x1','d24x2'],next:'第 5 週總複習與回頭課',nextKs:['K89','K90','K92']};
Object.assign(LIFE,{
K89:'在家用公司筆電連回公司是遠端存取 VPN；台北總公司和台中分公司之間永久連起來是 site-to-site。分流（split tunnel）就是只有公司流量走 VPN，看 YouTube 直接走家裡網路。',
K90:'你連網銀看到的鎖頭是 TLS 在保護；公司兩個辦公室之間的 VPN 常用 IPsec。一個保護「這一條連線」，一個保護「兩個網路之間的所有流量」。',
K91:'連鎖咖啡店幾百家分店，用 SD-WAN 統一管理每家店的網路；再把防火牆、過濾等安全功能都搬到雲端，員工在哪裡上網都受同樣保護，就是 SASE。',
K92:'停電時大樓的逃生門會自動打開讓人逃生（fail-open，安全第一是人）；銀行金庫停電時則是鎖死（fail-closed，安全第一是錢）。',
K93:'公司會議室的網路孔，插上去不能直接上網，要先用員工帳號登入才給你通，這就是 802.1X。家裡的 Wi-Fi 只輸入一組共用密碼，公司的 Wi-Fi 則常要輸入自己的帳號密碼。'});
