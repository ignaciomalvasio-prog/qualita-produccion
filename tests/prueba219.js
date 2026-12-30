// Solapas: INICIO · PEDIDOS · LOGÍSTICA · EMPAQUE · PRODUCCIÓN · MEDIAS… ; Empaque muestra la planilla de frescos y Producción la orden de producción (30/12/2026).
const {chromium}=require('playwright');const L='2026-12-30';
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{}},pedidos:{},produccion:{['op-'+L]:{fecha:L,medias:650,mercado:'CONSUMO',estado:'borrador',cortes:[{corte:'JAMON',lineas:[{t:'2000KG ORDEN'}]}]},[L]:{fecha:L,medias:650,estado:'borrador',cortes:[{corte:'PALETA',lineas:[{t:'1000KG EMPAQUE'}]}]}}};
(async()=>{const b=await chromium.launch();let todo=true;
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-30T09:30:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html');await p.clock.runFor(2500);
const orden=await p.$$eval('#tabs .tab:not([hidden]), #tabs .priv-w:not([hidden])',l=>l.map(x=>x.textContent.trim().split(/\s/)[0].toUpperCase()));
await p.click('#tab-empaque');await p.clock.runFor(500);await p.waitForTimeout(100);
const e1=await p.evaluate(()=>({sel:document.querySelector('#tab-empaque').getAttribute('aria-selected'),selP:document.querySelector('#tab-produccion').getAttribute('aria-selected'),txt:document.querySelector('#view-produccion').innerText,sub:!!document.querySelector('#view-produccion .pv-tabs')}));
await p.click('#tab-produccion');await p.clock.runFor(500);await p.waitForTimeout(100);
const e2=await p.evaluate(()=>({sel:document.querySelector('#tab-empaque').getAttribute('aria-selected'),selP:document.querySelector('#tab-produccion').getAttribute('aria-selected'),txt:document.querySelector('#view-produccion').innerText}));
await p.click('#tab-logistica');await p.clock.runFor(300);const e3=await p.evaluate(()=>document.querySelector('#tab-empaque').getAttribute('aria-selected')+document.querySelector('#tab-produccion').getAttribute('aria-selected'));
const desb=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
console.log(w,orden.join(' · '),'| empaque',e1.sel,e1.selP,/EMPAQUE/.test(e1.txt)&&!/ORDEN/.test(e1.txt),'subsolapas',e1.sub,'| producción',e2.sel,e2.selP,/ORDEN/.test(e2.txt),'| logística',e3);
const ok=orden.slice(0,6).join()==='INICIO,PEDIDOS,LOGÍSTICA,EMPAQUE,PRODUCCIÓN,MEDIAS'&&e1.sel==='true'&&e1.selP==='false'&&/EMPAQUE/.test(e1.txt)&&!/ORDEN/.test(e1.txt)&&!e1.sub&&e2.sel==='false'&&e2.selP==='true'&&/ORDEN/.test(e2.txt)&&e3==='falsefalse'&&!desb&&!errs.length;
todo=todo&&ok;console.log(ok?'OK':'MAL','desborde',desb,errs);await p.close();}
console.log(todo?'OK':'MAL');await b.close();})();
