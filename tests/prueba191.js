// Pedidos: zona de entrega (📍) en los sin camión y "Ordenar por zona" con títulos por zona.
const {chromium}=require('playwright');const F='2026-12-16',dir=process.argv[2]||'/home/claude/sp';
const P=(c,cam,cta)=>({cliente:c,entrega:F,medias:10,peso:'',nota:'',origen:'manual',kg:'',camion:cam||'',cuenta:cta||'',cortes:[]});
const ped={a:Object.assign(P('CHUMINGO'),{alta:Date.parse('2026-12-15T12:00:00-03:00')}),b:P('HONORIO'),c:P('LA GANADERA TRIANGULO'),d:P('SIN DIRECCION'),e:P('EN CAMION','c1'),f:P('POR CUENTA','','21655'),g:Object.assign(P('NUEVO CORTES'),{alta:Date.parse('2026-12-15T12:00:00-03:00'),cortes:[{k:'1',corte:'PECHO',texto:'20 KG'}]}),h:Object.assign(P('HONORIO'),{alta:Date.parse('2026-12-15T12:00:00-03:00'),cortes:[{k:'1',corte:'PECHO',texto:'20 KG',op:'2026-12-15'}]})};
const dirs={'CHUMINGO':{cli:'CHUMINGO',zona:'Alta Gracia / Paravachasca'},'HONORIO':{cli:'HONORIO',zona:'Caroya / Jesús María'},'LA GANADERA TRIANGULO':{cli:'X',zona:'Alta Gracia / Paravachasca'},'EN CAMION':{cli:'EN CAMION',zona:'Capital'},'CARNES URCA':{cli:'CARNES URCA',c:'21655-0',zona:'Capital Norte'}};
const config={general:{feriados:[]},['log-'+F]:{fecha:F,camiones:[{id:'c1',nombre:'LAGUI',orden:['e']}],pedidos:[]}};
(async()=>{const b=await chromium.launch();const errs=[];
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-15T15:30:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},{faena:{},produccion:{},privado:{direcciones:dirs},config,pedidos:ped});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);await p.waitForTimeout(200);
await p.fill('#pd-fecha',F);await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
const chips=await p.evaluate(()=>document.querySelectorAll('.zona-chip').length);
await p.click('[data-act=por-zona]');await p.waitForTimeout(300);
const tit=await p.evaluate(()=>[...document.querySelectorAll('.zona-tit')].map(x=>x.childNodes[0].textContent.trim()+':'+[...x.nextElementSibling.querySelectorAll('.nom')].map(n=>n.textContent).join(',')).join(' | '));
console.log(w,'chips',chips,'·',tit);
if(w===1366)await p.screenshot({path:dir+'/p191.png',fullPage:true});
const ancho=await p.evaluate(()=>document.documentElement.scrollWidth);
console.log('nuevo arriba:',/^🆕 Para mandar[^:]*:(NUEVO CORTES|CHUMINGO),(NUEVO CORTES|CHUMINGO) \| /.test(tit)?'OK':'MAL');const ok=chips===5&&/Capital Norte:POR CUENTA/.test(tit)&&/Alta Gracia \/ Paravachasca:LA GANADERA/.test(tit)&&/Sin zona cargada:SIN DIRECCION$/.test(tit)&&!/EN CAMION/.test(tit);
await p.click('[data-act=por-zona]');await p.waitForTimeout(200);const vuelta=await p.evaluate(()=>document.querySelectorAll('.zona-tit').length);
await p.click('[data-act=por-zona]');await p.waitForTimeout(200);await p.click('[data-act=zona-ubicar]');await p.waitForTimeout(200);const ub=await p.evaluate(()=>!/Para mandar/.test(document.body.innerText));console.log('ubicar:',ub?'OK':'MAL');await p.click('[data-act=por-zona]');await p.waitForTimeout(100);
console.log(w,ok&&ub&&vuelta===0&&ancho<=w?'OK':'MAL','ancho',ancho);await p.close();}
console.log('errores',errs);await b.close();})();
