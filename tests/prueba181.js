// En producción todo lo de carré va junto en CARRE SIN SOLOMILLO (cinta de lomo, carré con solomillo, costeleta), diciendo qué es.
const {chromium}=require('playwright');const F='2026-12-04';
const data={faena:{},privado:{},config:{general:{feriados:[]}},pedidos:{a:{cliente:'GRION',entrega:F,medias:0,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[{k:'1',corte:'CINTA DE LOMO',texto:'5 CAJAS'},{k:'2',corte:'CARRE CON SOLOMILLO',texto:'40 KG'}]}},
 produccion:{[F]:{fecha:F,medias:750,mercado:'',estado:'borrador',cortes:[{corte:'CARRE SIN SOLOMILLO',lineas:[{t:'3 CAJAS “X”'}]},{corte:'CARRE CON SOLOMILLO',lineas:[{t:'20 KG “VIEJO”'}]},{corte:'CINTA DE LOMO',lineas:[{t:'2 CAJAS CINTA DE LOMO “Z”'}]}]}}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-03T17:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(2500);await p.waitForTimeout(300);
const ver=()=>p.evaluate(()=>window.__mock.data.produccion['2026-12-04'].cortes.filter(c=>c.lineas.length).map(c=>c.corte+': '+c.lineas.map(l=>l.t).join(' / ')).join(' || '));
console.log('migrado:',await ver());
await p.evaluate(()=>document.querySelector('[data-act=ped-abrir][data-id=a]').click());await p.waitForTimeout(200);
await p.evaluate(()=>document.querySelector('[data-act=c-todos][data-id=a]').click());await p.clock.runFor(2000);await p.waitForTimeout(300);
console.log('sumado:',await ver(),errs);await b.close();})();
