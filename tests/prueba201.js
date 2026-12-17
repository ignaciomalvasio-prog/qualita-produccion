// Pedidos: camión ⋯ → "📋 Duplicar en otro día…" copia el camión (chofer, hora, capacidad, nota) con todos sus pedidos en orden.
const {chromium}=require('playwright');const F='2026-12-18',G='2026-12-21';
const P=(c,m,cortes,frio)=>({cliente:c,entrega:F,medias:m,peso:'',nota:'',frio:frio||'',origen:'manual',kg:'',camion:'c1',cuenta:'',cortes:cortes||[]});
const ped={a:P('DIGAR',320),b:P('FANTUZ S.A',0,[{k:'1',corte:'PECHO',texto:'100 UND MANTA DOBLE FRESCO (COD 221)',op:F}]),c:P('FRIGOSTEAK',0,[{k:'1',corte:'PECHO',texto:'50 CAJAS'}],'CONGELADO')};
const cfg={general:{feriados:[]},['log-'+F]:{fecha:F,camiones:[{id:'c1',nombre:'SEMI PASSERI',hora:'00:00',kg:28000,nota:'frigosteak va al pecho',orden:['a','b','c']}],pedidos:[]}};
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:1366,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-17T17:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},{faena:{},produccion:{},privado:{},config:cfg,pedidos:ped});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);await p.waitForTimeout(200);
await p.fill('#pd-fecha',F);await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('[data-act=menu][data-k="pcam-c1"]').click());await p.waitForTimeout(150);
await p.selectOption('[data-cam-dup=c1]','2026-12-21');for(let i=0;i<6;i++){await p.clock.runFor(500);await p.waitForTimeout(100);}
const r=await p.evaluate(G=>{const d=window.__mock.data,ps=d.pedidos,cs=(d.config['log-'+G]||{}).camiones||[];const c=cs[0]||{};const mis=Object.keys(ps).filter(k=>ps[k].entrega===G);return {cam:c.nombre+'|'+c.hora+'|'+c.kg+'|'+c.nota,orden:(c.orden||[]).map(k=>ps[k].cliente).join(','),en:mis.every(k=>ps[k].camion===c.id),op:mis.some(k=>(ps[k].cortes||[]).some(x=>x.op)),orig:Object.keys(ps).filter(k=>ps[k].entrega==='2026-12-18').length,frio:mis.map(k=>ps[k].frio).join(',')};},G);
console.log(JSON.stringify(r));
const r1=r;
// Logística: misma opción
await p.evaluate(()=>document.querySelector('[data-tab=logistica]').click());await p.waitForTimeout(300);
await p.evaluate(()=>{const i=document.querySelector('#view-logistica input[type=date]');if(i){i.value='2026-12-18';i.dispatchEvent(new Event('change',{bubbles:true}));}});await p.waitForTimeout(300);
await p.evaluate(()=>document.querySelector('#view-logistica [data-act=menu]').click());await p.waitForTimeout(150);
await p.selectOption('#view-logistica [data-cam-dup=c1]','2026-12-19');for(let i=0;i<6;i++){await p.clock.runFor(500);await p.waitForTimeout(100);}
const r2=await p.evaluate(()=>Object.values(window.__mock.data.pedidos).filter(x=>x.entrega==='2026-12-19').length);console.log('logistica:',r2);
console.log(r2===3&&r.cam==='SEMI PASSERI|00:00|28000|frigosteak va al pecho'&&r.orden==='DIGAR,FANTUZ S.A,FRIGOSTEAK'&&r.en&&!r.op&&r.orig===3?'OK':'MAL',errs);await b.close();})();
