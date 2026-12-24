// Solicitud de camiones (pestaña privada, 24/12/2026): planilla semanal por transporte como la de papel (día, hora, unidades, origen, destino, colgado, a cargo de); WhatsApp, imprimir y copiar semana anterior.
const {chromium}=require('playwright');
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{}},pedidos:{},produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}}};
(async()=>{const b=await chromium.launch();let todo=true;
for(const [w,yo] of [[1366,true],[400,true],[1366,false]]){const errs=[];const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-24T07:30:00-03:00')});
await p.addInitScript(([d,yo])=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com'],camara:yo?['yo@x.com']:[]}},[data,yo]);
await p.goto('http://127.0.0.1:8765/index.html');await p.clock.runFor(3000);await p.waitForTimeout(300);
const vis=await p.locator('#tab-priv').isVisible();
if(!yo){console.log('otra cuenta ve la pestaña:',vis);todo=todo&&!vis;await p.close();continue;}
await p.click('#tab-priv');await p.click('#priv-menu [data-tab=soli]');await p.waitForTimeout(300);
await p.click('#soli-tr');await p.keyboard.type('Passeri',{delay:40});const mientras=await p.$eval('#soli-tr',e=>e.value);await p.keyboard.press('Enter');await p.waitForTimeout(200);console.log('escrito:',mientras);
const sem=await p.$eval('.so-semt',e=>e.textContent);
const fila=async(f,hora,dest,col)=>{await p.click('[data-act="soli-fila"][data-f="'+f+'"]');await p.waitForTimeout(150);const id=await p.evaluate(()=>window.__mock.data.privado.solicitudes?0:0);
 const ins=p.locator('tbody.so-dia').filter({has:p.locator('[data-f="'+f+'"]')});const n=await ins.locator('tr').count();const tr=ins.locator('tr').nth(n-1);
 await tr.locator('input[type=time]').fill(hora);await tr.locator('input[data-soli$=",destino"]').fill(dest);await tr.locator('select').selectOption(col);await p.waitForTimeout(500);};
await fila('2026-12-28','02:00','Digar','si');await fila('2026-12-28','11:00','Menudencias del Centro','no');await fila('2026-12-29','09:00','Coto','no');
await p.waitForTimeout(600);
await p.click('[data-act="soli-wa"]');await p.waitForTimeout(200);const wa=await p.evaluate(()=>window.__mock.wa||'');
const filas=await p.$$eval('.so-tab tbody',l=>l.map(t=>t.innerText.replace(/\s+/g,' ').slice(0,60)));
await p.click('[data-act="soli-sem"][data-d="7"]');await p.waitForTimeout(200);await p.click('[data-act="soli-copiar"]');await p.waitForTimeout(600);
const copia=await p.evaluate(()=>window.__mock.data.privado.solicitudes.lista.filter(x=>x.fecha>='2027-01-04').map(x=>x.fecha+' '+x.hora+' '+x.destino));
await p.click('[data-act="soli-sem"][data-d="-7"]');await p.waitForTimeout(200);
await p.emulateMedia({media:'print'});await p.evaluate(()=>document.body.classList.add('imp-soli'));
if(w===1366){await p.screenshot({path:process.argv[2]+'/soli-imp.png',fullPage:true});}
await p.emulateMedia({media:'screen'});await p.evaluate(()=>document.body.classList.remove('imp-soli'));
const desb=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
if(w===1366)await p.screenshot({path:process.argv[2]+'/soli.png',fullPage:true});
console.log(w,sem,'|',filas.join(' || '));console.log(wa);console.log('copia',JSON.stringify(copia));
const ok=vis&&!/cargo/i.test(wa)&&/28\/12/.test(sem)&&/02:00 hs · 1 semi · Qualitá ➜ Digar · Colgado: sí/.test(wa)&&/MARTES 29\/12/.test(wa)&&copia.length===3&&copia.some(c=>/2027-01-04 02:00 Digar/.test(c))&&!desb;
todo=todo&&ok&&!errs.length;console.log(w,ok?'OK':'MAL','desborde',desb,errs);await p.close();}
console.log(todo?'OK':'MAL');await b.close();})();
