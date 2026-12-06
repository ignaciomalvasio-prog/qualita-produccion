// Editar camión: chofer y viaje en listas.
const {chromium}=require('playwright');const F='2026-12-07';const cfg={general:{feriados:[]}};
['2026-11-24','2026-11-25'].forEach((d,i)=>{cfg['log-'+d]={fecha:d,pedidos:[],camiones:[{id:'a'+i,nombre:'SEMI PASSERI',orden:[]},{id:'b'+i,nombre:'LOVAIZA (PRIMER VIAJE)',orden:[]}]};});
cfg['log-'+F]={fecha:F,pedidos:[],camiones:[{id:'c1',nombre:'SEMI PASSERI 1',hora:'00:00',orden:['p1']}]};
(async()=>{const b=await chromium.launch();
for(const [w,tab] of [[400,'pedidos'],[1366,'logistica']]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-06T14:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:{faena:{},privado:{},config:d,pedidos:{p1:{cliente:'CERRO AZUL',entrega:'2026-12-07',medias:80,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'c1',cuenta:'',cortes:[]}},produccion:{}},user:{email:'yo@x.com'},editores:['yo@x.com']}},cfg);
await p.goto('http://127.0.0.1:8765/index.html#'+tab);await p.clock.runFor(2000);await p.waitForTimeout(300);
if(tab==='pedidos'){await p.evaluate(()=>{document.querySelector('[data-act=menu][data-k="pcam-c1"]').click();});await p.waitForTimeout(150);await p.evaluate(()=>document.querySelector('[data-act=pcam-editar][data-id=c1]').click());}
else{await p.evaluate(()=>{document.querySelector('[data-act=menu][data-k="cam-c1"]').click();});await p.waitForTimeout(150);await p.evaluate(()=>document.querySelector('[data-act=cam-editar][data-id=c1]').click());}
await p.waitForTimeout(300);
console.log(w,tab,'choferes:',await p.evaluate(()=>[...document.querySelectorAll('#cam-e-chof option')].map(o=>o.textContent).join(' | ')));
await p.selectOption('#cam-e-chof','LOVAIZA');await p.selectOption('#cam-e-viaje','2');
await p.evaluate(()=>{const b=document.querySelector('[data-act=pcam-guardar],[data-act=cam-guardar]');b.click();});await p.clock.runFor(1500);await p.waitForTimeout(300);
console.log(w,tab,'guardado:',await p.evaluate(()=>window.__mock.data.config['log-2026-12-07'].camiones.map(c=>c.nombre).join()),'errores:',errs);await p.close();}
await b.close();})();
