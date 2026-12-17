// Direcciones: N° de cuenta por cliente (también va a la lista de Clientes) y "🗑 Borrar datos" con doble toque.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-17T09:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},{faena:{},produccion:{},privado:{clientes:{lista:[{n:'LUTRI FABIAN',c:'111'}]},direcciones:{'LUTRI FABIAN':{cli:'LUTRI FABIAN',calle:'San Juan Bosco 386',loc:'Alta Gracia',zona:'Alta Gracia / Paravachasca'},'LUTRI GUILLERMO FABIAN':{cli:'LUTRI GUILLERMO FABIAN',calle:'Av Sabatini 4088',loc:'Córdoba'}}},config:{general:{feriados:[]}},pedidos:{x:{cliente:'LUTRI FABIAN',entrega:'2026-12-10',medias:1,cortes:[]}}});
await p.goto('http://127.0.0.1:8765/index.html#clientes');await p.clock.runFor(1500);await p.waitForTimeout(200);
await p.fill('#dir-q','lutri');await p.waitForTimeout(200);
await p.click('[data-act=dir-borrar][data-k="LUTRI FABIAN"]');await p.waitForTimeout(100);
const conf=await p.evaluate(()=>document.querySelector('[data-act=dir-borrar][data-k="LUTRI FABIAN"]').textContent);
await p.click('[data-act=dir-borrar][data-k="LUTRI FABIAN"]');await p.clock.runFor(500);await p.waitForTimeout(200);
await p.fill('input[data-dir="LUTRI GUILLERMO FABIAN"][data-campo=c]','21685');await p.press('input[data-dir="LUTRI GUILLERMO FABIAN"][data-campo=c]','Tab');await p.clock.runFor(1500);await p.waitForTimeout(300);
const d=await p.evaluate(()=>window.__mock.data.privado);const ancho=await p.evaluate(()=>document.documentElement.scrollWidth);
const cli=JSON.stringify(d.clientes||'');const fila=await p.evaluate(()=>!!document.querySelector('[data-act=dir-borrar][data-k="LUTRI FABIAN"]'));const ped=await p.evaluate(()=>!!window.__mock.data.pedidos.x);console.log(w,conf,'|',Object.keys(d.direcciones),d.direcciones['LUTRI GUILLERMO FABIAN'].c,cli.slice(0,120),ancho);
console.log(w,/Seguro/.test(conf)&&d.direcciones['LUTRI FABIAN'].oculto&&!fila&&ped&&!/111/.test(cli)&&d.direcciones['LUTRI GUILLERMO FABIAN'].c==='21685'&&/21685/.test(cli)&&ancho<=w?'OK':'MAL');await p.close();}
console.log(errs);await b.close();})();
