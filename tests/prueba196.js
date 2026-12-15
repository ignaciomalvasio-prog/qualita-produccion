// Pedidos: "🗺 Ver en el mapa" muestra los clientes con ubicación y la lista de los que no tienen (Leaflet simulado).
const {chromium}=require('playwright');const F='2026-12-16';
const P=(c)=>({cliente:c,entrega:F,medias:10,peso:'',nota:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[]});
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:400,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-15T15:30:00-03:00')});
await p.addInitScript(()=>{const marks=[];const chain={addTo(){return chain},bindTooltip(){return chain},bindPopup(){return chain}};
 window.L={map:()=>({fitBounds(){},setView(){}}),tileLayer:()=>chain,circleMarker:(c)=>{marks.push(c);return chain},control:()=>({addTo(){}}),DomUtil:{create:()=>document.createElement('div')}};window.__marks=marks;});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},{faena:{},produccion:{},privado:{direcciones:{'CON MAPA':{cli:'CON MAPA',mapa:'-31.36, -64.23',zona:'Cba Noroeste (Monseñor P. Cabrera)'},'CON GEO':{cli:'CON GEO',calle:'X 1',geo:[-31.43,-64.14]}}},config:{general:{feriados:[]}},pedidos:{a:P('CON MAPA'),b:P('CON GEO'),c:P('SIN NADA')}});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);
await p.fill('#pd-fecha',F);await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
await p.click('[data-act=ped-mapa]');await p.waitForTimeout(300);
const r=await p.evaluate(()=>({m:window.__marks.length,sin:[...document.querySelectorAll('[data-act=dir-abrir]')].map(x=>x.textContent).join(',')}));
await p.click('[data-act=dir-abrir]');await p.waitForTimeout(200);const menu=await p.evaluate(()=>!!document.querySelector('.dir-menu'));
const ancho=await p.evaluate(()=>document.documentElement.scrollWidth);
console.log(JSON.stringify(r),menu,ancho,r.m>=2&&r.sin==='SIN NADA'&&menu&&ancho<=400?'OK':'MAL',errs);await b.close();})();
