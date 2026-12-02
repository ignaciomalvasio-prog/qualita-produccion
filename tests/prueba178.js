// Editar un pedido (agregar un corte, cambiar nota) no cambia el día de Orden de producción ya elegido en los otros cortes.
const {chromium}=require('playwright');const F='2026-12-07';
const data={faena:{},privado:{},config:{general:{feriados:[]}},pedidos:{r:{cliente:'ROVER',entrega:F,medias:0,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[{k:'1',corte:'JAMON',texto:'1300 KG CON HUESO',op:'2026-12-04'},{k:'2',corte:'TOCINO',texto:'300 KG FRESCOS',op:'2026-12-04'},{k:'3',corte:'BONDIOLA',texto:'200 KG',op:'2026-12-07'}]}},
 produccion:{'2026-12-04':{fecha:'2026-12-04',medias:750,mercado:'',estado:'borrador',cortes:[{corte:'JAMON',lineas:[{t:'1300 KG CON HUESO “ROVER”',p:'r',ck:'1'}]},{corte:'TOCINO',lineas:[{t:'300 KG FRESCOS “ROVER”',p:'r',ck:'2'}]}]},'2026-12-07':{fecha:'2026-12-07',medias:750,mercado:'',estado:'borrador',cortes:[{corte:'BONDIOLA',lineas:[{t:'200 KG “ROVER”',p:'r',ck:'3'}]}]}}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-02T17:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(2500);await p.waitForTimeout(300);
const ver=()=>p.evaluate(()=>{const m=window.__mock.data;return m.pedidos.r.cortes.map(c=>c.corte+':'+(c.op||'-')).join(' ')+' || '+Object.keys(m.produccion).filter(k=>/^2026/.test(k)).sort().map(k=>k+'='+m.produccion[k].cortes.filter(c=>c.lineas.length).map(c=>c.corte).join(',')).join(' ');});
console.log('antes:',await ver());
await p.evaluate(()=>{document.querySelector('[data-act=pd][data-d="1"]')});
await p.fill('#pd-fecha','2026-12-07');await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('[data-act=ped-abrir][data-id=r]').click());await p.waitForTimeout(200);
await p.evaluate(()=>{const b=[...document.querySelectorAll('[data-act=ped-editar], button')].find(x=>x.dataset.act==='ped-editar'&&x.dataset.id==='r');b.click();});await p.waitForTimeout(300);
await p.click('[data-act=q-corte]');await p.waitForTimeout(200);
const ins=await p.$$('[data-k=texto]');await ins[ins.length-1].fill('2 CAJAS PECHO');
await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Guardar cambios/.test(x.textContent));b.click();});await p.clock.runFor(2500);await p.waitForTimeout(400);
console.log('despues:',await ver(),errs);await b.close();})();
