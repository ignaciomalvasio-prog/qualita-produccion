/* Tropas · pestaña de /ddjj (pedido de Sabi 30/10): tropas que ingresaron en el mes, una por renglón.
   N° de tropa, ingreso, productor, granja, cabezas recibidas, muertos, kg vivos, peso promedio vivo (sin jaula ni faenadas: Sabi 04/11)
   y el porcentaje de animales del romaneo en cada rango de peso (rangos editables, se guardan en ddjj-equiv → tropasRangos).
   Datos: renglones TP / FD / FR de c3sis/dj-AAAA-MM (dj_sync.ps1, Get-Tropas). Muertos: sistema + playa de emergencia (A1) + a mano. */
const RANGOS_DEF = [80, 110];   // menos de 80, de 80 a 110 y más de 110 kg (Sabi 04/11)
const rangosT = () => ((S.eq && S.eq.tropasRangos2) || RANGOS_DEF).slice().sort((a, b) => a - b);
function nombresRangos(L) {
  const n = ['menos de ' + L[0]];
  for (let i = 1; i < L.length; i++) n.push(L[i - 1] + ' a ' + L[i]);
  n.push('más de ' + L[L.length - 1]);
  return n.map(x => x + ' kg');
}
/* cantidad de animales en cada rango: menos de L0, de L0 a L1 (los dos incluidos), …, más de Ln */
function enRangos(hist, L) {
  const c = new Array(L.length + 1).fill(0);
  for (const [kg, n] of hist || []) {
    let i;
    if (kg < L[0]) i = 0;
    else { i = L.findIndex(x => kg <= x); i = i < 0 ? L.length : Math.max(i, 1); }
    c[i] += n;
  }
  return c;
}
/* las tropas más recientes primero (Sabi 06/11) */
function filasTropas() {
  const sis = S.sis || {}, mu = typeof muertosPorTropa === 'function' ? muertosPorTropa() : {}, L = rangosT();
  return (sis.tp || []).slice().sort((a, b) => b.fecha.localeCompare(a.fecha) || String(b.tropa).localeCompare(String(a.tropa))).map(t => {
    const fd = (sis.fd || {})[t.tropa] || {}, dias = Object.keys(fd).sort(), fae = dias.reduce((a, d) => a + fd[d], 0);
    const r = enRangos((sis.fr || {})[t.tropa], L), tot = r.reduce((a, x) => a + x, 0);
    return Object.assign({}, t, { fae, dias: dias.map(d => [d, fd[d]]), mu: mu[t.tropa] || 0, prom: t.cab && t.kg ? t.kg / t.cab : 0, rangos: r, totR: tot });
  });
}
/* filtros (Sabi 30/12): granja (localidad), productor y búsqueda por tropa; valen para la tabla, los totales y el Excel */
const filtroT = () => (S.tf = S.tf || { prod: '', loc: '', q: '' });
function filasTropasF() {
  const t = filtroT(), q = String(t.q || '').trim().toUpperCase();
  return filasTropas().filter(r => (!t.prod || titulo(r.prod) === t.prod) && (!t.loc || titulo(r.loc) === t.loc) &&
    (!q || String(r.tropa).includes(q) || titulo(r.prod).toUpperCase().includes(q) || titulo(r.loc).toUpperCase().includes(q)));
}
function filtrarT(k, v) {
  filtroT()[k] = v; const el = document.activeElement, id = el && el.id, pos = el && el.selectionStart;
  renderTropas();
  if (id) { const e = $(id); if (e) { e.focus(); if (pos != null && e.setSelectionRange) try { e.setSelectionRange(pos, pos); } catch (x) {} } }
}
function barraFiltrosT(todas) {
  const t = filtroT(), op = (lista, sel) => '<option value="">Todas</option>' + [...new Set(lista)].filter(Boolean).sort((a, b) => a.localeCompare(b)).map(x => '<option' + (x === sel ? ' selected' : '') + '>' + esc(x) + '</option>').join('');
  return '<div class="row" style="gap:10px;flex-wrap:wrap;align-items:end;margin:10px 0">' +
    '<label style="font-size:13px">Granja / localidad<br><select id="tf-loc" onchange="filtrarT(\'loc\',this.value)" style="max-width:220px">' + op(todas.map(r => titulo(r.loc)), t.loc) + '</select></label>' +
    '<label style="font-size:13px">Productor<br><select id="tf-prod" onchange="filtrarT(\'prod\',this.value)" style="max-width:260px">' + op(todas.map(r => titulo(r.prod)), t.prod).replace('>Todas<', '>Todos<') + '</select></label>' +
    '<label style="font-size:13px">Buscar<br><input id="tf-q" placeholder="Tropa o nombre" value="' + esc(t.q || '') + '" oninput="filtrarT(\'q\',this.value)" style="width:160px"></label>' +
    (t.prod || t.loc || t.q ? '<button onclick="S.tf={prod:\'\',loc:\'\',q:\'\'};renderTropas()">✕ Sacar filtros</button>' : '') + '</div>';
}
function renderTropas() {
  const todas = filasTropas(), F = filasTropasF(), filtrado = F.length !== todas.length, L = rangosT(), NR = nombresRangos(L), pct = (n, t) => t ? (n / t * 100).toLocaleString('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' %' : '';
  let h = '<section><div class="dj-top"><div><h2>Tropas · ' + esc(nombreMes(S.mes)) + ' (' + (filtrado ? F.length + ' de ' + todas.length : F.length) + ')</h2><p class="sub" style="margin:0">Tropas que ingresaron en el mes. Muertos: del sistema, de la playa de emergencia (A1) y cargados a mano. ' +
    'Kg vivos: los kilos de la tropa (Consulta de Tropa, "Cab. Kilos")' + (S.sis && S.sis.tk ? ' <span class="muted" style="font-size:12px">(columna ' + esc(S.sis.tk) + ')</span>' : '') + '. Rangos de peso: animales faenados de la tropa según el peso del romaneo (cantidad · porcentaje).' + (soloVer() ? '' : ' <a href="#" onclick="cambiarRangos();return false">Cambiar rangos</a>') + '</p></div>' +
    (F.length ? '<div class="row"><button onclick="excelTropas()">⬇ Bajar Excel</button></div>' : '') + '</div>' + (todas.length ? barraFiltrosT(todas) : '');
  if (!F.length && todas.length) { $('main').innerHTML = h + '<div class="alerta warn">Ninguna tropa coincide con el filtro.</div></section>'; return; }
  if (!F.length) {
    h += '<div class="alerta warn">' + ((S.sis && S.sis.tk != null) ? 'No ingresaron tropas en ' + esc(nombreMes(S.mes)) + '.' : 'Todavía no llegaron los datos de las tropas: se suben con el programa de la PC (se actualiza solo dentro de la hora). Después tocá "Traer datos nuevos".') + '</div></section>';
    $('main').innerHTML = h; return;
  }
  const T = k => F.reduce((a, r) => a + (Number(r[k]) || 0), 0), TR = NR.map((_, i) => F.reduce((a, r) => a + r.rangos[i], 0)), TT = TR.reduce((a, x) => a + x, 0);
  h += '<div class="tw" style="max-height:640px"><table class="planilla dj-rm dj-tropas"><thead><tr><th>Tropa</th><th>Ingreso</th><th>Productor</th><th>Granja</th><th class="num">Cabezas</th><th class="num">Muertos</th><th class="num">Kg vivos</th><th class="num">Prom. vivo</th>' +
    NR.map(n => '<th class="num">' + esc(n) + '</th>').join('') + '</tr></thead><tbody>';
  for (const r of F) {
    h += '<tr><td><b>' + esc(r.tropa) + '</b></td><td>' + ddmm(r.fecha) + '</td><td>' + esc(titulo(r.prod)) + '</td><td>' + esc(titulo(r.loc)) + '</td><td class="num">' + fmt0(r.cab) + '</td>' +
      '<td class="num">' + (r.mu ? fmt0(r.mu) : '') + '</td><td class="num">' + (r.kg ? fmt0(r.kg) : '') + '</td><td class="num">' + (r.prom ? fmt0(Math.round(r.prom)) : '') + '</td>' +
      r.rangos.map(n => '<td class="num">' + (r.totR ? '<b>' + fmt0(n) + '</b> <span class="muted">· ' + pct(n, r.totR) + '</span>' : '') + '</td>').join('') + '</tr>';
  }
  h += '<tr class="tot"><td colspan="4">' + (filtrado ? 'Total filtrado' : 'Total del mes') + '</td><td class="num">' + fmt0(T('cab')) + '</td><td class="num">' + fmt0(T('mu')) + '</td><td class="num">' + fmt0(T('kg')) + '</td><td class="num">' + (T('cab') && T('kg') ? fmt0(Math.round(T('kg') / T('cab'))) : '') + '</td>' +
    TR.map(n => '<td class="num">' + (TT ? fmt0(n) + ' · ' + pct(n, TT) : '') + '</td>').join('') + '</tr></tbody></table></div></section>';
  $('main').innerHTML = h;
}
function cambiarRangos() {
  pedir('Rangos de peso del romaneo (kg)', rangosT().join(', '), 'Los límites separados por coma. Ej.: 80, 110 → menos de 80, de 80 a 110 y más de 110 kg.', v => {
    const L = [...new Set(String(v || '').split(/[,;\s]+/).map(x => Number(x.replace(',', '.'))).filter(x => x > 0))].sort((a, b) => a - b);
    if (!L.length) { toast('Poné al menos un límite.', true); return; }
    cambiarEq(d => { d.tropasRangos2 = L; }, 'Tropas: rangos de peso ' + L.join(', '));
  }, 'txt');
}
function excelTropas() {
  if (!window.XLSX) { toast('No se pudo cargar el Excel. Revisá internet.', true); return; }
  const F = filasTropasF(), NR = nombresRangos(rangosT());
  const filas = [['Tropa', 'Ingreso', 'Productor', 'Granja', 'Cabezas', 'Muertos', 'Kg vivos', 'Peso prom. vivo'].concat(...NR.map(n => ['Animales ' + n, '% ' + n]))];
  for (const r of F) filas.push([/^\d+$/.test(r.tropa) ? Number(r.tropa) : r.tropa, fechaDe(r.fecha), titulo(r.prod), titulo(r.loc), r.cab, r.mu || '', r.kg || '', r.prom ? Math.round(r.prom) : '']
    .concat(...r.rangos.map(n => r.totR ? [n, Math.round(n / r.totR * 1000) / 1000] : ['', ''])));
  const ws = XLSX.utils.aoa_to_sheet(filas, { cellDates: true }), wb = XLSX.utils.book_new();
  ws['!cols'] = [{ wch: 10 }, { wch: 11 }, { wch: 28 }, { wch: 18 }, { wch: 9 }, { wch: 8 }, { wch: 10 }, { wch: 12 }].concat(...NR.map(() => [{ wch: 12 }, { wch: 10 }]));
  XLSX.utils.book_append_sheet(wb, ws, 'TROPAS');
  guardarXlsx(wb, 'Tropas ' + S.mes + '.xlsx');
}
