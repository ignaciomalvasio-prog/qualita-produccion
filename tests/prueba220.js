// Abreviaturas de Renzo al cargar (30/12/2026): 20k → 20 KG, 5c → 5 CAJAS, fres → FRESCO, cong → CONGELADO; el cliente "CORTES" es QUALITA EXPRESS.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-30T12:00:00-03:00')});
await p.addInitScript(()=>{window.__mock={data:{faena:{'2026-01-01':{desde:'2026-01-01'}},produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}},privado:{},config:{general:{feriados:[]}},pedidos:{}},user:{email:'yo@x.com'},editores:['yo@x.com'],
 ia:()=>({pedidos:[{cliente:'CORTES',entrega:'2026-12-31',medias:0,peso:'',frio:'',nota:'',dudas:[],cortes:[{corte:'PECHO',texto:'20k fres',orden:true,precio:0,iva:''},{corte:'MATAMBRE',texto:'5c cong',orden:false,precio:0,iva:''}]}],planilla:[]})}});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(2000);
await p.fill('#pegar-txt','cortes\n20k pecho fres\n5c matambre cong');await p.click('[data-act="q-leer-texto"]');await p.clock.runFor(1500);await p.waitForTimeout(300);

const ped=await p.evaluate(()=>Object.values(window.__mock.data.pedidos).map(x=>x.cliente+' | '+x.cortes.map(c=>c.corte+': '+c.texto).join(' / ')));
console.log(ped.join('\n'));
const ok=ped.length===1&&/^QUALITA EXPRESS/.test(ped[0])&&/PECHO: 20 KG FRESCO/.test(ped[0])&&/MATAMBRE: 5 CAJAS CONGELADO/.test(ped[0])&&!errs.length;
console.log(ok?'OK':'MAL',errs);await b.close();})();
