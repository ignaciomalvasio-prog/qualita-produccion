// Clientes > Direcciones de entrega: los más frecuentes de los pedidos, con calle, localidad y zona (se guarda en privado).
const {chromium}=require('playwright');
const P=(c,f)=>({cliente:c,entrega:f,medias:10,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[]});
const ped={};['2026-11-10','2026-11-17','2026-11-24','2026-12-01'].forEach((f,i)=>{ped['g'+i]=P('GRION',f);});ped.a=P('ALICAN','2026-12-01');ped.b=P('ALICAN','2026-12-04');ped.c=P('RUTA','2026-12-04');
(async()=>{const b=await chromium.launch();
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-03T17:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:{faena:{},privado:{},config:{general:{feriados:[]}},pedidos:d,produccion:{}},user:{email:'yo@x.com'},editores:['yo@x.com']}},ped);
await p.goto('http://127.0.0.1:8765/index.html');await p.clock.runFor(1500);await p.click('#tab-clientes');await p.waitForTimeout(300);
console.log(w,'lista:',await p.evaluate(()=>[...document.querySelectorAll('.dir-tab tbody td:first-child')].map(x=>x.innerText.replace(/\s+/g,' ')).join(' | ')));
await p.fill('[data-dir="GRION"][data-campo="calle"]','Av. Colón 1234');await p.fill('[data-dir="GRION"][data-campo="loc"]','Alberdi');await p.fill('[data-dir="GRION"][data-campo="zona"]','Capital Centro');
await p.clock.runFor(1000);await p.waitForTimeout(200);
console.log(w,'guardado:',await p.evaluate(()=>JSON.stringify(window.__mock.data.privado.direcciones)));
await p.check('#dir-solo');await p.waitForTimeout(200);console.log(w,'faltan:',await p.evaluate(()=>[...document.querySelectorAll('.dir-tab tbody td:first-child b')].map(x=>x.innerText).join(', ')));
await p.screenshot({path:'/home/claude/sp/dir'+w+'.png'});
console.log(w,'desborde:',await p.evaluate(()=>document.documentElement.scrollWidth),'errores:',errs);await p.close();}
await b.close();})();
