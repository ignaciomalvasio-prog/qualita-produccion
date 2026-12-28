// Pedido CONGELADO con un corte que tiene el código de FRESCO puesto a mano (churrasco 241): queda fresco (no se le cambia el código al guardar
// y en empaque no sale "CONGELADO"); y lo que se manda a la orden de producción no hereda el CONGELADO del pedido (28/12/2026).
const {chromium}=require('playwright');
const cfg={feriados:[],codFresco:{PECHO:'211',CHURRASCO:'241',MATAMBRE:'231'},codCong:{PECHO:'30216',CHURRASCO:'30241',MATAMBRE:'30236'}};
const cs=[{k:'1',corte:'PECHO',texto:'20 CAJAS (COD 30216)'},{k:'2',corte:'CHURRASCO',texto:'2 CAJAS (COD 241)'},{k:'3',corte:'MATAMBRE',texto:'10 CAJAS (COD 30236)'}];
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-28T13:00:00-03:00')});
await p.addInitScript(([cfg,cs])=>{window.__mock={data:{faena:{'2026-01-01':{desde:'2026-01-01'}},produccion:{'2026-12-01':{fecha:'2026-12-01',cortes:[]}},privado:{},config:{general:cfg},pedidos:{x:{cliente:'SALAS JUAN MANUEL',entrega:'2026-12-29',medias:0,frio:'CONGELADO',cortes:cs}}},user:{email:'yo@x.com'},editores:['yo@x.com']}},[cfg,cs]);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);
await p.fill('#pd-fecha','2026-12-29');await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
// guardar el pedido de nuevo: el 241 tiene que quedar
await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='ped-editar';b.dataset.id='x';document.body.appendChild(b);b.click();});await p.waitForTimeout(300);
await p.evaluate(()=>[...document.querySelectorAll('button')].find(x=>/Guardar cambios/.test(x.textContent)).click());await p.clock.runFor(1500);await p.waitForTimeout(300);
const t=await p.evaluate(()=>window.__mock.data.pedidos.x.cortes.map(c=>c.texto));
// a empaque todos
await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='c-todos';b.dataset.id='x';document.body.appendChild(b);b.click();});await p.clock.runFor(2000);await p.waitForTimeout(300);
const lin=await p.evaluate(()=>{const r=[];Object.values(window.__mock.data.produccion).forEach(o=>(o.cortes||[]).forEach(c=>(c.lineas||[]).forEach(l=>{if(l.p==='x')r.push(c.corte+': '+l.t+' ['+(l.f||'')+']');})));return r;});
console.log(JSON.stringify(t));console.log(lin.join('\n'));
const ok=/\(COD 241\)/.test(t[1])&&!/30241/.test(t[1])&&lin.some(l=>/CHURRASCO.*\[\]$|CHURRASCO.*\[FRESCO\]$/.test(l))&&lin.some(l=>/PECHO.*\[CONGELADO\]/.test(l))&&!errs.length;
console.log(ok?'OK':'MAL',errs);await b.close();})();
