// DDJJ desposte: si a una tropa se le descuentan todas sus medias (salieron enteras), no va en el ingreso con 0 (Sabi 17/12, 261917).
const {chromium}=require('playwright');
const TXT=['OK|2026-12-17 07:00','TR|2026-12-16|261917|4|2026-12-15|8|700','TR|2026-12-16|261910|150|2026-12-14|300|24000',
'RE|2026-12-16|22|1/2 RES SIN JAMON Y SIN PALETA|1|8|8|600','RE|2026-12-16|101|BONDIOLA|1|60|500|1300'].join('\n');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(c,m)=>{console.log((c?'OK  ':'MAL ')+m);if(!c)mal++;};
const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-17T09:00:00-03:00')});
await p.addInitScript(m=>{window.__mock=m},{user:{email:'s@x.com',displayName:'Sabi',emailVerified:true},rol:'ddjj',sis:{'dj-2026-12':TXT},docs:{}});
await p.goto('http://127.0.0.1:8765/ddjj.html?f=2026-12-16');await p.clock.runFor(1500);await p.waitForSelector('.dj-tab');
const ing=await p.evaluate(()=>planilla('2026-12-16').ingreso.map(r=>r.tropa+':'+r.medias));console.log(ing);
ok(ing.length===1&&ing[0]==='261910:300','la tropa que salió toda entera no aparece; la otra queda con sus 300');
ok(/Se descontaron\s*8 medias/.test(await p.textContent('main')),'sigue el aviso del descuento');
await p.evaluate(()=>{document.getElementById('impresion').innerHTML=hojas(S.fecha)});ok(!/261917/.test(await p.evaluate(()=>document.getElementById('impresion').textContent)),'no va en la hoja impresa');
ok(!errs.length,'errores: '+(errs.join('|')||'ninguno'));await b.close();console.log(mal?'FALLARON '+mal:'todo bien');process.exit(mal?1:0);})();
