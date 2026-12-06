// ===== day 26：資料分類與資料狀態（第 6 週 Day 1）=====
Object.assign(KC,{K95:'敏感資料的種類',K96:'資料分級',K97:'資料的三種狀態',K98:'資料主權與地理限制'});
Object.assign(M,{
M106:['PII、PHI、PCI 搞混','三個縮寫長得很像。','PII 是能認出你是誰的個人資料（姓名、身分證號）；PHI 是健康醫療資料（病歷、就醫紀錄）；PCI 是付款卡資料（信用卡號）。病歷通常同時是 PHI 和 PII。','I 是 Identity 你是誰，H 是 Health 健康，C 是 Card 卡片。'],
M107:['以為資料分類只是貼標籤','分級好像只是行政作業。','分類的目的是先知道哪些資料最重要，才能把有限的預算和保護措施花在對的地方。','先分輕重，再分配錢。'],
M108:['以為 TLS 能保護硬碟裡的資料','加密都一樣。','TLS 保護的是「傳輸中」的資料；硬碟裡的「靜態」資料要用全磁碟加密（FDE，例如 BitLocker）或資料庫加密。每種狀態有自己的保護法。','路上用 TLS，倉庫用 FDE，工作檯用 enclave。'],
M109:['以為資料放哪個國家的雲都一樣','雲端沒有國界。','資料主權：資料受「儲存所在國家」的法律管轄。歐盟人的資料受 GDPR 規範，搬到歐盟外要有法律依據；地理限制可以讓資料只存在特定區域。','資料住在哪國，就守哪國的法。']});
Object.assign(CARDS,{
K95:['敏感資料的種類','<ul><li><b>Regulated 受規範資料</b>：法律有規定要保護的，例如個資、醫療資料。</li><li><b>Trade secret 商業機密</b>、<b>IP 智慧財產</b>、法律與財務資料。</li><li>人類可讀（文件）與非人類可讀（機器格式）資料。</li></ul><b>常見縮寫</b><ul><li><b>PII</b>：個人可識別資訊（姓名、身分證號、地址）</li><li><b>PHI</b>：受保護的健康資訊（病歷、就醫紀錄）</li><li><b>PCI</b>：付款卡資料（信用卡號）</li></ul>','I 是 Identity，H 是 Health，C 是 Card。'],
K96:['資料分級（Classification）','<ul><li><b>商業</b>：Public 公開 → Private／Internal 內部 → Sensitive 敏感 → Confidential 機密 → Restricted／Critical 最高。</li><li><b>政府與軍方</b>：Unclassified → Confidential → Secret → Top Secret。</li><li><b>為什麼要分級</b>：先知道哪些資料最重要，才能把有限的預算花在對的地方。</li></ul>','政府四級口訣：沒標、機密、秘密、絕密，一級比一級高。'],
K97:['資料的三種狀態','<div class="scroll"><table class="res"><thead><tr><th>狀態</th><th>意思</th><th>保護方法</th></tr></thead><tbody><tr><td><b>At rest 靜態</b></td><td>存在硬碟、資料庫、備份帶</td><td>全磁碟加密（BitLocker）、資料庫加密、檔案加密</td></tr><tr><td><b>In transit 傳輸中</b></td><td>在網路上走</td><td>TLS、IPsec、VPN</td></tr><tr><td><b>In use 使用中</b></td><td>在記憶體或 CPU 裡處理</td><td>Secure enclave、可信執行環境、記憶體保護</td></tr></tbody></table></div>','倉庫裡、路上、工作檯上：三個地方，三種鎖。'],
K98:['資料主權與地理限制','<ul><li><b>Data sovereignty 資料主權</b>：資料受「儲存所在國家」的法律管轄。例：歐盟人的資料受 <b>GDPR</b> 規範，放到歐盟以外要有法律依據。</li><li><b>Geolocation / Geographic restrictions 地理限制</b>：限制資料只能存在特定區域（例如只放歐洲機房）。</li></ul>','要把歐洲客戶資料放到美國雲端？先想資料主權和 GDPR 跨境傳輸。']});
Object.assign(MN,{K95:'I 你是誰、H 健康、C 卡片。',K96:'先分輕重再分錢；政府四級：沒標、機密、秘密、絕密。',K97:'倉庫用 FDE、路上用 TLS、工作檯用 enclave。',K98:'資料住哪國就守哪國的法；GDPR 管歐盟人。'});
Object.assign(I,{
d26p1:C('筆電遺失，硬碟裡有客戶資料，哪種保護能避免外洩？','K97',[['全磁碟加密（保護靜態資料）',1],['TLS（保護傳輸中資料）',0,'M108'],['Secure enclave',0],['防火牆',0]]),
d26p2:C('健保就醫紀錄屬於？','K95',[['PHI',1],['PCI',0,'M106'],['只有 IP',0],['Public',0]]),
d26p3:C('公司要把歐洲客戶資料放到美國雲端，要先考慮？','K98',[['資料主權與 GDPR 跨境規定',1],['頻寬夠不夠',0,'M109'],['不用考慮，雲端沒有國界',0,'M109'],['CPU 速度',0]]),
d26p4:C('政府分級最高的是？','K96',[['Top Secret',1],['Confidential',0],['Restricted',0],['Secret',0]]),
r26k94:C('複習：IDS 怎麼接？','K94',[['旁路（TAP／SPAN）',1],['串接',0,'M97'],['放在網站裡',0,'M105'],['不用接',0]],{explain:'只看不擋。'}),
r26k92:C('複習：醫院維生設備的防火牆故障時？','K92',[['Fail-open',1],['Fail-closed',0,'M102'],['自動關機',0],['被動模式',0]],{explain:'人命看可用性。'}),
r26k90:C('複習：IPsec 能加密的是？','K90',[['ESP',1],['AH',0,'M100'],['IKE',0],['GRE',0]],{explain:'AH 只蓋章。'}),
d26k95a:C('信用卡號屬於哪種縮寫？','K95',[['PCI',1],['PHI',0,'M106'],['PII 以外的公開資料',0],['IP',0]],{alt:'d26k95b',explain:'C 是 Card。'}),
d26k95b:C('客戶的姓名加身分證號屬於？','K95',[['PII',1],['PHI',0,'M106'],['PCI',0,'M106'],['Trade secret',0]],{explain:'能認出你是誰。'}),
d26k95c:C('可口可樂的祕密配方屬於？','K95',[['Trade secret 商業機密',1],['PII',0,'M106'],['PHI',0,'M106'],['Public',0]],{explain:'公司的祕密武器。'}),
d26k96a:C('資料分類最主要的目的？','K96',[['找出最重要的資料，決定保護等級與預算',1],['讓文件比較好看',0,'M107'],['減少員工人數',0],['取代加密',0]],{alt:'d26k96b',explain:'先分輕重，再分配錢。'}),
d26k96b:C('公司的官網新聞稿，最適合的分級？','K96',[['Public',1],['Confidential',0],['Restricted',0],['Top Secret',0]],{explain:'本來就要給大家看。'}),
d26k97a:C('TLS 保護哪種狀態的資料？','K97',[['傳輸中（in transit）',1],['靜態（at rest）',0,'M108'],['使用中（in use）',0,'M108'],['全部',0,'M108']],{alt:'d26k97b',explain:'路上用 TLS。'}),
d26k97b:C('資料正在 CPU 和記憶體裡被計算，保護它用？','K97',[['Secure enclave／可信執行環境',1],['BitLocker',0,'M108'],['VPN',0,'M108'],['碎紙機',0]],{explain:'工作檯用 enclave。'}),
d26k98a:C('資料受「儲存所在國家」的法律管轄，叫？','K98',[['Data sovereignty 資料主權',1],['Data classification',0],['Data masking',0],['Data retention',0]],{alt:'d26k98b',explain:'住哪國守哪國的法。'}),
d26k98b:C('想確保客戶資料只存在歐洲機房，用？','K98',[['地理限制（Geographic restrictions）',1],['Split tunnel',0,'M101'],['加長密碼',0],['Hot site',0]],{explain:'限制資料能住的地方。'}),
d26c1:C('情境：醫院把病歷存在資料庫，同時透過網路傳給保險公司。各要用什麼保護？','K97',[['資料庫加密（靜態）、TLS（傳輸中）',1],['兩個都用 TLS 就好',0,'M108'],['兩個都用 BitLocker 就好',0,'M108'],['不用保護，病歷不敏感',0,'M106']]),
d26c2:C('情境：線上購物網站同時存了會員姓名地址和信用卡號，這些資料分別屬於？','K95',[['姓名地址是 PII，信用卡號是 PCI',1],['全部都是 PHI',0,'M106'],['全部都是 Public',0],['姓名是 PCI，卡號是 PII',0,'M106']]),
d26c3:C('情境：公司只有一百萬預算，要決定先保護哪些資料，第一步該做？','K96',[['資料分類，先找出最重要的資料',1],['平均分給每台電腦',0,'M107'],['全部買加密軟體',0],['先買監視器',0]]),
d26c4:C('情境：台灣公司要服務德國客戶，資料存在新加坡機房。最需要注意？','K98',[['GDPR 與資料主權的跨境規定',1],['新加坡天氣',0],['只要有加密就不用管法律',0,'M109'],['頻寬',0]]),
d26q1:C('資料在記憶體中處理的狀態？','K97',[['In use',1],['At rest',0,'M108'],['In transit',0,'M108'],['Archived',0]]),
d26q2:C('資料受儲存所在國法律管轄？','K98',[['Data sovereignty',1],['Data classification',0],['Data masking',0],['Data retention',0]]),
d26q3:C('病歷屬於？','K95',[['PHI',1],['PCI',0,'M106'],['Public',0],['Trade secret',0]]),
d26q4:C('全磁碟加密保護的是？','K97',[['靜態資料',1],['傳輸中資料',0,'M108'],['使用中資料',0,'M108'],['都不是',0]]),
d26q5:C('商業分級中最高的？','K96',[['Restricted／Critical',1],['Public',0],['Internal',0],['Sensitive',0]]),
d26q6:C('PCI 指的是？','K95',[['付款卡資料',1],['健康資料',0,'M106'],['個人身分資料',0,'M106'],['智慧財產',0]]),
d26x1:C('應用題：診所的筆電要帶出門看診：裡面有病歷，看診時要連回診所系統查資料。哪組保護最完整？','X',[['全磁碟加密保護筆電裡的病歷，連線用 VPN／TLS 保護傳輸中的資料',1],['只要開機密碼就好',0,'M108'],['只用 TLS，硬碟不用管',0,'M108'],['把病歷分級成 Public 就不用保護',0,'M107']],{explain:'倉庫和路上各上一道鎖。'}),
d26x2:C('應用題：新創打算把歐盟會員資料放到最便宜的海外雲端，老闆說「反正都加密了沒差」。最好的回應？','X',[['加密不能取代法律義務，要先確認資料主權與 GDPR 的跨境規定，必要時用地理限制',1],['老闆說得對，加密就夠了',0,'M109'],['改用 Split tunnel 就好',0,'M101'],['把資料分級成 Public 就沒問題',0,'M107']],{explain:'資料住哪國，就守哪國的法。'})});
Object.assign(MC,{
phi:{q:'病歷屬於？',a:'PHI',opts:['PHI','PII','PCI','IP']},
pci:{q:'信用卡號屬於？',a:'PCI',opts:['PCI','PHI','PII','Trade secret']},
rest:{q:'BitLocker 保護哪種狀態？',a:'At rest',opts:['At rest','In transit','In use','Archived']},
sov:{q:'資料受儲存國法律管轄？',a:'Data sovereignty',opts:['Data sovereignty','Data classification','Geofencing','Data retention']},
ts:{q:'政府分級最高？',a:'Top Secret',opts:['Top Secret','Secret','Confidential','Restricted']}});
DAYS[26]={title:'第二十六堂課：資料分類與資料狀態',sub:'資料分類與資料狀態',wk:6,hero:'這週的主角是「資料」！先認識哪些資料特別敏感（PII、PHI、PCI），怎麼分等級，還有資料躺在硬碟、在網路上跑、在電腦裡算的時候，各要用什麼鎖。',ks:['K95','K96','K97','K98'],
PRE:['d26p1','d26p2','d26p3','d26p4'],REV:{base:['r26k94','r26k92','r26k90'],fix:{K94:'d25k94b'},cards:['k94a','k94b','k94c','esp','fopen']},
LESSON:['@K95','d26k95a','d26k95b','d26k95c','@K96','d26k96a','d26k96b','@K97','d26k97a','d26k97b','@K98','d26k98a','d26k98b'],
MIX:['d26c1','d26c2','d26c3','d26c4'],
POST:['d26q1','d26q2','d26q3','d26q4','d26q5','d26q6','d26x1','d26x2'],next:'資料保護方法',nextKs:['K95','K97','K98']};
