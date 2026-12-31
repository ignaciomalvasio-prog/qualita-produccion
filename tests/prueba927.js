// DDJJ desposte: en la lista de días, "descargada" cuando se baja el Excel del día e "impresa" cuando se imprime (Sabi 31/12).
const {chromium}=require('playwright');
const TXT=['OK|2026-12-31 05:00','TR|2026-12-30|262001|150|2026-12-29|300|24000','RE|2026-12-30|211|PECHITO|1|10|300|1500','TR|2026-12-29|262000|150|2026-12-28|300|24000','RE|2026-12-29|211|PECHITO|1|10|300|1500'].join('\n');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(c,m)=>{console.log((c?'OK  ':'MAL ')+m);if(!c)mal++;};
const p=await b.newPage({viewport:{width:1300,height:900},acceptDownloads:true});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-31T06:00:00-03:00')});
await p.addInitScript(m=>{window.__mock=m;window.showDirectoryPicker=undefined;},{user:{email:'s@x.com',displayName:'Sabi',emailVerified:true},rol:'ddjj',sis:{'dj-2026-12':TXT},docs:{}});
await p.goto('http://127.0.0.1:8765/ddjj.html?f=2026-12-30');await p.clock.runFor(1500);await p.waitForSelector('.dj-tab');
const chip=f=>p.evaluate(f=>{const d=document.createElement('div');d.innerHTML=chipDia(f);return d.textContent},f);
ok(await chip('2026-12-30')==='sin hacer','al principio: sin hacer');
const dl=p.waitForEvent('download').catch(()=>null);await p.click('text=Excel del día');await dl;await p.clock.runFor(800);
ok(await chip('2026-12-30')==='descargada','después de bajar el Excel: descargada ('+await chip('2026-12-30')+')');
ok(await chip('2026-12-29')==='sin hacer','el otro día no cambia');
await p.evaluate(()=>{window.print=()=>{};});await p.click('button:has-text("Imprimir")');await p.clock.runFor(800);
ok(await chip('2026-12-30')==='descargada · impresa','después de imprimir: descargada · impresa ('+await chip('2026-12-30')+')');
ok(/Excel descargado/.test(await p.textContent('main')),'el encabezado del día dice a qué hora se descargó');
ok(!errs.length,'errores: '+(errs.join('|')||'ninguno'));await b.close();console.log(mal?'FALLARON '+mal:'todo bien');process.exit(mal?1:0);})();
