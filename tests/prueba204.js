// Mensaje de la carga: saludo según la hora y despedida según lo que viene (mañana, fin de semana o feriado).
const {chromium}=require('playwright');
const casos=[['2026-12-17T19:50:00-03:00','2026-12-18','🚚 *HOJA DE RUTA — VIERNES 18/12/26* 🗓️','¡Que tengan un excelente día y nos vemos mañana! 🚀☀️'],
 ['2026-12-18T09:00:00-03:00','2026-12-21','🚚 *HOJA DE RUTA — LUNES 21/12/26* 🗓️','¡Que tengan un excelente fin de semana y nos vemos el lunes! 🚀☀️'],
 ['2026-12-24T20:30:00-03:00','2026-12-28','🚚 *HOJA DE RUTA — LUNES 28/12/26* 🗓️','¡Que tengan un excelente feriado y nos vemos el lunes! 🚀☀️']];
(async()=>{const b=await chromium.launch();const errs=[];let todo=true;
for(const [t,f,sal,desp] of casos){const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date(t)});
const cfg={general:{feriados:['2026-12-25']},['log-'+f]:{fecha:f,camiones:[{id:'c1',nombre:'LOVAIZA',orden:['a']}],pedidos:[]}};
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},{faena:{},produccion:{},privado:{},config:cfg,pedidos:{a:{cliente:'ARGENCARNES',entrega:f,medias:10,camion:'c1',cortes:[]}}});
await p.goto('http://127.0.0.1:8765/index.html#logistica');await p.clock.runFor(1500);
await p.evaluate(f=>{const i=document.querySelector('#view-logistica input[type=date]');i.value=f;i.dispatchEvent(new Event('change',{bubbles:true}));},f);await p.waitForTimeout(300);
await p.evaluate(f=>{const x=document.createElement('button');x.dataset.act='res-wa';x.dataset.f=f;x.dataset.cual='todos';document.body.appendChild(x);x.click();},f);const txt=await p.evaluate(()=>window.__mock.compartido||'');
const ok=txt.split('\n')[2]===sal&&txt.trim().endsWith(desp);console.log(JSON.stringify(txt.split('\n')[0]),'·',JSON.stringify(txt.trim().split('\n').pop()),ok?'OK':'MAL');todo=todo&&ok;if(t===casos[0][0])console.log(txt);await p.close();}
console.log(todo?'OK':'MAL',errs);await b.close();})();
