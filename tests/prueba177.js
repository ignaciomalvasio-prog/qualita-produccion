// Pedido leído de la imagen sin cantidades: aviso distinto; con 0 medias se guarda.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-02T17:00:00-03:00')});
await p.addInitScript(()=>{window.__mock={data:{faena:{},privado:{clientes:{lista:[]}},config:{general:{feriados:[]}},pedidos:{},produccion:{}},user:{email:'yo@x.com'},editores:['yo@x.com'],ia:()=>({pedidos:[{cliente:'RUTA',entrega:'2026-12-03',medias:0,peso:'',nota:'',dudas:[],cortes:[]},{cliente:'MITRE',entrega:'2026-12-03',medias:10,peso:'',nota:'',dudas:[],cortes:[]}],planilla:[]})};});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);await p.waitForSelector('[data-act="q-pegar"]');
await p.click('[data-act="q-pegar"]');await p.fill('#pegar-txt','x');await p.click('[data-act="q-leer-texto"]');await p.clock.runFor(1500);await p.waitForTimeout(300);
console.log('mensaje:',await p.evaluate(()=>S_msg=document.querySelector('#g-fotos, .guardado')?.innerText));
console.log('tarjeta:',await p.evaluate(()=>(document.querySelector('.vacio-ia')||{}).innerText||'-'));
console.log('guardados:',await p.evaluate(()=>Object.values(window.__mock.data.pedidos).map(x=>x.cliente).join()),errs);await b.close();})();
