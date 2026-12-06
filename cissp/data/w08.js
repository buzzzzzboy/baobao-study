(window.CISSP=window.CISSP||[]).push(
{w:8,d:1,t:'IAAA 與驗證因素',goal:'分清識別、驗證、授權、記帳，會用 FRR、FAR、CER 評估生物辨識',
rv:[['S/MIME 提供什麼？','郵件端對端加密與簽章。'],['Split tunnel 的風險？','端點同時暴露於家用網路與公司網路。'],['DMARC 導入順序？','none → quarantine → reject。']],
ls:`<h4>1. IAAA</h4>
<ul><li><b>Identification 識別</b>：宣稱我是誰（輸入帳號）。</li>
<li><b>Authentication 驗證</b>：證明我是我（密碼、指紋）。</li>
<li><b>Authorization 授權</b>：我能做什麼（權限）。</li>
<li><b>Accounting／Auditing 記帳</b>：我做了什麼（日誌），提供<b>可追溯性（accountability）</b>。</li></ul>
<p>可追溯性的前提是<b>每個人有唯一帳號</b>。共用帳號會破壞可追溯性。</p>
<h4>2. 驗證因素</h4>
<div class="tb"><table><tr><th>類型</th><th>內容</th><th>例子</th></tr>
<tr><td>Type 1 所知</td><td>Something you know</td><td>密碼、PIN、安全問題</td></tr>
<tr><td>Type 2 所有</td><td>Something you have</td><td>手機 App、硬體金鑰、智慧卡</td></tr>
<tr><td>Type 3 所是</td><td>Something you are</td><td>指紋、臉、虹膜</td></tr>
<tr><td>其他</td><td>Somewhere you are、Something you do</td><td>位置、打字節奏</td></tr></table></div>
<div class="trap"><b>考試陷阱：</b>密碼＋PIN 是兩個 Type 1，<b>不是 MFA</b>。MFA 必須來自<b>不同類型</b>。</div>
<h4>3. 生物辨識的錯誤率</h4>
<ul><li><b>Type I error／FRR 錯誤拒絕率</b>：合法的人被拒絕（煩人）。</li>
<li><b>Type II error／FAR 錯誤接受率</b>：冒用者被接受（<b>危險</b>）。</li>
<li><b>CER／EER 交叉錯誤率</b>：FRR = FAR 的點。<b>CER 越低越準確</b>，用來比較不同設備。</li>
<li>調高敏感度：FRR 上升、FAR 下降。</li></ul>
<h4>4. 密碼政策（依 NIST SP 800-63B 現代觀點）</h4>
<ul><li>長度比複雜度重要（建議至少 8，最好 15 以上的通行短語）。</li>
<li>不要強制定期更換，除非有外洩跡象。</li>
<li>比對已外洩密碼清單。</li>
<li>密碼管理器與 MFA。</li></ul>`,
mind:'當題目問「如何確保員工對自己的行為負責」，答案是唯一帳號＋記錄（accounting），不是更嚴格的密碼。',
qs:[['公司要比較兩款指紋辨識器的準確度，最適合的指標是？',['FRR','FAR','CER','吞吐量'],2,'CER 是 FRR 與 FAR 相等的點，越低越準，適合比較不同設備。'],
['下列哪一組屬於多因素驗證？',['密碼＋安全問題','密碼＋手機驗證 App 的一次性碼','指紋＋臉部辨識','PIN＋密碼'],1,'所知＋所有，兩種不同類型。指紋＋臉部是同一類型。'],
['某系統管理員都用共用的 admin 帳號登入。最直接受損的是？',['機密性','可追溯性','可用性','加密強度'],1,'共用帳號無法得知是誰做了什麼。']],
hw:['做閃卡：IAAA、三種驗證類型、FRR／FAR／CER、Type I／II error。','畫 FRR 與 FAR 交叉曲線，標出 CER。','檢查你的重要帳號（郵件、銀行）是否都啟用 MFA。']},

{w:8,d:2,t:'單一登入、聯合身分與無密碼',goal:'分清 SAML、OAuth、OIDC、Kerberos 的用途，了解無密碼與 JIT',
rv:[['MFA 的條件？','來自不同類型的因素。'],['哪種錯誤比較危險？','Type II／FAR（冒用者被接受）。'],['CER 越低代表？','越準確。']],
ls:`<h4>1. SSO 單一登入</h4>
<p>登入一次就能使用多個系統。好處：使用者體驗好、集中管理。風險：<b>單點失效</b>，帳號被盜就能進入所有系統，所以 SSO 一定要搭配 MFA。</p>
<h4>2. Kerberos</h4>
<ul><li>元件：<b>KDC</b>（含 AS 驗證服務與 TGS 票證授予服務）、<b>TGT</b>、服務票證。</li>
<li>流程：使用者向 AS 驗證取得 TGT → 拿 TGT 向 TGS 申請服務票證 → 用服務票證存取服務。</li>
<li>使用對稱加密、需要<b>時間同步</b>（預設容差約 5 分鐘）；KDC 是單點失效。</li></ul>
<h4>3. 聯合身分（Federation）</h4>
<div class="tb"><table><tr><th>協定</th><th>用途</th><th>重點</th></tr>
<tr><td><b>SAML 2.0</b></td><td>企業 Web SSO</td><td>XML 斷言；IdP（身分提供者）、SP（服務提供者）</td></tr>
<tr><td><b>OAuth 2.0</b></td><td><b>授權</b></td><td>讓 App 代表使用者存取資源，發 access token；不是驗證協定</td></tr>
<tr><td><b>OIDC</b></td><td><b>驗證</b></td><td>建立在 OAuth 2.0 上，加上 ID token（JWT）</td></tr></table></div>
<div class="trap"><b>考試陷阱：</b>OAuth 是授權不是驗證。題目問「讓第三方 App 存取使用者相簿而不給密碼」選 OAuth；問「用 Google 帳號登入第三方網站」選 OIDC。</div>
<h4>4. 新版考綱：無密碼與即時權限</h4>
<ul><li><b>Passwordless</b>：FIDO2／WebAuthn、passkeys，用裝置上的私鑰驗證，<b>抗釣魚</b>。</li>
<li><b>JIT（Just-In-Time）存取</b>：需要時才給權限，時間到自動收回，減少常駐特權。</li>
<li><b>Credential management</b>：密碼保險庫、自動輪替。</li></ul>
<h4>5. 身分即服務（IDaaS）</h4>
<p>雲端身分平台集中管理 SSO、MFA、帳號生命週期，常與 HR 系統串接自動化。</p>`,
mind:'對抗釣魚最有效的驗證方式是 FIDO2／passkeys，因為私鑰綁定網域，假網站拿不到可重用的憑證。簡訊 OTP 可被攔截或社交工程。',
qs:[['公司員工常遭釣魚網站騙取帳密與簡訊驗證碼。最能抵抗此類攻擊的驗證方式？',['更複雜的密碼','簡訊 OTP','FIDO2／passkeys','安全問題'],2,'FIDO2 綁定網域，釣魚網站無法取得可用的驗證結果。'],
['一個行事曆 App 想讀取使用者的雲端信箱聯絡人，但不需要知道使用者密碼。應使用？',['SAML','OAuth 2.0','Kerberos','RADIUS'],1,'OAuth 2.0 用於委派授權。'],
['Kerberos 環境中，使用者突然無法登入，伺服器記錄顯示票證時間無效。最可能的原因？',['密碼錯誤','用戶端與 KDC 時間不同步','網路頻寬不足','憑證過期'],1,'Kerberos 依賴時間同步防重放攻擊。']],
hw:['畫 Kerberos 流程圖：使用者、AS、TGS、服務。','做閃卡：SSO、KDC／TGT、SAML（IdP／SP）、OAuth vs OIDC、FIDO2、JIT。','把你的一個重要帳號改用 passkey（若支援）。']},

{w:8,d:3,t:'存取控制模型',goal:'在情境中選對 DAC、MAC、RBAC、ABAC 等模型',
rv:[['OAuth 與 OIDC 差別？','OAuth 授權；OIDC 驗證（基於 OAuth）。'],['最抗釣魚的驗證？','FIDO2／passkeys。'],['JIT 存取是什麼？','需要時才給權限，時間到自動收回。']],
ls:`<h4>1. 模型比較</h4>
<div class="tb"><table><tr><th>模型</th><th>誰決定</th><th>特色與例子</th></tr>
<tr><td><b>DAC</b> 自主式</td><td>資料<b>擁有者</b></td><td>Windows 檔案分享權限、ACL；彈性高但難集中控管</td></tr>
<tr><td><b>MAC</b> 強制式</td><td><b>系統</b>依標籤</td><td>主體許可等級 vs 物件分級；軍方、SELinux；最嚴格</td></tr>
<tr><td><b>RBAC</b> 角色式</td><td>依<b>職務角色</b></td><td>「會計」角色有會計權限；人員異動容易管理</td></tr>
<tr><td><b>Rule-based</b> 規則式</td><td>全域規則</td><td>防火牆規則、上班時間才能登入</td></tr>
<tr><td><b>ABAC</b> 屬性式</td><td>多種<b>屬性</b>組合</td><td>部門＋地點＋裝置＋時間；最細緻，零信任常用</td></tr>
<tr><td><b>Risk-based</b> 風險式</td><td>即時風險評分</td><td>異地登入要求額外驗證</td></tr></table></div>
<h4>2. 重要概念</h4>
<ul><li><b>Need to know</b>：即使等級夠，也要有業務需要才能看（MAC 中的分隔 compartment）。</li>
<li><b>Implicit deny</b>：沒有明確允許就拒絕。</li>
<li><b>Access control matrix</b>：主體 × 物件 的權限表；列是 capability list，欄是 ACL。</li>
<li><b>Content-dependent</b>：依資料內容決定（只能看自己部門的資料）；<b>Context-dependent</b>：依情境（時間、位置）。</li></ul>
<h4>3. 存取控制的實作層面</h4>
<ul><li>集中式（一個系統管理，如 AD）vs 分散式（各系統自管）。</li>
<li>實體與邏輯存取整合：員工刷卡進大樓的紀錄可用於邏輯存取判斷（沒刷卡進門卻從辦公室 IP 登入就是異常）。</li></ul>`,
mind:'組織人員變動頻繁時，RBAC 最好管理；需要依多種情境動態判斷時，ABAC 最合適；最高機密環境用 MAC。',
qs:[['一家大型零售公司員工流動率高，希望新進與調職時能快速給予正確權限。最適合的模型？',['DAC','MAC','RBAC','Rule-based'],2,'RBAC 依職務角色授權，人員異動只要換角色。'],
['系統規定「只有財務部門人員、使用公司管理的裝置、在台灣境內、上班時間」才能存取財報系統。這是？',['DAC','ABAC','MAC','RBAC'],1,'結合多種屬性做決策是 ABAC。'],
['在檔案伺服器上，檔案建立者可以自行決定要分享給誰。這是？',['DAC','MAC','RBAC','ABAC'],0,'由擁有者自行決定權限是 DAC。']],
hw:['做閃卡：DAC、MAC、RBAC、Rule-based、ABAC、Risk-based、Need to know、Content vs Context-dependent。','用一個情境（例如醫院病歷）分別描述用 RBAC 和 ABAC 怎麼設計。','分辨 ACL 和 capability list。']},

{w:8,d:4,t:'身分生命週期與特權存取',goal:'管理入職、異動、離職流程，控制特權帳號與非人類身分',
rv:[['人員流動大適合哪種模型？','RBAC。'],['ABAC 的特點？','以多種屬性做細緻、動態的決策。'],['MAC 由誰決定權限？','系統依標籤決定。']],
ls:`<h4>1. 身分生命週期（Joiner–Mover–Leaver）</h4>
<ul><li><b>Provisioning 開通</b>：依職務核准給予權限，最好與 HR 系統串接自動化。</li>
<li><b>Identity proofing 身分驗證</b>：開通前確認真的是本人。</li>
<li><b>Mover 異動</b>：調職時<b>移除舊權限</b>再給新權限，否則會造成<b>權限蔓延（privilege creep）</b>。</li>
<li><b>Access review 權限審查</b>：定期由<b>主管或資料擁有者</b>確認權限仍需要（attestation）。</li>
<li><b>Deprovisioning 停用</b>：離職立即停用，先停用再刪除（保留稽核紀錄）。</li></ul>
<h4>2. 特權存取管理（PAM）</h4>
<ul><li>管理員使用<b>獨立的特權帳號</b>，平時用一般帳號。</li>
<li>密碼保險庫、自動輪替、借出／歸還、工作階段錄影。</li>
<li>JIT 與 Just-Enough 權限。</li>
<li><b>Break-glass 緊急帳號</b>：密封保存、使用就告警、事後審查。</li></ul>
<h4>3. 新版考綱：非人類身分</h4>
<p>服務帳號、API 金鑰、機器憑證，以及 <b>AI 代理</b>，數量常比人還多。管理方式：</p>
<ul><li>每個非人類身分都要有<b>擁有者</b>（負責的人）。</li>
<li>最小權限、短效憑證、自動輪替，不把密鑰寫在程式碼裡。</li>
<li>AI 代理的行為要記錄並可追溯到觸發它的人或流程。</li>
<li>定期審查，停用沒人認領的帳號。</li></ul>
<h4>4. 帳號類型</h4>
<p>使用者帳號、特權帳號、服務帳號、共用帳號（盡量避免）、訪客帳號（限時、限範圍）。</p>`,
mind:'權限審查要由「了解業務需要的人」（主管或資料擁有者）來確認，不是由 IT 自己審 IT。',
qs:[['一名員工在公司 10 年間換過 4 個部門，現在擁有所有部門的系統權限。這是？',['權限蔓延（privilege creep）','職責分離','最小權限','零信任'],0,'異動時未移除舊權限造成權限累積。'],
['定期權限審查中，誰最適合確認某員工是否仍需存取財務系統？',['IT 管理員','該員工的主管或資料擁有者','員工本人','外部稽核'],1,'主管或資料擁有者了解業務需要，才能判斷權限是否合理。'],
['公司部署多個 AI 代理自動處理工單，它們使用長期有效的 API 金鑰且權限很大。最佳改善？',['讓 AI 代理共用管理員帳號','為每個代理指定擁有者、改用最小權限與短效憑證並記錄行為','關閉日誌以提升效能','不需處理，因為不是人'],1,'非人類身分同樣要有責任歸屬、最小權限與可追溯性。']],
hw:['畫 Joiner–Mover–Leaver 流程，每個階段寫 2 個控制。','做閃卡：Provisioning、Identity proofing、Privilege creep、Access review、PAM、Break-glass、非人類身分。','想想你們公司的服務帳號，誰是擁有者？']},

{w:8,d:5,t:'IAM 攻擊與防護、Domain 5 綜合',goal:'辨認身分相關攻擊並選擇管理面與技術面的對策',
rv:[['調職時要先做什麼？','移除舊權限，避免權限蔓延。'],['權限審查由誰確認？','主管或資料擁有者。'],['非人類身分的管理重點？','擁有者、最小權限、短效憑證、可追溯。']],
ls:`<h4>1. 常見身分攻擊</h4>
<div class="tb"><table><tr><th>攻擊</th><th>說明</th><th>對策</th></tr>
<tr><td>Password spraying</td><td>少數常見密碼試大量帳號，避開鎖定</td><td>MFA、禁止常見密碼、異常偵測</td></tr>
<tr><td>Credential stuffing</td><td>用他處外洩的帳密嘗試登入</td><td>MFA、外洩密碼比對</td></tr>
<tr><td>Phishing／AiTM</td><td>騙取帳密或會話 token</td><td>FIDO2、條件式存取</td></tr>
<tr><td>MFA fatigue</td><td>大量推播讓使用者誤按同意</td><td>號碼比對、限制推播次數</td></tr>
<tr><td>Session hijacking</td><td>竊取 cookie 或 token</td><td>短效 token、綁定裝置</td></tr>
<tr><td>Pass the hash／ticket</td><td>重用雜湊或票證</td><td>PAM、限制特權登入範圍</td></tr></table></div>
<h4>2. 帳號鎖定的取捨</h4>
<p>鎖定能擋暴力破解，但攻擊者也能故意鎖住大家的帳號造成<b>阻斷服務</b>。可改用<b>漸進延遲</b>或風險式驗證。</p>
<h4>3. 情境整合：一間公司的 IAM 改善計畫</h4>
<ol><li>盤點所有身分（人與非人）與權限。</li>
<li>集中身分管理與 SSO，全面 MFA（特權帳號優先使用 FIDO2）。</li>
<li>以 RBAC 為基礎，敏感系統加上 ABAC 條件。</li>
<li>與 HR 串接自動化 Joiner–Mover–Leaver。</li>
<li>PAM 與 JIT 處理特權。</li>
<li>每季權限審查，日誌送 SIEM。</li></ol>`,
mind:'IAM 計畫的第一步永遠是「盤點」。不知道有哪些身分和權限，就沒有辦法管理。',
qs:[['公司發現攻擊者用「Spring2027!」等幾個常見密碼嘗試數千個帳號，每個帳號只試一次。這是？',['暴力破解','Password spraying','Credential stuffing','彩虹表'],1,'少數密碼對大量帳號是 password spraying。'],
['員工手機在半夜收到數十次 MFA 推播，最後誤按同意。最佳技術改善？',['關閉 MFA','啟用號碼比對並限制推播頻率','要求員工關機睡覺','改用簡訊 OTP'],1,'號碼比對要求使用者輸入螢幕上的數字，可防 MFA 疲勞攻擊。'],
['公司要啟動 IAM 改善專案，第一步最合適的是？',['購買 PAM 工具','盤點所有身分與權限','全面改用 ABAC','強制每月改密碼'],1,'先盤點才知道風險在哪裡。']],
hw:['做閃卡：6 種身分攻擊與對策、帳號鎖定的取捨。','寫一份你們公司（或想像中公司）的 IAM 改善計畫（6 步）。','明天週複習，複習 Domain 5 全部閃卡。']},

{w:8,d:6,t:'第 8 週複習：Domain 5 總整理',min:120,goal:'完成 Domain 5 心智圖，混合題答對 4／5 以上',
rv:[['Password spraying 與 Credential stuffing 差別？','前者用少數常見密碼試大量帳號；後者用外洩帳密。'],['MFA 疲勞攻擊對策？','號碼比對、限制推播。'],['IAM 專案第一步？','盤點身分與權限。']],
ls:`<h4>Domain 5 重點表</h4>
<div class="tb"><table><tr><th>主題</th><th>一定要會</th></tr>
<tr><td>IAAA</td><td>識別、驗證、授權、記帳；唯一帳號才有可追溯性</td></tr>
<tr><td>驗證因素</td><td>所知、所有、所是；MFA 要不同類型</td></tr>
<tr><td>生物辨識</td><td>FRR（Type I）、FAR（Type II，危險）、CER 越低越好</td></tr>
<tr><td>SSO 與聯合</td><td>Kerberos（KDC、TGT、時間同步）；SAML；OAuth 授權；OIDC 驗證</td></tr>
<tr><td>新趨勢</td><td>FIDO2／passkeys 抗釣魚；JIT；非人類身分</td></tr>
<tr><td>模型</td><td>DAC 擁有者、MAC 標籤、RBAC 角色、ABAC 屬性</td></tr>
<tr><td>生命週期</td><td>Joiner–Mover–Leaver；權限蔓延；主管審查</td></tr>
<tr><td>特權</td><td>PAM、獨立特權帳號、break-glass</td></tr></table></div>
<h4>心智圖</h4>
<p>中心「Domain 5」，枝幹：IAAA、驗證、SSO 與聯合、存取模型、生命週期、特權與攻擊。</p>`,
mind:'Domain 5 的題目常和 Domain 1 的人員安全、Domain 7 的監控連在一起。看到身分題時想想：流程有沒有、責任在誰、有沒有紀錄。',
qs:[['員工離職後一個月，稽核發現其帳號仍被使用。根本原因最可能是？',['密碼太弱','離職流程未與帳號停用連動','防火牆設定錯誤','沒有 DLP'],1,'Leaver 流程失效，需與 HR 串接並定期審查。'],
['高安全區域要求「刷卡＋輸入 PIN＋指紋」。這包含幾種驗證類型？',['1','2','3','4'],2,'卡（所有）、PIN（所知）、指紋（所是）共三種。'],
['使用者用公司 Microsoft 或 Google 帳號登入一個外部 SaaS，SaaS 信任公司身分提供者的斷言。這是？',['聯合身分','DAC','Kerberos','本地帳號'],0,'跨組織信任 IdP 斷言是聯合身分（SAML 或 OIDC）。'],
['IT 管理員平常收發郵件與上網也使用網域管理員帳號。最大的風險是？',['效率低','若遭釣魚或惡意程式感染，攻擊者直接取得最高權限','授權費增加','郵件會變慢'],1,'特權帳號應與日常帳號分開。'],
['調高生物辨識系統敏感度後，最可能的結果是？',['FAR 上升','FRR 上升','CER 改變','兩者都下降'],1,'敏感度越高，越容易拒絕合法使用者（FRR 上升），FAR 下降。']],
hw:['完成 Domain 5 心智圖。','整理錯題本。','費曼練習：解釋 OAuth 為什麼不是驗證協定。']}
);
