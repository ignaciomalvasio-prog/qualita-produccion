// Orden de producción: si un cliente aparece dos veces (CARRE y CARRE SIN SOLOMILLO cuentan juntos), el del pedido dice
// "✓ ES EL DEL PEDIDO" y el escrito a mano "REPETIDO: BORRAR ESTE".
const {chromium}=require('playwright');const L='2026-12-16';
const ped={f:{cliente:'FLY KITCHEN',entrega:L,medias:0,medias0:true,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[{k:'a',corte:'COSTELETA',texto:'280KG CORTADA FRESCA',op:L}]}};
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{feriados:[]}},pedidos:ped,produccion:{['op-'+L]:{fecha:L,medias:750,mercado:'CONSUMO',estado:'borrador',cortes:[{corte:'CARRE',lineas:[{t:'60KG COSTELETA CORTADA FRESCA “FLY KITCHEN”'},{t:'RESTO: CAJAS A CONGELAR “CARREFOUR” (COD 30276)'}]},{corte:'CARRE SIN SOLOMILLO',lineas:[{t:'600KG CINTA DE LOMO “GRION”'}]}]}}};
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:1366,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-15T17:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(4000);await p.waitForTimeout(500);
await p.evaluate(()=>document.querySelector('[data-tab=produccion]').click());await p.clock.runFor(1500);await p.waitForTimeout(300);
await p.locator('.op-lista').screenshot({path:'/home/claude/sp/amar.png'});console.log(await p.evaluate(()=>{const s=document.querySelector('.op-dped .op-txt');const b=document.querySelector('.es-ped');return s?getComputedStyle(s).display+' '+getComputedStyle(s.parentNode).display+' '+(b?getComputedStyle(b).display:''):'no';}));const t=await p.evaluate(()=>[...document.querySelectorAll('.op-hoja p')].map(x=>x.innerText).filter(x=>/FLY/.test(x)));console.log(t);
const ok=t.length===2&&t.some(x=>/280KG.*ES EL DEL PEDIDO/.test(x))&&t.some(x=>/60KG.*REPETIDO: BORRAR ESTE/.test(x));
console.log(JSON.stringify(await p.evaluate(()=>window.__mock.data.pedidos.f.cortes)));console.log(ok?'OK':'MAL',errs);await b.close();})();
