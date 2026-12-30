// Producción: deshacer / rehacer al editar la planilla, como en Excel (↶ ↷ y Ctrl+Z / Ctrl+Y) (30/12/2026).
const {chromium}=require('playwright');const L='2026-12-30';
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{}},pedidos:{},produccion:{['op-'+L]:{fecha:L,medias:750,mercado:'CONSUMO',estado:'borrador',cortes:[{corte:'JAMON',lineas:[{t:'2000KG CON HUESO'}]}]}}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-29T17:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html');await p.clock.runFor(2500);
await p.evaluate(()=>document.querySelector('[data-tab=produccion]').click());await p.clock.runFor(800);
await p.fill('#p-fecha','2026-12-30').catch(()=>{});await p.evaluate(()=>{const e=document.querySelector('#view-produccion input[type=date]');if(e){e.value='2026-12-30';e.dispatchEvent(new Event('change',{bubbles:true}));}});await p.clock.runFor(800);
await p.click('[data-act="p-editar"]');await p.waitForTimeout(200);
const doc=()=>p.evaluate(()=>window.__mock.data.produccion['op-2026-12-30'].cortes.map(c=>c.corte+':'+c.lineas.map(l=>l.t).join('/')).join(' | '));
const ta=()=>p.$eval('#p-doc',e=>e.value.replace(/\n+/g,' ¶ '));
await p.click('#p-doc');await p.keyboard.press('Control+End');await p.keyboard.type('\nBONDIOLA: CAJAS');await p.clock.runFor(1200);await p.waitForTimeout(100);
const d1=await doc();
await p.keyboard.type('\nPECHO: CONGELAR');await p.clock.runFor(1200);await p.waitForTimeout(100);
const d2=await doc();
await p.click('[data-act="p-undo"]');await p.clock.runFor(300);await p.waitForTimeout(100);const u1=await doc(),t1=await ta();
await p.keyboard.press('Control+z');await p.clock.runFor(300);await p.waitForTimeout(100);const u2=await doc();
await p.keyboard.press('Control+y');await p.clock.runFor(300);await p.waitForTimeout(100);const r1=await doc();

console.log('1',d1);console.log('2',d2);console.log('deshacer',u1,'|',t1);console.log('deshacer 2',u2);console.log('rehacer',r1);
const ok=/BONDIOLA/.test(d1)&&/PECHO/.test(d2)&&/BONDIOLA/.test(u1)&&!/PECHO/.test(u1)&&!/PECHO/.test(t1)&&!/BONDIOLA/.test(u2)&&/BONDIOLA/.test(r1)&&!/PECHO/.test(r1)&&!errs.length;
console.log(ok?'OK':'MAL',errs);await b.close();})();
