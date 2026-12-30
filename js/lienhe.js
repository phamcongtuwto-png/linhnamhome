/* Linh Nam Home – cụm nút liên hệ nổi (Gọi · Zalo · Messenger) bên phải màn hình.
   Dùng chung cho mọi trang: chỉ cần <script src="/js/lienhe.js" defer></script>.
   Lượt bấm Gọi/Zalo/Messenger được js/lead.js đếm (trang nào có lead.js). */
(function () {
  if (document.getElementById('ln-float')) return;
  var TEL = '+84582316688', ZALO = 'https://zalo.me/0582316688', MESS = 'https://m.me/61596059695710';
  var css = '' +
    '#ln-float{position:fixed;right:18px;bottom:24px;z-index:900;display:flex;flex-direction:column;gap:12px;align-items:flex-end}' +
    '#ln-float a{position:relative;display:flex;align-items:center;justify-content:center;width:56px;height:56px;border-radius:50%;color:#fff;text-decoration:none;box-shadow:0 6px 18px rgba(0,0,0,.22)}' +
    '#ln-float a svg{width:28px;height:28px;display:block}#ln-float .f-zalo svg{width:44px;height:44px}' +
    '#ln-float a span{position:absolute;right:66px;top:50%;transform:translateY(-50%);background:#1F2A2E;color:#fff;font:500 13px/1 "Be Vietnam Pro",Arial,sans-serif;padding:8px 12px;border-radius:6px;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .2s}' +
    '#ln-float a:hover span,#ln-float a:focus-visible span{opacity:1}' +
    '#ln-float .f-call{background:#2E9E4F}#ln-float .f-zalo{background:#0068FF}#ln-float .f-mess{background:linear-gradient(45deg,#0099FF,#A033FF 60%,#FF5280)}' +
    '#ln-float .f-call:before{content:"";position:absolute;inset:0;border-radius:50%;background:#2E9E4F;opacity:.45;animation:lnPulse 1.8s ease-out infinite;z-index:-1}' +
    '#ln-float .f-call svg{animation:lnShake 2.4s ease-in-out infinite}' +
    '@keyframes lnPulse{0%{transform:scale(1);opacity:.45}100%{transform:scale(1.7);opacity:0}}' +
    '@keyframes lnShake{0%,60%,100%{transform:rotate(0)}64%{transform:rotate(-16deg)}68%{transform:rotate(14deg)}72%{transform:rotate(-12deg)}76%{transform:rotate(10deg)}80%{transform:rotate(0)}}' +
    '@media (prefers-reduced-motion:reduce){#ln-float .f-call:before,#ln-float .f-call svg{animation:none}}' +
    /* Điện thoại: thanh dưới đáy đã có Gọi + Zalo, nên nổi lên trên thanh đó và thu nhỏ */
    '@media (max-width:820px){#ln-float{right:12px;bottom:calc(84px + env(safe-area-inset-bottom));gap:10px}#ln-float a{width:48px;height:48px}#ln-float a svg{width:24px;height:24px}#ln-float .f-zalo svg{width:38px;height:38px}#ln-float a span{display:none}#ln-float.has-bar .f-call,#ln-float.has-bar .f-zalo{display:none}}' +
    '@media (min-width:821px){#ln-float.has-bar{bottom:24px}}' +
    '@media print{#ln-float{display:none}}';
  var phone = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"/></svg>';
  var zalo = '<svg viewBox="0 0 48 48" aria-hidden="true"><text x="24" y="31" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="19" font-weight="700" fill="#fff">Zalo</text></svg>';
  var mess = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.4 2 2 6.1 2 11.7c0 2.9 1.2 5.5 3.2 7.3V22l3-1.6c.9.2 1.8.4 2.8.4 5.6 0 10-4.1 10-9.7S17.6 2 12 2zm1 13-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7L13 15z"/></svg>';
  var box = document.createElement('div');
  box.id = 'ln-float';
  box.setAttribute('aria-label', 'Liên hệ nhanh');
  box.innerHTML =
    '<a class="f-mess" href="' + MESS + '" target="_blank" rel="noopener" aria-label="Nhắn Messenger Linh Nam Home">' + mess + '<span>Nhắn Messenger</span></a>' +
    '<a class="f-zalo" href="' + ZALO + '" target="_blank" rel="noopener" aria-label="Nhắn Zalo 058.231.6688">' + zalo + '<span>Zalo 058.231.6688</span></a>' +
    '<a class="f-call" href="tel:' + TEL + '" aria-label="Gọi 058.231.6688">' + phone + '<span>Gọi 058.231.6688</span></a>';
  var st = document.createElement('style');
  st.textContent = css;
  document.head.appendChild(st);
  /* Trang có thanh Gọi/Zalo ở đáy (điện thoại): chỉ nổi thêm Messenger để không trùng nút */
  if (document.querySelector('.mbar')) box.className = 'has-bar';
  document.body.appendChild(box);
})();
