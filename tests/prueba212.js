// Cuadros: moverse con las flechas entre casilleros (↑ ↓ de renglón en la misma columna, ← → al de al lado) (24/12/2026). Se prueba en Solicitud de camiones.
const {chromium}=require('playwright');
const L=[{id:'a',transporte:'PASSERI',fecha:'2026-12-28',hora:'02:00',unidades:'1 semi',origen:'Qualitá',destino:'Digar',colgado:'si'},{id:'b',transporte:'PASSERI',fecha:'2026-12-28',hora:'11:00',unidades:'1 semi',origen:'Qualitá',destino:'Menudencias',colgado:'no'},{id:'c',transporte:'PASSERI',fecha:'2026-12-30',hora:'09:00',unidades:'1 semi',origen:'Qualitá',destino:'Coto',colgado:'no'}];
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{solicitudes:{lista:L,ts:1}},config:{general:{}},pedidos:{},produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-24T07:30:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com'],camara:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html');await p.clock.runFor(2500);await p.click('#tab-priv');await p.click('#priv-menu [data-tab=soli]');await p.waitForTimeout(300);
const foco=()=>p.evaluate(()=>{const e=document.activeElement;return e&&e.dataset?e.dataset.soli:'';});
await p.focus('[data-soli="a,destino"]');const r=[await foco()];
await p.keyboard.press('ArrowDown');r.push(await foco());
await p.keyboard.press('ArrowDown');r.push(await foco());   // salta el día sin camión
await p.keyboard.press('ArrowUp');r.push(await foco());
await p.keyboard.press('End');await p.keyboard.press('ArrowRight');r.push(await foco());
await p.keyboard.press('ArrowLeft');r.push(await foco());
await p.keyboard.press('ArrowLeft');r.push(await foco());
console.log(r.join(' → '));
const ok=r.join('|')==='a,destino|b,destino|c,destino|b,destino|b,colgado|b,destino|b,origen'&&!errs.length;console.log(ok?'OK':'MAL',errs);await b.close();})();
