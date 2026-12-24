// Solapa privada "Introducción $": solo la cuenta de Renzo; precio x kg y kg, el total sale solo y se guarda.
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();
for(const [w,cam] of [[1366,true],[400,true],[1366,false]]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.clock.install({time:new Date('2026-12-03T15:00:00-03:00')});
await p.addInitScript(c=>{window.__mock={data:{faena:{},privado:{},config:{general:{feriados:[]}},pedidos:{},produccion:{}},user:{email:'yo@x.com'},editores:['yo@x.com'],camara:c?['yo@x.com']:[]}},cam);
await p.goto('http://127.0.0.1:8765/index.html');await p.clock.runFor(1500);await p.waitForTimeout(300);
const vis=await p.evaluate(()=>!document.getElementById('tab-priv-w').hidden);console.log(w,'cam',cam,'solapa visible:',vis);
if(!vis){await p.close();continue;}
await p.click('#tab-priv');await p.click('#priv-menu [data-tab=intro]');await p.waitForTimeout(300);
console.log(w,'antes:',await p.evaluate(()=>[...document.querySelectorAll('.intro-sum')].map(x=>x.innerText).join(' / ')+' · gen '+document.getElementById('intro-gen').innerText));
await p.fill('[data-intro="1,0,kg"]','1000');await p.fill('[data-intro="1,1,kg"]','2.500');await p.fill('[data-intro="0,0,precio"]','75');
await p.clock.runFor(1500);await p.waitForTimeout(200);
console.log(w,'despues:',await p.evaluate(()=>[...document.querySelectorAll('.intro-sum')].map(x=>x.innerText).join(' / ')+' · gen '+document.getElementById('intro-gen').innerText));
console.log(w,'guardado:',await p.evaluate(()=>JSON.stringify(window.__mock.data.privado.intro&&window.__mock.data.privado.intro.tablas.map(t=>t.filas.map(f=>f.precio+'x'+f.kg)))));
await p.fill('#ic-tot','3.540');await p.fill('#ic-emb','1240');console.log(w,'calc cortes:',await p.innerText('#ic-cor'));
await p.click('[data-act=ic-pasar][data-t="1"]');await p.waitForTimeout(200);console.log(w,'mendoza:',await p.evaluate(()=>JSON.stringify(window.__mock.data.privado.intro.tablas[1].filas.map(f=>f.kg))));
await p.fill('#ic-libre','1250 + 340 - 80 * 2');console.log(w,'libre:',await p.innerText('#ic-res'));
await p.screenshot({path:'/home/claude/sp/intro'+w+'.png'});
console.log(w,'desborde:',await p.evaluate(()=>document.documentElement.scrollWidth),'errores:',errs);await p.close();}
await b.close();})();
