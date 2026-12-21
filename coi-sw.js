/* cross-origin isolation を付与するService Worker（やねうら王のWASMスレッド用）
   daifugo_shogi_yaneuraou.html と同じフォルダ(同じURL階層)に置いて https で配信してください */
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  let r=e.request;
  if(r.cache==='only-if-cached'&&r.mode!=='same-origin')return;
  if(r.mode==='no-cors')r=new Request(r,{credentials:'omit'});
  e.respondWith(fetch(r).then(res=>{
    if(res.status===0)return res;
    const h=new Headers(res.headers);
    h.set('Cross-Origin-Embedder-Policy','credentialless');
    h.set('Cross-Origin-Opener-Policy','same-origin');
    return new Response(res.body,{status:res.status,statusText:res.statusText,headers:h});
  }).catch(err=>{console.error(err);return Response.error()}));
});
