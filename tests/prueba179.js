// Recortar foto: si la foto no dice el cliente, se escribe arriba y todos sus pedidos van a ese cliente.
const {chromium}=require('playwright');
const data={faena:{},produccion:{},privado:{clientes:{lista:[]}},config:{general:{}},pedidos:{}};
(async()=>{const b=await chromium.launch();
for(const w of [1366,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-03T08:00:00-03:00')});
await p.addInitScript(d=>{window.__mock={data:JSON.parse(JSON.stringify(d)),user:{email:'yo@x.com'},editores:['yo@x.com'],ia:(n)=>({pedidos:[{cliente:'',entrega:'2026-12-04',medias:0,peso:'',nota:'',dudas:[],cortes:[{corte:'PECHO',texto:'600 KG PECHITO',orden:true},{corte:'BONDIOLA',texto:'300 KG BONDIOLA',orden:true}]}],planilla:[]})}},data);
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.clock.runFor(1500);await p.waitForTimeout(200);
await p.evaluate(async()=>{const c=document.createElement('canvas');c.width=800;c.height=600;c.getContext('2d').fillRect(0,0,800,600);
 const bl=await new Promise(r=>c.toBlob(r,'image/png'));const dt=new DataTransfer();dt.items.add(new File([bl],'pedido.png',{type:'image/png'}));
 const i=document.getElementById('fotos');i.files=dt.files;i.dispatchEvent(new Event('change',{bubbles:true}));});
await p.waitForSelector('.rec-ov');await p.waitForTimeout(200);
await p.screenshot({path:'/home/claude/sp/rec'+w+'.png'});
await p.fill('.rec-cli-in','alto verde');await p.check('.rec-sur-in');await p.click('.rec-ov [data-r="ok"]');await p.clock.runFor(2000);await p.waitForTimeout(500);
console.log(w,'pedidos:',await p.evaluate(()=>Object.values(window.__mock.data.pedidos).map(x=>x.cliente+': '+x.cortes.map(c=>c.texto).join(', ')).join(' | ')),'errores:',errs);await p.close();}
await b.close();})();
