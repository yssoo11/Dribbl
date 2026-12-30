// Dribbl offline support. BUILD is replaced on every site build so phones pick up new versions.
const BUILD='20261230174134';
const SHELL=['./','index.html','players.js','photos.js','teams.js','news.js','feed.js','talk.js',
  'players/pidx.js','players/cidx.js','players/games.js','players/fc.js',
  'manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
// Fresh-first: scores and talking points change hourly.
const FRESH=/(^|\/)(index\.html|feed\.js|talk\.js|g\/[^/]+\.js|players\/cidx\.js|players\/c\/[^/]+\.js)$/;
self.addEventListener('install',e=>{
  e.waitUntil(caches.open('dribbl-'+BUILD).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!=='dribbl-'+BUILD).map(k=>caches.delete(k))))
    .then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  const req=e.request; if(req.method!=='GET')return;
  const url=new URL(req.url);
  const same=url.origin===location.origin, font=/fonts\.(googleapis|gstatic)\.com$/.test(url.hostname);
  if(!same&&!font)return;
  const path=url.pathname.replace(/\/$/,'/index.html');
  const put=r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open('dribbl-'+BUILD).then(c=>c.put(req,cp));}return r;};
  if(same&&(req.mode==='navigate'||FRESH.test(path))){
    e.respondWith(fetch(req).then(put).catch(()=>caches.match(req,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
  }else{
    e.respondWith(caches.match(req,{ignoreSearch:true}).then(r=>r||fetch(req).then(put)));
  }
});
