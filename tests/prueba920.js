// DDJJ desposte: desde el 16/12/2026 el pecho con manta doble (pecho + matambrito) se descuenta de la cantidad del matambrito (Sabi 17/12).
const {chromium}=require('playwright');
const TXT=['OK|2026-12-17 07:00',
'TR|2026-12-16|262001|150|2026-12-15|300|24000','RE|2026-12-16|231|MATAMBRITO|1|10|300|150','RE|2026-12-16|221|PECHO CON MANTO DOBLE|1|5|40|200','RE|2026-12-16|211|PECHITO|1|10|300|150',
'TR|2026-12-15|262000|150|2026-12-14|300|24000','RE|2026-12-15|231|MATAMBRITO|1|10|300|150','RE|2026-12-15|999|PECHO CON MANTA DOBLE|1|5|40|200'].join('\n');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(c,m)=>{console.log((c?'OK  ':'MAL ')+m);if(!c)mal++;};
const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-17T09:00:00-03:00')});
await p.addInitScript(m=>{window.__mock=m},{user:{email:'s@x.com',displayName:'Sabi',emailVerified:true},rol:'ddjj',sis:{'dj-2026-12':TXT},docs:{}});
await p.goto('http://127.0.0.1:8765/ddjj.html?f=2026-12-16');await p.clock.runFor(1500);await p.waitForSelector('.dj-tab');
const m=await p.evaluate(()=>['2026-12-16','2026-12-15'].map(f=>(planilla(f).filas.find(r=>r.n==='Matambrito')||{}).cant));console.log(m);
ok(m[0]===260,'16/12: matambrito 300 − 40 de manta doble = 260');
ok(m[1]===300,'15/12: sin cambios (300)');
ok(!errs.length,'errores: '+(errs.join('|')||'ninguno'));await b.close();console.log(mal?'FALLARON '+mal:'todo bien');process.exit(mal?1:0);})();
