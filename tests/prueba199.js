// Clientes: "📊 Kilos por cliente por mes" suma medias + cortes de los pedidos del mes por cliente.
const {chromium}=require('playwright');
const P=(c,f,m,cortes,kg)=>({cliente:c,entrega:f,medias:m,peso:'',nota:'',origen:'manual',kg:kg||'',camion:'',cuenta:'',cortes:cortes||[]});
const ped={a:P('HERNANDEZ','2026-12-03',20),b:P('Hernandez','2026-12-10',10,[{k:'1',corte:'PECHO',texto:'100 KG'}]),c:P('CYRE','2026-12-05',0,[{k:'1',corte:'PECHO',texto:'5 CAJAS'}]),d:P('CYRE','2026-11-20',10),e:P('MANUAL','2026-12-07',5,[],'1000')};
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:400,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-16T09:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},{faena:{},produccion:{},privado:{},config:{general:{feriados:[],kgMedia:47}},pedidos:ped});
await p.goto('http://127.0.0.1:8765/index.html#clientes');await p.clock.runFor(1500);await p.waitForTimeout(200);
await p.click('#det-kgmes summary');await p.waitForTimeout(100);
const filas=await p.evaluate(()=>[...document.querySelectorAll('.kgmes tbody tr, .kgmes tfoot tr')].map(r=>[...r.cells].map(c=>c.innerText.trim()).join('|')));console.log(filas);
await p.selectOption('#kg-mes','2026-11');await p.waitForTimeout(150);const nov=await p.evaluate(()=>document.querySelector('.kgmes tfoot').innerText.replace(/\s+/g,' '));console.log(nov);
await p.click('[data-act=kgmes-copiar]');const cop=await p.evaluate(()=>window.__mock.copiado);console.log(cop);
const ancho=await p.evaluate(()=>document.documentElement.scrollWidth);
const ok=/^HERNANDEZ\|2\|30\|1.410\|100\|1.510/.test(filas[0])&&filas.some(f=>/^MANUAL\|1\|5\|.*\|1.000$/.test(f))&&/CYRE\|1\|0\|0\|100\|100/.test(filas.join())&&/total 1 10 470 0 470/i.test(nov)&&ancho<=400;
console.log(ok?'OK':'MAL','ancho',ancho,errs);await b.close();})();
