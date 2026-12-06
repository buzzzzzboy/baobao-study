// ===== day 19：緩解措施與攻擊指標（第 4 週 Day 4）=====
Object.assign(KC,{K71:'縮小範圍：分段、隔離、存取控制',K72:'減少弱點：修補、強化、設定、除役',K73:'管住執行與權限',K74:'登入類攻擊指標',K75:'系統與日誌類攻擊指標'});
Object.assign(M,{
M82:['分段和隔離搞混','都是把東西分開。','Segmentation 分段是平常就把網路切成不同區（VLAN、子網），限制攻擊擴散範圍；Isolation 隔離是把「已受感染或高風險」的主機單獨關起來。','分段是蓋隔間，隔離是把病人送進隔離病房。'],
M83:['以為加密能擋攻擊擴散','加密好像什麼都能擋。','加密保護的是機密性（被偷也看不懂），不會阻止惡意程式在網路裡橫向移動。限制擴散要靠分段。','加密是上鎖的箱子，分段是防火牆隔間。'],
M84:['Impossible travel 和 Concurrent session 搞混','都是「同一帳號在不同地方」。','Impossible travel 是「先後」兩次登入的距離短時間內不可能到；Concurrent session usage 是「同時」有多個連線在用同一帳號。','一個看先後，一個看同時。'],
M85:['以為無法修補的舊系統只能照用','不能修好像就沒辦法了。','不能修補時，用補償性控制：把它分段或隔離到獨立 VLAN，只允許必要的連線；最後的根本解是除役（Decommissioning）。','修不了就關起來，最後換掉。'],
M86:['以為日誌變多一定是正常','日誌多代表系統很健康。','Out-of-cycle logging 是在不該有活動的時間（例如半夜沒人時）出現日誌，常是攻擊跡象；日誌突然消失（Missing logs）也是。','該安靜時吵、該有時沒有，都不對勁。']});
Object.assign(CARDS,{
K71:['縮小範圍：分段、隔離、存取控制','<ul><li><b>Segmentation 分段</b>：用 VLAN、子網把網路切開，限制攻擊擴散。限制勒索軟體橫向移動最有效。</li><li><b>Isolation 隔離</b>：把受感染或高風險的主機單獨隔開。</li><li><b>Access control 存取控制</b>：用 ACL、權限設定決定誰能碰什麼。</li></ul>','考題問「限制擴散」，先想分段；問「已經中毒的那台」，想隔離。'],
K72:['減少弱點：修補、強化、設定、除役','<ul><li><b>Patching 修補</b>：修好已知弱點。</li><li><b>Hardening 強化</b>：關掉不用的 port 和服務、改預設密碼、裝 EDR、開主機防火牆。</li><li><b>Configuration enforcement 設定強制</b>：確保每台系統都符合安全基準，不會被改歪。</li><li><b>Decommissioning 除役</b>：汰換舊系統，並清除裡面的資料。</li></ul>','修不了的舊系統：先分段隔離（補償性控制），最後除役。'],
K73:['管住執行與權限','<ul><li><b>Application allow list 應用程式允許清單</b>：只准跑核准的程式，未知的一律擋，連零時差惡意程式也跑不起來。</li><li><b>Least privilege 最小權限</b>：只給完成工作需要的權限。</li><li><b>Encryption 加密</b>：保護機密性，被偷了也看不懂。</li><li><b>Monitoring 監控</b>：早期發現異常。</li></ul>','防員工執行未核准的程式 → 允許清單。被偷了也不怕 → 加密。'],
K74:['登入類攻擊指標','<ul><li><b>Account lockout</b>：帳號被鎖，可能有人在暴力破解。</li><li><b>Concurrent session usage</b>：同一個帳號「同時」在多處登入。</li><li><b>Impossible travel</b>：09:00 台北登入、09:05 德國登入，人不可能移動這麼快，帳號可能已被盜。</li></ul>','一個看先後，一個看同時。'],
K75:['系統與日誌類攻擊指標','<ul><li><b>Blocked content</b>：防護系統擋下的東西突然變多。</li><li><b>Resource consumption / inaccessibility</b>：CPU、頻寬暴增，或服務連不上。</li><li><b>Out-of-cycle logging</b>：在不該有活動的時間產生日誌。</li><li><b>Missing logs</b>：日誌被刪，常代表攻擊者在清痕跡。</li><li><b>Published / documented</b>：在網路上看到公司資料被公開。</li></ul>','日誌半夜 02:00 出現缺口？最可能是有人在擦腳印。']});
Object.assign(MN,{K71:'分段蓋隔間、隔離送病房、ACL 管門禁。',K72:'修補補洞、強化關門、設定守基準、除役換新。',K73:'允許清單只放熟人，最小權限只給剛好。',K74:'鎖住是有人猛敲；先後太遠是不可能的旅行；同時多處是並行登入。',K75:'該安靜時吵、該有時沒有、資料出現在網路上，都是警訊。'});
Object.assign(I,{
d19p1:C('一台舊系統必須連網但無法修補，最好的處理？','K71',[['放進獨立 VLAN，只允許必要連線',1],['照常使用',0,'M85'],['只加密硬碟',0,'M83'],['多裝一套防毒就好',0,'M54']]),
d19p2:C('要防止員工執行未經核准的程式，用？','K73',[['Application allow list',1],['加密',0,'M83'],['監控',0],['除役',0]]),
d19p3:C('某帳號 09:00 從台北登入、09:05 從德國登入，這是？','K74',[['Impossible travel',1],['Concurrent session usage',0,'M84'],['Account lockout',0],['Blocked content',0]]),
d19p4:C('限制勒索軟體橫向擴散，最有效的架構措施？','K71',[['網路分段',1],['加密',0,'M83'],['監控',0],['修補',0]]),
r19k66:C('複習：很多帳號各失敗一次、密碼都一樣？','K66',[['Password spraying',1],['Brute force',0,'M77'],['Rainbow table',0],['Credential stuffing',0,'M78']],{explain:'每扇門敲一下。'}),
r19k68:C('複習：hash 被偷走後，帳號鎖定有用嗎？','K68',[['沒用，是離線攻擊',1],['有用',0,'M79'],['只對管理員有用',0,'M79'],['要看密碼長度',0]],{explain:'在自己家算，你的門鎖管不到。'}),
r19k70:C('複習：從 VM 逃到 Hypervisor？','K70',[['VM escape',1],['Side loading',0,'M81'],['Jailbreak',0,'M81'],['EOL',0]],{explain:'從房間逃到整棟大樓。'}),
d19k71a:C('IT 發現一台電腦中了勒索軟體，第一步該對它做什麼？','K71',[['隔離（Isolation）',1],['加密它的硬碟',0,'M83'],['幫它打修補就好',0],['除役並丟掉',0]],{alt:'d19k71b',explain:'已經中毒的那台，送隔離病房。'}),
d19k71b:C('分段（Segmentation）和隔離（Isolation）的差別？','K71',[['分段是平時切網路區塊，隔離是把出事或高風險的主機單獨關起來',1],['兩個完全一樣',0,'M82'],['分段是加密，隔離是備份',0,'M83'],['隔離是平時做，分段是出事才做',0,'M82']],{explain:'蓋隔間 vs 送病房。'}),
d19k72a:C('新伺服器上線前，關掉用不到的服務和 port、改預設密碼、開主機防火牆，叫？','K72',[['Hardening 強化',1],['Decommissioning',0],['Isolation',0,'M82'],['Monitoring',0]],{alt:'d19k72b',explain:'把多開的門關起來。'}),
d19k72b:C('一台舊系統無法修補，又已經不再需要，最根本的處理？','K72',[['Decommissioning 除役（並清除資料）',1],['繼續用但多看日誌',0,'M85'],['加密就好',0,'M83'],['設定強制',0]],{explain:'修不了又不需要，就換掉。'}),
d19k72c:C('確保所有電腦都符合公司的安全基準、不會被人改掉，叫？','K72',[['Configuration enforcement',1],['Hardening 一次就好',0],['Decommissioning',0],['Isolation',0,'M82']],{explain:'持續守住基準。'}),
d19k73a:C('最小權限（Least privilege）的定義？','K73',[['只給完成工作需要的最少權限',1],['給所有人管理員權限比較方便',0],['只給主管權限',0],['每個人權限都一樣',0]],{alt:'d19k73b',explain:'剛好就好。'}),
d19k73b:C('筆電被偷了，哪個措施讓資料仍然安全？','K73',[['全碟加密',1],['網路分段',0,'M83'],['應用程式允許清單',0],['監控',0]],{explain:'被偷也看不懂。'}),
d19k74a:C('同一個帳號此刻同時有台北和東京兩條連線在用，這是？','K74',[['Concurrent session usage',1],['Impossible travel',0,'M84'],['Account lockout',0],['Missing logs',0,'M86']],{alt:'d19k74b',explain:'同時多處。'}),
d19k74b:C('很多帳號突然一直被鎖住，最可能代表？','K74',[['有人在暴力破解或猜密碼',1],['系統正常更新',0],['日誌被刪',0,'M86'],['資料被公開',0]],{explain:'鎖住是有人猛敲。'}),
d19k75a:C('日誌在凌晨 02:00 出現一段缺口，最可能代表？','K75',[['攻擊者刪日誌清痕跡',1],['系統在休息',0,'M86'],['硬碟太大',0],['正常的日誌輪替',0,'M86']],{alt:'d19k75b',explain:'該有的時候沒有。'}),
d19k75b:C('資安人員在暗網論壇看到公司的客戶名單被張貼，這個指標叫？','K75',[['Published / documented',1],['Blocked content',0],['Out-of-cycle logging',0,'M86'],['Account lockout',0]],{explain:'資料出現在網路上。'}),
d19c1:C('情境：週日凌晨沒人上班，財務伺服器卻產生大量存取日誌。這是？','K75',[['Out-of-cycle logging',1],['Missing logs',0,'M86'],['Concurrent session',0,'M84'],['正常現象',0,'M86']]),
d19c2:C('情境：某工廠控制電腦跑 EOL 系統，換掉要等明年。現在最合適？','K71',[['分段到獨立 VLAN 並只允許必要連線',1],['照常接在辦公網路',0,'M85'],['只裝防毒',0,'M54'],['加密硬碟就好',0,'M83']]),
d19c3:C('情境：郵件閘道今天擋下的惡意附件是平常的 20 倍。這個指標是？','K75',[['Blocked content',1],['Missing logs',0,'M86'],['Impossible travel',0,'M84'],['Published',0]]),
d19c4:C('情境：新進員工一開始就拿到所有系統的管理員權限，違反哪個原則？','K73',[['最小權限',1],['分段',0,'M82'],['除役',0],['加密',0,'M83']]),
d19c5:C('情境：網站突然連不上，CPU 跑滿，頻寬也爆了。這個指標是？','K75',[['Resource consumption / inaccessibility',1],['Account lockout',0],['Out-of-cycle logging',0],['Published',0]]),
d19q1:C('限制攻擊擴散範圍最有效？','K71',[['分段',1],['加密',0,'M83'],['監控',0],['修補',0]]),
d19q2:C('關掉不用的服務與 port、改預設密碼？','K72',[['Hardening',1],['Isolation',0,'M82'],['Decommissioning',0],['Monitoring',0]]),
d19q3:C('只准跑核准的程式？','K73',[['Application allow list',1],['Least privilege',0],['Encryption',0,'M83'],['Segmentation',0,'M82']]),
d19q4:C('同一帳號同時在兩地使用？','K74',[['Concurrent session usage',1],['Impossible travel',0,'M84'],['Blocked content',0],['Missing logs',0]]),
d19q5:C('日誌被刪掉，常代表？','K75',[['攻擊者清痕跡',1],['系統很健康',0,'M86'],['硬碟滿了，正常',0],['被除役',0]]),
d19q6:C('無法修補的系統，暫時的補償性控制？','K71',[['分段或隔離',1],['照常使用',0,'M85'],['只加密',0,'M83'],['刪掉日誌',0]]),
d19x1:C('應用題：SOC 一個早上看到：①總務帳號 08:00 台北登入、08:10 巴西登入 ②那台總務電腦 CPU 滿載並連向陌生 IP ③伺服器 03:00–04:00 的日誌不見了。最完整的判斷與第一步？','X',[['Impossible travel、資源異常、Missing logs 都指向入侵；先隔離那台電腦、停用並重設該帳號，再啟動事件處理',1],['只是員工出差，不用處理',0,'M84'],['日誌少一段是正常的',0,'M86'],['先把整個網路加密',0,'M83']],{explain:'多個指標一起出現，就先止血。'}),
d19x2:C('應用題：公司只能挑一個新措施，目標是「就算有一台中了勒索軟體，也不會擴散到整個公司」。選哪個？','X',[['網路分段',1],['全碟加密',0,'M83'],['更多監控螢幕',0],['延長密碼長度',0]],{explain:'限制擴散，就蓋隔間。'})});
Object.assign(MC,{
seg:{q:'限制攻擊擴散？',a:'分段',opts:['分段','加密','監控','除役']},
iso:{q:'把已中毒的主機關起來？',a:'隔離',opts:['隔離','分段','強化','除役']},
hard:{q:'關掉不用的服務與 port？',a:'Hardening',opts:['Hardening','Decommissioning','Monitoring','Encryption']},
allow:{q:'只准跑核准程式？',a:'Application allow list',opts:['Application allow list','Least privilege','DLP','Encryption']},
conc:{q:'同一帳號同時多處登入？',a:'Concurrent session usage',opts:['Concurrent session usage','Impossible travel','Account lockout','Blocked content']},
ooc:{q:'沒人的時間出現日誌？',a:'Out-of-cycle logging',opts:['Out-of-cycle logging','Missing logs','Published','Resource consumption']}});
DAYS[19]={title:'第十九堂課：緩解措施與攻擊指標',sub:'緩解措施與攻擊指標',wk:4,hero:'這三天看了好多攻擊，今天換整理防守的工具箱！考試最常問「哪一個措施最能解決這個問題」，所以每個工具都要知道它是解決什麼的。再練習從帳號和日誌的怪現象，看出有人闖進來了。',ks:['K71','K72','K73','K74','K75'],
PRE:['d19p1','d19p2','d19p3','d19p4'],REV:{base:['r19k66','r19k68','r19k70'],fix:{K66:'d18k66b',K67:'d18k67b',K68:'d18k68b',K69:'d18k69b',K70:'d18k70b'},cards:['spray','stuff','offl','zday','vmesc','side']},
LESSON:['@K71','d19k71a','d19k71b','@K72','d19k72a','d19k72b','d19k72c','@K73','d19k73a','d19k73b','@K74','d19k74a','d19k74b','@K75','d19k75a','d19k75b'],
MIX:['d19c1','d19c2','d19c3','d19c4','d19c5'],
POST:['d19q1','d19q2','d19q3','d19q4','d19q5','d19q6','d19x1','d19x2'],next:'第 4 週總複習',nextKs:['K71','K74','K75']};
