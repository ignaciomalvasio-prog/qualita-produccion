// Tropas: filtros por granja (localidad), productor y búsqueda; valen para tabla, totales y Excel (Sabi 30/12).
const {chromium}=require('playwright');
const DJ=['OK|2026-12-30 11:00','TK|TRO_KILOS|TRO_KILOS',
 'TP|261888|2026-12-29|160|18100|AE667IF|5153|LA QUIMERA S.A.|CANDELARIA SUD','TP|261887|2026-12-29|200|24600|NJD593|6001|ESTABLECIMIENTO ALTO GRANDE S.A.|LOS COMETIERRAS',
 'TP|261886|2026-12-28|160|19680|AF672YQ|5153|LA QUIMERA S.A.|EL RODEO'].join('\n');
(async()=>{const b=await chromium.launch();let mal=0;const ok=(c,m)=>{console.log((c?'OK  ':'MAL ')+m);if(!c)mal++;};
for(const w of [1300,400]){const p=await b.newPage({viewport:{width:w,height:900}});const errs=[];p.on('pageerror',e=>errs.push(e.message));
 await p.clock.install({time:new Date('2026-12-30T12:00:00-03:00')});
 await p.addInitScript(m=>{window.__mock=m},{user:{email:'s@x.com',displayName:'S',emailVerified:true},rol:'ddjj',sis:{'dj-2026-12':DJ,'dj-anual':'OK|x'},docs:{}});
 await p.goto('http://127.0.0.1:8765/ddjj.html');await p.clock.runFor(1500);await p.click('#nav a[data-t="tropas"]');await p.waitForTimeout(300);
 const filas=async()=>p.$$eval('.dj-tropas tbody tr:not(.tot)',t=>t.map(r=>r.cells[0].textContent));
 ok((await filas()).length===3,w+' sin filtro: 3');
 await p.selectOption('#tf-loc','Candelaria Sud');await p.waitForTimeout(200);
 ok(JSON.stringify(await filas())==='["261888"]'&&/1 de 3/.test(await p.textContent('h2'))&&/Total filtrado/.test(await p.textContent('.tot')),w+' granja Candelaria Sud');
 await p.click('text=Sacar filtros');await p.selectOption('#tf-prod','La Quimera S.A.');await p.waitForTimeout(200);
 ok((await filas()).length===2,w+' productor La Quimera: 2');
 await p.click('text=Sacar filtros');await p.fill('#tf-q','26188');await p.type('#tf-q','7');await p.waitForTimeout(200);
 ok(JSON.stringify(await filas())==='["261887"]'&&await p.evaluate(()=>document.activeElement.id==='tf-q'),w+' buscar 261887 (sin perder el cursor)');
 ok(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)<=0,w+' sin desborde');ok(!errs.length,w+' errores: '+(errs.join('|')||'ninguno'));await p.close();}
await b.close();console.log(mal?'FALLARON '+mal:'todo bien');process.exit(mal?1:0);})();
