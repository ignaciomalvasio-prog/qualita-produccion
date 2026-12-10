// Al tocar "Guardar cambios" de un pedido, la pantalla queda en ese pedido (abierto) y no vuelve arriba.
const {chromium}=require('playwright');const F='2026-12-07';
const ped={};for(let i=0;i<25;i++)ped['p'+i]={cliente:'CLIENTE '+i,entrega:F,medias:10,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[{k:'1',corte:'PECHO',texto:'20 KG'}]};
const data={faena:{},privado:{},config:{general:{feriados:[]}},pedidos:ped,produccion:{}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:700}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-02T17:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(2500);await p.waitForTimeout(300);
await p.fill('#pd-fecha',F);await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('[data-act=ped-abrir][data-id=p20]').click());await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelector('[data-act=ped-editar][data-id=p20]').click());await p.waitForTimeout(300);
await p.fill('#q0medias','30');
await p.evaluate(()=>[...document.querySelectorAll('button')].find(x=>/Guardar cambios/.test(x.textContent)).click());await p.clock.runFor(2500);await p.waitForTimeout(400);
const r=await p.evaluate(()=>{const e=document.querySelector('[data-act=ped-abrir][data-id=p20]').closest('.ped').getBoundingClientRect();return {y:scrollY,top:Math.round(e.top),visible:e.top>0&&e.top<innerHeight,medias:window.__mock.data.pedidos.p20.medias};});
console.log(JSON.stringify(r),r.visible&&r.y>200&&+r.medias===30?'OK':'MAL',errs);await b.close();})();
