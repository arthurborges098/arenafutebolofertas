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
  // página inicial: o painel do time escolhido sai do <template>; filtro "De graça"; contagem de dias (blog/inicio.cjs)
  var mt = $('meu-time');
  if (mt) {
    var casa = mt.querySelector('.casa'), mostraTime = function (id) { var t = id && mt.querySelector('template[data-de="' + id + '"]'); casa.textContent = ''; mt.classList.toggle('tem', !!t); if (t) { casa.appendChild(t.content.cloneNode(true)); casa.querySelector('.tr').onclick = function () { mostraTime(null); }; } };
    mostraTime(meu);
    mt.addEventListener('click', function (e) { var a = e.target.closest('a[data-time]'); if (!a || !mt.querySelector('template[data-de="' + a.dataset.time + '"]')) return; e.preventDefault(); meu = a.dataset.time; try { localStorage.setItem(K, meu); } catch (x) {} mostraTime(meu); });
    document.querySelectorAll('[data-f]').forEach(function (b, i, l) { b.onclick = function () { document.querySelector('.tvs').classList.toggle('gratis', !!b.dataset.f); l.forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }; });
    var hj = new Date(), h0 = Date.UTC(hj.getFullYear(), hj.getMonth(), hj.getDate()), dias = function (s) { return Math.round((Date.parse(s) - h0) / 864e5); };
    document.querySelectorAll('[data-faltam]').forEach(function (b) { var n = dias(b.dataset.faltam); if (n >= 0) { b.textContent = n; b.nextSibling.textContent = n === 1 ? 'dia' : 'dias'; } });
    var rs = mt.parentNode.querySelector('[data-resumo]'); if (rs && dias(rs.dataset.resumo) < 0) rs.textContent = 'Resumo de ' + rs.textContent.toLowerCase(); // site montado ontem: diz de que dia é
    document.querySelectorAll('[data-hoje]').forEach(function (s) { var n = dias(s.dataset.hoje); if (n === 0) s.textContent = 'hoje'; });
    document.querySelectorAll('[data-ate]').forEach(function (s) { if (Date.now() > Date.parse(s.dataset.ate)) s.remove(); }); // 3 h depois do início some, mesmo sem placar
  }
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
  // tema claro/escuro: a escolha fica só no aparelho (quem aplica ao abrir é o script do <head>, em blog/layout.cjs)
  var raiz = document.documentElement, claro = function () { return raiz.getAttribute('data-tema') === 'claro'; };
  var tweets = function () { if (claro()) document.querySelectorAll('blockquote.twitter-tweet').forEach(function (q) { q.setAttribute('data-theme', 'light'); }); };
  tweets();
  var chave = function () { if ($('tema')) $('tema').setAttribute('aria-checked', claro() ? 'true' : 'false'); };
  chave();
  if ($('tema')) $('tema').onclick = function () {
    var c = !claro(); if (c) raiz.setAttribute('data-tema', 'claro'); else raiz.removeAttribute('data-tema');
    try { localStorage.setItem('arena_tema', c ? 'claro' : 'escuro'); } catch (e) {}
    chave();
  };
  addEventListener('storage', function (e) { if (e.key === 'arena_tema') { if (e.newValue === 'claro') raiz.setAttribute('data-tema', 'claro'); else raiz.removeAttribute('data-tema'); chave(); } });
  document.querySelectorAll('time[data-q]').forEach(function (t) { var n = (Date.now() - Date.parse(t.dateTime)) / 6e4, h = Math.floor(n / 60); if (n < 0) return; t.textContent = n < 60 ? 'Há ' + Math.max(1, Math.round(n)) + ' min' : h < 24 ? 'Há ' + h + (h > 1 ? ' horas' : ' hora') : t.textContent; });
  // jogo que já começou e ainda não tem resultado: diz só o que sabemos
  document.querySelectorAll('[data-h]').forEach(function (s) { if (Date.now() > Date.parse(s.dataset.h)) s.textContent = 'Começou às ' + s.textContent.split(', ').pop(); });
})();

