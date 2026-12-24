// Solicitud de camiones: el transporte escrito queda guardado como solapa; dejándolo apretado (o clic derecho) se le cambia el nombre o se borra (24/12/2026).
const {chromium}=require('playwright');
const L=[{id:'a',transporte:'PASERI',fecha:'2026-12-28',hora:'02:00',unidades:'1 semi',origen:'Qualitá',destino:'Digar',colgado:'si'}];
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{solicitudes:{lista:L,ts:1}},config:{general:{}},pedidos:{},produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}}};
(async()=>{const b=await chromium.launch();let todo=true;
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900},hasTouch:w<500});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-24T07:30:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com'],camara:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html');await p.clock.runFor(2500);await p.click('#tab-priv');await p.click('#priv-menu [data-tab=soli]');await p.waitForTimeout(300);
// transporte nuevo sin camiones: queda como solapa
await p.click('#soli-tr');await p.keyboard.press('Control+A');await p.keyboard.type('Logistica Sur');await p.keyboard.press('Enter');await p.clock.runFor(800);await p.waitForTimeout(100);
const chips1=await p.$$eval('.so-trs .btn',l=>l.map(x=>x.textContent));
// apretado sobre PASERI → menú → cambiar a PASSERI
const ch=p.locator('.so-trs .btn',{hasText:'PASERI'});const bx=await ch.boundingBox();
await p.mouse.move(bx.x+10,bx.y+8);await p.mouse.down();await p.clock.runFor(700);await p.waitForTimeout(100);await p.mouse.up();await p.waitForTimeout(100);
const menu=await p.locator('.so-trmenu').isVisible();
await p.fill('#soli-ren','PASSERI');await p.click('[data-act="soli-ren"]');await p.clock.runFor(800);await p.waitForTimeout(100);
const chips2=await p.$$eval('.so-trs .btn',l=>l.map(x=>x.textContent));const fila=await p.evaluate(()=>window.__mock.data.privado.solicitudes.lista.map(x=>x.transporte).join(','));
// clic derecho sobre LOGISTICA SUR → borrar (dos toques)
await p.click('.so-trs .btn:has-text("LOGISTICA SUR")',{button:'right'});await p.waitForTimeout(100);
await p.click('[data-act="soli-trborrar"]');await p.click('[data-act="soli-trborrar"]');await p.clock.runFor(800);await p.waitForTimeout(100);
const chips3=await p.$$eval('.so-trs .btn',l=>l.map(x=>x.textContent));const guard=await p.evaluate(()=>JSON.stringify(window.__mock.data.privado.solicitudes.trs));
console.log(w,JSON.stringify(chips1),'menú',menu,JSON.stringify(chips2),fila,JSON.stringify(chips3),guard);
const ok=chips1.join()==='LOGISTICA SUR,PASERI'&&menu&&chips2.join()==='LOGISTICA SUR,PASSERI'&&fila==='PASSERI'&&chips3.join()==='PASSERI'&&!errs.length;todo=todo&&ok;console.log(ok?'OK':'MAL',errs);await p.close();}
console.log(todo?'OK':'MAL');await b.close();})();
