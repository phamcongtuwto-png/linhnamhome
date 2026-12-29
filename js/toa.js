/* Trang tòa: form đăng ký + video. Video: điền vào VIDEOS theo đuôi trang, mỗi mục {yt:'mã YouTube'} hoặc {mp4:'/video/ten.mp4', poster:'/img/...jpg'} hoặc {tt:'mã video TikTok'}. */
(function () {
  var VIDEOS = {
    'lumi-hanoi': [], 'hanoi-melody': [], 'the-senique': [],
    'sola-park': [], 'matrix-one': [], 'orient-pearl': []
  };
  var slug = location.pathname.split('/').filter(Boolean)[0] || '';
  var toa = document.body.getAttribute('data-toa') || '';
  var list = VIDEOS[slug] || [];
  var sec = document.getElementById('video'), vg = document.getElementById('vg');
  if (sec && vg && list.length) {
    list.forEach(function (v) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'vd' + (v.wide ? ' w' : '');
      b.setAttribute('aria-label', 'Phát video');
      var poster = v.poster || (v.yt ? 'https://i.ytimg.com/vi/' + v.yt + '/hqdefault.jpg' : '');
      b.innerHTML = (poster ? '<img src="' + poster + '" alt="" loading="lazy">' : '') + '<span class="pl">▶</span>';
      b.addEventListener('click', function () {
        if (window.LN) LN.track('video');
        if (v.yt) b.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + v.yt + '?autoplay=1&playsinline=1&rel=0" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen title="Video Linh Nam Home"></iframe>';
        else if (v.tt) b.innerHTML = '<iframe src="https://www.tiktok.com/embed/v2/' + v.tt + '" allow="autoplay; encrypted-media" allowfullscreen title="Video Linh Nam Home"></iframe>';
        else if (v.mp4) b.innerHTML = '<video src="' + v.mp4 + '" controls autoplay playsinline></video>';
      }, { once: true });
      vg.appendChild(b);
    });
    sec.hidden = false;
  }
  document.querySelectorAll('[data-ev=cta]').forEach(function (a) {
    a.addEventListener('click', function () { if (window.LN) LN.track('cta'); });
  });
  var f = document.getElementById('lead'); if (!f) return;
  var err = document.getElementById('err'), b = document.getElementById('gui');
  f.addEventListener('input', function () { err.textContent = ''; });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var sdt = f.sdt.value.replace(/[\s.\-]/g, '');
    if (!/^(\+?84|0)\d{9,10}$/.test(sdt)) { err.textContent = 'Nhập số điện thoại hợp lệ, ví dụ 0912345678.'; f.sdt.focus(); return; }
    b.disabled = true; b.textContent = 'Đang gửi…';
    var can = f.can.value.trim();
    LN.sendLead({ ten: f.ten.value.trim(), sdt: sdt, can: toa + (can ? ' – ' + can : ''), nhu: f.nhu.value, nhan_nha: f.nhan.value, web: f.web.value })
      .then(function () { f.innerHTML = '<p class="ok">Linh Nam đã nhận thông tin của anh/chị và sẽ gọi lại sớm. Cần gấp: Zalo 058.231.6688.</p>'; })
      .catch(function () { b.disabled = false; b.textContent = 'Gửi thông tin'; err.textContent = 'Chưa gửi được. Anh/chị nhắn Zalo 058.231.6688 giúp Linh Nam.'; });
  });
})();

/* Ảnh tự chạy qua các phòng (góp ý marketing 29/12): máy tính rê chuột là chạy, điện thoại tự chạy khi thẻ hiện trên màn hình, chạm để sang ảnh sau. Không chặn xem bằng form. */
(function () {
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;
  var calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  document.querySelectorAll('.sl').forEach(function (card) {
    var pics = card.querySelectorAll('.sl-v picture'), dots = card.querySelectorAll('.sl-d i'), lab = card.querySelector('.sl-r');
    if (pics.length < 2) return;
    var i = 0, t = null, seen = false, ticks = 0, auto = false;
    function show(n) {
      pics[i].classList.remove('on'); if (dots[i]) dots[i].classList.remove('on');
      i = (n + pics.length) % pics.length;
      pics[i].classList.add('on'); if (dots[i]) dots[i].classList.add('on');
      if (lab) lab.textContent = pics[i].getAttribute('data-r') || '';
      var im = pics[i].querySelector('img'); if (im && im.loading === 'lazy') im.loading = 'eager';
      var nx = pics[(i + 1) % pics.length].querySelector('img'); if (nx && nx.loading === 'lazy') nx.loading = 'eager';
    }
    function play(ms) { if (t) return; card.classList.add('go'); if (!seen) { seen = true; if (window.LN) LN.track('xem_anh'); } t = setInterval(function () { var nx = pics[(i + 1) % pics.length].querySelector('img'); if (nx && nx.loading === 'lazy') nx.loading = 'eager'; if (nx && !nx.complete) return; show(i + 1); if (auto && ++ticks >= pics.length) { stop(); card.classList.remove('go'); } }, ms); }
    function stop() { clearInterval(t); t = null; }
    var v = card.querySelector('.sl-v');
    if (fine) {
      v.addEventListener('mouseenter', function () { show(i + 1); play(1500); });
      v.addEventListener('mouseleave', stop);
      v.addEventListener('click', function () { show(i + 1); });
    } else {
      v.addEventListener('click', function () { stop(); auto = false; show(i + 1); });
      if (!calm && 'IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { auto = true; play(2600); io.unobserve(card); } }); }, { threshold: 0.6 }); io.observe(card);
      }
    }
  });
  document.querySelectorAll('.mq').forEach(function (q) { q.addEventListener('click', function () { q.classList.toggle('dung'); }); });
  var f = document.getElementById('lead');
  document.querySelectorAll('[data-nhu]').forEach(function (a) {
    a.addEventListener('click', function () { if (f && f.nhu) f.nhu.value = a.getAttribute('data-nhu'); });
  });
})();
