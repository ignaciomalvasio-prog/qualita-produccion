// Editar un pedido y "📋 Pegar cortes": se suman a los que ya tiene.
const {chromium}=require('playwright');const F='2026-12-01';
const data={faena:{},privado:{},config:{general:{feriados:[]}},pedidos:{h:{cliente:'HONORIO',entrega:F,medias:16,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[{k:'1',corte:'PECHO',texto:'2 CAJAS PECHO'}]}},produccion:{}};
(async()=>{const b=await chromium.launch();
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-11-30T09:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com'],ia:(t,x)=>({pedidos:[{cliente:'HONORIO',entrega:'',medias:0,peso:'',nota:'',dudas:[],cortes:[{corte:'MATAMBRE',texto:'3 CAJAS MATAMBRE',orden:true},{corte:'COSTELETAS',texto:'20 KG COSTELETAS',orden:true}]}],planilla:[]})}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(2000);await p.waitForTimeout(300);
await p.evaluate(()=>{document.querySelector('[data-act=ped-abrir][data-id="h"]').click();});await p.waitForTimeout(200);
await p.evaluate(()=>{const b=document.querySelector('[data-act="ped-editar"][data-id="h"]')||document.querySelector('[data-id="h"][data-act*="edit"]');b&&b.click();});await p.waitForTimeout(300);
await p.click('[data-act=q-pegcortes]');await p.fill('#pc-txt','3 cajas matambre\n20 kg costeletas');await p.click('[data-act=q-pegcortes-ok]');await p.clock.runFor(800);await p.waitForTimeout(300);
console.log(w,'en el form:',await p.evaluate(()=>[...document.querySelectorAll('[data-k=texto]')].map(i=>i.value).join(' | ')));
await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/Guardar cambios/.test(x.textContent));b.click();});await p.clock.runFor(1500);await p.waitForTimeout(300);
console.log(w,'guardado:',await p.evaluate(()=>window.__mock.data.pedidos.h.cortes.map(c=>c.corte+': '+c.texto).join(' | ')));
console.log(w,'desborde:',await p.evaluate(()=>document.documentElement.scrollWidth),'errores:',errs);await p.close();}
await b.close();})();
