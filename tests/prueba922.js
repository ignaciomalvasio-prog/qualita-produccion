// Faena y mortalidad: hora de arribo de la jaula en el listado de muertos (renglones MH, campo "Hora" de la Consulta de Tropa; Sabi 18/12).
const {chromium}=require('playwright');
const AN=['OK|2026-12-18 07:00','FA|2026-12|1|4000|400000|20','MU|2026-12-17|261931|1|C|AF672YQ|5153|LA QUIMERA S.A.|EL RODEO|1 MUERTO EN CORRAL',
'MU|2026-12-16|261925|1|V|AE667IF|5153|LA QUIMERA S.A.|CANDELARIA SUD|1 MUERTO EN VIAJE','MHX|TRO_HORA|TRO_HORA VARCHAR2','MH|261931|13:30','MH|261925|','MH|261770|07:15'].join('\n');
const MU={lista:[{id:'m1',fecha:'2026-12-10',tropa:'261770',cab:1,lugar:'CORRAL',patente:'AB1',prod:'LA QUIMERA S.A.',loc:'EL RODEO',obs:'',por:'Sabi'},{id:'m2',fecha:'2026-12-11',tropa:'261780',cab:1,lugar:'VIAJE',obs:'x',hora:'09:05'}]};
(async()=>{const b=await chromium.launch();let mal=0;const ok=(c,m)=>{console.log((c?'OK  ':'MAL ')+m);if(!c)mal++;};
for(const w of [1300,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.clock.install({time:new Date('2026-12-18T09:00:00-03:00')});
 await p.addInitScript(m=>{window.__mock=m},{user:{email:'s@x.com',displayName:'S',emailVerified:true},rol:'ddjj',sis:{'dj-2026-12':'OK|x','dj-anual':AN},docs:{'ddjj-muertos':MU},clima:{'2026-12-17T14':31.24,'2026-12-10T07':18}});
 await p.goto('http://127.0.0.1:8765/ddjj.html');await p.clock.runFor(1500);await p.click('#nav a[data-t="faena"]');await p.waitForTimeout(400);
 const fila=async t=>(await p.locator('tr:has-text("'+t+'")').first().textContent()).replace(/\s+/g,' ');
 ok(/Hora arribo/.test(await p.textContent('main')),w+' columna Hora arribo');
 ok(/AF672YQ\s*13:30/.test(await fila('261931')),w+' del sistema: 13:30');
 ok(/AB1\s*07:15/.test(await fila('261770')),w+' cargado a mano toma la hora de la tropa');
 ok(/13:30\s*31,2 °C/.test(await fila('261931'))&&/07:15\s*18 °C/.test(await fila('261770')),w+' temperatura a la hora de arribo (redondeada a la hora)');
 ok(/09:05/.test(await fila('261780')),w+' cargado a mano con su hora');
 if(w===1300){await p.click('text=Agregar un muerto');await p.waitForTimeout(200);await p.fill('#mu-t','261931');await p.dispatchEvent('#mu-t','change');ok(await p.inputValue('#mu-h')==='13:30','al poner la tropa completa la hora');}
 ok(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0,w+' sin desborde');ok(!errs.length,w+' errores: '+(errs.join('|')||'ninguno'));await p.close();}
await b.close();console.log(mal?'FALLARON '+mal:'todo bien');process.exit(mal?1:0);})();
