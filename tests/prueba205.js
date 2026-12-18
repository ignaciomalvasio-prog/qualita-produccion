// Corte TOCINO C/CUERO (COD 465): está en la lista de cortes y al elegirlo el renglón lleva su código, fresco o sin aclarar.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-18T11:00:00-03:00')});
await p.addInitScript(()=>{window.__mock={data:{faena:{'2026-01-01':{desde:'2026-01-01'}},produccion:{'2026-12-01':{fecha:'2026-12-01',cortes:[]}},privado:{},config:{general:{feriados:[]}},pedidos:{x:{cliente:'ARGENCARNES',entrega:'2026-12-21',medias:0,medias0:true,frio:'',cortes:[{k:'1',corte:'TOCINO',texto:'500KG EN BINES'}]}}},user:{email:'yo@x.com'},editores:['yo@x.com']}});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);
await p.fill('#pd-fecha','2026-12-21');await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='ped-editar';b.dataset.id='x';document.body.appendChild(b);b.click();});await p.waitForTimeout(300);
const ops=await p.evaluate(()=>[...document.querySelectorAll('select option')].some(o=>o.value==='TOCINO C/CUERO'));
await p.selectOption('#q0c0corte','TOCINO C/CUERO');await p.waitForTimeout(150);
await p.evaluate(()=>[...document.querySelectorAll('button')].find(x=>/Guardar cambios/.test(x.textContent)).click());await p.clock.runFor(1500);await p.waitForTimeout(300);
const c=await p.evaluate(()=>window.__mock.data.pedidos.x.cortes.map(c=>c.corte+': '+c.texto));console.log(ops,c);
console.log(ops&&c.every(x=>/^TOCINO C\/CUERO: .*\(COD 465\)$/.test(x))?'OK':'MAL',errs);await b.close();})();
