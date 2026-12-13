// Aviso de cookies + Google Tag Manager (só carrega depois do "Aceitar") + evento do botão do canal.
(function () {
  var GTM = 'GTM-PQZVSFK6', TTQ = 'DC7MVNBC77U703IH290G', CLARITY = 'zmj45lc5ho', CHAVE = 'arena_cookies';
  window.dataLayer = window.dataLayer || [];

  function carregarGTM() {
    if (window.__gtm) return; window.__gtm = 1;
    pixelTikTok();
    clarity();
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
    document.head.appendChild(s);
    anuncios();
  }

  // Google AdSense: só com espaço de anúncio na página e só depois do "Aceitar"
  function anuncios() {
    var l = document.querySelectorAll('ins.adsbygoogle'); if (!l.length) return;
    var s = document.createElement('script'); s.async = true; s.crossOrigin = 'anonymous';
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + l[0].getAttribute('data-ad-client');
    document.head.appendChild(s); document.documentElement.className += ' com-anuncio';
    for (var i = 0; i < l.length; i++) (window.adsbygoogle = window.adsbygoogle || []).push({});
  }

  // Pixel do TikTok (código oficial do Gerenciador de Eventos)
  function pixelTikTok() {
    !function (w, d, t) {
      w.TiktokAnalyticsObject=t;var ttq=w[t]=w[t]||[];ttq.methods=["page","track","identify","instances","debug","on","off","once","ready","alias","group","enableCookie","disableCookie","holdConsent","revokeConsent","grantConsent"],ttq.setAndDefer=function(t,e){t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}};for(var i=0;i<ttq.methods.length;i++)ttq.setAndDefer(ttq,ttq.methods[i]);ttq.instance=function(t){for(var e=ttq._i[t]||[],n=0;n<ttq.methods.length;n++)ttq.setAndDefer(e,ttq.methods[n]);return e},ttq.load=function(e,n){var r="https://analytics.tiktok.com/i18n/pixel/events.js",o=n&&n.partner;ttq._i=ttq._i||{},ttq._i[e]=[],ttq._i[e]._u=r,ttq._t=ttq._t||{},ttq._t[e]=+new Date,ttq._o=ttq._o||{},ttq._o[e]=n||{};n=document.createElement("script");n.type="text/javascript",n.async=!0,n.src=r+"?sdkid="+e+"&lib="+t;e=document.getElementsByTagName("script")[0];e.parentNode.insertBefore(n,e)};
      ttq.load(TTQ); ttq.page();
    }(window, document, 'ttq');
  }

  // Microsoft Clarity (mapa de calor e gravação de sessão)
  function clarity() {
    (function (c, l, a, r, i, t, y) {
      c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
      t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
      y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
    })(window, document, 'clarity', 'script', CLARITY);
  }

  // clique em qualquer link do Telegram = conversão "clique_canal"
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="t.me/"]');
    if (!a) return;
    window.dataLayer.push({ event: 'clique_canal', pagina: location.pathname, posicao: a.getAttribute('data-pos') || '' });
    if (window.ttq) window.ttq.track('ClickButton', { content_name: 'entrar_canal_telegram' });
    if (window.clarity) { window.clarity('event', 'clique_canal'); if (a.getAttribute('data-pos')) window.clarity('set', 'posicao_canal', a.getAttribute('data-pos')); }
  });
  // clique num card da vitrine (link de afiliado) = conversão "clique_oferta" (03/12/2026)
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a.v-card, a.msg');
    if (!a) return;
    window.dataLayer.push({ event: 'clique_oferta', pagina: location.pathname, loja: (a.querySelector('.v-loja') || {}).textContent || '' });
    if (window.ttq) window.ttq.track('ClickButton', { content_name: 'ver_oferta' });
    if (window.clarity) window.clarity('event', 'clique_oferta');
  });

  var escolha = null;
  try { escolha = localStorage.getItem(CHAVE); } catch (e) {}

  // "Preferências de cookies" (rodapé e política de privacidade): mostra o aviso de novo
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-cookies]'); if (!a) return;
    e.preventDefault(); aviso();
  });
  if (escolha === 'sim') return carregarGTM();
  if (escolha === 'nao') return;

  function aviso() {
    if (document.getElementById('aviso-cookies')) return;
    var d = document.createElement('div'); d.id = 'aviso-cookies';
    d.setAttribute('style', 'position:fixed;left:10px;right:10px;bottom:' + ((document.querySelector('.rd') || {}).offsetHeight ? 92 : 10) + 'px;z-index:99;max-width:520px;margin:0 auto;' +
      'background:#111;color:#fff;border:1px solid #ffd54a55;border-radius:12px;padding:12px 14px;font:14px/1.4 system-ui,Arial,sans-serif;' +
      'box-shadow:0 8px 24px #000a;display:flex;gap:10px;align-items:center;flex-wrap:wrap');
    d.innerHTML = '<span style="flex:1;min-width:200px">Usamos cookies para medir visitas e melhorar os anúncios. ' +
      '<a href="/privacidade/" style="color:#ffd54a">Saiba mais</a></span>' +
      '<button data-r="nao" style="background:none;color:#fff;border:1px solid #fff6;border-radius:8px;padding:8px 12px;cursor:pointer">Recusar</button>' +
      '<button data-r="sim" style="background:#ffd54a;color:#111;border:0;border-radius:8px;padding:8px 14px;font-weight:800;cursor:pointer">Aceitar</button>';
    d.addEventListener('click', function (e) {
      var r = e.target.getAttribute && e.target.getAttribute('data-r');
      if (!r) return;
      try { localStorage.setItem(CHAVE, r); } catch (x) {}
      d.remove();
      if (r === 'sim') carregarGTM(); else if (window.__gtm) location.reload(); // mudou para Recusar: recarrega sem os rastreadores
    });
    document.body.appendChild(d);
  }
  if (document.body) aviso(); else document.addEventListener('DOMContentLoaded', aviso);
})();
