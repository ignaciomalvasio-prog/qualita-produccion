// Pedidos: botón "📤 WhatsApp" en el pedido abierto: manda el pedido (sin precios) con el estilo de la hoja de ruta (20/12/2026).
const {chromium}=require('playwright');const L='2026-12-21';
const ped={c1:{cliente:'CRUDI MARCOS',cuenta:'21305',entrega:L,medias:0,medias0:true,peso:'',nota:'Llamar antes',frio:'',origen:'manual',kg:'',camion:'',cortes:[{k:'a',corte:'MATAMBRE',texto:'5 CAJAS',precio:9000},{k:'b',corte:'JAMON',texto:'5 CAJAS PIERNA',precio:8000}]}};
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{feriados:[]}},pedidos:ped,produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}}};
(async()=>{const b=await chromium.launch();let todo=true;
for(const w of [1366,400]){const errs=[];const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-20T12:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(3000);await p.waitForTimeout(400);
if(!(await p.locator('[data-act="ped-wa"]:visible').count())){await p.click('[data-act="ped-abrir"][data-id="c1"] .nom');await p.waitForTimeout(300);}
let bt=p.locator('[data-act="ped-wa"]:visible');if(!await bt.count()){console.log('no se abrió');}
await bt.first().click();await p.waitForTimeout(200);
const txt=await p.evaluate(()=>window.__mock.compartido||'');console.log(txt);
const desb=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
const ok=/PEDIDO — CRUDI MARCOS\* \(N° 21305\)/.test(txt)&&/MATAMBRE:\* 5 CAJAS/.test(txt)&&/5 CAJAS PIERNA/.test(txt)&&!/9000|9\.000|\$/.test(txt)&&/Llamar antes/.test(txt)&&!desb;
todo=todo&&ok&&!errs.length;console.log(w,ok?'OK':'MAL',errs);await p.close();}
console.log(todo?'OK':'MAL');await b.close();})();
