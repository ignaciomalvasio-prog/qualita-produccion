// «Qualita Express / cortes todos»: se carga el corte general CORTES (31/12/2026).
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-30T12:00:00-03:00')});
await p.addInitScript(()=>{window.__mock={data:{faena:{'2026-01-01':{desde:'2026-01-01'}},produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}},privado:{},config:{general:{feriados:[]}},pedidos:{}},user:{email:'yo@x.com'},editores:['yo@x.com'],
 ia:()=>({pedidos:[{cliente:'QUALITA EXPRESS',entrega:'2026-12-31',medias:0,peso:'',frio:'',nota:'',dudas:[],cortes:[{corte:'CORTES',texto:'TODOS',orden:true,precio:0,iva:''}]}],planilla:[]})}});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(2000);
await p.fill('#pegar-txt','Qualita Express\ncortes todos');await p.click('[data-act="q-leer-texto"]');await p.clock.runFor(1500);await p.waitForTimeout(300);

const ped=await p.evaluate(()=>Object.values(window.__mock.data.pedidos).map(x=>x.cliente+' | '+x.cortes.map(c=>c.corte+': '+c.texto).join(' / ')));
console.log(ped.join('\n'));
const ok=ped.length===1&&/^QUALITA EXPRESS/.test(ped[0])&&/CORTES: TODOS/.test(ped[0])&&!errs.length;
console.log(ok?'OK':'MAL',errs);await b.close();})();
