// Central de tabelas: temporada, casa/fora, ano do histórico e "meu time". A escolha fica só no aparelho.
(function () {
  var all = function (s, e) { return Array.prototype.slice.call((e || document).querySelectorAll(s)); };
  var um = function (s, e) { return (e || document).querySelector(s); };
  var guarda = function (k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } };
  var secoes = all('.temp'), lados = um('.lados'), lado = 'g';
  var visivel = function () { return secoes.filter(function (s) { return !s.hidden; })[0]; };
  // casa e fora: troca os números e reordena por pontos, vitórias, saldo e gols
  function aplica() {
    var s = visivel(); if (!s) return;
    all('.tbl[data-tem-lado="1"]', s).forEach(function (t) {
      var corpo = um('tbody', t), linhas = all('tr', corpo);
      if (!t.orig) t.orig = linhas.map(function (tr) { return { tr: tr, html: tr.innerHTML }; });
      t.orig.forEach(function (o) { o.tr.innerHTML = o.html; corpo.appendChild(o.tr); });
      if (lado === 'g') return;
      var l = t.orig.map(function (o) { var d = o.tr.getAttribute('data-' + lado); return { tr: o.tr, n: (d || '0,0,0,0,0,0,0').split(',').map(Number), sem: !d }; });
      l.sort(function (a, b) { return b.n[0] - a.n[0] || b.n[2] - a.n[2] || (b.n[5] - b.n[6]) - (a.n[5] - a.n[6]) || b.n[5] - a.n[5]; });
      l.forEach(function (x, i) {
        var c = x.tr.children, n = x.n, v = [n[0], n[1], n[2], n[3], n[4], n[5], n[6], (n[5] - n[6] > 0 ? '+' : '') + (n[5] - n[6])];
        c[0].textContent = i + 1; c[0].className = 'p';
        v.forEach(function (y, k) { c[k + 2].textContent = x.sem ? '–' : y; });
                corpo.appendChild(x.tr);
      });
    });
    all('.tbl td.u, .tbl th:nth-child(11)', s).forEach(function (e) { if (!e.closest('.rod')) e.hidden = lado !== 'g'; });
    var tem = !!um('.tbl[data-tem-lado="1"]', s);
    if (lados) lados.hidden = !tem;
  }
  all('[data-lado]').forEach(function (b) { b.onclick = function () { lado = b.getAttribute('data-lado'); all('[data-lado]').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); aplica(); }; });
  function temporada(ano) {
    secoes.forEach(function (s) { s.hidden = s.getAttribute('data-ano') !== String(ano); });
    all('[data-temp]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-temp') === String(ano)); });
    var h = um('[data-h1ano]'); if (h) h.textContent = ano;
    aplica(); opcoes();
  }
  all('[data-temp]').forEach(function (b) { b.onclick = function () { temporada(b.getAttribute('data-temp')); history.replaceState(null, '', '#t' + b.getAttribute('data-temp')); }; });
  // histórico: escolha do ano
  var sel = um('[data-anos]');
  if (sel) {
    sel.onchange = function () { temporada(sel.value); history.replaceState(null, '', '#a' + sel.value); };
    all('[data-ir]').forEach(function (a) { a.onclick = function (e) { e.preventDefault(); sel.value = a.getAttribute('data-ir'); sel.onchange(); sel.scrollIntoView({ block: 'start' }); }; });
  }
  // meu time: o do site (arena_time) ou o escolhido aqui
  var caixa = um('.meut'), lista = caixa && um('select', caixa);
  function marca() {
    var meu = guarda('arena_tab_time'), id = guarda('arena_time');
    if (meu && !um('.central [data-t="' + meu + '"]')) meu = null; // guardado de outro campeonato: vale o do site
    all('.central [data-t]').forEach(function (e) { e.classList.toggle('meu', meu === null || meu === undefined ? !!id && e.getAttribute('data-id') === id : e.getAttribute('data-t') === meu); });
    return meu === null || meu === undefined ? (um('.temp:not([hidden]) [data-id="' + id + '"]') || { getAttribute: function () { return ''; } }).getAttribute('data-t') : meu;
  }
  function opcoes() {
    if (!caixa) return;
    var s = visivel(), vistos = {}, times = [];
    all('[data-t]', s || document).forEach(function (e) { var k = e.getAttribute('data-t'); if (vistos[k]) return; vistos[k] = 1; var n = um('.nm', e) || um('b', e); times.push([k, (n ? n.textContent : k).replace('*', '')]); });
    caixa.hidden = !times.length; if (!times.length) return;
    times.sort(function (a, b) { return a[1].localeCompare(b[1], 'pt-BR'); });
    lista.textContent = '';
    [['', 'Nenhum']].concat(times).forEach(function (t) { var o = document.createElement('option'); o.value = t[0]; o.textContent = t[1]; lista.appendChild(o); });
    lista.value = marca() || '';
    if (lista.selectedIndex < 0) lista.value = ''; // o time guardado não joga este campeonato
  }
  if (lista) lista.onchange = function () { guarda('arena_tab_time', lista.value); marca(); };
  var h = location.hash.match(/^#([ta])(\d{4})$/);
  if (h && um('.temp[data-ano="' + h[2] + '"]')) { if (sel) sel.value = h[2]; temporada(h[2]); } else { aplica(); opcoes(); }
})();
