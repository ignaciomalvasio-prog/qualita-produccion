// Rendimiento: "Pecho con manto doble" (221, 226) aparte del pechito; sus piezas se descuentan de las medias del matambrito y del pechito (Sabi 28/12).
const {chromium}=require('playwright');
const TXT=['OK|2026-12-28 07:00','TR|2026-12-23|262001|150|2026-12-22|300|24000','RE|2026-12-23|211|PECHITO|1|10|300|1500','RE|2026-12-23|221|PECHO CON MANTO DOBLE|1|5|40|200','RE|2026-12-23|226|PECHO CON MANTO DOBLE 2|1|2|10|50','RE|2026-12-23|231|MATAMBRITO|1|10|300|150'].join('\n');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(c,m)=>{console.log((c?'OK  ':'MAL ')+m);if(!c)mal++;};
for(const guardado of [false,true]){
const p=await b.newPage({viewport:{width:1300,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-28T09:00:00-03:00')});
const docs=guardado?{'ddjj-equiv':{eqVer:2,lineas:[],rend:{grupos:[{n:'Matambrito',arts:[231,240,30236],medias:'total'},{n:'Pechito con manta',arts:[211,215,221,305,30216],medias:'total'},{n:'Cuero',arts:[411],sub:true}]}}}:{};
await p.addInitScript(m=>{window.__mock=m},{user:{email:'s@x.com',displayName:'Sabi',emailVerified:true},rol:'ddjj',sis:{'dj-2026-12':TXT},docs});
await p.goto('http://127.0.0.1:8765/ddjj.html?f=2026-12-23');await p.clock.runFor(1500);
const r=await p.evaluate(()=>{const F=calcularR('2026-12-23').filas;const x=n=>{const z=F.find(r=>r.n===n);return z?z.medias+'/'+z.kg:'-'};return [x('Pechito con manta'),x('Pecho con manto doble'),x('Matambrito')];});console.log(guardado?'guardado':'nuevo',r);
ok(r[0]==='250/1500'&&r[1]==='50/250'&&r[2]==='250/150',(guardado?'equivalencias guardadas: ':'')+'pechito 250 medias, manto doble 50 piezas, matambrito 250');
ok(!errs.length,'errores: '+(errs.join('|')||'ninguno'));await p.close();}
await b.close();console.log(mal?'FALLARON '+mal:'todo bien');process.exit(mal?1:0);})();
