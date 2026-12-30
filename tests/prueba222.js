// Empaque / Producción: las flechas del día cambian solo el día, la solapa queda donde estaba (30/12/2026).
const {chromium}=require('playwright');
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{}},pedidos:{},produccion:{'op-2026-12-30':{fecha:'2026-12-30',medias:700,cortes:[{corte:'JAMON',lineas:[{t:'ORDEN 30'}]}]},'op-2026-12-31':{fecha:'2026-12-31',medias:700,cortes:[{corte:'JAMON',lineas:[{t:'ORDEN 31'}]}]},'2026-12-30':{fecha:'2026-12-30',cortes:[{corte:'PALETA',lineas:[{t:'EMPAQUE 30'}]}]}}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-30T10:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html');await p.clock.runFor(2500);
const est=()=>p.evaluate(()=>(document.querySelector('#tab-empaque').getAttribute('aria-selected')==='true'?'EMPAQUE':'PRODUCCIÓN')+' '+document.querySelector('#view-produccion .dia-band .db-dia').textContent);
await p.click('#tab-empaque');await p.clock.runFor(400);const a=await est();
await p.click('#view-produccion [data-act="fecha"][data-d="1"]');await p.clock.runFor(400);const b1=await est();
await p.click('#tab-produccion');await p.clock.runFor(400);await p.click('#view-produccion [data-act="fecha"][data-d="-1"]');await p.clock.runFor(400);const c=await est();
console.log(a,'→',b1,'→',c);
const ok=/^EMPAQUE/.test(a)&&/^EMPAQUE/.test(b1)&&/31/.test(b1)&&/^PRODUCCIÓN/.test(c)&&/30/.test(c)&&!errs.length;console.log(ok?'OK':'MAL',errs);await b.close();})();
