// Aviso de cookies + Google Tag Manager (só carrega depois do "Aceitar") + evento do botão do canal.
(function () {
  var GTM = 'GTM-PQZVSFK6', CHAVE = 'arena_cookies';
  window.dataLayer = window.dataLayer || [];

  function carregarGTM() {
    if (window.__gtm) return; window.__gtm = 1;
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script'); s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM;
    document.head.appendChild(s);
  }

  // clique em qualquer link do Telegram = conversão "clique_canal"
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href*="t.me/"]');
    if (a) window.dataLayer.push({ event: 'clique_canal', pagina: location.pathname });
  });

  var escolha = null;
  try { escolha = localStorage.getItem(CHAVE); } catch (e) {}
  if (escolha === 'sim') return carregarGTM();
  if (escolha === 'nao') return;

  function aviso() {
    var d = document.createElement('div');
    d.setAttribute('style', 'position:fixed;left:10px;right:10px;bottom:10px;z-index:99;max-width:520px;margin:0 auto;' +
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
      if (r === 'sim') carregarGTM();
    });
    document.body.appendChild(d);
  }
  if (document.body) aviso(); else document.addEventListener('DOMContentLoaded', aviso);
})();
