(window.CISSP=window.CISSP||[]).push(
{w:6,d:1,t:'OSI 模型的安全觀點',goal:'把協定、設備與攻擊放到正確的層',
rv:[['混合加密怎麼運作？','非對稱交換會期金鑰，對稱加密大量資料。'],['根 CA 私鑰放哪？','離線 HSM，搭配 dual control。'],['同時提供加密與完整性的模式？','GCM。']],
ls:`<h4>1. OSI 七層速查</h4>
<div class="tb"><table><tr><th>層</th><th>名稱</th><th>協定／設備</th><th>常見攻擊</th></tr>
<tr><td>7</td><td>Application 應用</td><td>HTTP、DNS、SMTP、SNMP；WAF、應用代理</td><td>SQL injection、XSS</td></tr>
<tr><td>6</td><td>Presentation 表現</td><td>編碼、壓縮、加密格式（JPEG、ASCII）</td><td></td></tr>
<tr><td>5</td><td>Session 會議</td><td>RPC、NetBIOS</td><td>Session hijacking</td></tr>
<tr><td>4</td><td>Transport 傳輸</td><td>TCP、UDP；TLS 常被歸在 4–7 之間</td><td>SYN flood</td></tr>
<tr><td>3</td><td>Network 網路</td><td>IP、ICMP、IPsec；路由器</td><td>IP spoofing、Smurf</td></tr>
<tr><td>2</td><td>Data link 資料鏈結</td><td>Ethernet、ARP、802.1X、PPP；交換器</td><td>ARP poisoning、MAC flooding</td></tr>
<tr><td>1</td><td>Physical 實體</td><td>線材、Hub、無線電波</td><td>竊聽、干擾</td></tr></table></div>
<p>口訣（由下往上）：<b>Please Do Not Throw Sausage Pizza Away</b>。</p>
<h4>2. TCP/IP 四層對照</h4>
<p>Application（OSI 5–7）、Transport（4）、Internet（3）、Network access／Link（1–2）。</p>
<h4>3. TCP 與 UDP</h4>
<ul><li><b>TCP</b>：連線導向、三向交握（SYN → SYN-ACK → ACK）、可靠。</li>
<li><b>UDP</b>：無連線、快、不保證送達（DNS 查詢、VoIP、串流）。</li>
<li><b>SYN flood</b>：只送 SYN 不完成交握，耗盡伺服器資源。對策：SYN cookies。</li></ul>
<h4>4. 封裝（Encapsulation）</h4>
<p>資料往下層傳時，每層加上自己的標頭：資料 → Segment（4）→ Packet（3）→ Frame（2）→ Bits（1）。</p>
<h4>5. 重要 port（快速複習）</h4>
<p>20/21 FTP、22 SSH、23 Telnet、25 SMTP、53 DNS、80 HTTP、110 POP3、143 IMAP、389 LDAP、443 HTTPS、445 SMB、636 LDAPS、3389 RDP。</p>`,
mind:'CISSP 不會考你設定路由器，但會問「這個攻擊發生在哪一層、該用哪一層的控制」。',
qs:[['攻擊者在區域網路中送出偽造的 ARP 回應，把閘道的流量導到自己電腦。這發生在 OSI 哪一層？',['第 1 層','第 2 層','第 3 層','第 7 層'],1,'ARP 對應 IP 與 MAC，屬資料鏈結層。'],
['公司要防護 SQL injection，最適合的設備是？',['封包過濾防火牆','WAF','交換器','路由器'],1,'SQL injection 是應用層攻擊，WAF 在第 7 層檢查 HTTP 內容。'],
['一個協定負責資料格式轉換與加密表示，位於 OSI 哪一層？',['Session','Presentation','Transport','Application'],1,'表現層處理編碼、壓縮與加密格式。']],
hw:['默寫 OSI 七層，每層寫 2 個協定與 1 個攻擊。','做閃卡：TCP 三向交握、SYN flood、封裝各層名稱、13 個 port。','複習 Security+ 階段的網路筆記（若有）15 分鐘。']},

{w:6,d:2,t:'網路分段與安全架構',goal:'能為情境選擇 DMZ、VLAN、微分段、SDN 等架構',
rv:[['ARP poisoning 在哪一層？','第 2 層。'],['SQL injection 用什麼防？','WAF（第 7 層）。'],['SYN flood 對策？','SYN cookies。']],
ls:`<h4>1. 為什麼要分段</h4>
<p>限制攻擊者橫向移動、縮小事件範圍、讓不同信任等級的系統套用不同控制。</p>
<h4>2. 分段方式</h4>
<ul><li><b>DMZ／Screened subnet</b>：放對外服務（網頁、郵件閘道），夾在兩道防火牆或防火牆的不同介面之間。</li>
<li><b>VLAN</b>：在交換器上邏輯分段。注意 <b>VLAN hopping</b>（double tagging、switch spoofing）：關閉未用 port、不要用預設 VLAN 1、停用自動 trunk。</li>
<li><b>Microsegmentation 微分段</b>：在工作負載層級限制流量，零信任的重要手段。</li>
<li><b>Air gap 實體隔離</b>：完全不連線，用於最高敏感或 OT 系統。</li>
<li><b>VPC</b>：雲端的虛擬私有網路，用安全群組與網路 ACL 控制。</li></ul>
<h4>3. 軟體定義網路</h4>
<ul><li><b>SDN</b>：控制平面與資料平面分離，集中管理。控制器本身變成高價值目標。</li>
<li><b>SD-WAN</b>：用軟體管理多條廣域網路連線。</li>
<li><b>SASE</b>：SD-WAN＋雲端安全（SWG、CASB、ZTNA、FWaaS）整合。</li></ul>
<h4>4. 融合協定（Converged protocols）</h4>
<ul><li><b>iSCSI</b>：用 IP 網路傳 SCSI 儲存指令。</li>
<li><b>FCoE</b>：Fibre Channel 跑在 Ethernet 上。</li>
<li><b>VoIP</b>：語音走 IP，需 QoS 與加密（SRTP）。</li>
<li>風險：儲存或語音流量和一般網路混在一起，要分段與加密。</li></ul>
<h4>5. 零信任網路</h4>
<p>不以網路位置決定信任。每次存取都驗證身分、裝置狀態與情境，<b>政策決策點（PDP）</b>決定、<b>政策執行點（PEP）</b>執行。</p>`,
mind:'分段是降低事件衝擊範圍最有效的架構決策之一。題目問「限制勒索軟體擴散最有效的架構」，常常是分段或微分段。',
qs:[['公司的網頁伺服器需要對網際網路開放，同時必須保護內部資料庫。網頁伺服器應放在？',['內部網路','DMZ','與資料庫同一個 VLAN','直接連網際網路無防火牆'],1,'對外服務放在 DMZ，內部系統與之隔離。'],
['資料中心內，即使攻擊者進入某台伺服器，也無法任意連到其他伺服器。最符合哪一種架構？',['VLAN 1','Microsegmentation','Hub','NAT'],1,'微分段在工作負載層級限制東西向流量。'],
['攻擊者利用交換器自動協商 trunk 的功能，存取其他 VLAN 的流量。最好的對策？',['加大頻寬','停用未使用 port 的自動 trunk 協商並指定 VLAN','改用 Hub','開啟 STP'],1,'VLAN hopping 的防護：停用自動 trunk、不用預設 VLAN、關閉未用 port。']],
hw:['畫一張公司網路圖：網際網路、防火牆、DMZ、內網、資料中心、雲端 VPC。','做閃卡：DMZ、VLAN hopping、微分段、SDN、SASE、iSCSI、FCoE、PDP／PEP。','用一句話說明零信任和傳統邊界防護的差別。']},

{w:6,d:3,t:'網路安全設備',goal:'分辨防火牆世代、IDS／IPS、代理、NAC 的用途',
rv:[['對外網站放哪？','DMZ。'],['VLAN hopping 對策？','停用自動 trunk、不用預設 VLAN、關閉未用 port。'],['PDP 和 PEP？','決策點與執行點。']],
ls:`<h4>1. 防火牆種類</h4>
<div class="tb"><table><tr><th>類型</th><th>層</th><th>特性</th></tr>
<tr><td>Packet filtering 封包過濾</td><td>3</td><td>看 IP、port，快但無狀態</td></tr>
<tr><td>Stateful inspection 狀態檢查</td><td>3–4</td><td>追蹤連線狀態，回應封包自動放行</td></tr>
<tr><td>Application／Proxy 應用代理</td><td>7</td><td>深入檢查內容，較慢</td></tr>
<tr><td>Circuit-level 電路層</td><td>5</td><td>如 SOCKS，只確認會話建立</td></tr>
<tr><td>NGFW 次世代</td><td>3–7</td><td>應用識別、IPS、使用者感知、威脅情資</td></tr>
<tr><td>WAF</td><td>7</td><td>專門保護網頁應用</td></tr></table></div>
<p>規則最後要有<b>implicit deny（預設拒絕）</b>。</p>
<h4>2. IDS 與 IPS</h4>
<ul><li><b>IDS</b>：偵測並告警，旁路部署；<b>IPS</b>：串接部署，可主動阻擋。</li>
<li><b>Signature-based 特徵比對</b>：準確，但抓不到新攻擊。</li>
<li><b>Anomaly／Behavior-based 異常</b>：可抓零時差，但誤報多。</li>
<li><b>NIDS</b> 看網路；<b>HIDS</b> 看主機（也能看到解密後的內容）。</li>
<li><b>False positive</b> 誤報（沒事卻告警）；<b>False negative</b> 漏報（有事卻沒告警，更危險）。</li></ul>
<h4>3. 其他設備</h4>
<ul><li><b>Proxy</b>：正向代理（員工上網過濾）、反向代理（保護伺服器）。</li>
<li><b>NAC</b>：裝置連網前檢查身分與健康狀態（修補、防毒），不合格就隔離。常搭配 <b>802.1X</b>。</li>
<li><b>Load balancer</b>：分散負載，提高可用性。</li>
<li><b>Honeypot／Honeynet</b>：誘捕攻擊者觀察手法。注意：引誘（enticement）合法，誘陷（entrapment）不合法。</li>
<li><b>Jump box／Bastion host</b>：管理員只能從強化過的跳板機進入管理網段。</li></ul>`,
mind:'IDS 的漏報比誤報更危險；但誤報太多會造成告警疲勞，讓真正的事件被忽略。調校是持續的管理工作。',
qs:[['公司要在攻擊流量進入網路前就主動阻擋，應部署？',['NIDS 旁路','IPS 串接','Honeypot','Syslog 伺服器'],1,'IPS 串接在流量路徑上，可即時阻擋。'],
['公司想偵測從未見過的新型攻擊，最適合的偵測方式？',['特徵比對','異常行為偵測','封包過濾','靜態路由'],1,'異常偵測可發現未知攻擊，但需要調校以降低誤報。'],
['訪客筆電接上會議室網路孔後，被自動放入只能上網的隔離網段。這是哪種技術？',['NAC','WAF','DLP','VPN'],0,'NAC 依身分與裝置狀態決定網路存取。']],
hw:['做閃卡：6 種防火牆、IDS vs IPS、Signature vs Anomaly、False positive／negative、NAC、Bastion host。','寫一段：誤報太多會造成什麼管理問題？','分辨「引誘」與「誘陷」各一個例子。']},

{w:6,d:4,t:'無線、行動與衛星網路',goal:'選對無線安全設定，了解行動網路與藍牙風險',
rv:[['IDS 與 IPS 部署方式差別？','IDS 旁路偵測；IPS 串接阻擋。'],['哪種偵測能抓零時差？','異常行為偵測。'],['NAC 做什麼？','連網前檢查身分與裝置健康。']],
ls:`<h4>1. Wi-Fi 安全演進</h4>
<div class="tb"><table><tr><th>標準</th><th>加密</th><th>狀態</th></tr>
<tr><td>WEP</td><td>RC4，IV 太短</td><td>已破解，不可使用</td></tr>
<tr><td>WPA</td><td>TKIP</td><td>過渡方案，不建議</td></tr>
<tr><td>WPA2</td><td>AES-CCMP</td><td>仍常見，PSK 易被字典攻擊</td></tr>
<tr><td>WPA3</td><td>SAE（取代 PSK）、企業版 192 位元</td><td>目前建議</td></tr></table></div>
<h4>2. 個人版與企業版</h4>
<ul><li><b>Personal（PSK／SAE）</b>：共用密碼，適合家庭。</li>
<li><b>Enterprise（802.1X）</b>：每人用自己的帳號驗證，經 <b>RADIUS</b> 伺服器。三個角色：<b>Supplicant</b>（用戶端）、<b>Authenticator</b>（AP／交換器）、<b>Authentication server</b>（RADIUS）。</li>
<li>EAP 類型：<b>EAP-TLS</b>（雙方憑證，最安全）、PEAP、EAP-TTLS。</li></ul>
<h4>3. 無線攻擊</h4>
<ul><li><b>Evil twin／Rogue AP</b>：假冒或私設的基地台。對策：無線 IDS、802.1X、員工訓練。</li>
<li><b>Deauthentication</b>：強制斷線再引誘連到假 AP。WPA3 的管理訊框保護（PMF）可防。</li>
<li><b>Jamming</b>：干擾，影響可用性。</li>
<li><b>Bluetooth</b>：Bluejacking（傳送垃圾訊息）、Bluesnarfing（竊取資料）、Bluebugging（控制裝置）。</li></ul>
<h4>4. 行動與蜂巢網路</h4>
<ul><li>4G／5G：加密較好，但仍有假基地台（IMSI catcher）風險。</li>
<li>企業行動裝置管理：<b>MDM／UEM</b>、容器化分隔公私資料、遠端抹除。</li>
<li>部署模式：BYOD（自帶）、COPE（公司擁有可私用）、CYOD（從清單選）、COBO（公司擁有僅公用）。</li></ul>
<h4>5. 衛星與其他</h4>
<p>衛星網路延遲高、訊號可被廣範圍接收，要加密。<b>Li-Fi</b>、<b>Zigbee</b>、<b>NFC</b> 等短距通訊也要納入資產與風險管理。</p>`,
mind:'企業無線網路題目的最佳答案通常是「WPA3-Enterprise＋802.1X＋EAP-TLS」，讓每個人有獨立憑證，離職時可單獨撤銷。',
qs:[['公司要為 500 名員工部署 Wi-Fi，並能在員工離職時單獨撤銷其存取。最適合？',['WPA2-PSK','WEP','WPA3-Enterprise 搭配 802.1X','開放網路加 VPN'],2,'企業版每人獨立驗證，可個別撤銷；共用密碼要全員更換。'],
['在 802.1X 架構中，無線基地台扮演的角色是？',['Supplicant','Authenticator','Authentication server','CA'],1,'AP／交換器是 authenticator，轉送到 RADIUS 驗證。'],
['員工在咖啡廳連上一個與公司同名的 Wi-Fi，結果帳密被竊。這是？',['Bluesnarfing','Evil twin','Jamming','War driving'],1,'假冒合法 SSID 的基地台是 evil twin。']],
hw:['做閃卡：WEP／WPA／WPA2／WPA3、802.1X 三角色、EAP-TLS、Evil twin、3 種藍牙攻擊、BYOD／COPE／CYOD。','檢查家裡的路由器：用的是 WPA2 還是 WPA3？管理密碼是否改過？','寫一段公司 BYOD 政策重點（5 點）。']},

{w:6,d:5,t:'網路攻擊與 CDN',goal:'辨認常見網路攻擊並選出最佳防禦，了解 CDN 的角色',
rv:[['企業 Wi-Fi 最佳設定？','WPA3-Enterprise＋802.1X＋EAP-TLS。'],['802.1X 三角色？','Supplicant、Authenticator、Authentication server。'],['Evil twin 是什麼？','假冒合法 SSID 的基地台。']],
ls:`<h4>1. 阻斷服務（DoS／DDoS）</h4>
<ul><li><b>Volumetric 流量型</b>：塞滿頻寬（UDP flood、放大攻擊）。</li>
<li><b>Protocol 協定型</b>：耗盡連線資源（SYN flood）。</li>
<li><b>Application 應用型</b>：大量正常看起來的請求（HTTP flood）。</li>
<li><b>Amplification 放大</b>：利用 DNS、NTP、Memcached，小請求換大回應，並偽造來源 IP 為受害者。</li>
<li><b>Smurf</b>：ICMP 廣播放大；<b>Ping of death</b>：超大 ICMP 封包。</li>
<li>對策：ISP 清洗服務、<b>CDN</b>、速率限制、反偽造過濾（BCP 38）、事先準備 DDoS 應變計畫。</li></ul>
<h4>2. 欺騙與攔截</h4>
<ul><li><b>IP spoofing</b>：偽造來源 IP。對策：ingress／egress filtering。</li>
<li><b>ARP poisoning</b>：對策：Dynamic ARP Inspection、靜態 ARP。</li>
<li><b>DNS poisoning／spoofing</b>：對策：<b>DNSSEC</b>（簽章確保 DNS 回應完整性，不加密）。</li>
<li><b>MAC flooding</b>：塞爆交換器 CAM 表，使其變成像 Hub。對策：port security。</li>
<li><b>Session hijacking</b>：竊取會話 token。對策：加密、短效 token。</li></ul>
<h4>3. 內容傳遞網路（CDN）</h4>
<p>CDN 在全球節點快取內容，降低延遲、提升可用性，並能吸收 DDoS 流量。新版考綱把 CDN 列在網路架構中。風險：快取到敏感資料、憑證交給 CDN 業者、設定錯誤造成原站暴露。</p>
<h4>4. 其他</h4>
<ul><li><b>Egress filtering 出站過濾</b>：限制內部往外的流量，可阻止資料外洩與殭屍網路通訊。</li>
<li><b>DNS 隧道</b>：把資料藏在 DNS 查詢中外洩。對策：監控 DNS 異常。</li></ul>`,
mind:'DDoS 無法只靠自己的防火牆解決，因為頻寬在你之前就被塞滿了。最佳答案常常是「與 ISP 或雲端清洗服務合作，並事先規劃」。',
qs:[['公司網站遭到每秒數百 Gbps 的 DDoS 攻擊，對外線路完全塞滿。最有效的對策？',['增加防火牆規則','與 ISP 或雲端 DDoS 清洗服務合作','重開網頁伺服器','封鎖所有國外 IP'],1,'流量在進入公司前就塞滿線路，需上游清洗。'],
['公司要確保使用者查詢 DNS 時拿到的回應沒有被竄改。應部署？',['DNSSEC','DNS over HTTPS','DHCP snooping','NAT'],0,'DNSSEC 以數位簽章驗證 DNS 回應的完整性與來源；DoH 是加密傳輸，保護隱私。'],
['公司發現內部主機持續以異常大量的 DNS 查詢對外傳送編碼資料。最可能是？',['DNS 放大攻擊','DNS 隧道外洩資料','DNS 快取正常更新','DHCP 耗盡'],1,'把資料藏在 DNS 查詢中對外傳送是 DNS 隧道。']],
hw:['做閃卡：三類 DDoS、放大攻擊、Smurf、DNSSEC vs DoH、MAC flooding、Egress filtering、CDN。','寫出「DDoS 應變計畫」管理者版本的 5 個項目。','明天週複習，複習 Domain 4 前半所有閃卡。']},

{w:6,d:6,t:'第 6 週複習：網路架構與攻擊',min:120,goal:'完成 Domain 4（上）心智圖，混合題答對 4／5 以上',
rv:[['DNSSEC 提供什麼？','DNS 回應的完整性與來源驗證，不加密。'],['大規模 DDoS 的最佳對策？','上游 ISP 或雲端清洗服務。'],['DNS 隧道是什麼？','把資料藏在 DNS 查詢中外洩。']],
ls:`<h4>本週重點表</h4>
<div class="tb"><table><tr><th>主題</th><th>一定要會</th></tr>
<tr><td>OSI</td><td>每層協定、設備、攻擊；ARP 在 L2；WAF 在 L7</td></tr>
<tr><td>分段</td><td>DMZ、VLAN（hopping 防護）、微分段、VPC、air gap</td></tr>
<tr><td>新架構</td><td>SDN、SD-WAN、SASE、零信任（PDP／PEP）</td></tr>
<tr><td>設備</td><td>防火牆世代、IDS／IPS、NAC、Proxy、Bastion</td></tr>
<tr><td>無線</td><td>WPA3-Enterprise、802.1X 三角色、EAP-TLS、Evil twin</td></tr>
<tr><td>行動</td><td>MDM、BYOD／COPE／CYOD</td></tr>
<tr><td>攻擊</td><td>DDoS 三類、放大、spoofing、DNS poisoning（DNSSEC）、CDN</td></tr></table></div>
<h4>心智圖</h4>
<p>中心「Domain 4（上）」，枝幹：OSI、分段與架構、網路設備、無線與行動、網路攻擊。</p>`,
mind:'網路題目先判斷「在哪一層」，再判斷「誰負責」：設定是工程師的事，但架構選擇、事先規劃、與 ISP 合作是管理者的事。',
qs:[['公司想讓遠端員工直接連雲端應用，同時統一套用安全政策，不再全部繞回總部 VPN。最適合？',['加大總部頻寬','SASE','增加 VLAN','改用 WEP'],1,'SASE 在雲端提供統一的安全與網路服務。'],
['哪一種 IDS 能看到 TLS 解密後的內容？',['NIDS','HIDS','封包過濾防火牆','交換器'],1,'HIDS 在主機上，能看到解密後的資料與系統行為。'],
['攻擊者大量送出偽造 MAC 位址，使交換器開始廣播所有流量。最佳對策？',['DNSSEC','Port security','WPA3','CDN'],1,'Port security 限制每個 port 可學習的 MAC 數量。'],
['公司 Wi-Fi 使用共用密碼，一名員工離職後，最大的問題是？',['必須重設所有人的 Wi-Fi 密碼','無法使用 VPN','速度變慢','需要更換 AP'],0,'共用密碼無法個別撤銷，這也是建議改用 802.1X 企業版的原因。'],
['下列哪一項最能限制勒索軟體在資料中心內橫向擴散？',['增加頻寬','微分段','更強的 Wi-Fi 加密','CDN'],1,'微分段限制東西向流量，縮小擴散範圍。']],
hw:['完成 Domain 4（上）心智圖。','整理錯題本。','費曼練習：解釋「為什麼零信任不信任內網」。']}
);
