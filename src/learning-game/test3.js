const {chromium}=require('playwright');
const URL='file:///tmp/claude-0/-home-user/7b3035bb-18d5-5d04-afad-ee84ac1e82e8/scratchpad/life/day1/network-desk-day1.html';
const SP='/tmp/claude-0/-home-user/7b3035bb-18d5-5d04-afad-ee84ac1e82e8/scratchpad/life/';
async function play(p,name,day){let guard=0;
 while(guard++<400){
  if(await p.$('#cp')) break;
  if(await p.$('#nx')){await p.click('#nx');continue}
  if(await p.$('#oc .c:not([disabled])')&&!(await p.$eval('#og',e=>!e.hidden))){await p.click('#oc .c[data-c="1"]');
    const tiles=await p.$$eval('.tile',ts=>ts.map(t=>t.dataset.n?['n',t.dataset.n]:['j',t.dataset.j]));
    if(tiles[0][0]==='n'){await p.click('.tile[data-n="7"]');for(let n=1;n<=7;n++) await p.click(`.tile[data-n="${n}"]`)}
    else{for(let j=0;j<tiles.length;j++) await p.click(`.tile[data-j="${j}"]`)}
    continue}
  const opt=await p.$$('.opt:not([disabled]), .lay:not([disabled])');
  if(opt.length){await opt[guard%opt.length].click();await p.click('.c[data-c="'+(guard%3)+'"]');continue}
  if(await p.$('#b')){await p.click('#b');continue}
  console.log('stuck',name,day,(await p.$eval('#main',e=>e.innerText)).slice(0,300));break}
 const sw=await p.evaluate(()=>document.documentElement.scrollWidth);
 console.log(name,'day',day,'steps',guard,'scrollW',sw,'log',await p.evaluate(()=>JSON.parse(document.getElementById('dump').value).log?.length));
}
(async()=>{const b=await chromium.launch();const errs=[];
for(const [w,h,name] of [[1280,900,'desk'],[390,844,'phone']]){
 const p=await b.newPage({viewport:{width:w,height:h}});p.on('pageerror',e=>errs.push(name+': '+e.message));p.on('console',m=>{if(m.type()==='error')errs.push(m.text())});
 await p.goto(URL);await p.waitForTimeout(500);
 await p.screenshot({path:SP+name+'-home0.png'});
 const nd=(await p.$$eval('.dayb[data-d]',bs=>bs.map(b=>b.dataset.d))).filter(d=>+d>=+(process.env.FROM||0)&&+d<=+(process.env.TO||99));
 for(const d of nd){await p.click(`.dayb[data-d="${d}"]`);if(d===nd.at(-1))await p.screenshot({path:SP+name+'-intro.png',fullPage:true});await p.click('#b');await play(p,name,d);if(d===nd.at(-1))await p.screenshot({path:SP+name+'-res.png',fullPage:true});await p.click('#bk')}
 await p.screenshot({path:SP+name+'-home1.png',fullPage:true});
 console.log(name,'mc state',await p.evaluate(()=>{const g=JSON.parse(localStorage.getItem('baobao-course-v1'));return Object.keys(g.mc).length+' cards; '+JSON.stringify(Object.values(g.mc).slice(0,3))}));
 // simulate tomorrow: set all due to today
 await p.evaluate(()=>{const g=JSON.parse(localStorage.getItem('baobao-course-v1'));for(const k in g.mc)g.mc[k].due='2000-01-01';localStorage.setItem('baobao-course-v1',JSON.stringify(g))});
 await p.reload();await p.waitForTimeout(400);
 const dis=await p.$eval('#mcgo',e=>e.disabled);console.log(name,'mcgo disabled',dis);
 if(!dis){await p.click('#mcgo');await p.screenshot({path:SP+name+'-mc.png',fullPage:true});
  let n=0;while(await p.$('.opt:not([disabled])')&&n++<40){await p.click('.opt[data-j="0"]');await p.click('.c[data-c="2"]');if(n===1)await p.screenshot({path:SP+name+'-mcfb.png',fullPage:true});await p.click('#nx')}
  console.log(name,'mc answered',n,await p.$eval('#main',e=>e.innerText.slice(0,40)));}
 await p.evaluate(()=>localStorage.clear());
}
console.log('errors',errs);await b.close()})();
