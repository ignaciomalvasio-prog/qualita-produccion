// Solicitud de camiones: en cada día los camiones se acomodan por horario de carga al cambiar la hora (31/12/2026).
const {chromium}=require('playwright');
const L=[{id:'a',transporte:'PASSERI',fecha:'2027-01-04',hora:'11:00',unidades:'1 semi',origen:'QUALITA',destino:'DON JUAN',colgado:'no'},{id:'b',transporte:'PASSERI',fecha:'2027-01-04',hora:'',unidades:'1 semi',origen:'QUALITA',destino:'DON PEDRO',colgado:'si'}];
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{solicitudes:{lista:L,ts:1}},config:{general:{}},pedidos:{},produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-31T11:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com'],camara:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html');await p.clock.runFor(2500);await p.click('#tab-priv');await p.click('#priv-menu [data-tab=soli]');await p.waitForTimeout(300);
const orden=()=>p.$$eval('[data-soli$=",destino"]',l=>l.map(x=>x.value).join(', '));
const o1=await orden();
await p.fill('[data-soli="b,hora"]','08:00');await p.focus('[data-soli="b,hora"]');await p.click('[data-soli="a,nota"]');await p.waitForTimeout(300);
const o2=await orden();const foco=await p.evaluate(()=>document.activeElement.dataset.soli);
console.log('antes:',o1,'| después:',o2,'| foco en',foco);
const ok=o1==='DON JUAN, DON PEDRO'&&o2==='DON PEDRO, DON JUAN'&&foco==='a,nota'&&!errs.length;console.log(ok?'OK':'MAL',errs);await b.close();})();
