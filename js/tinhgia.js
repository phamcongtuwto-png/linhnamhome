/* Linh Nam Home – trang tính nhanh chi phí nội thất (/tinh-chi-phi/).
   Số liệu: window.LN_GIA = { loại căn: { lo: m² nhỏ nhất, rows: [ theo từng m²: [gói1, gói2, gói3] ] } },
   mỗi gói là [đồ gỗ phòng, tủ áo, tủ bếp, trần + LED, rèm + tiện ích, đồ rời] tính bằng triệu đồng, giá bán chưa VAT. */
(function () {
  var G = window.LN_GIA; if (!G) return;
  var HM = [
    { k: 0, id: 'go', ten: 'Đồ gỗ các phòng', mo: 'Tủ giày, kệ tivi, giường, tab, vách ốp, bàn làm việc theo gói', khoa: true },
    { k: 1, id: 'tuao', ten: 'Tủ quần áo kịch trần', mo: 'Các phòng ngủ' },
    { k: 2, id: 'bep', ten: 'Tủ bếp trên, dưới và phụ kiện', mo: 'Làm mới hoặc thay tủ bàn giao' },
    { k: 3, id: 'tran', ten: 'Trần thạch cao và LED hắt', mo: 'Chưa gồm đèn âm trần, báo sau khảo sát' },
    { k: 4, id: 'rem', ten: 'Rèm, giàn phơi, lưới ban công', mo: 'Rèm vải 2 lớp, rèm cầu vồng bếp' },
    { k: 5, id: 'roi', ten: 'Sofa, bàn ăn, đèn thả', mo: 'Đồ rời theo gói' }
  ];
  var GOI = [
    { ten: 'Ở ngay / cho thuê', w: 'Dọn vào ở hoặc cho thuê nhanh', li: ['Đồ gỗ bề mặt melamine An Cường', 'Tủ giày thấp, kệ tivi, giường thường', 'Tủ bếp melamine, giá xoong, thùng rác', 'Sofa nỉ, bàn ăn 4 ghế'] },
    { ten: 'Tiêu chuẩn', w: 'Gia đình ở lâu dài', pop: true, li: ['Tủ giày kịch trần, vách ốp sau tivi, sofa', 'Giường hộc kéo, vách nan đầu giường', 'Tủ áo phòng chính và tủ bếp cánh Laminate/Acrylic', 'Giá bát đĩa nâng hạ, LED trong tủ'] },
    { ten: 'Trọn căn', gia: true, w: 'Đồng bộ toàn căn, một đội theo từ bản vẽ đến bàn giao', li: ['Toàn bộ cánh Laminate/Acrylic An Cường', 'Ốp tường đầu giường, bàn trang điểm, gương', 'Tủ trang trí kịch trần, LED hắt nhiều hơn', 'Sofa loại cao cấp'] }
  ];
  var ALL = { ST: [25, 45], '1PN': [34, 60], '2PN': [50, 95], '3PN': [70, 150], '4PN': [110, 190] };
  var TOA = [
    { id: 'lumi-hanoi', ten: 'Lumi Hanoi', khu: 'Đại Mỗ – Tây Mỗ', loai: { '1PN': [42, 47], '2PN': [53, 74], '3PN': [80, 118], '4PN': [127, 136] }, tuao: 1, bep: 1, duplex: 1,
      khoi: [{ id: 'S', ten: 'Signature S1–S6', nho: 'Bàn giao trần thô', tran: 1 }, { id: 'PE', ten: 'Prestige, Elite', nho: 'Dự kiến bàn giao quý 1/2027', tran: 0 }],
      note: 'Chủ đầu tư bàn giao sàn gỗ, tủ bếp, tủ áo âm tường, điều hòa. Tòa Signature chưa có trần thạch cao và đèn trần.' },
    { id: 'hanoi-melody', ten: 'Hanoi Melody', khu: 'Linh Đàm', loai: { '2PN': [66, 88], '3PN': [92, 143] }, bep: 1, tran: -1,
      note: 'Chủ đầu tư bàn giao sàn gỗ, tủ bếp An Cường, trần, đèn và điều hòa.' },
    { id: 'the-senique', ten: 'The Senique', khu: 'Ocean Park 1', loai: { '1PN': [42, 50], '2PN': [55, 82], '3PN': [83, 108], '4PN': [153, 187] }, bep: 1, tran: -1, duplex: 1,
      note: 'Chủ đầu tư bàn giao sàn gỗ, trần thạch cao, điều hòa, tủ bếp và bếp từ.' },
    { id: 'sola-park', ten: 'The Sola Park', khu: 'Tây Mỗ', loai: { ST: [32, 32], '1PN': [43, 48], '2PN': [54, 65], '3PN': [75, 76] }, bep: 1, tran: 0,
      note: 'Chủ đầu tư bàn giao sàn gỗ, tủ bếp, thiết bị vệ sinh, điều hòa. Phần trần đối chiếu phụ lục từng căn.' },
    { id: 'matrix-one', ten: 'The Matrix One Premium', khu: 'Mễ Trì', loai: { '1PN': [34, 34], '2PN': [76, 88], '3PN': [106, 125], '4PN': [137, 149] }, bep: 1, tran: 0,
      note: 'Chủ đầu tư bàn giao tủ bếp nhập khẩu, điều hòa âm trần, kính Low-E. Sàn, trần, đèn đối chiếu phụ lục.' },
    { id: 'orient-pearl', ten: 'Lumière Orient Pearl', khu: 'Ocean Park 1', loai: { ST: [28, 35], '1PN': [39, 53], '2PN': [59, 77], '3PN': [92, 103] }, bep: 1, tran: -1,
      note: 'Theo tin môi giới: bàn giao bếp, trần, đèn cơ bản, điều hòa âm trần, sàn gỗ.' },
    { id: 'long-bien-central', ten: 'Long Biên Central', khu: 'Long Biên', loai: { '1PN': [50, 57], '2PN': [76, 80], '3PN': [100, 107], '4PN': [155, 165] }, bep: 1, tran: 0,
      note: 'Theo tin môi giới: bàn giao sàn gỗ nhập, bếp Bosch, thiết bị vệ sinh Grohe, rèm tự động phòng khách. Trần, đèn đối chiếu phụ lục từng căn.' },
    { id: 'khac', ten: 'Tòa khác', khu: 'Hà Nội', loai: { ST: [30, 35], '1PN': [40, 50], '2PN': [55, 75], '3PN': [80, 110], '4PN': [120, 150] }, tran: 0, duplex: 1,
      note: 'Anh chị ghi tên tòa ở ô mã căn để Linh Nam đối chiếu phụ lục bàn giao.' }
  ];
  var TEN_LOAI = { ST: 'Studio', '1PN': '1 phòng ngủ', '2PN': '2 phòng ngủ', '3PN': '3 phòng ngủ', '4PN': '4 phòng ngủ', DUP: 'Duplex, penthouse' };
  var S = { toa: TOA[0], khoi: 'S', loai: '2PN', dt: 62, goi: 2, on: {}, touched: {} };
  var $ = function (id) { return document.getElementById(id); };
  var daDem = false;
  function dem() { if (!daDem && window.LN) { daDem = true; LN.track('tinh_gia'); } }

  function chip(txt, nho, pressed, fn) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'chip';
    b.innerHTML = txt + (nho ? '<small>' + nho + '</small>' : ''); b.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    b.addEventListener('click', function () { dem(); fn(); }); return b;
  }
  function tranMacDinh() {
    var t = S.toa;
    if (t.khoi) { for (var i = 0; i < t.khoi.length; i++) if (t.khoi[i].id === S.khoi) return t.khoi[i].tran === 1; }
    return t.tran === 1;
  }
  function macDinh() {
    S.on = { go: true, tuao: true, bep: true, tran: tranMacDinh(), rem: true, roi: true };
  }
  function row(loai, dt) {
    var g = G[loai]; var i = Math.round(dt) - g.lo; i = Math.max(0, Math.min(g.rows.length - 1, i)); return g.rows[i];
  }
  function tong(goi) {
    var r = row(S.loai, S.dt)[goi], s = 0, tran = tranMacDinh();
    HM.forEach(function (h) { if (h.id !== 'tran' || tran) s += r[h.k]; }); return s;
  }
  function coGia(goi) { return !!GOI[goi].gia && S.loai !== 'DUP'; }
  function khoang(t) {
    var st = t >= 60 ? 5 : 1;
    return [Math.floor(t * 0.97 / st) * st, Math.ceil(t * 1.12 / st) * st];
  }
  function fmt(k) { return k[0] + '–' + k[1] + ' triệu'; }
  function tr(x) { return (Math.round(x * 10) / 10).toString().replace('.', ',') + ' tr'; }

  function veToa() {
    var c = $('toa'); c.innerHTML = '';
    TOA.forEach(function (t) {
      c.appendChild(chip(t.ten, t.khu, t === S.toa, function () {
        S.toa = t; if (t.khoi) S.khoi = t.khoi[0].id;
        var ks = Object.keys(t.loai); if (S.loai !== 'DUP' && ks.indexOf(S.loai) < 0) S.loai = ks.indexOf('2PN') >= 0 ? '2PN' : ks[0];
        if (S.loai === 'DUP' && !t.duplex) S.loai = ks[0];
        datDt(); macDinh(); veTatCa();
      }));
    });
    var k = $('khoi'), kc = $('khoiC'); kc.innerHTML = '';
    if (S.toa.khoi) {
      k.hidden = false;
      S.toa.khoi.forEach(function (x) { kc.appendChild(chip(x.ten, x.nho, x.id === S.khoi, function () { S.khoi = x.id; macDinh(); veTatCa(); })); });
    } else k.hidden = true;
    $('toaNote').textContent = S.toa.note;
  }
  function datDt() {
    var r = S.toa.loai[S.loai]; if (!r) return;
    S.dt = Math.round((r[0] + r[1]) / 2 * 10) / 10;
  }
  function veLoai() {
    var c = $('loai'); c.innerHTML = '';
    var ks = Object.keys(S.toa.loai); if (S.toa.duplex) ks.push('DUP');
    ks.forEach(function (l) {
      var r = S.toa.loai[l];
      var nho = !r ? 'Báo giá riêng' : (r[0] === r[1] ? String(r[0]).replace('.', ',') + ' m²' : r[0] + '–' + r[1] + ' m²');
      c.appendChild(chip(TEN_LOAI[l], nho, l === S.loai, function () { S.loai = l; datDt(); veTatCa(); }));
    });
    var dup = S.loai === 'DUP';
    $('b2').querySelector('.area').style.display = dup ? 'none' : '';
    if (!dup) {
      var a = ALL[S.loai], dt = $('dt'), dr = $('dtR');
      dt.min = dr.min = a[0]; dt.max = dr.max = a[1];
      if (document.activeElement !== dt) dt.value = String(S.dt);
      dr.value = Math.round(S.dt);
      var r = S.toa.loai[S.loai];
      $('dtNote').textContent = 'Căn ' + TEN_LOAI[S.loai] + ' ở ' + S.toa.ten + ' thường ' + (r[0] === r[1] ? r[0] : r[0] + '–' + r[1]) + ' m². Nhập đúng diện tích trong hợp đồng mua bán để ra số sát hơn.';
    } else $('dtNote').textContent = 'Căn duplex, penthouse cần mặt bằng hai tầng nên Linh Nam báo giá riêng sau khảo sát.';
  }
  function veGoi() {
    var c = $('goi'); c.innerHTML = '';
    GOI.forEach(function (g, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'gc'; b.setAttribute('aria-pressed', i === S.goi ? 'true' : 'false');
      var p = S.loai === 'DUP' ? 'Báo giá riêng' : (g.gia ? fmt(khoang(tong(i))) : 'Báo giá sau khảo sát');
      b.innerHTML = (g.pop ? '<span class="pop">Nhiều nhà chọn</span>' : '') + '<b>' + g.ten + '</b><span class="p">' + p + '</span><span class="w">' + g.w + '</span><ul>' +
        g.li.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>';
      b.addEventListener('click', function () { dem(); S.goi = i; veTatCa(); });
      c.appendChild(b);
    });
  }
  function moTa(h) {
    var t = S.toa;
    if (h.id === 'tuao' && t.tuao) return 'Chủ đầu tư đã giao tủ áo âm tường. Bỏ chọn nếu anh chị giữ tủ cũ.';
    if (h.id === 'bep' && t.bep) return 'Chủ đầu tư đã giao tủ bếp. Bỏ chọn nếu anh chị giữ tủ bếp có sẵn.';
    if (h.id === 'tran') {
      if (tranMacDinh()) return 'Căn bàn giao trần thô. ' + h.mo + '.';
      if (t.tran === -1) return 'Chủ đầu tư đã giao trần. Chọn nếu anh chị muốn làm lại trần.';
      return 'Đối chiếu phụ lục bàn giao. Chọn nếu căn chưa có trần thạch cao.';
    }
    return h.mo;
  }
  function veHm() {
    var c = $('hm'); c.innerHTML = '';
    var r = null;
    HM.forEach(function (h) {
      var l = document.createElement('label'); if (!S.on[h.id]) l.className = 'off';
      l.innerHTML = '<input type="checkbox"' + (S.on[h.id] ? ' checked' : '') + (h.khoa ? ' disabled' : '') + '><span class="t">' + h.ten + '<small>' + moTa(h) + '</small></span><span class="v">' + (r ? tr(r[h.k]) : '') + '</span>';
      var cb = l.querySelector('input');
      cb.addEventListener('change', function () { dem(); S.on[h.id] = cb.checked; veTatCa(); });
      c.appendChild(l);
    });
  }
  function veKq() {
    var g = GOI[S.goi], dup = S.loai === 'DUP';
    var tenToa = S.toa.ten + (S.toa.khoi ? ' · ' + (S.khoi === 'S' ? 'Signature' : 'Prestige, Elite') : '');
    $('rSum').textContent = tenToa + ' · ' + TEN_LOAI[S.loai] + (dup ? '' : ' ' + String(S.dt).replace('.', ',') + ' m²') + ' · gói ' + g.ten;
    var list = $('rList'); list.innerHTML = '';
    HM.forEach(function (h) { if (S.on[h.id]) { var li = document.createElement('li'); li.innerHTML = '<span>' + h.ten + '</span><span>✓</span>'; list.appendChild(li); } });
    var tk = Math.round(S.dt * 0.25 * 10) / 10;
    var cus = $('rCus'), bo = [];
    if (S.toa.tuao && !S.on.tuao) bo.push('giữ tủ áo');
    if (S.toa.bep && !S.on.bep) bo.push('giữ tủ bếp');
    if (!coGia(S.goi)) {
      $('rBig').textContent = dup ? 'Báo giá riêng' : 'Báo giá sau khảo sát'; $('mPrice').textContent = $('rBig').textContent;
      $('rNote').textContent = dup ? 'Căn duplex, penthouse thuộc gói Thiết kế riêng. Nhắn mã căn để Linh Nam gửi mặt bằng và hẹn khảo sát.'
        : 'Gói ' + g.ten + ' phụ thuộc nhiều vào phần chủ đầu tư đã bàn giao, nên Linh Nam báo giá theo từng căn sau buổi khảo sát miễn phí, tách rõ từng món.';
      S.kq = '';
    } else {
      var k = khoang(tong(S.goi));
      $('rBig').innerHTML = k[0] + '–' + k[1] + ' <span>triệu</span>'; $('mPrice').textContent = fmt(k);
      $('rNote').textContent = 'Giá gói Trọn căn đã gồm toàn bộ hạng mục trên' + (tranMacDinh() ? ', có trần thạch cao cho căn bàn giao trần thô' : '') + '. Thiết kế 3D và bản vẽ 250.000đ/m², khoảng ' + tr(tk) +
        ', trừ 100% vào hợp đồng thi công nếu ký trong 30 ngày. Chưa gồm đèn âm trần, điều hòa, thiết bị bếp, đá bếp, nệm. Con số đúng căn có sau khi đo.';
      S.kq = fmt(k);
    }
    if (bo.length) { cus.style.display = 'block'; cus.textContent = 'Anh chị muốn ' + bo.join(' và ') + ' có sẵn. Linh Nam trừ phần này trong báo giá chi tiết và chọn màu các món mới cho hợp.'; } else cus.style.display = 'none';
    veRecap(tenToa, S.kq);
  }
  function veRecap(tenToa, kq) {
    var hm = HM.filter(function (h) { return S.on[h.id]; }).map(function (h) { return h.ten; });
    // Tóm tắt ngắn: sổ LEAD chỉ giữ khoảng 200 ký tự đầu, nên giá và hạng mục bỏ ra đứng trước.
    var boHm = HM.filter(function (h) { return !S.on[h.id]; }).map(function (h) { return h.ten; });
    S.tomTat = 'Tính chi phí | ' + tenToa + ' | ' + S.loai + (S.loai === 'DUP' ? '' : ' ' + S.dt + ' m²') + ' | ' + GOI[S.goi].ten + (kq ? ' ' + kq : '') + ' | ' + (boHm.length ? 'Không làm: ' + boHm.join(', ') : 'Đủ hạng mục');
    $('recap').textContent = 'Anh chị đang xem: ' + tenToa + ', ' + TEN_LOAI[S.loai] + (S.loai === 'DUP' ? '' : ' ' + String(S.dt).replace('.', ',') + ' m²') + ', gói ' + GOI[S.goi].ten + (kq ? ', khoảng ' + kq : '') + '.';
    var z = $('zaloBtn'); if (z) z.href = 'https://zalo.me/0582316688';
  }
  function luuUrl() {
    try {
      var q = new URLSearchParams(location.search);
      q.set('toa', S.toa.id); q.set('loai', S.loai); if (S.loai !== 'DUP') q.set('dt', S.dt); else q.delete('dt'); q.set('goi', S.goi + 1);
      if (S.toa.khoi) q.set('khoi', S.khoi); else q.delete('khoi');
      history.replaceState(null, '', location.pathname + '?' + q.toString());
    } catch (e) {}
  }
  function veTatCa() { veToa(); veLoai(); veGoi(); veHm(); veKq(); luuUrl(); }

  // Diện tích
  function nhanDt(v, tuKeo) {
    var x = parseFloat(String(v).replace(',', '.')); if (!isFinite(x)) return;
    var a = ALL[S.loai]; x = Math.max(a[0], Math.min(a[1], x)); S.dt = Math.round(x * 10) / 10;
    if (tuKeo) $('dt').value = String(S.dt);
    veGoi(); veHm(); veKq(); luuUrl(); $('dtR').value = Math.round(S.dt);
  }
  $('dt').addEventListener('change', function () { dem(); nhanDt(this.value); this.value = String(S.dt); });
  $('dt').addEventListener('input', function () { var x = parseFloat(this.value.replace(',', '.')); var a = ALL[S.loai]; if (x >= a[0] && x <= a[1]) nhanDt(x); });
  $('dtR').addEventListener('input', function () { dem(); nhanDt(this.value, true); });

  // Đọc trạng thái từ đường dẫn (để gửi link cho khách)
  (function () {
    var q = new URLSearchParams(location.search);
    var t = TOA.filter(function (x) { return x.id === q.get('toa'); })[0]; if (t) S.toa = t;
    if (S.toa.khoi) { var kh = q.get('khoi'); S.khoi = (kh === 'PE') ? 'PE' : 'S'; }
    var l = q.get('loai'); if (l && (S.toa.loai[l] || (l === 'DUP' && S.toa.duplex))) S.loai = l; else if (!S.toa.loai[S.loai]) S.loai = Object.keys(S.toa.loai)[0];
    if (S.loai !== 'DUP') { var d = parseFloat(q.get('dt')); if (isFinite(d)) { var a = ALL[S.loai]; S.dt = Math.max(a[0], Math.min(a[1], d)); } else datDt(); }
    var g = parseInt(q.get('goi'), 10); if (g >= 1 && g <= 3) S.goi = g - 1;
  })();
  macDinh(); veTatCa();

  // Form nhận báo giá chi tiết (gửi về cùng Google Sheet với các trang tòa)
  var f = $('lead'); if (!f || !window.LN) return;
  var err = $('err'), b = $('gui');
  f.addEventListener('input', function () { err.textContent = ''; });
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var sdt = f.sdt.value.replace(/[\s.\-]/g, '');
    if (!/^(\+?84|0)\d{9,10}$/.test(sdt)) { err.textContent = 'Nhập số điện thoại hợp lệ, ví dụ 0912345678.'; f.sdt.focus(); return; }
    b.disabled = true; b.textContent = 'Đang gửi…';
    var can = f.can.value.trim();
    LN.sendLead({ ten: f.ten.value.trim(), sdt: sdt, can: S.toa.ten + (can ? ' – ' + can : ''), nhu: S.tomTat, nhan_nha: f.nhan.value, ngan_sach: S.kq || 'Báo giá sau khảo sát', dien_tich: S.loai === 'DUP' ? '' : S.dt, web: f.web.value })
      .then(function () { f.innerHTML = '<p class="ok">Linh Nam đã nhận thông tin của anh/chị và sẽ gọi lại sớm để gửi báo giá chi tiết. Cần gấp: Zalo 058.231.6688.</p>'; })
      .catch(function () { b.disabled = false; b.textContent = 'Gửi, nhận báo giá chi tiết'; err.textContent = 'Chưa gửi được. Anh/chị nhắn Zalo 058.231.6688 giúp Linh Nam.'; });
  });
})();
