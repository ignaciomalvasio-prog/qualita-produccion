// Pedidos: el cuadro para pegar el texto está siempre abierto (24/12/2026); "Borrar" limpia y queda abierto.
const {chromium}=require('playwright');
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{feriados:[]}},pedidos:{},produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}}};
(async()=>{const b=await chromium.launch();let todo=true;
for(const w of [1366,400]){const errs=[];const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-24T07:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com'],ia:()=>Promise.resolve({pedidos:[]})}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(3000);await p.waitForTimeout(300);
const abierto=await p.locator('#pegar-txt').isVisible();
await p.fill('#pegar-txt','HOLA 10 MEDIAS');await p.waitForTimeout(100);await p.click('[data-act="q-pegar-borrar"]');await p.waitForTimeout(200);
const tras=await p.evaluate(()=>{const t=document.querySelector('#pegar-txt');return t?t.value:'cerrado';});
await p.click('[data-act="q-pegar"]');await p.waitForTimeout(200);const sigue=await p.locator('#pegar-txt').isVisible();
const desb=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
const ok=abierto&&tras===''&&sigue&&!desb;todo=todo&&ok&&!errs.length;console.log(w,'abierto',abierto,'borrar',JSON.stringify(tras),'texto lo deja abierto',sigue,ok?'OK':'MAL',errs);await p.close();}
console.log(todo?'OK':'MAL');await b.close();})();
