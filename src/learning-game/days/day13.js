// ===== day 13：社交工程（第 3 週 Day 3）=====
Object.assign(KC,{K45:'釣魚家族',K46:'BEC、假託與假冒',K47:'網站類社交工程',K48:'實體類社交工程',K49:'心理原理與對策'});
Object.assign(M,{
M56:['Spear phishing 和 Whaling 搞混','兩個都是「針對特定人」。','魚叉式（Spear）針對特定人或部門；捕鯨（Whaling）專門針對高階主管（CEO、CFO）。鯨魚是最大的魚。','大魚才叫捕鯨。'],
M57:['Vishing 和 Smishing 搞混','名字只差一個字母。','Vishing 的 V 是 Voice（電話）；Smishing 的 S 是 SMS（簡訊）。','V 是聲音，S 是簡訊。'],
M58:['水坑攻擊和 Typosquatting 搞混','兩個都和「網站」有關。','水坑攻擊是入侵目標「常去的真網站」，等他上門；Typosquatting 是註冊「拼錯的假網域」，等人打錯字。','水坑是在真的水池下毒；打錯字是蓋一個假水池。'],
M59:['以為社交工程靠技術就能擋','資安好像都是設備的事。','社交工程攻擊的是「人」，最重要的對策是教育訓練、釣魚演練與流程（回撥、雙人核准），技術只能輔助。','騙人的攻擊，要靠人和流程擋。'],
M60:['以為尾隨只靠監視器就能擋','監視器看得到誰跟進來。','監視器只能事後發現（偵測）；要真正擋住尾隨，用一次只能過一人的門禁閘門或 Access control vestibule（舊稱 mantrap）。','看得到不等於擋得住。']});
Object.assign(CARDS,{
K45:['釣魚家族：用訊息騙人上鉤','<ul><li><b>Phishing 釣魚</b>：大量寄假郵件，廣撒網。</li><li><b>Spear phishing 魚叉式</b>：針對特定人或部門，信裡有你的名字、職稱。</li><li><b>Whaling 捕鯨</b>：專門針對高階主管（CEO、CFO）。</li><li><b>Vishing</b>：V＝Voice，電話詐騙。</li><li><b>Smishing</b>：S＝SMS，簡訊詐騙（「您的包裹地址有誤，請點連結」）。</li></ul>','從大網到大魚：撒網 → 魚叉 → 捕鯨。'],
K46:['BEC、假託與假冒','<ul><li><b>BEC</b>（商業郵件詐騙）：冒充老闆或廠商，要求匯款或「更改匯款帳號」。</li><li><b>Pretexting 假託</b>：編一個情境取得信任：「我是 IT，要幫你更新系統，請給我密碼。」</li><li><b>Impersonation 假冒</b>：冒充某人的身分，例如穿制服、自稱主管。</li></ul>','防 BEC 最有效的流程：匯款或改帳號要<b>雙人核准</b>，並用<b>已知電話回撥</b>確認。'],
K47:['網站類社交工程','<ul><li><b>Watering hole 水坑攻擊</b>：不直接打目標，而是入侵目標常去的網站（例如工程師論壇），等他上門。像在動物常喝水的水池下毒。</li><li><b>Brand impersonation 品牌假冒</b>：仿冒知名品牌的頁面，例如假的 Microsoft 登入頁。</li><li><b>Typosquatting</b>：註冊拼錯的網域，例如 g00gle.com、micros0ft.com。</li><li><b>Misinformation / Disinformation</b>：錯誤資訊／刻意散布的假資訊，用來影響輿論。</li></ul>','Mis 是不小心錯，Dis 是故意騙。'],
K48:['實體類社交工程','<ul><li><b>Tailgating / Piggybacking 尾隨</b>：跟在別人後面通過門禁。對策：門禁閘門、<b>Access control vestibule</b>（兩道門一次只能一人，舊稱 mantrap）、保全。</li><li><b>Shoulder surfing 偷窺</b>：從背後偷看螢幕或鍵盤。對策：防窺片。</li><li><b>Dumpster diving 翻垃圾</b>：翻垃圾找資料。對策：碎紙機。</li></ul>','每個都有一個很具體的對策，考題常直接問。'],
K49:['為什麼人會上當：六個心理按鈕','<ul><li><b>權威</b>：我是你老闆</li><li><b>急迫</b>：今天下班前一定要</li><li><b>稀少</b>：只剩 3 個名額</li><li><b>熟悉</b>：我們之前合作過</li><li><b>社會認同</b>：大家都填了</li><li><b>恐嚇</b>：帳號將被停用</li></ul>','對策：教育訓練、釣魚演練、回撥驗證、雙人核准匯款、郵件標示「外部寄件者」。看到這些按鈕被按，就先停一下。']});
Object.assign(MN,{K45:'撒網、魚叉、捕鯨；V 是聲音，S 是簡訊。',K46:'BEC 改帳號，假託編故事，假冒換身分；匯款雙人核准加回撥。',K47:'水坑在真水池下毒，打錯字蓋假水池；Mis 不小心，Dis 故意。',K48:'尾隨用閘門、偷看用防窺、翻垃圾用碎紙。',K49:'權威、急迫、稀少、熟悉、從眾、恐嚇：按鈕被按就先停。'});
Object.assign(I,{
d13p1:C('專門針對 CEO 的釣魚叫？','K45',[['Whaling 捕鯨',1],['Vishing',0,'M57'],['Smishing',0,'M57'],['Pretexting',0]]),
d13p2:C('冒充廠商寄信說「我們換了銀行帳號，請改匯這裡」，叫？','K46',[['BEC 商業郵件詐騙',1],['Typosquatting',0,'M58'],['水坑攻擊',0,'M58'],['Shoulder surfing',0]]),
d13p3:C('攻擊者入侵目標員工常去的論壇，等他們上去瀏覽時感染。叫？','K47',[['水坑攻擊',1],['Typosquatting',0,'M58'],['Smishing',0,'M57'],['供應鏈攻擊',0,'M53']]),
d13p4:C('防尾隨最有效的實體控制？','K48',[['Access control vestibule',1],['監視器',0,'M60'],['警告標語',0,'M32'],['防窺片',0]]),
r13k41:C('複習：所有可被攻擊的點加起來叫？','K41',[['攻擊面',1],['威脅向量',0,'M51'],['APT',0],['PEP',0]],{explain:'向量是一條路，攻擊面是整片牆。'}),
r13k43:C('複習：預設帳密要什麼時候換？','K43',[['第一次設定時',1],['被入侵後',0,'M52'],['每五年',0],['不用換',0,'M52']],{explain:'出廠密碼等於沒有密碼。'}),
r13k44:C('複習：SolarWinds 事件屬於？','K44',[['供應鏈攻擊',1],['水坑攻擊',0],['內部人員',0,'M49'],['技能不足者',0,'M50']],{explain:'打你信任的人。'}),
d13k45a:C('一封信寫著「王小明經理您好」，假裝是人資部要他填問卷。這比較像？','K45',[['Spear phishing 魚叉式',1],['Phishing 大量撒網',0],['Whaling',0,'M56'],['Vishing',0,'M57']],{alt:'d13k45b',explain:'針對特定人＝魚叉式；他是經理不是高層，所以不是捕鯨。'}),
d13k45b:C('簡訊寫「您的包裹地址有誤，請點連結更新」，叫？','K45',[['Smishing',1],['Vishing',0,'M57'],['Whaling',0,'M56'],['BEC',0]],{explain:'S＝SMS。'}),
d13k45c:C('有人打電話假裝銀行客服，要你唸出驗證碼。叫？','K45',[['Vishing',1],['Smishing',0,'M57'],['Typosquatting',0,'M58'],['Tailgating',0]],{explain:'V＝Voice。'}),
d13k46a:C('有人來電：「我是 IT 部的阿德，系統要更新，請給我你的密碼。」這種編情境取信的手法叫？','K46',[['Pretexting 假託',1],['Whaling',0,'M56'],['Dumpster diving',0],['Typosquatting',0,'M58']],{alt:'d13k46b',explain:'編故事＝假託。'}),
d13k46b:C('防 BEC「改匯款帳號」最有效的流程控制？','K46',[['雙人核准，並用已知電話回撥廠商確認',1],['加裝防火牆',0,'M59'],['把郵件加密',0,'M29'],['換更長的密碼',0]],{explain:'騙人的攻擊，要靠人和流程擋。'}),
d13k47a:C('攻擊者註冊了 micros0ft.com（數字 0）。這叫？','K47',[['Typosquatting',1],['水坑攻擊',0,'M58'],['Whaling',0,'M56'],['Pretexting',0]],{alt:'d13k47b',explain:'拼錯的假網域。'}),
d13k47b:C('「刻意」散布假消息來影響輿論，叫？','K47',[['Disinformation',1],['Misinformation',0],['Smishing',0,'M57'],['Vishing',0,'M57']],{explain:'Dis 是故意，Mis 是不小心錯。'}),
d13k48a:C('有人在咖啡廳從你背後偷看你輸入密碼。對策？','K48',[['防窺片、注意周遭',1],['碎紙機',0],['門禁閘門',0,'M60'],['NAT',0,'M11']],{alt:'d13k48b',explain:'Shoulder surfing → 防窺片。'}),
d13k48b:C('有人翻公司垃圾桶找到印著帳號的舊報表。對策？','K48',[['碎紙機與機密文件銷毀流程',1],['防窺片',0],['監視器就夠',0,'M60'],['改用 HTTPS',0]],{explain:'Dumpster diving → 碎紙。'}),
d13k49a:C('「帳號將在 24 小時內停用，請立即驗證！」主要利用哪兩個心理按鈕？','K49',[['急迫與恐嚇',1],['稀少與熟悉',0],['社會認同與權威',0],['都沒有',0]],{alt:'d13k49b',explain:'限時＝急迫，停用＝恐嚇。'}),
d13k49b:C('攻擊者打電話自稱 IT 要求重設密碼，主要利用？','K49',[['權威',1],['稀少',0],['社會認同',0],['熟悉',0]],{explain:'自稱有權力的人＝權威。'}),
d13c1:C('情境：財務長收到一封指名給他、要求緊急匯款的信。這是？','K45',[['Whaling（若冒充老闆或廠商要匯款，也是 BEC）',1],['大量撒網的 Phishing',0],['Smishing',0,'M57'],['水坑攻擊',0,'M58']],{explain:'針對高層＝捕鯨。'}),
d13c2:C('情境：穿著快遞制服的人說要送貨，跟著員工刷卡進了辦公區。這是哪些手法？','K48',[['假冒加上尾隨',1],['Typosquatting',0,'M58'],['Vishing',0,'M57'],['Dumpster diving',0]],{explain:'穿制服＝假冒，跟進門＝尾隨。'}),
d13c3:C('情境：釣魚信說「部門裡 95% 的人都已經填好了，就差你」。這是？','K49',[['社會認同',1],['權威',0],['稀少',0],['恐嚇',0]],{explain:'大家都做了＝社會認同。'}),
d13c4:C('情境：哪一個是對付社交工程「最根本」的對策？','K49',[['教育訓練與釣魚演練',1],['換更貴的防火牆',0,'M59'],['把所有 port 關掉',0,'M59'],['裝 Honeypot',0]],{explain:'攻擊的是人，就要訓練人。'}),
d13c5:C('情境：員工收到假的 Microsoft 登入頁，Logo、版面都一模一樣。這叫？','K47',[['Brand impersonation 品牌假冒',1],['Typosquatting',0,'M58'],['水坑攻擊',0,'M58'],['Vishing',0,'M57']],{explain:'仿冒品牌頁面。'}),
d13q1:C('針對 CEO 的釣魚叫？','K45',[['Whaling',1],['Vishing',0,'M57'],['Smishing',0,'M57'],['Pretexting',0]]),
d13q2:C('攻擊者入侵目標常瀏覽的網站叫？','K47',[['Watering hole',1],['Typosquatting',0,'M58'],['Pharming',0],['Tailgating',0]]),
d13q3:C('註冊 micros0ft.com 叫？','K47',[['Typosquatting',1],['Brand impersonation',0],['Phishing',0],['Whaling',0,'M56']]),
d13q4:C('攻擊者打電話自稱 IT 要求重設密碼，利用的心理原理主要是？','K49',[['權威',1],['稀少',0],['社會認同',0],['熟悉',0]]),
d13q5:C('防尾隨最有效的實體控制？','K48',[['Access control vestibule',1],['CCTV',0,'M60'],['警告標語',0,'M32'],['防窺片',0]]),
d13x1:C('應用題：會計收到「老闆」的 LINE 訊息：「我在開會不方便講電話，請在下午三點前先匯 50 萬給這個帳號，很急，別跟別人說。」哪個判斷與處理最完整？','X',[['這是 BEC，利用權威與急迫；不回覆該訊息，用已知電話直接打給老闆確認，並依雙人核准流程',1],['老闆的頭像沒錯，照做就好',0,'M55'],['這是水坑攻擊，要更新瀏覽器',0,'M58'],['這是 Typosquatting，要封鎖網域',0,'M58']]),
d13x2:C('應用題：公司想降低社交工程風險，預算只夠做一件事。下列哪一個「最」有效？','X',[['定期教育訓練加釣魚演練，並建立回撥與雙人核准流程',1],['把所有員工電腦換新',0,'M59'],['多買一台防火牆',0,'M59'],['在門口貼「小心詐騙」標語就好',0,'M32']])});
Object.assign(MC,{
whal:{q:'針對高階主管的釣魚？',a:'Whaling',opts:['Whaling','Spear phishing','Smishing','Vishing']},
vish:{q:'電話詐騙叫？',a:'Vishing',opts:['Vishing','Smishing','Whaling','Pretexting']},
smish:{q:'簡訊釣魚叫？',a:'Smishing',opts:['Smishing','Vishing','Phishing','BEC']},
wh:{q:'入侵目標常去的網站？',a:'Watering hole',opts:['Watering hole','Typosquatting','Tailgating','Whaling']},
typo:{q:'註冊 g00gle.com 這類網域？',a:'Typosquatting',opts:['Typosquatting','Watering hole','Brand impersonation','Pharming']},
acv:{q:'防尾隨的兩道門設計？',a:'Access control vestibule',opts:['Access control vestibule','CCTV','防窺片','碎紙機']}});
DAYS[13]={title:'第十三堂課：社交工程',sub:'社交工程',wk:3,hero:'今天的壞人不打電腦，專門騙人！一封寫著你名字的信、一通自稱 IT 的電話、一個跟著你進門的「快遞員」。我們來認識這些手法，練習在被按下心理按鈕時先停一下。',ks:['K45','K46','K47','K48','K49'],
PRE:['d13p1','d13p2','d13p3','d13p4'],REV:{base:['r13k41','r13k43','r13k44'],fix:{K41:'d12k41b',K42:'d12k42c',K43:'d12k43b',K44:'d12k44b'},cards:['asurf','sc','callb','nac','dcred']},
LESSON:['@K45','d13k45a','d13k45b','d13k45c','@K46','d13k46a','d13k46b','@K47','d13k47a','d13k47b','@K48','d13k48a','d13k48b','@K49','d13k49a','d13k49b'],
MIX:['d13c1','d13c2','d13c3','d13c4','d13c5'],
POST:['d13q1','d13q2','d13q3','d13q4','d13q5','d13x1','d13x2'],next:'惡意程式',nextKs:['K45','K47','K49']};
