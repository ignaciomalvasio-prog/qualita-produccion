// Flechas ‹ ›: un sábado/domingo/feriado con carga se recorre como un día normal; sin carga, se saltea.
const {chromium}=require('playwright');
const P=(c,f)=>({cliente:c,entrega:f,medias:10,peso:'',nota:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[]});
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:1366,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-17T10:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:d,user:{email:'yo@x.com'},editores:['yo@x.com']}},{faena:{},produccion:{},privado:{},config:{general:{feriados:[]}},pedidos:{a:P('A','2026-12-18'),b:P('B','2026-12-19'),c:P('C','2026-12-21')}});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);
await p.fill('#pd-fecha','2026-12-18');await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(200);
const dias=[];for(let i=0;i<3;i++){await p.click('[data-act=pd][data-d="1"]:visible');await p.waitForTimeout(150);dias.push(await p.$eval('#pd-fecha',x=>x.value));}
console.log(dias);console.log(dias.join()==='2026-12-19,2026-12-21,2026-12-22'?'OK':'MAL',errs);await b.close();})();
