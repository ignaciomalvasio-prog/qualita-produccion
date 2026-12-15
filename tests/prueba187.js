// Clientes → Direcciones: "📥 Cargar desde Excel" une las filas con los clientes de los pedidos (cuenta, sucursal, nombre),
// muestra la revisión y guarda en privado/direcciones solo lo vacío. (Excel falso: se simula la librería XLSX.)
const {chromium}=require('playwright');const F='2026-12-11';
const mk=(c,cta)=>({cliente:c,entrega:F,medias:1,peso:'',nota:'',frio:'',origen:'manual',kg:'',camion:'',cuenta:cta||'',cortes:[]});
const ped={a:mk('SCIAN ASOCIADOS','21645'),b:mk('CRUDI','21305'),c:mk('LA GANADERA TRIANGULO','21493'),d:mk('HERNANDEZ'),e:mk('GRION'),f:mk('NADIE CONOCIDO'),g:mk('VISINTINI','21483')};
const aoa=[['N° de Cuenta','Denominación','Dirección de Entrega','Localidad'],['21645','Scian & Asociados S.R.L','PATAGONES 961','Buenos Aires'],['21305','Crudi Marcos Antonio','SPILIMBERGO 4230','Ciudad de Córdoba Norte'],['21493-0','Carnes la Ganadera (Central)','AV DEL LIBERTADOR 1098','Alta Gracia'],['21493-1','Carnes la Ganadera (Triangulo)','San Juan Bosco 386','Alta Gracia'],['21483','Visintini Emiliano','Q Exp','Colonia Caroya'],['21582','Hernandez Agustin Nicolas','AV. RANCAGUA 3860','Ciudad de Córdoba Norte'],['20001','Familia Grion S.R.L','CANCIANI SUR','Colonia Caroya'],['20011','Argencarnes S.R.L','Colonia Tirolesa','Colonia Tirolesa']];
(async()=>{const b=await chromium.launch();const errs=[];const p=await b.newPage({viewport:{width:400,height:900}});p.on('pageerror',e=>errs.push(e.message));
 await p.clock.install({time:new Date('2026-12-11T10:00:00-03:00')});
 await p.addInitScript(([d,aoa])=>{window.__mock={data:{faena:{},privado:{direcciones:{'CRUDI':{cli:'CRUDI',calle:'LA QUE PUSE YO'}}},config:{general:{feriados:[]}},pedidos:d,produccion:{}},user:{email:'yo@x.com'},editores:['yo@x.com']};
   window.XLSX={read:()=>({SheetNames:['Hoja1'],Sheets:{Hoja1:{}}}),utils:{sheet_to_json:()=>aoa}};},[ped,aoa]);
 await p.goto('http://127.0.0.1:8765/index.html#clientes');await p.clock.runFor(2000);await p.waitForTimeout(300);
 await p.setInputFiles('#dir-archivo',{name:'d.xlsx',mimeType:'application/octet-stream',buffer:Buffer.from('x')});await p.waitForTimeout(500);
 const rev=await p.evaluate(()=>document.querySelector('.dir-imp')&&document.querySelector('.dir-imp').innerText.slice(0,200));console.log(rev);
 await p.evaluate(()=>document.querySelector('[data-act=dir-imp-ok]').click());await p.clock.runFor(1000);await p.waitForTimeout(300);
 const d=await p.evaluate(()=>window.__mock.data.privado.direcciones);
 const v=k=>d[k]?d[k].calle+' | '+d[k].zona:'-';
 const r={scian:v('SCIAN ASOCIADOS'),crudi:v('CRUDI'),gan:v('LA GANADERA TRIANGULO'),her:v('HERNANDEZ'),grion:v('GRION'),vis:v('VISINTINI'),arg:v('ARGENCARNES S.R.L'),nadie:v('NADIE CONOCIDO')};
 console.log(JSON.stringify(r,null,1));
 const ok=r.scian==='PATAGONES 961 | Otra provincia'&&r.crudi==='LA QUE PUSE YO | Cba Sur (Vélez Sarsfield / Ruta 36)'&&r.gan==='San Juan Bosco 386 | Alta Gracia / Paravachasca'&&/RANCAGUA/.test(r.her)&&/CANCIANI/.test(r.grion)&&/Retira/.test(r.vis)&&/Colonia Tirolesa/.test(r.arg)&&r.nadie==='-';
 const ancho=await p.evaluate(()=>document.documentElement.scrollWidth);
 console.log(ok?'OK':'MAL','ancho',ancho,errs);await b.close();})();
