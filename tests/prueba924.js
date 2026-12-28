// DDJJ desposte: en las hojas preimpresas salen la fecha, la hora de inicio (04:30, se cambia por día) y el N.º de lote (fecha al revés) (Sabi 28/12).
const {chromium}=require('playwright');
const TXT=['OK|2026-12-28 07:00','TR|2026-12-23|262001|150|2026-12-22|300|24000','RE|2026-12-23|211|PECHITO|1|10|300|1500'].join('\n');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(c,m)=>{console.log((c?'OK  ':'MAL ')+m);if(!c)mal++;};
for(const w of [1300,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-28T09:00:00-03:00')});
await p.addInitScript(m=>{window.__mock=m},{user:{email:'s@x.com',displayName:'Sabi',emailVerified:true},rol:'ddjj',sis:{'dj-2026-12':TXT},docs:{}});
await p.goto('http://127.0.0.1:8765/ddjj.html?f=2026-12-23');await p.clock.runFor(1500);await p.waitForSelector('.dj-tab');
const d=await p.evaluate(()=>{const x=document.createElement('div');x.innerHTML=hojas('2026-12-23');const h=[...x.querySelectorAll('.hoja')].map(z=>[...z.querySelectorAll('.imp-dato')].map(e=>e.textContent).join(' '));return h;});
ok(d[0]==='23 12 2026 04:30'&&d[1]==='23 12 2026 04:30 20261223',w+' hoja 1: '+d[0]+' · hoja 2: '+d[1]);
if(w===1300){const x=await p.evaluate(()=>{const u=libroDJ(['2026-12-23']);let t='';for(const c of u)t+=String.fromCharCode(c);return t;});
 ok(/04:30/.test(x)&&/20261223/.test(x)&&/>2026</.test(x.replace(/ +/g,'')),'Excel del día con fecha, hora y lote');
 await p.evaluate(()=>{window.pedir=(t,v,a,cb)=>cb('05:00');});await p.click('a:has-text("04:30")');await p.waitForTimeout(300);
 ok(await p.evaluate(()=>{const x=document.createElement('div');x.innerHTML=hojas('2026-12-23');return /05:00/.test(x.textContent)}),'se cambia la hora de inicio del día');}
ok(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0,w+' sin desborde');ok(!errs.length,w+' errores: '+(errs.join('|')||'ninguno'));await p.close();}
await b.close();console.log(mal?'FALLARON '+mal:'todo bien');process.exit(mal?1:0);})();
