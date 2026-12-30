// El cuadro de pegar queda con la altura que le da Renzo (tirando de la esquina), aunque se vuelva a dibujar o se pegue texto (30/12/2026).
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1366,height:900}});const p=await ctx.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.addInitScript(()=>{window.__mock={data:{faena:{'2026-01-01':{desde:'2026-01-01'}},produccion:{'op-2026-12-01':{fecha:'2026-12-01',cortes:[]}},privado:{},config:{general:{}},pedidos:{}},user:{email:'yo@x.com'},editores:['yo@x.com'],ia:()=>({pedidos:[],planilla:[]})}});
await p.goto('http://127.0.0.1:8765/index.html#pedidos');await p.waitForTimeout(1500);
const t=p.locator('#pegar-txt'),bx=await t.boundingBox();const h0=bx.height;
await p.mouse.move(bx.x+bx.width-3,bx.y+bx.height-3);await p.mouse.down();await p.mouse.move(bx.x+bx.width-3,bx.y+bx.height+150,{steps:8});await p.mouse.up();await p.waitForTimeout(100);
const h1=(await t.boundingBox()).height;
await p.fill('#pegar-txt','CLEEN\n4 cajas pecho');await p.waitForTimeout(100);const h2=(await t.boundingBox()).height;
await p.click('[data-act="q-pegar-borrar"]');await p.waitForTimeout(200);const h3=(await p.locator('#pegar-txt').boundingBox()).height;
await p.reload();await p.waitForTimeout(1500);const h4=(await p.locator('#pegar-txt').boundingBox()).height;
console.log('alto: al abrir',h0,'· tirado',h1,'· al escribir',h2,'· después de Borrar',h3,'· al recargar',h4);
const ok=h1>h0+100&&Math.abs(h2-h1)<3&&Math.abs(h3-h1)<3&&Math.abs(h4-h1)<3&&!errs.length;console.log(ok?'OK':'MAL',errs);await b.close();})();
