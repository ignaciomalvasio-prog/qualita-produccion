// Nota del camión: ⋯ → "📝 Nota del camión", se escribe y queda como franja amarilla (Pedidos y Logística).
const {chromium}=require('playwright');const F='2026-12-07';const cfg={general:{feriados:[]}};
cfg['log-'+F]={fecha:F,pedidos:[],camiones:[{id:'c1',nombre:'LAGUI',hora:'05:00',orden:['p1']}]};
(async()=>{const b=await chromium.launch();
for(const [w,tab] of [[400,'pedidos'],[1366,'logistica']]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-06T14:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:{faena:{},privado:{},config:d,pedidos:{p1:{cliente:'CYRE',entrega:'2026-12-07',medias:0,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'c1',cuenta:'',cortes:[{k:'1',corte:'PECHO',texto:'20 KG'}]}},produccion:{}},user:{email:'yo@x.com'},editores:['yo@x.com']}},cfg);
await p.goto('http://127.0.0.1:8765/index.html#'+tab);await p.clock.runFor(2000);await p.waitForTimeout(300);
const k=tab==='pedidos'?'pcam-c1':'cam-c1';
await p.evaluate(k=>document.querySelector('[data-act=menu][data-k="'+k+'"]').click(),k);await p.waitForTimeout(150);
await p.evaluate(()=>document.querySelector('[data-act=nota-cam-abrir][data-id=c1]').click());await p.waitForTimeout(200);
await p.keyboard.type('carga primero por ciclo 3');await p.keyboard.press('Enter');await p.clock.runFor(1500);await p.waitForTimeout(300);
const r=await p.evaluate(()=>({nota:window.__mock.data.config['log-2026-12-07'].camiones[0].nota,band:!!document.querySelector('.cam-nota-band input[data-nota-cam=c1]'),ancho:document.documentElement.scrollWidth}));
await p.screenshot({path:'/home/claude/sp/nota-'+tab+'.png'});
console.log(tab,JSON.stringify(r),r.nota==='carga primero por ciclo 3'&&r.band&&r.ancho<=w?'OK':'MAL',errs);await p.close();}
await b.close();})();
