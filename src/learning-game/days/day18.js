// ===== day 18：密碼攻擊與弱點類型（第 4 週 Day 3）=====
Object.assign(KC,{K66:'暴力、噴灑、字典',K67:'彩虹表與撞庫',K68:'線上與離線攻擊',K69:'軟體與設定弱點',K70:'硬體、虛擬化與行動弱點'});
Object.assign(M,{
M77:['Brute force 和 Password spraying 搞混','兩個都是「一直試密碼」。','暴力破解是「一個帳號試很多密碼」，很快觸發鎖定；密碼噴灑是「很多帳號各試一個常見密碼」，每個帳號只錯一兩次，躲在鎖定門檻下面。','暴力是一扇門猛敲，噴灑是每扇門敲一下。'],
M78:['Credential stuffing 和 Brute force 搞混','都是拿帳密去試。','Credential stuffing（撞庫）用的是「其他網站外洩」的真帳密，賭你重複使用密碼，所以成功率不低。防法是 MFA 和不重複使用密碼。','撞庫拿的是別家外洩的真鑰匙。'],
M79:['以為帳號鎖定能擋離線破解','鎖定政策很有用。','離線攻擊是偷到 hash 檔在攻擊者自己電腦上算，根本不經過登入頁，鎖定無效。要靠強 hash、加鹽、Key stretching，並強制改密碼。','在自己家算，你的門鎖管不到。'],
M80:['以為零時差可以靠特徵碼防毒擋','防毒什麼都擋得住。','零時差是廠商還不知道或還沒修補的弱點，特徵碼資料庫裡也還沒有它。要靠行為偵測（EDR）、分段、最小權限來降低傷害。','沒見過的壞人，名單上當然沒有。'],
M81:['Side loading 和 Jailbreaking 搞混','都是手機亂裝東西。','Side loading 側載是不從官方商店安裝 App；Jailbreaking（iOS）／Rooting（Android）是破解系統本身的限制，拿到最高權限。越獄後常常就會去側載。','側載是走後門買東西，越獄是把店門拆了。']});
Object.assign(CARDS,{
K66:['暴力、噴灑、字典','<div class="scroll"><table class="res"><thead><tr><th>攻擊</th><th>怎麼試</th><th>日誌特徵</th><th>緩解</th></tr></thead><tbody><tr><td><b>Brute force 暴力破解</b></td><td>一個帳號試所有組合</td><td>單一帳號大量失敗</td><td>帳號鎖定、MFA</td></tr><tr><td><b>Password spraying 密碼噴灑</b></td><td>很多帳號各試一個常見密碼</td><td>很多帳號各失敗一兩次</td><td>MFA、禁用常見密碼、偵測橫向失敗</td></tr><tr><td><b>Dictionary 字典攻擊</b></td><td>用常見字詞清單</td><td>單字或常見組合</td><td>密碼複雜度</td></tr></tbody></table></div>','噴灑專門躲帳號鎖定：每個帳號只錯一兩次，低於門檻。'],
K67:['彩虹表與撞庫','<ul><li><b>Rainbow table 彩虹表</b>：預先算好「密碼 → hash」的大對照表，偷到 hash 直接查。防法：<b>加鹽</b>（每個密碼加一段隨機值，對照表就沒用了）。</li><li><b>Credential stuffing 撞庫</b>：拿別的網站外洩的帳密來試你的網站。特徵：來自大量 IP、成功率不低。防法：<b>MFA</b>、不重複使用密碼。</li></ul>','彩虹表怕鹽；撞庫怕 MFA 和「一站一密碼」。'],
K68:['線上與離線攻擊','<div class="scroll"><table class="res"><thead><tr><th></th><th>線上 Online</th><th>離線 Offline</th></tr></thead><tbody><tr><td>在哪試</td><td>直接對登入頁試</td><td>偷到 hash 檔，在攻擊者自己電腦算</td></tr><tr><td>帳號鎖定</td><td>有用</td><td><b>沒用</b></td></tr><tr><td>有效防禦</td><td>鎖定、MFA、速率限制</td><td>強 hash、加鹽、Key stretching，並強制所有人改密碼</td></tr></tbody></table></div>','先問：攻擊者有沒有碰到你的登入頁？沒有就是離線。'],
K69:['弱點類型：軟體與設定','<ul><li><b>Zero-day 零時差</b>：廠商還不知道或還沒修補的弱點。特徵碼防毒擋不住，要靠行為偵測。</li><li><b>Misconfiguration 設定錯誤</b>：預設帳密、公開的雲端儲存（例如 S3 bucket）、多開的服務。</li><li><b>作業系統、應用程式、網頁弱點</b>：例如前天學的 SQLi、XSS。</li><li><b>Cloud 雲端</b>：權限設定錯誤、API 外露。</li><li><b>Supply chain 供應鏈</b>：服務供應商、硬體、軟體來源。</li><li><b>Cryptographic 密碼學</b>：弱演算法、金鑰外洩。</li></ul>','考試最愛：設定錯誤是最常見、也最容易避免的弱點。'],
K70:['弱點類型：硬體、虛擬化、行動','<ul><li><b>Hardware 硬體</b>：韌體弱點、<b>EOL</b>（廠商停止支援）、<b>Legacy</b> 舊設備。</li><li><b>Virtualization 虛擬化</b>：<b>VM escape</b>（從虛擬機逃到主機或 Hypervisor，就能碰到其他 VM）、資源重用（記憶體沒清乾淨被下一台 VM 讀到）。</li><li><b>Mobile 行動裝置</b>：<b>Side loading 側載</b>（不從官方商店裝 App）、<b>Jailbreaking 越獄</b>（iOS）／<b>Rooting</b>（Android），繞過系統保護。</li></ul>','VM escape 是從房間逃到整棟大樓；越獄是拆店門，側載是走後門。']});
Object.assign(MN,{K66:'暴力猛敲一扇門，噴灑每扇敲一下，字典照清單念。',K67:'彩虹表怕鹽，撞庫怕 MFA。',K68:'沒碰登入頁就是離線，鎖定管不到；靠加鹽和慢 hash。',K69:'零時差名單上沒有，看行為；設定錯誤最常見。',K70:'VM 逃到大樓，越獄拆店門，側載走後門；EOL 沒人修。'});
Object.assign(I,{
d18p1:C('SIEM 顯示 500 個帳號在 10 分鐘內各登入失敗 1 次，用的都是同一個密碼。這是？','K66',[['Password spraying',1],['Brute force',0,'M77'],['Rainbow table',0],['Credential stuffing',0,'M78']]),
d18p2:C('防彩虹表最有效的是？','K67',[['加鹽',1],['帳號鎖定',0,'M79'],['HSTS',0],['CDN',0]]),
d18p3:C('從虛擬機跳出去碰到 Hypervisor，叫？','K70',[['VM escape',1],['Side loading',0,'M81'],['Jailbreaking',0,'M81'],['Rogue AP',0]]),
d18p4:C('廠商還沒有修補程式的弱點叫？','K69',[['Zero-day',1],['Misconfiguration',0],['EOL',0],['Legacy',0]]),
r18k63:C('複習：防 SSL stripping？','K63',[['HSTS',1],['DNSSEC',0,'M76'],['DAI',0],['CDN',0]],{explain:'只准走 HTTPS。'}),
r18k64:C('複習：Pass-the-hash 需要明文密碼嗎？','K64',[['不需要',1],['需要先破解',0,'M75'],['需要彩虹表',0,'M75'],['只對 Wi-Fi 有效',0]],{explain:'拿鑰匙的影子也能開門。'}),
r18k65:C('複習：員工私接的 AP 叫？','K65',[['Rogue AP',1],['Evil twin',0,'M73'],['Bluesnarfing',0,'M74'],['Deauth',0]],{explain:'雙胞胎冒名，Rogue 偷接。'}),
d18k66a:C('密碼噴灑為什麼不容易觸發帳號鎖定？','K66',[['每個帳號只試一兩次，低於鎖定門檻',1],['它用的是離線破解',0,'M79'],['它會先關掉鎖定功能',0],['它只攻擊管理員',0]],{alt:'d18k66b',explain:'每扇門只敲一下。'}),
d18k66b:C('同一個帳號在 5 分鐘內失敗 3,000 次，這是？','K66',[['Brute force',1],['Password spraying',0,'M77'],['Credential stuffing',0,'M78'],['Replay',0]],{explain:'一扇門猛敲。'}),
d18k67a:C('購物網站被一大堆來自不同 IP 的登入嘗試打，而且成功率不低，帳密看起來是別家外洩的。這是？','K67',[['Credential stuffing 撞庫',1],['Brute force',0,'M78'],['Rainbow table',0],['Dictionary',0]],{alt:'d18k67b',explain:'拿別家外洩的真鑰匙。'}),
d18k67b:C('對撞庫最有效的組合？','K67',[['MFA 加上不重複使用密碼',1],['加長鎖定時間就好',0,'M78'],['換更快的伺服器',0],['HSTS',0]],{explain:'密碼對了也還要第二關。'}),
d18k68a:C('攻擊者偷到整個資料庫的密碼 hash，公司的帳號鎖定政策有用嗎？','K68',[['沒用，這是離線破解',1],['有用，錯 5 次就鎖',0,'M79'],['有用，會通知管理員',0,'M79'],['只對管理員有用',0]],{alt:'d18k68b',explain:'在自己家算，你的門鎖管不到。'}),
d18k68b:C('上一題的情況，下列哪些才是有效的處理？','K68',[['強 hash 加鹽與 Key stretching，並強制所有人改密碼',1],['把鎖定次數從 5 改成 3',0,'M79'],['加裝 CDN',0],['關掉登入頁',0]],{explain:'讓離線算變得很慢，再讓偷走的東西失效。'}),
d18k69a:C('零時差弱點為什麼特徵碼防毒擋不住？','K69',[['還沒有已知特徵，需要行為偵測',1],['因為它只攻擊手機',0],['因為它加密了',0],['其實擋得住',0,'M80']],{alt:'d18k69b',explain:'沒見過的壞人，名單上當然沒有。'}),
d18k69b:C('公司把雲端儲存桶設成「任何人都能讀」，客戶資料被下載。這屬於哪種弱點？','K69',[['Misconfiguration 設定錯誤',1],['Zero-day',0,'M80'],['VM escape',0],['Side loading',0,'M81']],{explain:'不是程式壞掉，是設定錯了。'}),
d18k70a:C('員工把 iPhone 越獄後，又從網路下載非官方 App。增加了哪兩種風險？','K70',[['Jailbreaking 和 Side loading',1],['VM escape 和 EOL',0],['Rooting 和 Bluejacking',0,'M74'],['Zero-day 和 Misconfiguration',0]],{alt:'d18k70b',explain:'拆了店門，又走後門。'}),
d18k70b:C('工廠的控制電腦還在跑廠商已停止支援的系統，這叫？','K70',[['EOL／Legacy 弱點',1],['Zero-day',0,'M80'],['Side loading',0,'M81'],['Misconfiguration',0]],{explain:'沒人修了。'}),
d18c1:C('情境：某 SaaS 登入頁遭到大量 IP 輪流嘗試，每個帳號只試「Summer2025!」一次。最好的防禦？','K66',[['MFA 與禁用常見密碼',1],['只靠帳號鎖定',0,'M77'],['加鹽',0,'M79'],['HSTS',0]]),
d18c2:C('情境：hash 外洩後攻擊者在幾秒內查出大部分密碼，因為系統沒有？','K67',[['加鹽',1],['帳號鎖定',0,'M79'],['HSTS',0],['CDN',0]]),
d18c3:C('情境：雲端主機商的一台 VM 被攻破後，攻擊者碰到了同一台實體主機上其他客戶的 VM。這是？','K70',[['VM escape',1],['Side loading',0,'M81'],['Credential stuffing',0,'M78'],['Rogue AP',0]]),
d18c4:C('情境：新漏洞剛公開、廠商還沒出修補，公司能先做什麼？','K69',[['用 EDR 監看行為、分段隔離、最小權限降低傷害',1],['什麼都不用做，等更新',0],['更新防毒特徵碼就安全了',0,'M80'],['關掉帳號鎖定',0]]),
d18c5:C('情境：攻擊者用一份常見單字清單（apple、dragon、password）去試，叫？','K66',[['Dictionary 字典攻擊',1],['Rainbow table',0],['Credential stuffing',0,'M78'],['Spraying',0,'M77']]),
d18q1:C('很多帳號各試一個常見密碼？','K66',[['Password spraying',1],['Brute force',0,'M77'],['Dictionary',0],['Rainbow table',0]]),
d18q2:C('用其他網站外洩的帳密試登入？','K67',[['Credential stuffing',1],['Brute force',0,'M78'],['Replay',0],['Spraying',0,'M77']]),
d18q3:C('帳號鎖定對哪種攻擊無效？','K68',[['離線破解',1],['Brute force',0,'M79'],['Spraying 以外的線上攻擊',0],['都有效',0,'M79']]),
d18q4:C('不從官方商店安裝 App？','K70',[['Side loading',1],['Jailbreaking',0,'M81'],['Rooting',0,'M81'],['VM escape',0]]),
d18q5:C('公開的雲端儲存桶屬於？','K69',[['Misconfiguration',1],['Zero-day',0,'M80'],['EOL',0],['Supply chain',0]]),
d18q6:C('防彩虹表？','K67',[['加鹽',1],['MFA',0],['帳號鎖定',0,'M79'],['HSTS',0]]),
d18x1:C('應用題：公司發現：①有人拿外洩帳密成功登入 30 個員工帳號 ②密碼 hash 資料庫被下載。哪組處理最完整？','X',[['全面啟用 MFA；強制所有人改密碼；確認 hash 有加鹽並用慢 hash（Key stretching）',1],['把鎖定次數改成 3 次就好',0,'M79'],['裝 CDN 和 HSTS',0],['只通知那 30 個人改密碼',0,'M78']],{explain:'線上的用 MFA，離線的靠加鹽慢 hash 加改密碼。'}),
d18x2:C('應用題：員工想用越獄過的手機收公司信，而且裝了很多非官方 App。資安主管最合理的決定？','X',[['不允許接入公司系統，因為越獄加側載繞過了系統保護，可能帶惡意程式',1],['只要裝防毒就可以',0,'M80'],['越獄比較安全，因為能裝更多軟體',0,'M81'],['允許，反正是員工自己的手機',0]],{explain:'系統保護被拆掉，就不該碰公司資料。'})});
Object.assign(MC,{
spray:{q:'很多帳號各試一個密碼？',a:'Password spraying',opts:['Password spraying','Brute force','Dictionary','Rainbow table']},
stuff:{q:'拿別家外洩帳密來試？',a:'Credential stuffing',opts:['Credential stuffing','Brute force','Replay','Spraying']},
offl:{q:'帳號鎖定對哪種無效？',a:'離線攻擊',opts:['離線攻擊','線上暴力破解','噴灑','字典攻擊（線上）']},
zday:{q:'還沒有修補的弱點？',a:'Zero-day',opts:['Zero-day','EOL','Misconfiguration','Legacy']},
vmesc:{q:'從 VM 逃到 Hypervisor？',a:'VM escape',opts:['VM escape','VM sprawl','Side loading','Jailbreak']},
side:{q:'不從官方商店裝 App？',a:'Side loading',opts:['Side loading','Rooting','Jailbreaking','Bloatware']}});
DAYS[18]={title:'第十八堂課：密碼攻擊與弱點類型',sub:'密碼攻擊與弱點類型',wk:4,hero:'今天先看壞人怎麼猜密碼：猛敲一扇門、每扇門敲一下、拿別家外洩的鑰匙。再整理一份「弱點清單」，從零時差到越獄手機。重點是分辨線上和離線，因為解藥完全不同。',ks:['K66','K67','K68','K69','K70'],
PRE:['d18p1','d18p2','d18p3','d18p4'],REV:{base:['r18k63','r18k64','r18k65'],fix:{K61:'d17k61b',K62:'d17k62b',K63:'d17k63b',K64:'d17k64b',K65:'d17k65b'},cards:['etwin','rogue','snarf','hsts','pth','dtun']},
LESSON:['@K66','d18k66a','d18k66b','@K67','d18k67a','d18k67b','@K68','d18k68a','d18k68b','@K69','d18k69a','d18k69b','@K70','d18k70a','d18k70b'],
MIX:['d18c1','d18c2','d18c3','d18c4','d18c5'],
POST:['d18q1','d18q2','d18q3','d18q4','d18q5','d18q6','d18x1','d18x2'],next:'緩解措施與攻擊指標',nextKs:['K66','K68','K69']};
Object.assign(LIFE,{
K66:'手機輸入錯幾次密碼就要等 1 分鐘、5 分鐘，就是在防暴力破解。噴灑攻擊則是拿「Password123」去試公司每個人的帳號，每個帳號只試一次，所以不會被鎖。',
K67:'常看到「某網站外洩」後，你收到其他網站的異常登入通知，這通常就是撞庫：攻擊者拿外洩的帳密到處試。開 MFA 之後，就算密碼被試中也登不進去。',
K68:'線上攻擊像站在你家門口一把一把試鑰匙，試太多次會被鄰居發現；離線攻擊像把你家的鎖拆回自己家慢慢試，沒有次數限制，所以密碼雜湊外洩特別危險。',
K69:'家裡分享器還用出廠密碼、網路攝影機從來沒更新過、雲端硬碟的資料夾設成「任何有連結的人都能看」，都是最常見的設定弱點。',
K70:'手機越獄或 root 之後可以裝很多東西，但也把手機原本的保護拆掉了；從非官方商店側載 App，也比較容易裝到被動過手腳的版本。'});
