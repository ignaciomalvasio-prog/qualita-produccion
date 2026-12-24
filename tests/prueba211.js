// Solicitud de camiones (pestaña privada, 24/12/2026): solo la ve la cuenta de Cámara; se cargan por transporte con fecha, hora, colgado/de piso, carga y destino; WhatsApp por transporte.
const {chromium}=require('playwright');
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{feriados:[]}},pedidos:{},produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}}};
(async()=>{const b=await chromium.launch();let todo=true;
for(const [w,yo] of [[1366,true],[400,true],[1366,false]]){const errs=[];const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-24T07:30:00-03:00')});
await p.addInitScript(([d,yo])=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com','otro@x.com'],camara:yo?['yo@x.com']:[]}},[data,yo]);
await p.goto('http://127.0.0.1:8765/index.html');await p.clock.runFor(3000);await p.waitForTimeout(300);
const vis=await p.locator('#tab-soli').isVisible();
if(!yo){console.log('otra cuenta ve la pestaña:',vis);todo=todo&&!vis;await p.close();continue;}
await p.click('#tab-soli');await p.waitForTimeout(300);
const f=async(k,v)=>p.fill('[data-solin="'+k+'"]',v);
await f('transporte','Transporte Gómez');await f('fecha','2026-12-28');await f('hora','06:30');await p.selectOption('[data-solin="tipo"]','Colgado');await f('carga','Qualitá');await f('destino','Mar del Plata');
await p.click('[data-act="soli-agregar"]');await p.waitForTimeout(700);
await f('hora','08:00');await p.selectOption('[data-solin="tipo"]','De piso');await f('destino','Rosario');await p.click('[data-act="soli-agregar"]');await p.waitForTimeout(700);
await f('transporte','Logística Sur');await f('hora','10:00');await f('destino','Bahía Blanca');await p.click('[data-act="soli-agregar"]');await p.waitForTimeout(700);
const grupos=await p.$$eval('.so-grupo h3',l=>l.map(x=>x.textContent));
await p.locator('.so-grupo',{hasText:'GÓMEZ'}).locator('[data-act="soli-wa"]').click();await p.waitForTimeout(200);
const wa=await p.evaluate(()=>window.__mock.wa||'');
const guardado=await p.evaluate(()=>{const d=window.__mock.data.privado&&window.__mock.data.privado.solicitudes;return d?d.lista.length:0;});
const desb=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
if(w===1366)await p.screenshot({path:process.argv[2]+'/soli.png',fullPage:true});
console.log(w,'grupos',JSON.stringify(grupos),'guardadas',guardado);console.log(wa);
const ok=vis&&grupos.length===2&&/GÓMEZ.*2 camiones/i.test(grupos.join('|'))&&guardado===3&&/06:30/.test(wa)&&/colgado/.test(wa)&&/de piso/.test(wa)&&/Mar del Plata/.test(wa)&&!/Bahía/.test(wa)&&!desb;
todo=todo&&ok&&!errs.length;console.log(w,ok?'OK':'MAL','desborde',desb,errs);await p.close();}
console.log(todo?'OK':'MAL');await b.close();})();
