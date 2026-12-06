// ===== day 53：易混淆名詞（下）（第 11 週 Day 3）=====
Object.assign(KC,{K208:'暴力破解與密碼噴灑、邪惡雙胞胎與流氓 AP',K209:'增量與差異備份、RTO 與 RPO',K210:'熱站溫站冷站、圍堵與根除',K211:'SAML、OAuth、OIDC 與 DAC、MAC',K212:'政策與指引、固有與殘餘風險'});
Object.assign(M,{
M218:['Evil twin 和 rogue AP 搞混','都是多出來的 AP。','Rogue AP 流氓 AP 是有人（常常是員工）私自接在公司網路上的 AP，開了一個後門；Evil twin 邪惡雙胞胎是攻擊者架一個和公司同名的假 AP，騙使用者連上去。','流氓是偷接進來，雙胞胎是假冒名字。'],
M219:['增量和差異備份搞反','差異備份只備份昨天改的。','增量備份只備份「上次任何備份」之後改的，備份快、還原慢（要完整加每一份增量）；差異備份備份「上次完整備份」之後改的，越來越大、還原快（完整加最後一份差異）。','增量一小塊一小塊，還原要全部；差異越滾越大，還原只要兩份。'],
M220:['RTO 和 RPO 搞反','RPO 是多久要恢復。','RTO 復原時間目標是「多久要恢復服務」；RPO 復原點目標是「最多能接受遺失多久的資料」，決定備份頻率。','RTO 看時鐘往後（多久修好），RPO 看時鐘往前（掉多少資料）。'],
M221:['熱站和冷站搞反','冷站最快，因為已經準備好了。','熱站設備和資料都準備好，幾分鐘到幾小時就能接手，最貴；溫站有設備但資料要補；冷站只有空間和電，要從頭裝，最便宜也最慢。','熱的馬上能用，冷的要從頭來。'],
M222:['以為 OAuth 負責驗證身分','用 Google 登入就是 OAuth 驗證。','OAuth 只負責授權，讓第三方 App 取得存取權；OIDC 是建在 OAuth 上面的身分層，負責驗證你是誰；SAML 是用 XML 的企業 SSO 標準。','SAML 企業 XML，OAuth 給鑰匙，OIDC 加身分證。']});
Object.assign(CARDS,{
K208:['暴力破解與密碼噴灑、邪惡雙胞胎與流氓 AP','<div class="scroll"><table class="res"><thead><tr><th>名詞</th><th>重點</th></tr></thead><tbody><tr><td><b>Brute force 暴力破解</b></td><td>對<b>一個帳號</b>試很多密碼，容易觸發鎖定</td></tr><tr><td><b>Password spraying 噴灑</b></td><td>對<b>很多帳號</b>各試少數常見密碼，避開鎖定</td></tr><tr><td><b>Rogue AP 流氓 AP</b></td><td>私自接進公司網路的 AP，開了後門</td></tr><tr><td><b>Evil twin 邪惡雙胞胎</b></td><td>攻擊者架<b>同名</b>的假 AP，騙人連上</td></tr></tbody></table></div>','一個帳號試很多是暴力，很多帳號試一個是噴灑；流氓是偷接進來，雙胞胎是假冒名字。'],
K209:['增量與差異備份、RTO 與 RPO','<div class="scroll"><table class="res"><thead><tr><th>名詞</th><th>重點</th></tr></thead><tbody><tr><td><b>Incremental 增量</b></td><td>備份上次<b>任何備份</b>後的變更；備份快、還原慢</td></tr><tr><td><b>Differential 差異</b></td><td>備份上次<b>完整備份</b>後的變更；越來越大、還原快</td></tr><tr><td><b>RTO</b></td><td>多久要恢復服務</td></tr><tr><td><b>RPO</b></td><td>最多能掉多久的資料，決定備份頻率</td></tr></tbody></table></div>','增量要全部，差異只要兩份；RTO 多久修好，RPO 掉多少資料。'],
K210:['熱站溫站冷站、圍堵與根除','<div class="scroll"><table class="res"><thead><tr><th>名詞</th><th>重點</th></tr></thead><tbody><tr><td><b>Hot site 熱站</b></td><td>設備和資料都齊，最快接手，最貴</td></tr><tr><td><b>Warm site 溫站</b></td><td>有設備，資料要補</td></tr><tr><td><b>Cold site 冷站</b></td><td>只有空間和電，最便宜最慢</td></tr><tr><td><b>Containment 圍堵</b></td><td>先關門：隔離主機、停用帳號，不讓它擴散</td></tr><tr><td><b>Eradication 根除</b></td><td>把火源滅掉：移除惡意程式、修補漏洞、重設密碼</td></tr></tbody></table></div>','熱的馬上能用，冷的要從頭來；先關門再滅火。'],
K211:['SAML、OAuth、OIDC 與 DAC、MAC','<div class="scroll"><table class="res"><thead><tr><th>名詞</th><th>重點</th></tr></thead><tbody><tr><td><b>SAML</b></td><td>用 XML 的企業 SSO，驗證加授權</td></tr><tr><td><b>OAuth</b></td><td><b>只管授權</b>，讓 App 取得存取權杖</td></tr><tr><td><b>OIDC</b></td><td>建在 OAuth 上，<b>加上身分驗證</b>（ID token）</td></tr><tr><td><b>DAC</b></td><td>資料擁有者自己決定給誰權限</td></tr><tr><td><b>MAC</b></td><td>系統依標籤和許可等級強制決定，使用者不能改</td></tr></tbody></table></div>','SAML 企業 XML，OAuth 給鑰匙，OIDC 加身分證；DAC 主人說了算，MAC 制度說了算。'],
K212:['政策與指引、固有與殘餘風險','<div class="scroll"><table class="res"><thead><tr><th>名詞</th><th>重點</th></tr></thead><tbody><tr><td><b>Policy 政策</b></td><td>高層的強制方向，說「要做什麼」</td></tr><tr><td><b>Guideline 指引</b></td><td><b>建議</b>，不強制</td></tr><tr><td><b>Inherent risk 固有風險</b></td><td>還沒加控制前的風險</td></tr><tr><td><b>Residual risk 殘餘風險</b></td><td>加了控制之後剩下的風險</td></tr></tbody></table></div>','政策是命令，指引是建議；加之前是固有，加完剩下是殘餘。']});
Object.assign(MN,{K208:'一個帳號試很多是暴力，很多帳號試一個是噴灑；流氓是偷接進來，雙胞胎是假冒名字。',K209:'增量要全部，差異只要兩份；RTO 多久修好，RPO 掉多少資料。',K210:'熱的馬上能用，冷的要從頭來；先關門再滅火。',K211:'SAML 企業 XML，OAuth 給鑰匙，OIDC 加身分證；DAC 主人說了算，MAC 制度說了算。',K212:'政策是命令，指引是建議；加之前是固有，加完剩下是殘餘。'});
Object.assign(I,{
d53p1:C('很多帳號各試一個常見密碼，叫？','K208',[['Password spraying',1],['Brute force',0,'M77'],['Evil twin',0],['Credential stuffing',0]]),
d53p2:C('「最多只能掉 1 小時的資料」是哪個指標？','K209',[['RPO',1],['RTO',0,'M220'],['MTTR',0],['MTBF',0]]),
d53p3:C('設備和資料都已準備好、能最快接手的備援站點？','K210',[['熱站',1],['冷站',0,'M221'],['溫站',0],['雲端儲存',0]]),
d53p4:C('建在 OAuth 上、加上身分驗證的是？','K211',[['OIDC',1],['SAML',0],['OAuth 本身',0,'M222'],['LDAP',0]]),
r53k204:C('複習：Alice 要讓 Bob 確定訊息是她寫的，用哪把鑰匙簽？','K204',[['Alice 的私鑰',1],['Alice 的公鑰',0,'M215'],['Bob 的公鑰',0,'M215'],['Bob 的私鑰',0]],{explain:'簽章用自己的私鑰。'}),
r53k205:C('複習：只偵測告警、不會擋的是？','K205',[['IDS',1],['IPS',0,'M217'],['WAF',0],['防火牆',0]],{explain:'IDS 只會叫。'}),
r53k207:C('複習：借用使用者已登入的身分偷偷送出請求？','K207',[['CSRF',1],['XSS',0],['Whaling',0],['SQL injection',0]],{explain:'CSRF 借你的身分。'}),
d53k208a:C('員工在辦公桌下私自接了一台家用無線基地台到公司網路，這是？','K208',[['Rogue AP',1],['Evil twin',0,'M218'],['Bluejacking',0],['Jamming',0]],{alt:'d53k208b',explain:'偷接進來。'}),
d53k208b:C('咖啡店出現兩個叫「Cafe_WiFi」的網路，其中一個是攻擊者架的。這是？','K208',[['Evil twin',1],['Rogue AP',0,'M218'],['Password spraying',0],['War driving',0]],{explain:'假冒名字。'}),
d53k208c:C('一個帳號在 5 分鐘內被試了 2000 次密碼後被鎖定。這是？','K208',[['Brute force',1],['Password spraying',0,'M77'],['Evil twin',0],['Beaconing',0]],{explain:'一個帳號試很多。'}),
d53k209a:C('週日完整備份，週一到週五每天增量備份。週五早上要還原，需要？','K209',[['週日完整加週一到週四每一份增量',1],['週日完整加週四那份就好',0,'M219'],['只要週四那份',0],['只要週日完整',0]],{alt:'d53k209b',explain:'增量要全部。'}),
d53k209b:C('週日完整備份，每天差異備份。週五早上要還原，需要？','K209',[['週日完整加週四那份差異',1],['週日完整加每一份差異',0,'M219'],['只要週四差異',0],['只要週日完整',0]],{explain:'差異只要兩份。'}),
d53k209c:C('「系統當機後 4 小時內要恢復服務」是哪個指標？','K209',[['RTO',1],['RPO',0,'M220'],['ALE',0],['SLE',0]],{explain:'多久修好。'}),
d53k210a:C('預算有限、可以接受好幾天才恢復，選哪種備援站點？','K210',[['冷站',1],['熱站',0,'M221'],['溫站',0],['雙主動資料中心',0]],{alt:'d53k210b',explain:'最便宜也最慢。'}),
d53k210b:C('發現被入侵的帳號，先停用它，屬於？','K210',[['Containment 圍堵',1],['Eradication 根除',0,'M169'],['Recovery',0],['Lessons learned',0]],{explain:'先關門。'}),
d53k210c:C('移除主機上的惡意程式並修補被利用的漏洞，屬於？','K210',[['Eradication 根除',1],['Containment',0,'M166'],['Preparation',0],['Detection',0]],{explain:'把火源滅掉。'}),
d53k211a:C('App 想取得你 Google 相簿的存取權，但不需要知道你是誰，用？','K211',[['OAuth',1],['OIDC',0],['SAML',0],['Kerberos',0]],{alt:'d53k211b',explain:'OAuth 給鑰匙。'}),
d53k211b:C('檔案擁有者可以自己決定把讀取權給誰，屬於？','K211',[['DAC',1],['MAC',0,'M139'],['RBAC',0],['ABAC',0]],{explain:'主人說了算。'}),
d53k212a:C('「建議使用密碼管理員」屬於？','K212',[['Guideline',1],['Policy',0,'M187'],['Standard',0,'M188'],['Procedure',0]],{alt:'d53k212b',explain:'只是建議。'}),
d53k212b:C('裝了防火牆和 EDR 之後還剩下的風險叫？','K212',[['Residual risk',1],['Inherent risk',0,'M196'],['Risk appetite',0,'M195'],['ALE',0]],{explain:'加完剩下的。'}),
d53c1:C('情境：一夜之間，500 個不同帳號各出現一次「Spring2026!」登入失敗。最可能是？','K208',[['Password spraying',1],['Brute force',0,'M77'],['Evil twin',0],['正常忘記密碼',0]]),
d53c2:C('情境：公司要求「最多只能掉 15 分鐘的交易資料，但服務可以 8 小時內恢復」。哪個說法對？','K209',[['RPO 15 分鐘、RTO 8 小時',1],['RTO 15 分鐘、RPO 8 小時',0,'M220'],['兩個都是 15 分鐘',0],['兩個都是 8 小時',0]]),
d53c3:C('情境：員工用公司帳號一鍵登入 Salesforce、Workday 等多個企業 SaaS，使用 XML 斷言。這是？','K211',[['SAML',1],['OAuth',0,'M222'],['OIDC',0],['RADIUS',0]]),
d53c4:C('情境：銀行的交易系統一分鐘都不能停，備援站點選？','K210',[['熱站',1],['冷站',0,'M221'],['溫站',0],['只有異地備份帶',0]]),
d53q1:C('對一個帳號試很多密碼？','K208',[['Brute force',1],['Spraying',0,'M77'],['Evil twin',0],['Rogue AP',0]]),
d53q2:C('攻擊者架同名假 AP？','K208',[['Evil twin',1],['Rogue AP',0,'M218'],['Jamming',0],['Bluesnarfing',0]]),
d53q3:C('備份上次完整備份後的所有變更？','K209',[['差異備份',1],['增量備份',0,'M219'],['快照',0],['完整備份',0]]),
d53q4:C('多久要恢復服務？','K209',[['RTO',1],['RPO',0,'M220'],['MTBF',0],['ARO',0]]),
d53q5:C('只有空間和電的備援站點？','K210',[['冷站',1],['熱站',0,'M221'],['溫站',0],['雲端',0]]),
d53q6:C('系統依標籤強制決定存取？','K211',[['MAC',1],['DAC',0,'M139'],['RBAC',0],['OAuth',0,'M222']]),
d53x1:C('應用題：公司要求「最多掉 1 小時資料、4 小時內恢復、每天還原要快」。最適合的組合？','X',[['每小時做差異或更頻繁的備份以符合 RPO 1 小時，並準備熱站或溫站以符合 RTO 4 小時',1],['每週完整備份加冷站',0,'M221'],['把 RTO 和 RPO 都設成 1 天',0,'M220'],['只做每天增量備份就能達到 RPO 1 小時',0,'M219']],{explain:'RPO 決定備份頻率，RTO 決定站點。'}),
d53x2:C('應用題：新 App 想讓使用者「用 Google 帳號登入，並讀取他的行事曆」。正確的說法？','X',[['用 OIDC 驗證身分，加上 OAuth 授權讀取行事曆',1],['只用 OAuth 就能驗證身分',0,'M222'],['用 SAML 授權 App 讀行事曆',0],['用 DAC 讓 Google 決定',0]],{explain:'OIDC 加身分證，OAuth 給鑰匙。'})});
Object.assign(MC,{
eviltw:{q:'攻擊者架同名的假 AP？',a:'Evil twin',opts:['Evil twin','Rogue AP','Jamming','War driving']},
incdiff:{q:'還原時只要完整備份加最後一份的是？',a:'差異備份',opts:['差異備份','增量備份','快照','鏡像']},
rtorpo:{q:'最多能掉多久資料的指標？',a:'RPO',opts:['RPO','RTO','MTTR','MTBF']},
hotsite:{q:'最快接手、最貴的備援站點？',a:'熱站',opts:['熱站','溫站','冷站','行動站']},
oidcx:{q:'在 OAuth 上加身分驗證的是？',a:'OIDC',opts:['OIDC','SAML','OAuth','LDAP']},
dacmac2:{q:'擁有者自己決定權限的模型？',a:'DAC',opts:['DAC','MAC','RBAC','ABAC']}});
DAYS[53]={title:'第五十三堂課：易混淆名詞（下）',sub:'易混淆名詞（下）',wk:11,hero:'再來 10 組最容易搞混的名詞！今天是暴力破解和噴灑、流氓 AP 和邪惡雙胞胎、增量和差異備份、RTO 和 RPO、熱站和冷站、SAML／OAuth／OIDC、DAC 和 MAC、圍堵和根除、政策和指引，還有固有和殘餘風險。每組都有一句口訣幫你分開。',ks:['K208','K209','K210','K211','K212'],
PRE:['d53p1','d53p2','d53p3','d53p4'],REV:{base:['r53k204','r53k205','r53k207'],fix:{K203:'d52k203b',K204:'d52k204b',K205:'d52k205b',K206:'d52k206b',K207:'d52k207b'},cards:['authnz','hashenc','signkey','ocspst','idsips','wormv']},
LESSON:['@K208','d53k208a','d53k208b','d53k208c','@K209','d53k209a','d53k209b','d53k209c','@K210','d53k210a','d53k210b','d53k210c','@K211','d53k211a','d53k211b','@K212','d53k212a','d53k212b'],
MIX:['d53c1','d53c2','d53c3','d53c4'],
POST:['d53q1','d53q2','d53q3','d53q4','d53q5','d53q6','d53x1','d53x2'],next:'考前速查表',nextKs:['K209','K211','K208']};
Object.assign(LIFE,{
K208:'暴力破解像對你家門一把一把試鑰匙；噴灑像拿同一把萬用鑰匙去試整條街每一戶。流氓 AP 是員工偷接的分享器，邪惡雙胞胎是攻擊者架的假 Wi-Fi。',
K209:'增量備份像每天只記當天的帳；差異備份像每天記從月初到今天的帳。RTO 是手機送修多久拿回來，RPO 是最多掉多少照片。',
K210:'熱站像隨時能搬進去的備用辦公室，冷站只是一間空房。發現小偷先關門（圍堵），再把他帶走並修好門鎖（根除）。',
K211:'公司用 Microsoft 帳號一次登入所有系統（SAML）；App 要求存取你的 Google 相簿（OAuth）；用 Google 登入確認身分（OIDC）。自己決定分享 Google 文件給誰是 DAC，軍方等級制度是 MAC。',
K212:'校規要遵守是政策，老師建議多喝水是指引。沒戴安全帽的風險是固有風險，戴了之後剩下的是殘餘風險。'});
