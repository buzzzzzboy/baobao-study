/* 包包雲端同步：把 localStorage 的學習紀錄存到使用者自己 GitHub 帳號的 secret gist。
   密鑰 = 只有 gist 權限的 GitHub token，只存在這台裝置的瀏覽器。 */
(function(){
  var KEY='baobao-course-v1', TOK='baobao-sync-token', META='baobao-sync-meta';
  var FILE='baobao-progress.json', DESC='baobao-study 學習紀錄（自動同步，請勿手動修改）';
  var API='https://api.github.com';
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}}
  function meta(){try{return JSON.parse(ls(META)||'{}')}catch(e){return{}}}
  function setMeta(m){ls(META,JSON.stringify(m))}
  function hash(s){var h=5381;s=s||'';for(var i=0;i<s.length;i++)h=(h*33^s.charCodeAt(i))>>>0;return h.toString(36)+':'+s.length}
  var listeners=[];
  function emit(state,msg){listeners.forEach(function(f){try{f(state,msg)}catch(e){}})}
  function hdr(t){return{'Authorization':'Bearer '+t,'Accept':'application/vnd.github+json','Content-Type':'application/json'}}
  function api(t,path,opt){opt=opt||{};opt.headers=hdr(t);return fetch(API+path,opt).then(function(r){if(r.status===401)throw new Error('密鑰無效或已過期');if(r.status===403||r.status===404)throw new Error('密鑰沒有 gist 權限');if(!r.ok)throw new Error('GitHub 回應 '+r.status);return r.status===204?null:r.json()})}
  function findGist(t){var m=meta();if(m.gist)return Promise.resolve(m.gist);
    return api(t,'/gists?per_page=100').then(function(list){var g=(list||[]).filter(function(x){return x.files&&x.files[FILE]})[0];if(g){m.gist=g.id;setMeta(m);return g.id}
      return api(t,'/gists',{method:'POST',body:JSON.stringify({description:DESC,public:false,files:{'baobao-progress.json':{content:JSON.stringify({v:1,updated:new Date().toISOString(),data:null})}}})}).then(function(n){m.gist=n.id;setMeta(m);return n.id})})}
  function pull(t,id){return api(t,'/gists/'+id).then(function(g){var f=g.files[FILE];if(!f)return null;
    var p=f.truncated?fetch(f.raw_url).then(function(r){return r.text()}):Promise.resolve(f.content);return p.then(function(c){try{return JSON.parse(c)}catch(e){return null}})})}
  function push(t,id,raw,keep){var body={v:1,updated:new Date().toISOString(),data:JSON.parse(raw)};var files={};files[FILE]={content:JSON.stringify(body)};
    return fetch(API+'/gists/'+id,{method:'PATCH',headers:hdr(t),keepalive:!!keep,body:JSON.stringify({files:files})}).then(function(r){if(!r.ok)throw new Error('上傳失敗 '+r.status);var m=meta();m.hash=hash(raw);m.remote=body.updated;m.at=Date.now();setMeta(m);return body})}
  /* 兩邊都改過時合併：每一天取進度較多的那份，記憶卡取比較晚到期的，口訣兩邊合起來 */
  function rank(s){var o=['intro','pre','rev','lesson','mix','post','done'];return s?o.indexOf(s.phase)*10000+((s.log||[]).length):-1}
  function merge(a,b){if(!a)return b;if(!b)return a;var out={cur:a.cur,days:{},mc:{},mine:{}};
    Object.keys(Object.assign({},b.days,a.days)).forEach(function(d){var x=(a.days||{})[d],y=(b.days||{})[d];out.days[d]=rank(x)>=rank(y)?x:y});
    Object.keys(Object.assign({},b.mc,a.mc)).forEach(function(k){var x=(a.mc||{})[k],y=(b.mc||{})[k];out.mc[k]=!x?y:!y?x:(x.due>=y.due?x:y)});
    out.mine=Object.assign({},b.mine||{},a.mine||{});return out}
  var busy=false;
  function sync(opts){opts=opts||{};var t=ls(TOK);if(!t){emit('off');return Promise.resolve('off')}if(busy)return Promise.resolve('busy');busy=true;emit('busy','同步中…');
    var id;return findGist(t).then(function(g){id=g;return pull(t,id)}).then(function(remote){
      var m=meta(),raw=ls(KEY),localChanged=!!raw&&hash(raw)!==m.hash,rd=remote&&remote.data,remoteChanged=!!rd&&remote.updated!==m.remote;
      if(!rd&&raw)return push(t,id,raw).then(function(){return'pushed'});
      if(!rd)return'same';
      if(!raw||(!localChanged&&remoteChanged)){var r=JSON.stringify(rd);ls(KEY,r);m.hash=hash(r);m.remote=remote.updated;m.at=Date.now();setMeta(m);return'pulled'}
      if(localChanged&&remoteChanged&&!opts.force){var mg=JSON.stringify(merge(JSON.parse(raw),rd));ls(KEY,mg);return push(t,id,mg).then(function(){return'merged'})}
      if(localChanged)return push(t,id,raw).then(function(){return'pushed'});
      m.at=Date.now();setMeta(m);return'same'}).then(function(res){busy=false;emit('ok',res);return res},function(e){busy=false;emit('err',e.message);return'err'})}
  function autoPush(keep){var t=ls(TOK),m=meta(),raw=ls(KEY);if(!t||!m.gist||!raw||hash(raw)===m.hash||busy)return;busy=true;push(t,m.gist,raw,keep).then(function(){busy=false;emit('ok','pushed')},function(e){busy=false;emit('err',e.message)})}
  window.BaoSync={
    connected:function(){return!!ls(TOK)},
    lastAt:function(){return meta().at||0},
    on:function(f){listeners.push(f)},
    connect:function(t){t=String(t||'').trim();if(!t)return Promise.reject(new Error('請先貼上密鑰'));setMeta({});
      return api(t,'/gists?per_page=1').then(function(){ls(TOK,t);return sync()})},
    disconnect:function(){ls(TOK,null);ls(META,null);emit('off')},
    sync:sync
  };
  /* 開頁先拉雲端；雲端比較新就換掉本機紀錄並重新整理一次 */
  if(ls(TOK)){sync().then(function(r){if((r==='pulled'||r==='merged')){var f='baobao-sync-reloaded';var done=false;try{done=sessionStorage.getItem(f)===String(meta().remote)}catch(e){}if(!done){try{sessionStorage.setItem(f,String(meta().remote))}catch(e){}location.reload()}}})}
  setInterval(function(){autoPush(false)},20000);
  document.addEventListener('visibilitychange',function(){if(document.visibilityState==='hidden')autoPush(true)});
  window.addEventListener('pagehide',function(){autoPush(true)});
})();