// Canal de ofertas (dono, 22/12/2026): botão do WhatsApp, apito, faixa de rolagem e pop-up de saída. HTML em blog/layout.cjs.
// REGRAS DO DONO: o aviso de "mensagem chegando" (balão, bolinha e som) vem SEMPRE, 1x por visita. Faixa e pop-up de saída: no máximo um deles, e nenhum se o aviso já chegou.
// Os dois nunca ficam um em cima do outro. Quem já tocou num link do canal não recebe nada.
// "Visita" = a aba aberta (sessionStorage): o tempo do apito soma entre as páginas.
(function () {
  var zap = document.querySelector('.zapf'); if (!zap) return;
  var TEMPO_APITO = 25000, ROLAGEM = 0.35; // mensagem depois de 25 s de navegação; faixa depois de rolar 35% da página
  var faixa = document.querySelector('.pf'), saida = document.querySelector('.ps'), bola = zap.querySelector('b'), balao = zap.querySelector('span');
  var mem = {}, le = function (k) { try { return sessionStorage.getItem(k); } catch (e) { return mem[k] || null; } }, grava = function (k, v) { mem[k] = v; try { sessionStorage.setItem(k, v); } catch (e) {} };
  var chegou = Date.now(), inicio = +le('arena_ini') || chegou; grava('arena_ini', String(inicio));
  var estreito = function () { return matchMedia('(max-width:700px)').matches; }, cookies = function () { return !!document.getElementById('aviso-cookies'); };
  var aberto = function () { return !!document.querySelector('dialog[open], .tp details[open]'); };
  var usa = function (tipo) { if (le('arena_aviso')) return false; grava('arena_aviso', tipo); return true; };

  // ---- apito: bolinha "1" + som feito na hora (sem arquivo). O navegador só libera som depois de um clique, toque ou tecla.
  var ctx = null, EV = ['click', 'touchend', 'keydown'];
  var falta = function () { return !le('arena_som') && !le('arena_zap'); };
  var some = 0, mostra = function () { balao.hidden = false; clearTimeout(some); some = setTimeout(function () { balao.hidden = true; }, 15000); };
  var apita = function () {
    if (!ctx || ctx.state !== 'running' || !le('arena_msg') || !falta() || aberto() || (faixa && !faixa.hidden)) return;
    grava('arena_som', '1'); solta(); mostra(); // se o som só foi liberado agora, o balão volta junto
    [[880, 0], [1318, 0.13]].forEach(function (n) {
      var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + n[1];
      o.type = 'sine'; o.frequency.value = n[0];
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.18, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
      o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.24);
    });
  };
  var libera = function (e) {
    if (!falta()) return solta();
    if (e.target.closest && e.target.closest('a[href]')) return; // vai sair da página: o som fica para o próximo toque
    var A = window.AudioContext || window.webkitAudioContext; if (!A) return solta();
    if (!ctx) ctx = new A();
    if (ctx.state === 'running') apita(); else ctx.resume().then(apita, function () {});
  };
  var solta = function () { EV.forEach(function (n) { removeEventListener(n, libera, true); }); };
  if (falta()) EV.forEach(function (n) { addEventListener(n, libera, true); });
  if (le('arena_msg') && !le('arena_zap')) bola.hidden = false;
  var faixaDesde = 0; // a faixa fica pelo menos 15 s; depois sai para a mensagem chegar
  var toca = function () {
    if (le('arena_msg') || le('arena_zap')) return;
    if (document.hidden || aberto() || (cookies() && estreito()) || (faixa && !faixa.hidden && Date.now() - faixaDesde < 15000)) return void setTimeout(toca, 3000);
    if (faixa) fecha();
    grava('arena_msg', '1'); usa('apito'); bola.hidden = false; mostra(); apita();
  };
  if (!le('arena_msg')) setTimeout(toca, Math.max(5000, TEMPO_APITO - (chegou - inicio)));

  // ---- faixa de rolagem (não entra onde já existe a barra fixa de canais, como em /ofertas)
  var fecha = function () { faixa.hidden = true; document.body.classList.remove('com-pf'); };
  if (faixa && !document.querySelector('.zb')) {
    var rola = function () {
      if (le('arena_aviso') || le('arena_zap')) return removeEventListener('scroll', rola);
      var tudo = document.documentElement.scrollHeight - innerHeight;
      if (Date.now() - chegou < 4000 || scrollY < 300 || scrollY < tudo * ROLAGEM || cookies() || aberto()) return;
      removeEventListener('scroll', rola); usa('faixa'); faixaDesde = Date.now(); faixa.hidden = false; document.body.classList.add('com-pf');
    };
    addEventListener('scroll', rola, { passive: true });
    faixa.querySelector('button').onclick = fecha;
  }

  // ---- pop-up de saída: só com mouse (computador), quando o ponteiro sai pelo alto da página
  if (saida && saida.showModal && matchMedia('(hover:hover) and (pointer:fine)').matches) {
    document.addEventListener('mouseout', function (e) {
      if (e.relatedTarget || e.clientY > 0 || Date.now() - chegou < 5000 || le('arena_zap') || aberto() || !usa('saida')) return;
      saida.showModal();
    });
    saida.addEventListener('click', function (e) { if (e.target === saida || e.target.closest('button')) saida.close(); });
  }

  // ---- tocou em qualquer link do canal: some a bolinha e não avisa mais nesta visita
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="whatsapp.com/channel"], .ps a, .pf a'); if (!a) return;
    grava('arena_zap', '1'); bola.hidden = true; balao.hidden = true; if (faixa) fecha(); if (saida && saida.open) saida.close();
    if (a.href.indexOf('whatsapp.com') > 0) { window.dataLayer = window.dataLayer || []; window.dataLayer.push({ event: 'clique_canal_whatsapp', pagina: location.pathname, posicao: a.getAttribute('data-pos') || '' }); }
  });
})();
