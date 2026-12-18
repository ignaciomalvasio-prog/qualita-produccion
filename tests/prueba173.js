// El día sigue al cambiar de solapa: Pedidos jueves 3/12 -> Logística y Producción jueves 3/12, Medias miércoles 2/12 (faena).
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-02T09:00:00-03:00')});
await p.addInitScript(()=>{window.__mock={data:{faena:{},privado:{},config:{general:{feriados:[]}},pedidos:{},produccion:{}},user:{email:'yo@x.com'},editores:['yo@x.com']}});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(2000);await p.waitForTimeout(300);
const tit=sel=>p.evaluate(s=>{const e=document.querySelector(s);return e?e.innerText.replace(/\s+/g,' ').slice(0,60):'-'},sel);
await p.click('[data-act=pd][data-d="1"]:visible');await p.click('[data-act=pd][data-d="1"]:visible');await p.waitForTimeout(200);
console.log('pedidos:',await p.inputValue('#pd-fecha'));
for(const t of ['logistica','produccion','medias','pedidos']){await p.click('.top [data-tab="'+t+'"]');await p.waitForTimeout(300);
 console.log(t+':',await p.evaluate(()=>{const v=document.querySelector('.view:not([hidden]) input[type=date]');return (v&&v.value)||'';}),await tit('.view:not([hidden]) .tit, .view:not([hidden]) h2'));}
await p.click('.top [data-tab="logistica"]');await p.click('#view-logistica [data-act=fl][data-d="1"]:visible');await p.waitForTimeout(200);await p.click('.top [data-tab="pedidos"]');await p.waitForTimeout(200);
console.log('logistica +1 -> pedidos:',await p.inputValue('#pd-fecha'),errs);await b.close();})();
