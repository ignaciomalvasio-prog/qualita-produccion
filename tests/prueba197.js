// Direcciones: "📋 Pegar direcciones" (cliente | calle | localidad) une con los clientes de los pedidos, ubica la zona y busca la ubicación.
const {chromium}=require('playwright');const F='2026-12-16';
const P=(c)=>({cliente:c,entrega:F,medias:0,medias0:true,peso:'',nota:'',origen:'manual',kg:'',camion:'',cuenta:'',cortes:[{k:'1',corte:'PECHO',texto:'1 KG'}]});
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:400,height:900}});p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-15T16:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com'],geo:q=>/Garzón/.test(q)?[-31.42,-64.15]:null}},{faena:{},produccion:{},privado:{direcciones:{}},config:{general:{feriados:[]}},pedidos:{a:P('DINO SAN VICENTE'),b:P('DINO MALAGUEÑO'),c:P('DINO RUTA 20')}});
await p.goto('http://127.0.0.1:8765/index.html#clientes');await p.clock.runFor(1500);await p.waitForTimeout(200);
await p.click('[data-act=dir-pegar-ab]');await p.fill('#dir-pegar-t','DINO SAN VICENTE | Agustín Garzón 1252 | B° San Vicente, Córdoba\nDINO MALAGUEÑO | Ruta 20 km 18,5 | Malagueño\nDino Ruta 20 | Av. Fuerza Aérea Argentina 1700 | B° San Francisco, Córdoba\nSUPER NUEVO | -31.36, -64.23\nDINO RUTA 20 = RUTA 20 OESTE');
await p.click('[data-act=dir-pegar-ok]');for(let i=0;i<8;i++){await p.clock.runFor(500);await p.waitForTimeout(100);}
console.log(await p.evaluate(()=>document.body.innerText.match(/[^\n]*(cargadas|ubicadas|No hay)[^\n]*/g)));const d=await p.evaluate(()=>window.__mock.data.privado.direcciones);console.log(Object.keys(d).map(k=>k+': '+d[k].zona+' '+JSON.stringify(d[k].geo||'')).join(' | '));
const ok=/^Cba Este/.test(d['DINO SAN VICENTE'].zona)&&d['DINO SAN VICENTE'].geo&&/^Cba Oeste/.test(d['DINO MALAGUEÑO']?d['DINO MALAGUEÑO'].zona:d['DINO MALAGUENO'].zona)&&d['DINO RUTA 20'].zona==='RUTA 20 OESTE'&&d['DINO RUTA 20'].zonaMano&&/^Cba Noroeste/.test(d['SUPER NUEVO'].zona);
console.log(ok?'OK':'MAL',errs);await b.close();})();
