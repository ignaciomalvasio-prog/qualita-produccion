// Orden de producción sin repetidos: lo copiado del día anterior (o escrito a mano) del mismo cliente no se duplica con lo del pedido;
// carré con solomillo no dice "CON SOLOMILLO CON SOLOMILLO"; si se agrega texto a un renglón del pedido, sigue vinculado; "¿REPETIDO?" a la vista.
const {chromium}=require('playwright');const V='2026-12-10',L='2026-12-11';
const ped={s:{cliente:'SCIAN ASOCIADOS',entrega:L,medias:200,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[{k:'a',corte:'CARRE CON SOLOMILLO',texto:'200 UND CON SOLOMILLO FRESCO (COD 281)',op:L},{k:'b',corte:'PECHO',texto:'200 UND MANTA DOBLE FRESCO (COD 221)',op:L}]}};
const data={faena:{},privado:{},config:{general:{feriados:[]}},pedidos:ped,produccion:{['op-'+V]:{fecha:V,medias:750,mercado:'CONSUMO',estado:'borrador',cortes:[
 {corte:'PECHO',lineas:[{t:'200 UND MANTA DOBLE FRESCO EN CAJAS (COD 221) “SCIAN ASOCIADOS”'},{t:'RESTO: CONGELAR EN CAJAS “CARREFOUR” (COD 30216)'}]},
 {corte:'CARRE',lineas:[{t:'200 UND CARRE CON SOLOMILLO FRESCO (COD 281) “SCIAN ASOCIADOS”',p:'viejo',ck:'x'},{t:'RESTO: CAJAS A CONGELAR “CARREFOUR” (COD 30276)'}]},
 {corte:'CARRE SIN SOLOMILLO',lineas:[{t:'500KG CINTA DE LOMO FRESCA EN BINES “FAMILIA GRION S.R.L”'},{t:'200 UND CARRE CON SOLOMILLO FRESCO (COD 281) “SCIAN ASOCIADOS”'}]}]}}};
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:1366,height:900}});p.on('pageerror',e=>errs.push(e.message));
 await p.clock.install({time:new Date('2026-12-10T19:00:00-03:00')});
 await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
 await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(4000);await p.waitForTimeout(600);
 const op=()=>p.evaluate(()=>{const o=window.__mock.data.produccion['op-2026-12-11'];return o?o.cortes.map(c=>c.corte+': '+c.lineas.map(l=>l.t+(l.op?' [auto]':'')).join(' / ')).join('\n'):'(no hay)';});
 const t1=await op();console.log(t1);
 const sc=(t1.match(/SCIAN/g)||[]).length;console.log('scian:',sc,sc===2&&!/CON SOLOMILLO CON SOLOMILLO/.test(t1)?'OK':'MAL');
 // estabilidad: otra pasada no cambia nada
 await p.clock.runFor(4000);await p.waitForTimeout(300);console.log('estable:',(await op())===t1?'OK':'MAL');
 // agregar texto a mano a un renglón del pedido y guardar: sigue vinculado
 await p.evaluate(()=>document.querySelector('[data-tab=produccion]').click());await p.clock.runFor(1500);await p.waitForTimeout(300);
 await p.evaluate(()=>{const x=document.createElement('button');x.dataset.act='p-editar';x.dataset.id='op-2026-12-11';document.querySelector('#view-produccion, main, body').appendChild(x);x.click();});await p.waitForTimeout(300);
 await p.evaluate(()=>{const t=document.getElementById('p-doc');t.value=t.value.replace('(COD 221) “SCIAN ASOCIADOS”','(COD 221) “SCIAN ASOCIADOS” SALEN LUNES\nUN RENGLON NUEVO');t.dispatchEvent(new Event('input',{bubbles:true}));});
 await p.clock.runFor(3000);await p.waitForTimeout(300);
 await p.evaluate(()=>{const x=document.createElement('button');x.dataset.act='p-editar';x.dataset.id='op-2026-12-11';document.body.appendChild(x);x.click();});await p.clock.runFor(4000);await p.waitForTimeout(400);
 const t2=await op();console.log(t2);console.log('vinculado:',/SALEN LUNES \[auto\]/.test(t2)&&(t2.match(/SCIAN/g)||[]).length===2?'OK':'MAL');
 const rep=await p.evaluate(()=>document.querySelectorAll('.rep-tag').length);console.log('rep tags',rep,'sale tags',await p.evaluate(()=>document.querySelectorAll('.op-hoja .sale-tag').length));
 console.log('errores',errs);await b.close();})();
// Orden ya guardada con repetidos: se limpian solos.
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:1366,height:900}});p.on('pageerror',e=>errs.push(e.message));
 const d2=JSON.parse(JSON.stringify(data));d2.produccion['op-'+L]={fecha:L,medias:750,mercado:'CONSUMO',estado:'borrador',cortes:[{corte:'PECHO',lineas:[{t:'200 UND MANTA DOBLE FRESCO (COD 221) “SCIAN ASOCIADOS”',p:'s',ck:'b',op:1,ot:'200 UND MANTA DOBLE FRESCO (COD 221) “SCIAN ASOCIADOS”'},{t:'200 UND MANTA DOBLE FRESCO EN CAJAS (COD 221) “SCIAN ASOCIADOS”'},{t:'ETIQUETAR APARTE “SCIAN ASOCIADOS”'}]}]};
 await p.clock.install({time:new Date('2026-12-10T19:00:00-03:00')});
 await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},d2);
 await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(4000);await p.waitForTimeout(600);
 const o=await p.evaluate(()=>window.__mock.data.produccion['op-2026-12-11'].cortes.map(c=>c.corte+': '+c.lineas.map(l=>l.t).join(' / ')).join('\n'));console.log(o);
 console.log('limpio:',(o.match(/MANTA DOBLE/g)||[]).length===1&&/ETIQUETAR/.test(o)?'OK':'MAL',errs);await b.close();})();
