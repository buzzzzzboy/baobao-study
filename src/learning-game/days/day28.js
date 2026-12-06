// ===== day 28：高可用與站點韌性（第 6 週 Day 3）=====
Object.assign(KC,{K103:'高可用與單點故障',K104:'熱站、溫站、冷站',K105:'地理分散與平台多樣性',K106:'電力與容量規劃',K107:'韌性測試方式'});
Object.assign(M,{
M114:['負載平衡和叢集搞混','都是「好幾台伺服器一起」。','負載平衡（Load balancing）是多台同時服務、分散流量（Active/Active）；叢集（Clustering）是多台組成一個系統，一台壞了另一台接手（常是 Active/Passive）。','負載平衡是大家一起搬，叢集是有人當候補。'],
M115:['熱站、溫站、冷站的內容搞混','名字只是溫度。','熱站：設備和資料即時同步，幾分鐘到幾小時就能用，最貴；溫站：有設備，但資料要從備份還原，幾小時到幾天；冷站：只有空間和電力，要幾天到幾週，最便宜。','熱的馬上能吃，溫的要加熱，冷的要從頭煮。'],
M116:['以為 UPS 可以長時間供電','不斷電系統聽起來可以一直撐。','UPS 只能撐幾分鐘，目的是讓電不中斷、撐到發電機啟動；長時間供電靠發電機（Generator）。','UPS 是接力的第一棒，發電機跑全程。'],
M117:['以為備援站點越近越好','近一點方便管理。','備援站點要離主站夠遠（地理分散），才不會被同一場地震、水災或停電一起打掛。','同一場颱風吹不到兩個地方。'],
M118:['桌上演練和實際切換搞混','都是演練。','Tabletop exercise 桌上演練是主管們坐在會議室「用說的」走一遍劇本，不碰系統；Failover 是真的把服務切到備援系統。中間還有 Simulation 模擬、Parallel processing 並行處理（備援和主系統同時跑）。','桌上演練動嘴，Failover 動手。']});
Object.assign(CARDS,{
K103:['高可用：消滅單點故障','<b>SPOF 單點故障</b>：某個東西一壞，整個服務就停。高可用就是想辦法消滅它。<ul><li><b>Load balancing 負載平衡</b>：多台同時服務，分散流量（Active/Active）。</li><li><b>Clustering 叢集</b>：多台組成一個系統，一台壞了另一台接手（常是 Active/Passive）。</li><li><b>Redundancy 備援</b>：雙電源、RAID（多顆硬碟）、雙 ISP。</li></ul>','負載平衡是大家一起搬，叢集是有人當候補。'],
K104:['熱站、溫站、冷站','<div class="scroll"><table class="res"><thead><tr><th>站點</th><th>有什麼</th><th>切換時間</th><th>成本</th></tr></thead><tbody><tr><td><b>Hot 熱站</b></td><td>設備、資料即時同步，隨時可用</td><td>分鐘到小時</td><td>最高</td></tr><tr><td><b>Warm 溫站</b></td><td>有設備，資料要從備份還原</td><td>小時到天</td><td>中</td></tr><tr><td><b>Cold 冷站</b></td><td>只有空間與電力</td><td>天到週</td><td>最低</td></tr></tbody></table></div>','熱的馬上能吃，溫的要加熱，冷的要從頭煮。'],
K105:['地理分散與平台多樣性','<ul><li><b>Geographic dispersion 地理分散</b>：備援站點要離主站夠遠，避免同一場地震或水災一起毀。</li><li><b>Platform diversity 平台多樣性</b>：不全用同一個廠牌，避免一個弱點全部倒。<b>多雲</b>也是同樣的概念。</li></ul>','雞蛋不要放同一個籃子，籃子也不要放同一個房間。'],
K106:['電力與容量規劃','<ul><li><b>UPS 不斷電系統</b>：停電瞬間立刻供電，撐<b>幾分鐘</b>，讓發電機有時間啟動。</li><li><b>Generator 發電機</b>：負責<b>長時間</b>供電。</li><li><b>Capacity planning 容量規劃</b>：人力、技術、基礎設施夠不夠應付需求高峰（例如週年慶）。</li></ul>','UPS 跑第一棒，發電機跑全程。'],
K107:['怎麼測試韌性','由輕到重：<ul><li><b>Tabletop exercise 桌上演練</b>：主管們在會議室用說的走一遍劇本。</li><li><b>Simulation 模擬</b>：模擬情境，看團隊怎麼反應。</li><li><b>Parallel processing 並行處理</b>：備援系統和主系統同時跑，比對結果。</li><li><b>Failover 實際切換</b>：真的把服務切到備援系統。</li></ul>','動嘴 → 模擬 → 一起跑 → 真的切。']});
Object.assign(MN,{K103:'一壞全停叫 SPOF；負載平衡一起搬，叢集有候補。',K104:'熱的馬上吃、溫的要加熱、冷的從頭煮；越熱越貴。',K105:'雞蛋分籃子，籃子分房間。',K106:'UPS 跑第一棒，發電機跑全程。',K107:'動嘴、模擬、一起跑、真的切。'});
Object.assign(I,{
d28p1:C('災難後要在 30 分鐘內恢復服務，預算充足，選？','K104',[['Hot site 熱站',1],['Warm site',0,'M115'],['Cold site',0,'M115'],['不用備援站',0]]),
d28p2:C('停電時，撐到發電機啟動的是？','K106',[['UPS',1],['Generator',0,'M116'],['RAID',0],['Load balancer',0]]),
d28p3:C('主管們在會議室用說的演練「機房淹水怎麼辦」，叫？','K107',[['Tabletop exercise',1],['Failover',0,'M118'],['Parallel processing',0],['Penetration test',0]]),
d28p4:C('成本最低的備援站點？','K104',[['Cold site',1],['Hot site',0,'M115'],['Warm site',0],['Mobile site 一定最便宜',0]]),
r28k101:C('複習：偷到 token 要還原需要？','K101',[['對照表',1],['金鑰',0,'M110'],['彩虹表',0,'M112'],['什麼都不用',0]],{explain:'寄物牌。'}),
r28k100:C('複習：遮罩後資料庫還需要保護嗎？','K100',[['需要',1],['不需要',0,'M113'],['只要換螢幕',0],['看心情',0]],{explain:'馬賽克只打在螢幕上。'}),
r28k99:C('複習：不能還原的是？','K99',[['Hashing',1],['Encryption',0],['Tokenization',0,'M110'],['Masking 一定可以',0]],{explain:'指紋變不回人。'}),
d28k103a:C('網站只有一台資料庫伺服器，它一壞全站停擺。這台伺服器是？','K103',[['SPOF 單點故障',1],['Hot site',0],['UPS',0],['Cold site',0]],{alt:'d28k103b',explain:'一壞全停。'}),
d28k103b:C('兩台伺服器組成一套系統，平常一台工作、一台待命，壞了就接手。這是？','K103',[['Clustering 叢集（Active/Passive）',1],['Load balancing（Active/Active）',0,'M114'],['RAID',0],['Cold site',0,'M115']],{explain:'有人當候補。'}),
d28k104a:C('溫站和熱站最大的差別？','K104',[['溫站資料要從備份還原，熱站資料即時同步',1],['溫站沒有電',0,'M115'],['熱站比較便宜',0,'M115'],['兩者一樣',0]],{alt:'d28k104b',explain:'溫的要加熱。'}),
d28k104b:C('只有空間和電力，設備要自己搬進去的是？','K104',[['Cold site',1],['Warm site',0,'M115'],['Hot site',0,'M115'],['Cloud site',0]],{explain:'冷的從頭煮。'}),
d28k105a:C('為什麼備援站點要離主站夠遠？','K105',[['避免同一場天災同時打中兩個站',1],['因為租金比較便宜',0],['越近越好管理',0,'M117'],['法律規定一定要在國外',0]],{alt:'d28k105b',explain:'同一場颱風吹不到兩個地方。'}),
d28k105b:C('公司的防火牆刻意買兩個不同廠牌，避免同一個漏洞讓兩台一起倒，這是？','K105',[['Platform diversity 平台多樣性',1],['Geographic dispersion',0],['Clustering',0,'M114'],['Capacity planning',0]],{explain:'雞蛋分籃子。'}),
d28k106a:C('長時間停電時，負責持續供電的是？','K106',[['Generator 發電機',1],['UPS',0,'M116'],['RAID',0],['PDU',0]],{alt:'d28k106b',explain:'發電機跑全程。'}),
d28k106b:C('電商在週年慶前檢查人力、伺服器、頻寬夠不夠，叫？','K106',[['Capacity planning 容量規劃',1],['Tabletop exercise',0,'M118'],['Failover',0],['Platform diversity',0]],{explain:'先算好夠不夠用。'}),
d28k107a:C('真的把服務切到備援系統來測試，叫？','K107',[['Failover',1],['Tabletop exercise',0,'M118'],['Simulation',0],['Capacity planning',0]],{alt:'d28k107b',explain:'動手真的切。'}),
d28k107b:C('讓備援系統和主系統同時處理同樣的工作來比對，叫？','K107',[['Parallel processing',1],['Tabletop',0,'M118'],['Failover',0],['Cold site',0]],{explain:'兩邊一起跑。'}),
d28c1:C('情境：網站流量很大，想用三台伺服器同時分擔，用？','K103',[['Load balancing',1],['Clustering Active/Passive',0,'M114'],['Cold site',0],['UPS',0]]),
d28c2:C('情境：小公司預算很少，能接受災後一週才恢復，選？','K104',[['Cold site',1],['Hot site',0,'M115'],['Warm site 一定最省',0,'M115'],['不需要任何準備',0]]),
d28c3:C('情境：主站在台北、備援站在新北板橋，颱風時兩邊一起淹水。違反了？','K105',[['地理分散',1],['平台多樣性',0],['容量規劃',0],['桌上演練',0,'M118']]),
d28c4:C('情境：機房停電，伺服器立刻斷線，30 秒後發電機才啟動。缺了什麼？','K106',[['UPS',1],['第二台發電機',0,'M116'],['RAID',0],['Load balancer',0]]),
d28c5:C('情境：新的災難復原計畫剛寫好，還不想冒險動到正式系統，第一步先做？','K107',[['Tabletop exercise',1],['直接 Failover',0,'M118'],['關掉主系統看看',0],['什麼都不做',0]]),
d28q1:C('只有空間與電力的備援站？','K104',[['Cold',1],['Hot',0,'M115'],['Warm',0,'M115'],['Mobile',0]]),
d28q2:C('停電瞬間供電的設備？','K106',[['UPS',1],['Generator',0,'M116'],['PDU',0],['RAID',0]]),
d28q3:C('主管們口頭走一次災難劇本？','K107',[['Tabletop exercise',1],['Failover',0,'M118'],['Parallel processing',0],['Simulation',0]]),
d28q4:C('一台壞了另一台接手的是？','K103',[['Clustering',1],['Load balancing',0,'M114'],['Cold site',0],['Snapshot',0]]),
d28q5:C('不全用同一廠牌的設計？','K105',[['Platform diversity',1],['Geographic dispersion',0],['Capacity planning',0],['Redundancy only',0]]),
d28q6:C('切換最快、成本最高的站點？','K104',[['Hot site',1],['Warm site',0,'M115'],['Cold site',0,'M115'],['Off-site storage',0]]),
d28x1:C('應用題：銀行網銀系統要求「機房掛了 1 小時內恢復」，而且「一場地震不能讓主站和備援站一起倒」，還要「停電時伺服器不能瞬間斷線」。哪組最完整？','X',[['異地的 Hot site、UPS 加發電機、定期做 Failover 測試',1],['同一棟大樓的 Cold site、只有發電機',0,'M117'],['Warm site 加 UPS 就夠',0,'M115'],['不需要備援站，買好一點的伺服器',0]],{explain:'快、遠、不斷電，還要真的測過。'}),
d28x2:C('應用題：IT 主管說「我們的災難復原計畫已經在會議室討論過了，所以一定沒問題」。最好的回應？','X',[['桌上演練只是第一步，還要逐步做模擬、並行處理，最後實際 Failover 測試',1],['對，討論過就夠了',0,'M118'],['改買更多 UPS 就好',0,'M116'],['把備援站搬到隔壁比較方便',0,'M117']],{explain:'動嘴之後要動手。'})});
Object.assign(MC,{
hot:{q:'切換最快、最貴的站？',a:'Hot site',opts:['Hot site','Warm site','Cold site','Off-site']},
cold:{q:'只有空間與電力的站？',a:'Cold site',opts:['Cold site','Warm site','Hot site','Mobile site']},
ups:{q:'撐到發電機啟動的是？',a:'UPS',opts:['UPS','Generator','RAID','PDU']},
tabletop:{q:'用說的走一遍劇本？',a:'Tabletop exercise',opts:['Tabletop exercise','Failover','Simulation','Parallel processing']},
cluster:{q:'一台壞另一台接手？',a:'Clustering',opts:['Clustering','Load balancing','RAID','Snapshot']}});
DAYS[28]={title:'第二十八堂課：高可用與站點韌性',sub:'高可用與站點韌性',wk:6,hero:'系統總有一天會壞：硬碟會掛、會停電、會淹水。今天學怎麼讓服務「壞了也不停」：備援、熱站冷站、不斷電，還有怎麼確定這些準備真的有用。',ks:['K103','K104','K105','K106','K107'],
PRE:['d28p1','d28p2','d28p3','d28p4'],REV:{base:['r28k101','r28k100','r28k99'],fix:{K99:'d27k99b',K100:'d27k100b',K101:'d27k101b',K102:'d27k102b'},cards:['mask','token','hashc','obf']},
LESSON:['@K103','d28k103a','d28k103b','@K104','d28k104a','d28k104b','@K105','d28k105a','d28k105b','@K106','d28k106a','d28k106b','@K107','d28k107a','d28k107b'],
MIX:['d28c1','d28c2','d28c3','d28c4','d28c5'],
POST:['d28q1','d28q2','d28q3','d28q4','d28q5','d28q6','d28x1','d28x2'],next:'備份與 RTO、RPO',nextKs:['K104','K106','K107']};
Object.assign(LIFE,{
K103:'只有一條馬路通到你家，那條路一封你就出不去，這就是單點故障。大型網站會準備好幾台伺服器，一台壞了另一台馬上接手，所以你幾乎感覺不到。',
K104:'像備用的辦公室：熱站是隨時可以搬進去上班、電腦都開好了；溫站是有桌椅和電腦但資料要補；冷站只是一間空房間，什麼都要從頭搬。',
K105:'大型銀行的機房會放在不同城市，地震或颱風影響一個地方，另一個地方還能運作。用不同廠牌的設備，則避免同一個漏洞讓全部一起倒。',
K106:'機房的不斷電系統（UPS）像手機行動電源，停電時先撐幾分鐘；發電機才是長時間供電。雙 11 前電商加開伺服器就是容量規劃。',
K107:'學校的消防演習、公司的防災演練，就是韌性測試：不等真的出事，先演一次看看流程順不順。'});
