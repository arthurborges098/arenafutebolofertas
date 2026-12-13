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
  document.querySelectorAll('time[data-q]').forEach(function (t) { var n = (Date.now() - Date.parse(t.dateTime)) / 6e4, h = Math.floor(n / 60); if (n < 0) return; t.textContent = n < 60 ? 'Há ' + Math.max(1, Math.round(n)) + ' min' : h < 24 ? 'Há ' + h + (h > 1 ? ' horas' : ' hora') : t.textContent; });
  // jogo que já começou e ainda não tem resultado: diz só o que sabemos
  document.querySelectorAll('[data-h]').forEach(function (s) { if (Date.now() > Date.parse(s.dataset.h)) s.textContent = 'Começou às ' + s.textContent.split(', ').pop(); });
})();
