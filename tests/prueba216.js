// Introducción $: cada cuadro (Alta Gracia, Mendoza) se manda por separado por WhatsApp (29/12/2026).
const {chromium}=require('playwright');
const intro={tablas:[{nom:'Alta Gracia',filas:[{nom:'Embutidos',precio:70,kg:250},{nom:'Cortes',precio:30,kg:1160}]},{nom:'Mendoza',filas:[{nom:'Embutidos',precio:18,kg:50},{nom:'Cortes',precio:18,kg:-30}]}]};
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{intro:intro},config:{general:{}},pedidos:{},produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}}};
(async()=>{const b=await chromium.launch();let todo=true;
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-29T16:30:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com'],camara:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html');await p.clock.runFor(2500);await p.click('#tab-priv');await p.click('#priv-menu [data-tab=intro]');await p.waitForTimeout(300);
const n=await p.locator('[data-act="intro-wa"]').count();
await p.click('[data-act="intro-wa"][data-t="0"]');const ag=await p.evaluate(()=>window.__mock.wa);
await p.click('[data-act="intro-wa"][data-t="1"]');const me=await p.evaluate(()=>window.__mock.wa);
const desb=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
console.log(ag);console.log('---');console.log(me);
const ok=n===2&&/ALTA GRACIA/.test(ag)&&/52\.300/.test(ag)&&!/MENDOZA/.test(ag)&&/MENDOZA/.test(me)&&/\$ 360/.test(me)&&!desb&&!errs.length;todo=todo&&ok;console.log(w,ok?'OK':'MAL',errs);await p.close();}
console.log(todo?'OK':'MAL');await b.close();})();
