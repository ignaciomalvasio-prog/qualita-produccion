// Dos pedidos del mismo cliente y día con distintas medias: quedan dos pedidos; uno igual al ya cargado se puede "Cargar igual".
const {chromium}=require('playwright');const F='2026-12-04';
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-02T12:00:00-03:00')});
await p.addInitScript(()=>{const r=[20,10,10];let n=0;window.__mock={data:{faena:{},privado:{clientes:{lista:[]}},config:{general:{feriados:[]}},pedidos:{},produccion:{}},user:{email:'yo@x.com'},editores:['yo@x.com'],ia:()=>({pedidos:[{cliente:'HERNANDEZ',entrega:'2026-12-04',medias:r[n++],peso:'',nota:'',dudas:[],cortes:[]}],planilla:[]})};});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);await p.waitForSelector('[data-act="q-pegar"]');
for(let i=0;i<3;i++){await p.click('[data-act="q-pegar"]');await p.fill('#pegar-txt','hernandez viernes');await p.click('[data-act="q-leer-texto"]');await p.clock.runFor(1500);await p.waitForTimeout(300);}
const ver=()=>p.evaluate(()=>Object.values(window.__mock.data.pedidos).map(x=>x.cliente+' '+x.medias+'@'+x.entrega).join(' | '));
console.log('tras 3 cargas:',await ver());console.log('aviso:',await p.evaluate(()=>(document.querySelector('.rep-pend')||{}).innerText||'-'));
await p.click('[data-act=rep-cargar]');await p.clock.runFor(1500);await p.waitForTimeout(300);
console.log('cargar igual:',await ver(),errs);await b.close();})();
