// Códigos por corte: al elegir Congelado en el pedido (o si el renglón dice "congelado") se agrega el código de cada corte.
const {chromium}=require('playwright');
const cfg={feriados:[],codFresco:{PECHO:'211','CARRE SIN SOLOMILLO':'271',MATAMBRE:'231',BONDIOLA:'101'},codCong:{PECHO:'30216','CARRE SIN SOLOMILLO':'30276',MATAMBRE:'30236',BONDIOLA:'30105'}};
const cortes=[{k:'1',corte:'BONDIOLA',texto:'10 CAJAS BONDIOLA'},{k:'2',corte:'CARRE SIN SOLOMILLO',texto:'10 CAJAS CARRE'},{k:'3',corte:'MATAMBRE',texto:'5 CAJAS MATAMBRITO'},{k:'4',corte:'PECHO',texto:'10 CAJAS PECHITOS'},{k:'5',corte:'CHURRASCO P',texto:'10 CAJAS CHURRASQUITOS P'}];
(async()=>{const b=await chromium.launch();const errs=[];let todo=true;
for(const modo of ['select','texto']){const p=await b.newPage();p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-15T13:00:00-03:00')});
const cs=JSON.parse(JSON.stringify(cortes));if(modo==='texto')cs[0].texto='10 CAJAS BONDIOLA CONGELADAS';if(modo==='select'){cs[1].texto='10 CAJAS CARRE FRESCO';cs.push({k:'6',corte:'PECHO',texto:'200 UND MANTA DOBLE FRESCO'});}
await p.addInitScript(([cfg,cs])=>{window.__mock={data:{faena:{'2026-01-01':{desde:'2026-01-01'}},produccion:{'2026-12-01':{fecha:'2026-12-01',cortes:[]}},privado:{},config:{general:cfg},pedidos:{x:{cliente:'LOS NOVILLOS',entrega:'2026-12-16',medias:30,frio:'',cortes:cs}}},user:{email:'yo@x.com'},editores:['yo@x.com']}},[cfg,cs]);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);
await p.fill('#pd-fecha','2026-12-16');await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
await p.evaluate(()=>{const b=document.createElement('button');b.dataset.act='ped-editar';b.dataset.id='x';document.body.appendChild(b);b.click();});await p.waitForTimeout(300);
if(modo==='select')await p.selectOption('#q0frio','CONGELADO');
await p.evaluate(()=>[...document.querySelectorAll('button')].find(x=>/Guardar cambios/.test(x.textContent)).click());await p.clock.runFor(1500);await p.waitForTimeout(300);
const t=await p.evaluate(()=>window.__mock.data.pedidos.x.cortes.map(c=>c.texto));console.log(modo,JSON.stringify(t));
const ok=modo==='select'?/30105/.test(t[0])&&/\(COD 271\)/.test(t[1])&&/MANTA DOBLE FRESCO \(COD 221\)$/.test(t[5])&&/30236/.test(t[2])&&/30216/.test(t[3])&&/245/.test(t[4]):/30105/.test(t[0])&&!/COD/.test(t[1])&&/245/.test(t[4]);
console.log(modo,ok?'OK':'MAL');todo=todo&&ok;await p.close();}
console.log(todo?'OK':'MAL',errs);await b.close();})();
