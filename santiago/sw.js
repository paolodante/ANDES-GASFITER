// Guarda el juego en el disco para la app. Solo se prende si tocaste "Descargar para PC".
const CA='app1',BA='/santiago/',IDX=BA+'__lista';
self.addEventListener('install',()=>self.skipWaiting());self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const corta=(p,ms)=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(Error('lento')),ms))]);
// al abrir: la página va siempre fresca, y lo que cambió desde la última vez se bota antes de usarlo
const abre=async q=>{const c=await caches.open(CA);try{const[h,l]=await corta(Promise.all([fetch(BA,{cache:'no-store'}),fetch(BA+'lista.json',{cache:'no-store'}).then(r=>r.json())]),6e3);if(!h.ok)throw 0;const t=await c.match(IDX);if(t){const T=await t.json();let n=0;for(const k in T)if(!l[k]||l[k][0]!==T[k]){delete T[k];await c.delete(BA+k);n++}if(n)await c.put(IDX,new Response(JSON.stringify(T)))}await c.put(BA,h.clone());return h}catch{return await c.match(BA)||fetch(q)}};
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(BA)||q.headers.has('range')||u.searchParams.has('a')||/lista\.json$|sw\.js$/.test(u.pathname))return;if(q.mode==='navigate'&&(u.pathname===BA||u.pathname===BA+'index.html')){e.respondWith(abre(q));return}
 e.respondWith(caches.open(CA).then(c=>c.match(u.pathname)).then(r=>{const h=r&&r.headers.get('x-h'),v=u.search.slice(1);return r&&(!/^[0-9a-f]{8}$/.test(v)||v===h)?r:fetch(q)}).catch(()=>fetch(q)))});
