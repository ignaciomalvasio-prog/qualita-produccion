// DDJJ desposte: desde el 23/12/2026 "Pecho con manto doble" (221 y 226) es un producto aparte del pechito con manta; se descuenta del pechito y del matambrito (Sabi 28/12).
const {chromium}=require('playwright');
const TR=f=>'TR|'+f+'|26200'+f.slice(-1)+'|150|2026-12-15|300|24000';
const RE=f=>['RE|'+f+'|211|PECHITO|1|10|300|1500','RE|'+f+'|221|PECHO CON MANTO DOBLE|1|5|40|200','RE|'+f+'|226|PECHO CON MANTO DOBLE 2|1|2|10|50','RE|'+f+'|231|MATAMBRITO|1|10|300|150'];
const TXT=['OK|2026-12-28 07:00',TR('2026-12-23'),...RE('2026-12-23'),TR('2026-12-22'),...RE('2026-12-22')].join('\n');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(c,m)=>{console.log((c?'OK  ':'MAL ')+m);if(!c)mal++;};
const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-28T09:00:00-03:00')});
await p.addInitScript(m=>{window.__mock=m},{user:{email:'s@x.com',displayName:'Sabi',emailVerified:true},rol:'ddjj',sis:{'dj-2026-12':TXT},docs:{'ddjj-equiv':{eqVer:2,contExp:[8],enteras:[22],lineas:[{n:'Pechito con manta',arts:[211,215,221,305,30216],cant:'resto',menos:['Carre,pecho y matambre en juego']},{n:'Matambrito',arts:[231,240,30236],cant:'resto',menos:['Carre,pecho y matambre en juego']}],ignorar:[]}}});
await p.goto('http://127.0.0.1:8765/ddjj.html?f=2026-12-23');await p.clock.runFor(1500);await p.waitForSelector('.dj-tab');
const g=await p.evaluate(()=>['2026-12-23','2026-12-22'].map(f=>{const F=planilla(f).filas;const x=n=>{const r=F.find(r=>r.n===n);return r?r.cant+'/'+r.cons:'-'};return {pechito:x('Pechito con manta'),manto:x('Pecho con manto doble'),matambrito:x('Matambrito')};}));console.log(JSON.stringify(g));
ok(g[0].manto==='50/250'&&g[0].pechito==='250/1500'&&g[0].matambrito==='250/150','23/12: manto doble aparte (50 piezas, 250 kg), pechito 300−50, matambrito 300−50');
ok(g[1].manto==='-'&&/^300\//.test(g[1].pechito)&&/^250\//.test(g[1].matambrito),'22/12: el 221 sigue dentro del pechito');
ok(!errs.length,'errores: '+(errs.join('|')||'ninguno'));await b.close();console.log(mal?'FALLARON '+mal:'todo bien');process.exit(mal?1:0);})();
