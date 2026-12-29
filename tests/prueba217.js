// Pecho en tira tiene sus propios códigos: congelado 223, fresco 224 (29/12/2026). Al guardar se cambia el 30216 por el 223.
const {chromium}=require('playwright');
const cfg={feriados:[],codFresco:{PECHO:'211'},codCong:{PECHO:'30216'}};
(async()=>{const b=await chromium.launch();const errs=[];let todo=true;
for(const fr of ['CONGELADO','FRESCO']){const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-29T16:00:00-03:00')});
const cs=[{k:'1',corte:'PECHO',texto:'600 KG EN TIRA EN CAJAS (COD 30216)'},{k:'2',corte:'PECHO',texto:'20 CAJAS PECHITO'}];
await p.addInitScript(([cfg,cs,fr])=>{window.__mock={data:{faena:{'2026-01-01':{desde:'2026-01-01'}},produccion:{'2026-12-01':{fecha:'2026-12-01',cortes:[]}},privado:{},config:{general:cfg},pedidos:{x:{cliente:'CATANIA AGUSTINA',entrega:'2026-12-30',medias:0,frio:fr,cortes:cs}}},user:{email:'yo@x.com'},editores:['yo@x.com']}},[cfg,cs,fr]);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);
await p.fill('#pd-fecha','2026-12-30');await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='ped-editar';b.dataset.id='x';document.body.appendChild(b);b.click();});await p.waitForTimeout(300);
await p.evaluate(()=>[...document.querySelectorAll('button')].find(x=>/Guardar cambios/.test(x.textContent)).click());await p.clock.runFor(1500);await p.waitForTimeout(300);
const t=await p.evaluate(()=>window.__mock.data.pedidos.x.cortes.map(c=>c.texto));console.log(fr,JSON.stringify(t));
const ok=fr==='CONGELADO'?/EN TIRA EN CAJAS \(COD 223\)$/.test(t[0])&&!/30216/.test(t[0])&&/\(COD 30216\)/.test(t[1]):/\(COD 224\)$/.test(t[0])&&/\(COD 211\)/.test(t[1]);
todo=todo&&ok;console.log(ok?'OK':'MAL');await p.close();}
console.log(todo?'OK':'MAL',errs);await b.close();})();
// Sin fresco/congelado en el pedido pero con la nota "CAJAS A CONGELAR": queda CONGELADO y toma el 223.
(async()=>{const {chromium}=require('playwright');const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-29T16:00:00-03:00')});
await p.addInitScript(()=>{window.__mock={data:{faena:{'2026-01-01':{desde:'2026-01-01'}},produccion:{'2026-12-01':{fecha:'2026-12-01',cortes:[]}},privado:{},config:{general:{feriados:[],codFresco:{PECHO:'211'},codCong:{PECHO:'30216'}}},pedidos:{x:{cliente:'CATANIA AGUSTINA',entrega:'2026-12-30',medias:0,frio:'',nota:'CAJAS A CONGELAR',cortes:[{k:'1',corte:'PECHO',texto:'600 KG EN TIRA'}]}}},user:{email:'yo@x.com'},editores:['yo@x.com']}});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);
await p.fill('#pd-fecha','2026-12-30');await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='ped-editar';b.dataset.id='x';document.body.appendChild(b);b.click();});await p.waitForTimeout(300);
await p.evaluate(()=>[...document.querySelectorAll('button')].find(x=>/Guardar cambios/.test(x.textContent)).click());await p.clock.runFor(1500);await p.waitForTimeout(300);
const x=await p.evaluate(()=>window.__mock.data.pedidos.x);console.log('nota a congelar:',x.frio,JSON.stringify(x.cortes.map(c=>c.texto)));
console.log(x.frio==='CONGELADO'&&/EN TIRA \(COD 223\)$/.test(x.cortes[0].texto)&&!errs.length?'OK':'MAL',errs);await b.close();})();
