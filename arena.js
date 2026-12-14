// Cliques do visual novo: "Meu time", menu, abas do time e "Há 2 horas". Sem rastreio: a escolha do time fica só no aparelho da pessoa.
(function () {
  var $ = function (i) { return document.getElementById(i); }, K = 'arena_time', esq = $('esq'), meu = null;
  try { meu = localStorage.getItem(K); } catch (e) {}
  if (!/^[a-z]+$/.test(meu || '')) meu = null;
  function abre() { if (esq.showModal) esq.showModal(); else location.href = '/times/'; }
  if ($('mt')) $('mt').onclick = function () { if (meu && location.pathname.indexOf('/blog/time/' + meu + '/') !== 0) location.href = '/blog/time/' + meu + '/'; else abre(); };
  if ($('trocar')) $('trocar').onclick = abre;
  if (esq) esq.addEventListener('click', function (e) {
    if (e.target === esq) return esq.close();
    var a = e.target.closest('a[data-t]'); if (a) try { localStorage.setItem(K, a.dataset.t); } catch (x) {}
  });
  // menu fecha ao tocar fora ou com Esc
  var m = document.querySelector('.tp details');
  if (m) { document.addEventListener('click', function (e) { if (m.open && !m.contains(e.target)) m.open = false; }); document.addEventListener('keydown', function (e) { if (e.key === 'Escape') m.open = false; }); }
  // abas da página do time
  if ($('s-jogos')) { var aba = function () { var j = location.hash === '#jogos'; $('s-jogos').hidden = !j; $('s-ultimas').hidden = j; document.querySelectorAll('.ab a').forEach(function (a, i) { var on = (i === 1) === j; a.className = on ? 'on' : ''; if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); }; addEventListener('hashchange', aba); aba(); }
  // faixas de jogos e de filtros no computador: arrastar com o mouse, setas e roda. O toque do celular continua o do navegador.
  document.querySelectorAll('.jgs').forEach(function (cx) {
    var f = cx.firstElementChild, jg = f.className === 'jg', ant = cx.querySelector('.ant'), prox = cx.querySelector('.prox'), x0 = null, s0 = 0, puxou = false, rolou = 0;
    var fim = function () { return f.scrollWidth - f.clientWidth; }, suave = matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
    var setas = function () { var a = document.activeElement, e = f.scrollLeft < 4, d = f.scrollLeft > fim() - 4; ant.hidden = e; prox.hidden = d; f.classList.toggle('corre', fim() > 4); if (a === ant && e && !d) prox.focus(); if (a === prox && d && !e) ant.focus(); };
    var anda = function (s) { f.scrollBy({ left: s * (jg ? Math.max(174, Math.floor((f.clientWidth - 100) / 174) * 174) : f.clientWidth * .7), behavior: suave }); };
    ant.onclick = function () { anda(-1); }; prox.onclick = function () { anda(1); };
    f.addEventListener('scroll', setas, { passive: true }); addEventListener('resize', setas); addEventListener('load', setas); setas();
    f.addEventListener('dragstart', function (e) { e.preventDefault(); });
    f.addEventListener('pointerdown', function (e) { puxou = false; if (e.pointerType !== 'mouse' || e.button) return; x0 = e.clientX; s0 = f.scrollLeft; });
    f.addEventListener('pointermove', function (e) {
      if (x0 === null) return; if (!(e.buttons & 1)) return solta();
      var d = e.clientX - x0; if (!puxou && Math.abs(d) < 6) return;
      if (!puxou) { puxou = true; f.classList.add('puxa'); try { f.setPointerCapture(e.pointerId); } catch (x) {} }
      f.scrollLeft = s0 - d;
    });
    var solta = function () { x0 = null; f.classList.remove('puxa'); };
    addEventListener('pointerup', solta); addEventListener('pointercancel', solta);
    f.addEventListener('click', function (e) { if (puxou && e.detail) { e.preventDefault(); e.stopPropagation(); } puxou = false; }, true); // arrastou: não abre o card
    // roda do mouse anda de lado; trackpad de lado já funciona sozinho. Na ponta, ou se a página já vinha rolando, deixa a página rolar.
    addEventListener('scroll', function () { rolou = Date.now(); }, { passive: true });
    f.addEventListener('wheel', function (e) {
      if (e.ctrlKey || e.shiftKey || e.deltaX || Date.now() - rolou < 250) return; var d = e.deltaMode ? e.deltaY * 40 : e.deltaY; if (Math.abs(d) < 40) return;
      if (d < 0 ? f.scrollLeft < 2 : f.scrollLeft > fim() - 2) return; e.preventDefault(); f.scrollLeft += d;
    }, { passive: false });
  });
  document.querySelectorAll('time[data-q]').forEach(function (t) { var n = (Date.now() - Date.parse(t.dateTime)) / 6e4, h = Math.floor(n / 60); if (n < 0) return; t.textContent = n < 60 ? 'Há ' + Math.max(1, Math.round(n)) + ' min' : h < 24 ? 'Há ' + h + (h > 1 ? ' horas' : ' hora') : t.textContent; });
  // jogo que já começou e ainda não tem resultado: diz só o que sabemos
  document.querySelectorAll('[data-h]').forEach(function (s) { if (Date.now() > Date.parse(s.dataset.h)) s.textContent = 'Começou às ' + s.textContent.split(', ').pop(); });
})();
