// Direcciones: "🔎 Buscar ubicaciones en el mapa" busca la ubicación exacta por la dirección y ubica la zona (búsqueda simulada).
const {chromium}=require('playwright');
const dirs={'A':{cli:'A',calle:'Av. Sabattini 4088',loc:'Córdoba',zona:'Cba Este (Sabattini / Pueyrredón)'},'B':{cli:'B',calle:'SAN FERNANDO 1334 - B° VILLA CORINA',loc:'Córdoba',zona:'Cba (revisar)'},'C':{cli:'C',calle:'Q Exp',loc:'Colonia Caroya',zona:'Retira en planta'},'D':{cli:'D',calle:'Sarmiento 185',loc:'Jesus Maria',zona:'Caroya / Jesús María'},'E':{cli:'E',calle:'Nada 1',loc:'Córdoba',zona:'Cba (revisar)'}};
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:400,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-15T16:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:{faena:{},produccion:{},privado:{direcciones:d},config:{general:{feriados:[]}},pedidos:{}},user:{email:'yo@x.com'},editores:['yo@x.com'],consultas:[],
 geo:q=>{window.__mock.consultas.push(q);if(/SAN FERNANDO/i.test(q))return[-31.37,-64.25];if(/Sarmiento/.test(q))return[-31.42,-64.18];if(/Sabattini/.test(q))return[-31.43,-64.14];return null;}}},dirs);
await p.goto('http://127.0.0.1:8765/index.html#clientes');await p.clock.runFor(1500);await p.waitForTimeout(200);
await p.click('[data-act=dir-geo]');for(let i=0;i<10;i++){await p.clock.runFor(500);await p.waitForTimeout(100);}
const d=await p.evaluate(()=>window.__mock.data.privado.direcciones);const q=await p.evaluate(()=>window.__mock.consultas);
console.log(q);console.log(Object.keys(d).map(k=>k+':'+d[k].zona+' '+JSON.stringify(d[k].geo||'')).join(' | '));
const ok=/^Cba Noroeste|^Cba Oeste/.test(d.B.zona)&&d.D.zona==='Caroya / Jesús María'&&!q.some(x=>/Q Exp/.test(x))&&d.E.zona==='Cba (revisar)'&&d.B.geo&&/SAN FERNANDO 1334, VILLA CORINA, Córdoba/.test(q.join());
const n=await p.evaluate(()=>{const c=document.getElementById('dir-sinub');return c.parentNode.textContent;});await p.check('#dir-sinub');await p.waitForTimeout(200);const vis=await p.evaluate(()=>[...document.querySelectorAll('.dir-tab tbody tr td:first-child')].map(x=>x.textContent.trim()).join(','));console.log(n,'·',vis);
console.log(ok&&/\(1\)/.test(n)&&/^E/.test(vis)?'OK':'MAL',errs);await b.close();})();
