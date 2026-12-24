// Pedidos: el día de carga se elige con tarjetas grandes (día, fecha y cuántos pedidos tiene); "Según el pedido" y "Otra fecha" al costado (24/12/2026).
const {chromium}=require('playwright');
const P=(c,f)=>({cliente:c,entrega:f,medias:10,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[]});
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{feriados:['2026-12-25']}},pedidos:{a:P('UNO','2026-12-28'),b:P('DOS','2026-12-28'),c:P('TRES','2026-12-29')},produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}}};
(async()=>{const b=await chromium.launch();let todo=true;
for(const w of [1366,400]){const errs=[];const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-24T07:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com'],ia:()=>Promise.resolve({pedidos:[]})}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(3000);await p.waitForTimeout(300);
const tarj=await p.$$eval('.cb-dia',l=>l.map(x=>x.innerText.replace(/\s+/g,' ')+(x.classList.contains('on')?' [ELEGIDO]':'')));console.log(w,tarj.join(' | '));
await p.click('.cb-dia[data-v="2026-12-29"]');await p.waitForTimeout(300);
const dia=await p.$eval('.dia-band .db-dia',e=>e.textContent);const on=await p.$eval('.cb-dia.on',e=>e.dataset.v);
await p.click('.cb-lnk[data-act="carga-dia"]');await p.waitForTimeout(300);const segun=await p.$eval('.cb-lnk[data-act="carga-dia"]',e=>e.classList.contains('on'));
const desb=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
if(w===1366)await p.locator('.carga-bar').first().locator('xpath=..').screenshot({path:process.argv[2]+'/cbdias.png'});else await p.screenshot({path:process.argv[2]+'/cbdias400.png',clip:{x:0,y:100,width:400,height:500}});
const ok=tarj.some(t=>/Lunes 28\/12 2 pedidos/.test(t))&&/29 DE DICIEMBRE/i.test(dia)&&on==='2026-12-29'&&segun&&!desb;
todo=todo&&ok&&!errs.length;console.log(w,'día',dia,'elegido',on,'según',segun,'desborde',desb,ok?'OK':'MAL',errs);await p.close();}
console.log(todo?'OK':'MAL');await b.close();})();
