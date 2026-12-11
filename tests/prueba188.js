// Direcciones: agregar un cliente nuevo desde el buscador y pegarle el link de Google Maps.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const errs=[];
for(const w of [400,1366]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
 await p.clock.install({time:new Date('2026-12-11T10:00:00-03:00')});
 await p.addInitScript(()=>{window.__mock={data:{faena:{},privado:{},config:{general:{feriados:[]}},pedidos:{},produccion:{}},user:{email:'yo@x.com'},editores:['yo@x.com']};});
 await p.goto('http://127.0.0.1:8765/index.html#clientes');await p.clock.runFor(2000);await p.waitForTimeout(300);
 await p.fill('#dir-q','Cleen Juan Carlos');await p.waitForTimeout(200);
 await p.evaluate(()=>document.querySelector('[data-act=dir-agregar]').click());await p.clock.runFor(800);await p.waitForTimeout(300);
 await p.fill('input[data-dir="CLEEN JUAN CARLOS"][data-campo=mapa]','https://share.google/HPppOUxQEKxcNOpFD');await p.press('input[data-dir="CLEEN JUAN CARLOS"][data-campo=mapa]','Tab');
 await p.fill('input[data-dir="CLEEN JUAN CARLOS"][data-campo=zona]','Capital');await p.press('input[data-dir="CLEEN JUAN CARLOS"][data-campo=zona]','Tab');
 await p.clock.runFor(1500);await p.waitForTimeout(300);
 const d=await p.evaluate(()=>window.__mock.data.privado.direcciones);const ancho=await p.evaluate(()=>document.documentElement.scrollWidth);
 await p.screenshot({path:'/home/claude/sp/dir'+w+'.png'});
 console.log(w,JSON.stringify(d),d['CLEEN JUAN CARLOS']&&d['CLEEN JUAN CARLOS'].mapa&&d['CLEEN JUAN CARLOS'].zona==='Capital'&&ancho<=w?'OK':'MAL',ancho);await p.close();}
 console.log(errs);await b.close();})();
