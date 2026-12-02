// Pedido con 0 medias se puede guardar; medias y cantidad del corte se cambian tocando el número.
const {chromium}=require('playwright');const F='2026-12-03';
const data={faena:{},privado:{},config:{general:{feriados:[]}},pedidos:{a:{cliente:'GRION',entrega:F,medias:0,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[{k:'1',corte:'PECHO',texto:'5 CAJAS'}]}},produccion:{}};
(async()=>{const b=await chromium.launch();
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-02T17:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(2000);await p.waitForTimeout(300);
await p.click('[data-act="q-nuevo"]');await p.waitForTimeout(200);
await p.fill('[data-k="cliente"]','RUTA');await p.fill('[data-k="medias"]','0');
await p.evaluate(()=>{const b=[...document.querySelectorAll('button')].find(x=>/^Guardar/.test(x.textContent.trim()));b.click();});await p.clock.runFor(1500);await p.waitForTimeout(300);
const ruta=await p.evaluate(()=>Object.entries(window.__mock.data.pedidos).find(([k,v])=>v.cliente==='RUTA'));console.log(w,'ruta guardado:',!!ruta,ruta&&ruta[1].medias,ruta&&ruta[1].medias0);
await p.evaluate(id=>document.querySelector('[data-act=ped-abrir][data-id="'+id+'"]').click(),ruta[0]);await p.waitForTimeout(200);
await p.fill('[data-nmed="'+ruta[0]+'"]','16');await p.dispatchEvent('[data-nmed="'+ruta[0]+'"]','change');await p.clock.runFor(1500);await p.waitForTimeout(300);
console.log(w,'ruta medias:',await p.evaluate(id=>window.__mock.data.pedidos[id].medias,ruta[0]));
await p.evaluate(()=>document.querySelector('[data-act=ped-abrir][data-id="a"]').click());await p.waitForTimeout(200);
await p.fill('[data-ncant="a"]','8');await p.dispatchEvent('[data-ncant="a"]','change');await p.clock.runFor(1500);await p.waitForTimeout(300);
console.log(w,'grion corte:',await p.evaluate(()=>window.__mock.data.pedidos.a.cortes[0].texto));
console.log(w,'desborde:',await p.evaluate(()=>document.documentElement.scrollWidth),'errores:',errs);await p.close();}
await b.close();})();
