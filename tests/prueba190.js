// Propuesta de camiones (vuelve a pedido de Renzo, 14/12/2026): últimos 30 días + zona de la dirección para los nuevos;
// se saca/suma, "Armar" crea los camiones con su hora; "Ocultar" y "Ver propuesta".
const {chromium}=require('playwright');const F='2026-12-15',dir=process.argv[2]||'/home/claude/sp';
const P=(c,cam,m,cta)=>({cliente:c,entrega:F,medias:m||10,peso:'',nota:'',origen:'manual',kg:'',camion:cam||'',cuenta:cta||'',cortes:[]});
const ped={a:P('INDACOR'),b:P('ALEDO'),c:P('LOS NOVILLOS','',40),d:P('NUEVO DE ALTA GRACIA'),e:P('URCA'),f:P('SIN NADA')};
const hist=(f,cams,peds)=>({fecha:f,camiones:cams,pedidos:peds});
const config={general:{feriados:[]},
 'log-2026-12-08':hist('2026-12-08',[{id:'x1',nombre:'MAXIMO',kg:3000,hora:'05:00',orden:['h2','h1']},{id:'x2',nombre:'LAGUI',hora:'04:30',orden:['h3','h4']}],[{id:'h1',cliente:'INDACOR',camion:'x1'},{id:'h2',cliente:'ALEDO',camion:'x1'},{id:'h3',cliente:'LOS NOVILLOS',camion:'x2'},{id:'h4',cliente:'LA GANADERA TRIANGULO',camion:'x2'}]),
 'log-2026-12-01':hist('2026-12-01',[{id:'y1',nombre:'LAGUI',orden:['g1']}],[{id:'g1',cliente:'URCA',camion:'y1'}])};
const dirs={'LA GANADERA TRIANGULO':{cli:'LA GANADERA TRIANGULO',zona:'Alta Gracia / Paravachasca'},'NUEVO DE ALTA GRACIA':{cli:'NUEVO DE ALTA GRACIA',zona:'Alta Gracia / Paravachasca'}};
const data={faena:{},produccion:{},privado:{direcciones:dirs},config,pedidos:ped};
(async()=>{const b=await chromium.launch();const errs=[];
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-14T15:30:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);await p.waitForTimeout(200);
await p.fill('#pd-fecha',F);await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
const prop=()=>p.evaluate(()=>[...document.querySelectorAll('.prop-g')].map(g=>g.querySelector('.prop-cab b').textContent+': '+[...g.querySelectorAll('.prop-f .nom')].map(x=>x.textContent).join(',')).join(' | '));
const t1=await prop();console.log(w,'propuesta:',t1);
const ok1=/LAGUI: LOS NOVILLOS,URCA,NUEVO DE ALTA GRACIA|LAGUI: LOS NOVILLOS,NUEVO DE ALTA GRACIA,URCA/.test(t1)&&/MAXIMO: ALEDO,INDACOR/.test(t1)&&!/SIN NADA/.test(t1);
if(w===1366)await p.locator('.prop-cam').screenshot({path:dir+'/p190.png'});
await p.click('[data-act="prop-quitar"][data-id="c"]');await p.waitForTimeout(150);
await p.selectOption('[data-prop-sumar="MAXIMO"]','f');await p.waitForTimeout(150);
const t2=await prop();console.log(w,'cambiado:',t2);
const ok2=!/LOS NOVILLOS/.test(t2)&&/MAXIMO: .*SIN NADA/.test(t2);
const ancho=await p.evaluate(()=>document.documentElement.scrollWidth);
let ok3=true;
if(w===1366){await p.click('[data-act=prop-todos]');await p.clock.runFor(2000);await p.waitForTimeout(400);
 const lg=await p.evaluate(()=>{const ps=window.__mock.data.pedidos;const cs=(window.__mock.data.config['log-2026-12-15']||{}).camiones||[];return cs.map(c=>c.nombre+'@'+(c.hora||'')+':'+Object.keys(ps).filter(k=>ps[k].camion===c.id).join('')).join(' ');});
 console.log('armado:',lg);ok3=/MAXIMO@05:00:abf/.test(lg)&&/LAGUI@04:30:/.test(lg)&&await p.evaluate(()=>!document.querySelector('.prop-cam'));}
console.log(w,ok1&&ok2&&ok3&&ancho<=w?'OK':'MAL','ancho',ancho);await p.close();}
console.log('errores',errs);await b.close();})();
