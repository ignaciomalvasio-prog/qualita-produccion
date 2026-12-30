// DDJJ Rendering › Anexo I SENASA: ingreso de materia prima del mes agrupado como SIGICA, propio y Don Pedro aparte (Sabi 09/12).
const {chromium}=require('playwright');
const TXT=['OK|2026-12-09 07:00',
'ME|2026-11-25|6|810|HARINA DE CARNE Y HUESO PORCINA|2|2400',
'MI|2026-11-25|6|417|CUERO "CH"|38|709.5','MI|2026-11-25|6|420|HUESO|4|2144','MI|2026-11-25|6|425|HUESO CABEZA|2|1038','MI|2026-11-25|6|430|DESPOJO DE DESPOSTADA|8|2685',
'MI|2026-11-25|6|434|HUESO|1|1493.2','MI|2026-11-25|6|440|DESPOJO DE FAENA|1|8757','MI|2026-11-25|6|443|DESPOJO|1|1283.8','MI|2026-11-25|6|472|GRASA EN RAMA|4|1000','MI|2026-11-25|6|473|GRASA EN RAMA|1|120.8',
'ME|2026-11-26|6|811|SEBO PORCINO|1|27460','MI|2026-11-26|6|705|CABEZA|1|902.23','MI|2026-11-26|6|440|DESPOJO DE FAENA|1|1000'].join('\n');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(c,m)=>{console.log((c?'OK  ':'MAL ')+m);if(!c)mal++;};
for(const w of [1300,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.clock.install({time:new Date('2026-11-28T09:00:00-03:00')});
 await p.addInitScript(m=>{window.__mock=m},{user:{email:'s@x.com',displayName:'Sabi',emailVerified:true},rol:'ddjj',sis:{'dj-2026-11':TXT},docs:{}});
 await p.goto('http://127.0.0.1:8765/ddjj.html');await p.clock.runFor(1500);await p.click('#nav a[data-t="rd"]');await p.waitForTimeout(400);
 await p.click('text=Anexo I SENASA');await p.waitForTimeout(300);
 const t=(await p.textContent('main')).replace(/\s+/g,' ');
 const sec=t.split('Don Pedro (de terceros)');if(w===1300)console.log(sec[0].slice(-700));
 ok(/Sebos y otros desechos blandos de matanza ?1000\.0/.test(sec[0])&&/Huesos y otros desechos duros de matanza ?1940\.2/.test(sec[0])&&/Otros desechos de matanza ?9757\.0/.test(sec[0])&&/Huesos de despostada ?2144\.0/.test(sec[0])&&/Sebos de despostada ?3394\.5/.test(sec[0]),w+' propio agrupado');
ok(/Producción del mes.*HARINA DE CARNE Y HUESO PORCINA ?2[.,]?400,00.*SEBO PORCINO ?27[.,]?460,00/.test(t),w+' producción del mes en pantalla');
 ok(/Sebos y otros desechos blandos de matanza ?120\.8/.test(sec[1])&&/Huesos de despostada ?1493\.2/.test(sec[1])&&/Sebos de despostada ?1283\.8/.test(sec[1])&&!/Sin fila asignada/.test(t),w+' Don Pedro aparte, DESPOJO en sebos de despostada');
 if(w===1300){const hh=await p.evaluate(()=>{const d=document.createElement('div');d.innerHTML=hojaAnexoRd();document.body.appendChild(d);const H=d.querySelector('.hoja'),f=d.querySelector('.h3-firma');const r={tablas:d.querySelectorAll('.h3-tab').length,filas:d.querySelectorAll('tr.fi').length,abajo:Math.round(f.getBoundingClientRect().bottom-H.getBoundingClientRect().top),alto:H.clientHeight,txt:H.textContent};d.remove();return r;});
   ok(/Producción del mes/i.test(hh.txt)&&/2[.,]?400,00/.test(hh.txt)&&/27[.,]?460,00/.test(hh.txt)&&hh.tablas===2&&hh.filas===14&&hh.abajo<=hh.alto-40&&/9757\.0/.test(hh.txt)&&/1283\.8/.test(hh.txt),'hoja impresa del anexo entra en una hoja '+hh.abajo+'/'+hh.alto);
   await p.evaluate(()=>{window.print=()=>{window.__imp=1;};});await p.click('button:has-text("Imprimir")');ok(await p.evaluate(()=>window.__imp===1&&/ANEXO I/.test(document.getElementById('impresion').textContent)),'botón Imprimir');}
 await p.click('.dj-dia >> nth=1');await p.waitForTimeout(300);ok(/Rendering ·/.test(await p.textContent('main')),w+' vuelve a un día');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0,w+' sin desborde');ok(!errs.length,w+' errores: '+(errs.join('|')||'ninguno'));await p.close();}
await b.close();console.log(mal?'FALLARON '+mal:'todo bien');process.exit(mal?1:0);})();
