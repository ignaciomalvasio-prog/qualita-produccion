// Direcciones: "🧭 Separar Córdoba por calles y barrios" pasa la zona Capital a la avenida o ruta de salida.
const {chromium}=require('playwright');
const dirs={'A':{cli:'A',calle:'AV. JBJ 4634',loc:'Córdoba',zona:'Capital'},'B':{cli:'B',calle:'AV VELEZ SARFIELD 5854',loc:'Ciudad de Córdoba Sur',zona:'Capital Sur'},'C':{cli:'C',calle:'MONSEÑOR PABLO CABRERA 6000',loc:'Córdoba',zona:'Capital'},'D':{cli:'D',calle:'CALLE PUBLICA S/N',loc:'Córdoba',zona:'Capital'},'E':{cli:'E',calle:'SARMIENTO 185',loc:'Jesus Maria',zona:'Caroya / Jesús María'},'F':{cli:'F',calle:'BV. DOMINGO ZIPOLI 507 - Bº ALTO ALBERDI',loc:'Córdoba',zona:'Capital'}};
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:400,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-15T12:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:{faena:{},produccion:{},privado:{direcciones:d},config:{general:{feriados:[]}},pedidos:{}},user:{email:'yo@x.com'},editores:['yo@x.com']}},dirs);
await p.goto('http://127.0.0.1:8765/index.html#clientes');await p.clock.runFor(1500);await p.waitForTimeout(200);
await p.click('[data-act=dir-cba]');await p.clock.runFor(1000);await p.waitForTimeout(300);
const d=await p.evaluate(()=>window.__mock.data.privado.direcciones);const z=k=>d[k].zona;console.log(['A','B','C','D','E','F'].map(k=>k+':'+z(k)).join(' | '));
const ok=/^Cba Norte/.test(z('A'))&&/^Cba Sur /.test(z('B'))&&/^Cba Noroeste/.test(z('C'))&&z('D')==='Cba (revisar)'&&z('E')==='Caroya / Jesús María'&&/^Cba Oeste/.test(z('F'));
const ancho=await p.evaluate(()=>document.documentElement.scrollWidth);console.log(ok&&ancho<=400?'OK':'MAL','ancho',ancho,errs);await b.close();})();
