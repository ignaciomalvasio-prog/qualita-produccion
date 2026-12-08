// Códigos de congelados: se cargan en Configuración y se agregan al corte cuando el pedido es CONGELADO.
const {chromium}=require('playwright');const F='2026-12-03';
const data={faena:{},privado:{},config:{general:{feriados:[]}},pedidos:{a:{cliente:'GRION',entrega:F,medias:0,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[{k:'1',corte:'PECHO',texto:'5 CAJAS PECHO'},{k:'2',corte:'CARRE SIN SOLOMILLO',texto:'3 CAJAS CARRE'},{k:'3',corte:'MATAMBRE',texto:'2 CAJAS MATAMBRE SUR (COD 240)'},{k:'4',corte:'BONDIOLA',texto:'4 CAJAS BONDIOLA'}]}},produccion:{}};
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1366,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-02T16:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(2000);await p.waitForTimeout(300);
await p.evaluate(()=>{const d=[...document.querySelectorAll('summary')].find(x=>/Configuraci/.test(x.textContent));d.click();});await p.waitForTimeout(200);
for(const [c,v] of [['PECHO','30216'],['CARRE SIN SOLOMILLO','30276'],['MATAMBRE','30236']]){await p.fill('[data-cc="'+c+'"]:not([data-fr])',v);await p.dispatchEvent('[data-cc="'+c+'"]:not([data-fr])','change');}
for(const [c,v] of [['PECHO','216'],['CARRE SIN SOLOMILLO','271']]){await p.fill('[data-cc="'+c+'"][data-fr]',v);await p.dispatchEvent('[data-cc="'+c+'"][data-fr]','change');}
await p.clock.runFor(500);console.log('config:',await p.evaluate(()=>JSON.stringify([window.__mock.data.config.general.codCong,window.__mock.data.config.general.codFresco])));
await p.screenshot({path:'/home/claude/sp/cc.png'});
const txt=()=>p.evaluate(()=>window.__mock.data.pedidos.a.cortes.map(c=>c.texto).join(' | '));
await p.evaluate(()=>document.querySelector('[data-act=frio-menu][data-id=a]').click());await p.waitForTimeout(150);
await p.evaluate(()=>document.querySelector('[data-act=frio-set][data-id=a][data-v=CONGELADO]').click());await p.clock.runFor(1000);await p.waitForTimeout(200);
console.log('congelado:',await txt());
await p.evaluate(()=>document.querySelector('[data-act=frio-menu][data-id=a]').click());await p.waitForTimeout(150);
await p.evaluate(()=>document.querySelector('[data-act=frio-set][data-id=a][data-v=FRESCO]').click());await p.clock.runFor(1000);await p.waitForTimeout(200);
console.log('fresco:',await txt(),errs);await b.close();})();
