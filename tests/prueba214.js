// Pedidos: en el ⋯ de cada camión está "📄 Mandar este camión por WhatsApp (PDF)", igual que en Logística (26/12/2026).
const {chromium}=require('playwright');const L='2026-12-28';
const ped={a:{cliente:'QUALITA EXPRESS',entrega:L,medias:0,camion:'k1',cortes:[{k:'a',corte:'JAMON',texto:'5 CAJAS'}]},b:{cliente:'HONORIO',entrega:L,medias:12,camion:'k2',cortes:[]}};
const cams=[{id:'k1',nombre:'LOVAIZA',hora:'08:00',orden:['a']},{id:'k2',nombre:'SEMI PASSERI',hora:'06:00',orden:['b']}];
const data={faena:{'2026-01-01':{desde:'2026-01-01'}},privado:{},config:{general:{},['log-'+L]:{fecha:L,camiones:cams,pedidos:Object.keys(ped).map(k=>Object.assign({id:k},ped[k]))}},pedidos:ped,produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}}};
(async()=>{const b=await chromium.launch();let todo=true;
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-26T12:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(3000);await p.waitForTimeout(300);
await p.locator('.grupo-cam[data-gcam="k2"] .pcam-acc summary, .grupo-cam[data-gcam="k2"] .pcam-acc button').first().click();await p.waitForTimeout(200);
const bt=p.locator('.grupo-cam[data-gcam="k2"] [data-act="cam-pdf"]');const vis=await bt.isVisible();
let pdf=null;await p.exposeFunction('__pdfOk',(n)=>{pdf=n;});
await p.evaluate(()=>{window.__mock.compartirPDF=true;});
await bt.click();await p.waitForTimeout(1500);
const desb=await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth);
const ok=vis&&!desb&&!errs.length;todo=todo&&ok;console.log(w,'botón en el menú',vis,ok?'OK':'MAL','desborde',desb,errs);await p.close();}
console.log(todo?'OK':'MAL');await b.close();})();
