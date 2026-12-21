// Hoja de ruta: el primer viaje de un chofer que tiene segundo viaje sale sin la despedida; el segundo (o los dos juntos) con despedida (21/12/2026).
const {chromium}=require('playwright');const L='2026-12-22';
const ped={a:{cliente:'QUALITA EXPRESS',entrega:L,medias:0,camion:'k1',cortes:[{k:'a',corte:'JAMON',texto:'5 CAJAS'}]},b:{cliente:'HONORIO',entrega:L,medias:12,camion:'k2',cortes:[]}};
const cams=[{id:'k1',nombre:'LOVAIZA (PRIMER VIAJE)',hora:'08:00',orden:['a']},{id:'k2',nombre:'LOVAIZA (SEGUNDO VIAJE)',hora:'13:00',orden:['b']}];
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{feriados:[]},['log-'+L]:{fecha:L,camiones:cams,pedidos:Object.keys(ped).map(k=>Object.assign({id:k},ped[k]))}},pedidos:ped,produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-21T18:30:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#logistica');await p.clock.runFor(3000);await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const c=document.querySelectorAll('#view-logistica section.cam').length;return c;});console.log('camiones',r);
const tx=await p.evaluate(()=>{const f=window.__t||null;return null;});
for(const sel of [['k1'],['k2'],['k1','k2']]){const txt=await p.evaluate(s=>window.__resumenTexto?window.__resumenTexto('2026-12-22',s):null,sel);console.log(JSON.stringify(sel));console.log(txt);console.log('---');}
const t1=await p.evaluate(()=>window.__resumenTexto('2026-12-22',['k1'])),t2=await p.evaluate(()=>window.__resumenTexto('2026-12-22',['k2'])),t3=await p.evaluate(()=>window.__resumenTexto('2026-12-22',['k1','k2']));
const ok=!/excelente/.test(t1)&&/Muchas gracias/.test(t1)&&/excelente/.test(t2)&&/excelente/.test(t3)&&!errs.length;console.log(ok?'OK':'MAL',errs);await b.close();})();
