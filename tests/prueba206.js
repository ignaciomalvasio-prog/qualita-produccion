// Orden de producción: al editarla, el renglón que vino del pedido también se ve en amarillo (18/12/2026), y sigue al escribir.
const {chromium}=require('playwright');const L='2026-12-16';
const ped={f:{cliente:'FLY KITCHEN',entrega:L,medias:0,medias0:true,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[{k:'a',corte:'JAMON',texto:'280KG FRESCO EN BINES',op:L}]}};
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{feriados:[]}},pedidos:ped,produccion:{['op-'+L]:{fecha:L,medias:750,mercado:'CONSUMO',estado:'borrador',cortes:[{corte:'JAMON',lineas:[{t:'2000KG CON HUESO “CHARCUT”'},{t:'RESTO: BINES “ARGENCARNES”'}]},{corte:'PALETA',lineas:[{t:'RESTO: BINES'}]}]}}};
(async()=>{const b=await chromium.launch();let todo=true;
for(const w of [1366,400]){const errs=[];const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-15T17:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(4000);await p.waitForTimeout(500);
await p.evaluate(()=>document.querySelector('[data-tab=produccion]').click());await p.clock.runFor(1500);await p.waitForTimeout(300);
await p.click('[data-act="p-editar"]');await p.waitForTimeout(300);
const ver=()=>p.evaluate(()=>{const ta=document.querySelector('#p-doc'),fo=document.querySelector('#p-doc-fondo');const a=[...fo.querySelectorAll('.op-amar')];
 const lineas=ta.value.split('\n');const h=a.map(x=>x.textContent);const r=a[0]&&a[0].getBoundingClientRect(),tr=ta.getBoundingClientRect();
 return {amar:h,altoIgual:Math.abs(fo.getBoundingClientRect().height-tr.height)<2,dentro:!!r&&r.top>=tr.top&&r.bottom<=tr.bottom,desb:document.documentElement.scrollWidth>innerWidth};});
const r1=await ver();console.log(w,'al abrir:',JSON.stringify(r1));
await p.click('#p-doc');await p.keyboard.press('Control+End');await p.keyboard.type('\nBONDIOLA: CAJAS');await p.waitForTimeout(300);
const r2=await ver();console.log(w,'después de escribir:',JSON.stringify(r2));
if(w===1366)await p.locator('.op-doc-wrap').screenshot({path:process.argv[2]+'/op-edit-amar.png'});
const ok=r1.amar.length===1&&/280KG/.test(r1.amar[0])&&r1.dentro&&r2.amar.length===1&&!r1.desb;todo=todo&&ok&&!errs.length;console.log(ok?'OK':'MAL',errs);await p.close();}
console.log(todo?'OK':'MAL');await b.close();})();
