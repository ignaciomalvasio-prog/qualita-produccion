// Copiar pedidos tildados y pegarlos como pedidos nuevos en otro día.
const {chromium}=require('playwright');const F='2026-11-30',G='2026-12-01';
const P=(c,m,cam,cortes)=>({cliente:c,entrega:F,medias:m,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:cam||'',cuenta:'21493',cortes:cortes||[]});
const data={faena:{},privado:{},config:{general:{feriados:[]},['log-'+F]:{fecha:F,camiones:[{id:'c1',nombre:'JOEL PIZARRO',hora:'03:00',orden:['a','b']}],pedidos:[]}},pedidos:{a:P('LUCAS V',14,'c1'),b:P('TRIÁNGULO',10,'c1',[{k:'1',corte:'PECHO',texto:'2 CAJAS PECHO'}]),c:P('MAIDANA',70)},produccion:{}};
(async()=>{const b=await chromium.launch();
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-11-29T14:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(2000);await p.waitForTimeout(300);
await p.evaluate(()=>['a','b'].forEach(id=>document.querySelector('[data-ped="'+id+'"] input[type=checkbox]').click()));await p.waitForTimeout(200);
await p.click('[data-act=sel-copiar]');await p.waitForTimeout(200);
console.log(w,'cuadro:',await p.locator('.copiados').innerText());
await p.evaluate(()=>document.querySelector('[data-act=pd-mov][data-d="1"], [data-act=pd][data-d="1"]')?.click());await p.waitForTimeout(300);
if(!(await p.$('[data-act=pegar-dia]')))console.log('sin boton');
console.log(w,'boton:',await p.locator('[data-act=pegar-dia]').innerText());
await p.click('[data-act=pegar-dia]');await p.clock.runFor(1500);await p.waitForTimeout(400);
console.log(w,'pedidos:',await p.evaluate(()=>Object.values(window.__mock.data.pedidos).map(x=>x.cliente+'@'+x.entrega+(x.camion?'/'+x.camion:'')+(x.cortes.length?'['+x.cortes.map(c=>c.texto).join()+']':'')).join(' | ')));
console.log(w,'cuadro tras pegar:',!!(await p.$('.copiados')),'desborde:',await p.evaluate(()=>document.documentElement.scrollWidth),'errores:',errs);await p.close();}
await b.close();})();
