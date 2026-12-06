// ===== day 16：應用程式攻擊（第 4 週 Day 1）=====
Object.assign(KC,{K56:'注入攻擊：SQL 與指令',K57:'XSS 和 CSRF',K58:'記憶體攻擊',K59:'時間差與路徑穿越',K60:'權限提升與重送'});
Object.assign(M,{
M67:['XSS 和 CSRF 搞混','兩個都是「跨站」。','XSS 是把腳本塞進網頁，在「其他使用者的瀏覽器」執行（攻擊使用者）；CSRF 是騙已登入的瀏覽器送出使用者沒打算送的請求（濫用網站對瀏覽器的信任）。','XSS 塞腳本，CSRF 借你的手按按鈕。'],
M68:['以為 SQL 注入只要過濾特殊字元就好','把引號擋掉好像就安全了。','最有效的是參數化查詢（Prepared statements），讓輸入只被當成資料，永遠不會被當成 SQL 語法；輸入驗證是第二道。','把輸入裝進信封，資料庫就不會把它當命令。'],
M69:['以為 ASLR 會修好程式的漏洞','ASLR 聽起來像修補。','ASLR 只是讓記憶體位址每次隨機，攻擊者猜不到要跳去哪；DEP 是讓資料區不能執行。漏洞本身還在，要靠邊界檢查和修補。','ASLR 是換門牌，不是補牆洞。'],
M70:['看到 ../ 以為是 SQL 注入','都是奇怪的輸入。','../ 是「回上一層目錄」，用來讀網站資料夾外的檔案，叫 Directory traversal 目錄穿越。SQL 注入的特徵是引號、OR 1=1、UNION SELECT。','點點斜線往上爬，就是目錄穿越。'],
M71:['以為重送攻擊要先破解密碼','攻擊好像都要解密。','重送攻擊不用知道內容，只要把截到的合法請求或 token 原封不動再送一次。防法是時間戳記和一次性 nonce。','錄音重播，不用聽懂。']});
Object.assign(CARDS,{
K56:['注入攻擊：把命令塞進輸入框','<ul><li><b>SQL Injection</b>：在輸入欄位塞 SQL 語法，讓資料庫照做。<br>日誌特徵：<code>\' OR 1=1 --</code>、<code>UNION SELECT</code></li><li><b>Command injection 指令注入</b>：塞的是作業系統指令。<br>日誌特徵：輸入裡出現 <code>;</code> 接系統指令</li></ul><b>緩解</b>：<ul><li>SQLi 最有效：<b>參數化查詢（Prepared statements）</b></li><li>兩者都要：<b>輸入驗證</b>；指令注入再加「避免呼叫系統指令」</li></ul>','原則：使用者輸入永遠只能是「資料」，不能變成「命令」。'],
K57:['XSS 和 CSRF：兩個「跨站」','<div class="scroll"><table class="res"><thead><tr><th></th><th>XSS 跨站腳本</th><th>CSRF 跨站請求偽造</th></tr></thead><tbody><tr><td>做什麼</td><td>把 JavaScript 注入網頁</td><td>騙已登入的瀏覽器送出請求</td></tr><tr><td>受害者</td><td>其他使用者的瀏覽器（例如被偷 cookie）</td><td>使用者「被」轉帳、改密碼</td></tr><tr><td>特徵</td><td>輸入裡有 <code>&lt;script&gt;</code></td><td>使用者沒操作卻有交易</td></tr><tr><td>緩解</td><td>輸出編碼、輸入驗證、<b>CSP</b></td><td><b>Anti-CSRF token</b>、SameSite cookie</td></tr></tbody></table></div>','XSS 攻擊使用者的瀏覽器；CSRF 利用網站對使用者瀏覽器的信任。'],
K58:['記憶體攻擊','<ul><li><b>Buffer overflow 緩衝區溢位</b>：寫進去的資料超過預留空間，蓋到旁邊的記憶體，甚至讓攻擊者的程式碼被執行。特徵：一長串 AAAA… 或 NOP sled（0x90）。</li><li><b>DLL injection / Memory injection</b>：把惡意程式碼塞進正常程式的記憶體裡跑。</li></ul><b>緩解</b>：<ul><li><b>邊界檢查</b>（從根本修程式）</li><li><b>ASLR</b>：記憶體位址每次隨機，猜不到要跳哪</li><li><b>DEP</b>：資料區不能執行</li></ul>','杯子裝太滿會溢到隔壁；ASLR 是每天換門牌。'],
K59:['時間差與路徑穿越','<ul><li><b>Race condition 競態條件</b>：兩個動作的時間差被利用。<b>TOCTOU</b>（Time-of-check to time-of-use）：檢查時和使用時狀態不同。例：同時按兩次提款，兩次都成功。緩解：鎖定機制、交易一致性。</li><li><b>Directory traversal 目錄穿越</b>：用 <code>../</code> 一層層往上爬，讀網站資料夾外的檔案。特徵：<code>../../etc/passwd</code>。緩解：輸入驗證、限制檔案路徑。</li></ul>','TOCTOU：檢查時沒問題，用的時候已經變了。'],
K60:['權限提升與重送','<ul><li><b>Privilege escalation 權限提升</b>：從一般使用者拿到管理員權限。特徵：一般帳號突然做 admin 才能做的事。緩解：修補、最小權限。</li><li><b>Replay attack 重送攻擊</b>：截到合法的請求或 session token，原封不動再送一次。特徵：同一個 token 被重複使用。緩解：<b>時間戳記、一次性 nonce</b>。</li></ul>','重送就像錄下開門密語再播一次；nonce 讓每句密語只能用一次。']});
Object.assign(MN,{K56:'輸入只能是資料不能是命令；SQLi 用參數化查詢。',K57:'XSS 塞腳本打使用者，CSRF 借你的手按按鈕；XSS 配 CSP，CSRF 配 token。',K58:'杯子裝太滿會溢；ASLR 換門牌、DEP 不准執行、邊界檢查才是根治。',K59:'TOCTOU 檢查和使用之間被偷換；點點斜線往上爬是目錄穿越。',K60:'一般變管理員是提權；錄音重播是重送，用 nonce 和時間戳記擋。'});
Object.assign(I,{
d16p1:C('日誌裡看到 \' OR 1=1 -- 這段輸入，最可能是？','K56',[['SQL Injection',1],['XSS',0,'M67'],['Directory traversal',0,'M70'],['CSRF',0,'M67']]),
d16p2:C('網址參數出現 ../../etc/passwd，是什麼攻擊？','K59',[['Directory traversal',1],['SQL Injection',0,'M70'],['Buffer overflow',0],['Replay',0]]),
d16p3:C('防 CSRF 的主要方法？','K57',[['Anti-CSRF token',1],['ASLR',0,'M69'],['加鹽',0],['HSTS',0]]),
d16p4:C('讓記憶體位址每次都隨機，使溢位攻擊更難成功的是？','K58',[['ASLR',1],['CSP',0],['SameSite cookie',0],['Nonce',0,'M71']]),
r16k55:C('複習：「離職員工為了報復留下邏輯炸彈」，「報復」屬於哪一格？','K55',[['動機',1],['攻擊者',0,'M66'],['威脅向量',0,'M66'],['手法',0,'M66']],{explain:'為什麼 = 動機。'}),
r16k53:C('複習：只在記憶體執行、硬碟沒有檔案的攻擊？','K53',[['Fileless',1],['Rootkit',0,'M63'],['Virus',0,'M64'],['Bloatware',0]],{explain:'沒有檔案，就看行為。'}),
r16k44:C('複習：攻擊者先入侵你信任的軟體廠商，再透過更新進來？','K44',[['供應鏈攻擊',1],['水坑攻擊',0],['BEC',0],['內部人員',0,'M49']],{explain:'打你信任的人。'}),
d16k56a:C('登入表單在帳號欄輸入特殊字串就能不用密碼登入。最有效的修法？','K56',[['改用參數化查詢（Prepared statements）',1],['把單引號刪掉就好',0,'M68'],['加裝 ASLR',0,'M69'],['改用 HTTPS',0]],{alt:'d16k56b',explain:'讓輸入只被當資料。'}),
d16k56b:C('網站把使用者輸入直接接到作業系統指令後面執行，最怕哪種攻擊？','K56',[['Command injection 指令注入',1],['CSRF',0,'M67'],['Replay',0,'M71'],['Race condition',0]],{explain:'塞進去的是系統指令。'}),
d16k56c:C('SQL Injection 和 Command injection 共同的根本原因？','K56',[['把使用者輸入當成命令執行',1],['密碼太短',0],['沒有加密傳輸',0],['記憶體位址固定',0,'M69']],{explain:'輸入只能是資料。'}),
d16k57a:C('搜尋框的輸入被原封不動顯示在結果頁，別人點開連結時瀏覽器執行了其中的 script 並送出 cookie。這是？','K57',[['XSS',1],['CSRF',0,'M67'],['SQL Injection',0],['Directory traversal',0,'M70']],{alt:'d16k57b',explain:'腳本在別人的瀏覽器裡跑。'}),
d16k57b:C('使用者登入網銀後點了一個陌生網頁，結果帳戶「被」轉帳。這最像？','K57',[['CSRF',1],['XSS',0,'M67'],['Replay',0,'M71'],['Buffer overflow',0]],{explain:'借你已登入的瀏覽器按按鈕。'}),
d16k57c:C('哪一個主要用來減輕 XSS？','K57',[['CSP 與輸出編碼',1],['Anti-CSRF token',0,'M67'],['帳號鎖定',0],['ASLR',0,'M69']],{explain:'XSS 配 CSP。'}),
d16k58a:C('應用程式日誌出現一長串 AAAAAAAA… 的輸入後程式當掉，最可能是？','K58',[['Buffer overflow',1],['SQL Injection',0],['CSRF',0,'M67'],['Replay',0]],{alt:'d16k58b',explain:'杯子裝太滿。'}),
d16k58b:C('從根本修好緩衝區溢位的方法？','K58',[['在程式裡做邊界檢查',1],['開 ASLR 就等於修好',0,'M69'],['加裝 WAF 就好',0],['改用長密碼',0]],{explain:'ASLR 是換門牌，不是補牆洞。'}),
d16k59a:C('程式先檢查「餘額夠」，扣款前狀態被另一筆交易改掉，結果兩筆都成功。這叫？','K59',[['TOCTOU（Race condition）',1],['Replay',0,'M71'],['CSRF',0,'M67'],['Privilege escalation',0]],{alt:'d16k59b',explain:'檢查時和使用時不一樣。'}),
d16k59b:C('防目錄穿越的做法？','K59',[['輸入驗證並限制可存取的檔案路徑',1],['參數化查詢',0,'M70'],['Anti-CSRF token',0,'M67'],['DEP',0]],{explain:'不准往上爬。'}),
d16k60a:C('攻擊者把截到的合法登入 token 原封不動再送一次就登入了。最適合的防法？','K60',[['時間戳記與一次性 nonce',1],['加長密碼',0,'M71'],['ASLR',0,'M69'],['CSP',0]],{alt:'d16k60b',explain:'每句密語只能用一次。'}),
d16k60b:C('一般員工帳號突然新增了網域管理員帳號，這是哪種攻擊的跡象？','K60',[['Privilege escalation 權限提升',1],['Replay',0,'M71'],['XSS',0,'M67'],['Directory traversal',0]],{explain:'一般變管理員。'}),
d16c1:C('情境：WAF 擋下一個請求，參數裡有 UNION SELECT。這是？','K56',[['SQL Injection',1],['XSS',0,'M67'],['Directory traversal',0,'M70'],['Command injection',0]]),
d16c2:C('情境：留言板上有人留言夾帶 script，之後每個看留言的人都被導到怪網站。這是？','K57',[['XSS',1],['CSRF',0,'M67'],['SQL Injection',0],['Replay',0]]),
d16c3:C('情境：一般帳號利用未修補的漏洞拿到 root 權限。最直接的兩個緩解？','K60',[['修補與最小權限',1],['CSP 與 SameSite',0,'M67'],['加鹽與 Key stretching',0],['HSTS 與 DNSSEC',0]]),
d16c4:C('情境：檔案下載功能的參數被改成 ../../ 開頭，伺服器回傳了系統設定檔。這是？','K59',[['Directory traversal',1],['SQL Injection',0,'M70'],['Buffer overflow',0],['CSRF',0]]),
d16c5:C('情境：哪一組 DEP 和 ASLR 的描述正確？','K58',[['DEP 讓資料區不能執行，ASLR 讓位址隨機',1],['DEP 加密記憶體，ASLR 備份記憶體',0],['兩個都是修補程式的漏洞',0,'M69'],['兩個都是用來防 XSS',0,'M67']]),
d16q1:C('SQL Injection 最有效的修補？','K56',[['參數化查詢',1],['過濾單引號',0,'M68'],['CSP',0],['ASLR',0,'M69']]),
d16q2:C('XSS 主要攻擊誰？','K57',[['其他使用者的瀏覽器',1],['資料庫',0],['DNS 伺服器',0],['防火牆',0]]),
d16q3:C('CSRF 利用的是？','K57',[['網站對已登入瀏覽器的信任',1],['資料庫的漏洞',0,'M68'],['記憶體溢位',0],['弱密碼',0]]),
d16q4:C('../ 出現在檔案參數中？','K59',[['Directory traversal',1],['SQL Injection',0,'M70'],['XSS',0,'M67'],['Replay',0]]),
d16q5:C('TOCTOU 屬於哪類？','K59',[['Race condition',1],['Buffer overflow',0],['Replay',0,'M71'],['Injection',0]]),
d16q6:C('防重送攻擊？','K60',[['Nonce 與時間戳記',1],['ASLR',0,'M69'],['參數化查詢',0],['CSP',0]]),
d16x1:C('應用題：網路商店的安全稽核發現三件事：①搜尋結果會把輸入原樣顯示在頁面 ②登入查詢是把字串直接拼進 SQL ③改密碼的請求沒有任何 token。依序最合適的修法？','X',[['①輸出編碼加 CSP ②參數化查詢 ③加 Anti-CSRF token',1],['①參數化查詢 ②CSP ③ASLR',0,'M67'],['全部開 ASLR 和 DEP',0,'M69'],['①HSTS ②加鹽 ③帳號鎖定',0]],{explain:'XSS、SQLi、CSRF 各有自己的解藥。'}),
d16x2:C('應用題：開發團隊說「我們有 WAF 擋 SQL 注入，程式碼不用改」。最好的回應？','X',[['WAF 是補充，根本做法仍是改用參數化查詢並做輸入驗證',1],['對，有 WAF 就完全安全',0,'M68'],['應該改裝 ASLR',0,'M69'],['把資料庫關掉',0]],{explain:'從根本修程式，外圍設備是補強。'})});
Object.assign(MC,{
prep:{q:'SQLi 最有效的修法？',a:'參數化查詢',opts:['參數化查詢','CSP','ASLR','Nonce']},
xss:{q:'把腳本注入網頁、在別人瀏覽器執行？',a:'XSS',opts:['XSS','CSRF','SQLi','Replay']},
csrf:{q:'防 CSRF？',a:'Anti-CSRF token',opts:['Anti-CSRF token','CSP','ASLR','加鹽']},
aslr:{q:'讓記憶體位址隨機？',a:'ASLR',opts:['ASLR','DEP','CSP','HSTS']},
toctou:{q:'檢查時與使用時不同？',a:'TOCTOU',opts:['TOCTOU','Replay','XSS','Overflow']},
nonce:{q:'防重送攻擊？',a:'Nonce 與時間戳記',opts:['Nonce 與時間戳記','參數化查詢','CSP','DEP']}});
DAYS[16]={title:'第十六堂課：應用程式攻擊',sub:'應用程式攻擊',wk:4,hero:'這週開始看「攻擊長什麼樣子」！今天的重點是網站和程式：從日誌裡的奇怪輸入認出是哪種攻擊，再說出對應的修法。我們只學認得和防守，不學怎麼打。',ks:['K56','K57','K58','K59','K60'],
PRE:['d16p1','d16p2','d16p3','d16p4'],REV:{base:['r16k55','r16k53','r16k44'],fix:{K55:'d15k55b'},cards:['apt','shit','dext','worm','fless']},
LESSON:['@K56','d16k56a','d16k56b','d16k56c','@K57','d16k57a','d16k57b','d16k57c','@K58','d16k58a','d16k58b','@K59','d16k59a','d16k59b','@K60','d16k60a','d16k60b'],
MIX:['d16c1','d16c2','d16c3','d16c4','d16c5'],
POST:['d16q1','d16q2','d16q3','d16q4','d16q5','d16q6','d16x1','d16x2'],next:'網路與無線攻擊',nextKs:['K56','K57','K59']};
Object.assign(LIFE,{
K56:'網站的搜尋框或登入框，本來只該收你打的「資料」，如果網站沒檢查，攻擊者打進去的字會被當成「命令」執行，整個會員資料庫就可能被翻出來。這也是為什麼常聽到某網站外洩幾十萬筆會員資料。',
K57:'XSS：論壇有人留言夾帶惡意程式，你打開那篇文章，程式就在你的瀏覽器跑。CSRF：你已經登入網銀，又點了別的網站的連結，結果網銀收到一個你沒打算做的轉帳請求。',
K58:'像一個只能裝 10 個字的表格，有人硬塞 100 個字，多出來的字蓋到隔壁格子去，剛好把「下一步要做什麼」改掉了。這就是緩衝區溢位，所以系統更新常寫「修正記憶體問題」。',
K59:'時間差攻擊像搶購：系統先檢查「還有庫存」，在扣庫存前的一瞬間，兩個人同時下單都成功。路徑穿越則像在網址裡一直往上一層資料夾走，走到不該看的地方。',
K60:'一般員工帳號利用漏洞變成管理員，就是權限提升。重送攻擊像有人錄下你喊「芝麻開門」的聲音，下次自己放錄音就能開門，所以驗證碼都只能用一次、而且有時效。'});
