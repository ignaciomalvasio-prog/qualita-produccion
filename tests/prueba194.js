// Pedidos: clic derecho en un cliente → cargar dirección (calle, barrio o link de Maps); la zona sale sola y el pedido se acomoda.
const {chromium}=require('playwright');const F='2026-12-16',dir=process.argv[2]||'/home/claude/sp';
const P=(c)=>({cliente:c,entrega:F,medias:10,peso:'',nota:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[]});
(async()=>{const b=await chromium.launch();const errs=[];let todo=true;
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-15T15:30:00-03:00')});
await p.addInitScript(()=>{try{localStorage.setItem('qualita-por-zona','1')}catch(e){}});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com']}},{faena:{},produccion:{},privado:{direcciones:{}},config:{general:{feriados:[]}},pedidos:{a:P('PRIMERA A'),b:P('MAPA SA'),c:P('JESUS')}});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);await p.waitForTimeout(200);
await p.fill('#pd-fecha',F);await p.dispatchEvent('#pd-fecha','change');await p.waitForTimeout(300);
const dirDe=async(id,calle,loc,mapa)=>{await p.click('.ped[data-ped='+id+'] .nom',{button:'right'});await p.waitForTimeout(200);
 if(calle)await p.fill('#dp-calle',calle);if(loc)await p.fill('#dp-loc',loc);if(mapa)await p.fill('#dp-mapa',mapa);
 const z=await p.$eval('#dp-zona',s=>s.value);await p.click('[data-act=dirp-guardar]');await p.clock.runFor(800);await p.waitForTimeout(250);return z;};
const z1=await dirDe('a','Av. Sabattini 4088','B° Talleres');
const z2=await dirDe('b','','','https://www.google.com/maps/place/X/@-31.3600,-64.2300,17z');
const z3=await dirDe('c','Sarmiento 185','Jesús María');
 await p.click('.ped[data-ped=a] .nom',{button:'right'});await p.waitForTimeout(200);await p.fill('#dp-zona','Villa Corina');await p.fill('#dp-calle','Otra 123');await p.press('#dp-calle','Enter');await p.clock.runFor(800);await p.waitForTimeout(250);
 const zm=await p.evaluate(()=>window.__mock.data.privado.direcciones['PRIMERA A'].zona);console.log('a mano:',zm);
const z4=await dirDe('c','','','-31.66, -64.43');
 await p.click('.ped[data-ped=c] .nom',{button:'right'});await p.waitForTimeout(200);await p.click('[data-act=ubic-compartir]');const comp=await p.evaluate(()=>window.__mock.compartido||'');await p.click('[data-act=dirp-cerrar]');await p.waitForTimeout(100);
 console.log('coords:',z4,'· compartido:',JSON.stringify(comp));
 const d=await p.evaluate(()=>window.__mock.data.privado.direcciones);
const tit=await p.evaluate(()=>[...document.querySelectorAll('.zona-tit')].map(x=>x.childNodes[0].textContent.trim()).join(' | '));
console.log(w,z1,'·',z2,'·',z3,'·',tit);
if(w===1366){await p.click('.ped[data-ped=a] .nom',{button:'right'});await p.waitForTimeout(200);await p.screenshot({path:dir+'/p194.png'});await p.click('.ped[data-ped=a] .nom',{button:'right'});await p.waitForTimeout(200);console.log('se cierra con clic derecho:',await p.evaluate(()=>!document.querySelector('.dir-menu'))?'OK':'MAL');}
const ancho=await p.evaluate(()=>document.documentElement.scrollWidth);
const ok=/^Cba Este/.test(z1)&&/^Cba Noroeste/.test(z2)&&z3==='Caroya / Jesús María'&&zm==='Villa Corina'&&z4==='Alta Gracia / Paravachasca'&&/JESUS\nSarmiento 185 · Jesús María\nhttps:\/\/www.google.com\/maps\/search\/\?api=1&query=-31.66,-64.43/.test(comp)&&ancho<=w;
console.log(w,ok?'OK':'MAL','ancho',ancho);todo=todo&&ok;await p.close();}
console.log(todo?'OK':'MAL','errores',errs);await b.close();})();
