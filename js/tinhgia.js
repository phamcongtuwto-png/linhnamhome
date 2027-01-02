/* Linh Nam Home – trang chi phí trọn căn (/tinh-chi-phi/).
   Phạm vi gói theo /bang-gia-noi-that-can-ho.html. Không hiện giá theo số phòng ngủ; giá đúng căn báo sau khi đo. */
(function () {
  if (!document.getElementById('goi')) return;
  // rieng: không nằm trong gói Trọn căn, ghi dòng riêng khi khách cần
  var HM = [
    { id: 'go', ten: 'Đồ gỗ các phòng', mo: 'Giường, kệ tivi, tủ giày, bàn làm việc', khoa: true },
    { id: 'tuao', ten: 'Tủ quần áo', mo: 'Các phòng ngủ' },
    { id: 'bep', ten: 'Tủ bếp trên, dưới', mo: 'Làm mới hoặc thay tủ bàn giao' },
    { id: 'tran', ten: 'Trần thạch cao', mo: 'Làm mới hoặc chỉnh lại trần', hoan: true },
    { id: 'son', ten: 'Sơn', mo: 'Sơn hoàn thiện sau khi làm trần', hoan: true },
    { id: 'den', ten: 'Đèn', mo: 'Gồm cả đèn âm trần', hoan: true },
    { id: 'rem', ten: 'Rèm', mo: 'Không nằm trong gói, ghi dòng riêng', rieng: true },
    { id: 'roi', ten: 'Sofa, bàn ăn, nệm', mo: 'Không nằm trong gói, ghi dòng riêng', rieng: true },
    { id: 'tb', ten: 'Điều hòa, thiết bị', mo: 'Không nằm trong gói, ghi dòng riêng', rieng: true }
  ];
  var GOI = [
    { id: 'tron-can', ten: 'Trọn căn', w: 'Một đội theo từ bản vẽ đến bàn giao', li: ['Thiết kế 3D từng phòng và bản vẽ thi công', 'Đồ gỗ tiêu chuẩn ván An Cường', 'Trần thạch cao, sơn, đèn', 'Vận chuyển, lắp đặt, vệ sinh bàn giao'] },
    { id: 'thiet-ke-rieng', ten: 'Thiết kế riêng', p: 'Báo giá sau khảo sát', w: 'Duplex, penthouse, biệt thự, căn cải tạo lớn', li: ['Phương án riêng theo mặt bằng và nếp sống', 'Phạm vi thi công chốt sau khảo sát', 'Báo giá tách từng hạng mục'] },
    { id: 'do-go', ten: 'Hoàn thiện đồ gỗ', p: 'Báo theo căn sau khi đo', w: 'Cho khách cũ và cư dân Lumi Hanoi, Kepler Land, Hanoi Melody', li: ['Tủ bếp, tủ áo, giường, kệ tivi', 'Gồm vận chuyển, lắp đặt món gỗ', 'Không gồm trần, sơn, đèn'] }
  ];
  var MUC = 'Từ khoảng 400 triệu';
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
  var S = { toa: TOA[0], khoi: 'S', loai: '2PN', dt: 62, goi: 0, on: {}, touched: {} };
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
    // Căn đã có trần: bỏ chọn sẵn phần trần, khách muốn làm lại thì chọn thêm
    S.on = { go: true, tuao: true, bep: true, tran: S.toa.tran !== -1, son: true, den: true, rem: false, roi: false, tb: false };
  }
  function coHm(h) { return GOI[S.goi].id !== 'do-go' || !h.hoan; }
  function giaGoi(g) {
    if (g.p) return g.p;
    return (S.loai === 'ST' || S.loai === '1PN') ? 'Báo theo căn sau khi đo' : MUC;
  }
  function chonDup() { if (S.loai === 'DUP') S.goi = 1; else if (S.goi === 1 && S.tuDup) S.goi = 0; S.tuDup = S.loai === 'DUP'; }

  function veToa() {
    var c = $('toa'); c.innerHTML = '';
    TOA.forEach(function (t) {
      c.appendChild(chip(t.ten, t.khu, t === S.toa, function () {
        S.toa = t; if (t.khoi) S.khoi = t.khoi[0].id;
        var ks = Object.keys(t.loai); if (S.loai !== 'DUP' && ks.indexOf(S.loai) < 0) S.loai = ks.indexOf('2PN') >= 0 ? '2PN' : ks[0];
        if (S.loai === 'DUP' && !t.duplex) S.loai = ks[0];
        chonDup(); datDt(); macDinh(); veTatCa();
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
      c.appendChild(chip(TEN_LOAI[l], nho, l === S.loai, function () { S.loai = l; chonDup(); datDt(); veTatCa(); }));
    });
    var dup = S.loai === 'DUP';
    $('b2').querySelector('.area').style.display = dup ? 'none' : '';
    if (!dup) {
      var a = ALL[S.loai], dt = $('dt'), dr = $('dtR');
      dt.min = dr.min = a[0]; dt.max = dr.max = a[1];
      if (document.activeElement !== dt) dt.value = String(S.dt);
      dr.value = Math.round(S.dt);
      var r = S.toa.loai[S.loai];
      $('dtNote').textContent = 'Căn ' + TEN_LOAI[S.loai] + ' ở ' + S.toa.ten + ' thường ' + (r[0] === r[1] ? r[0] : r[0] + '–' + r[1]) + ' m². Nhập đúng diện tích trong hợp đồng mua bán để Linh Nam gửi đúng mặt bằng.';
    } else $('dtNote').textContent = 'Căn duplex, penthouse cần mặt bằng hai tầng nên Linh Nam báo giá riêng sau khảo sát.';
  }
  function veGoi() {
    var c = $('goi'); c.innerHTML = '';
    GOI.forEach(function (g, i) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'gc'; b.setAttribute('aria-pressed', i === S.goi ? 'true' : 'false');
      var p = giaGoi(g);
      if (S.loai === 'DUP' && i !== 1) b.disabled = true;
      b.innerHTML = '<b>' + g.ten + '</b><span class="p">' + p + '</span><span class="w">' + g.w + '</span><ul>' +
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
      if (tranMacDinh()) return 'Căn bàn giao trần thô.';
      if (t.tran === -1) return 'Chủ đầu tư đã giao trần. Chọn nếu anh chị muốn làm lại trần.';
      return 'Đối chiếu phụ lục bàn giao. Chọn nếu căn chưa có trần thạch cao.';
    }
    return h.mo;
  }
  function veHm() {
    var c = $('hm'); c.innerHTML = '';
    HM.forEach(function (h) {
      if (!coHm(h)) return;
      var l = document.createElement('label'); if (!S.on[h.id]) l.className = 'off';
      l.innerHTML = '<input type="checkbox"' + (S.on[h.id] ? ' checked' : '') + (h.khoa ? ' disabled' : '') + '><span class="t">' + h.ten + '<small>' + moTa(h) + '</small></span><span class="v"' + (h.rieng ? ' style="text-decoration:none"' : '') + '>' + (h.rieng ? 'Dòng riêng' : 'Trong gói') + '</span>';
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
    HM.forEach(function (h) { if (S.on[h.id] && coHm(h)) { var li = document.createElement('li'); li.innerHTML = '<span>' + h.ten + '</span><span>' + (h.rieng ? 'dòng riêng' : '✓') + '</span>'; list.appendChild(li); } });
    var cus = $('rCus'), bo = [];
    if (S.toa.tuao && !S.on.tuao) bo.push('giữ tủ áo');
    if (S.toa.bep && !S.on.bep) bo.push('giữ tủ bếp');
    S.kq = giaGoi(g); $('rBig').textContent = S.kq; $('mPrice').textContent = g.ten;
    $('rNote').textContent = S.goi === 0 ? 'Gói gồm thiết kế 3D, bản vẽ, vận chuyển, lắp đặt và vệ sinh bàn giao. Mục ghi dòng riêng được cộng thêm khi anh chị cần. Con số đúng căn có sau khi đo, tách từng hạng mục trước khi ký.'
      : S.goi === 1 ? 'Nhắn mã căn để Linh Nam gửi mặt bằng tham khảo trong 2 ngày và hẹn khảo sát. Phạm vi và giá chốt sau khảo sát, tách từng hạng mục.'
      : 'Gói dành cho khách cũ của Linh Nam và cư dân Lumi Hanoi, Kepler Land, Hanoi Melody. Thiết kế 3D tính riêng 250.000đ/m², chưa VAT.';
    if (bo.length) { cus.style.display = 'block'; cus.textContent = 'Anh chị muốn ' + bo.join(' và ') + ' có sẵn. Linh Nam trừ phần này trong báo giá chi tiết và chọn màu các món mới cho hợp.'; } else cus.style.display = 'none';
    veRecap(tenToa, S.kq);
  }
  function veRecap(tenToa, kq) {
    var them = HM.filter(function (h) { return h.rieng && S.on[h.id]; }).map(function (h) { return h.ten; });
    // Tóm tắt ngắn: sổ LEAD chỉ giữ khoảng 200 ký tự đầu, nên giá và hạng mục bỏ ra đứng trước.
    var boHm = HM.filter(function (h) { return coHm(h) && !h.rieng && !S.on[h.id]; }).map(function (h) { return h.ten; });
    S.tomTat = 'Tính chi phí | ' + tenToa + ' | ' + S.loai + (S.loai === 'DUP' ? '' : ' ' + S.dt + ' m²') + ' | ' + GOI[S.goi].ten + ' | ' + (boHm.length ? 'Không làm: ' + boHm.join(', ') : 'Đủ hạng mục') + (them.length ? ' | Thêm: ' + them.join(', ') : '');
    $('recap').textContent = 'Anh chị đang xem: ' + tenToa + ', ' + TEN_LOAI[S.loai] + (S.loai === 'DUP' ? '' : ' ' + String(S.dt).replace('.', ',') + ' m²') + ', gói ' + GOI[S.goi].ten + (kq ? ', ' + kq.charAt(0).toLowerCase() + kq.slice(1) : '') + '.';
    var z = $('zaloBtn'); if (z) z.href = 'https://zalo.me/0582316688';
  }
  function luuUrl() {
    try {
      var q = new URLSearchParams(location.search);
      q.set('toa', S.toa.id); q.set('loai', S.loai); if (S.loai !== 'DUP') q.set('dt', S.dt); else q.delete('dt'); q.set('goi', GOI[S.goi].id);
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
    GOI.forEach(function (g, i) { if (g.id === q.get('goi')) S.goi = i; }); chonDup(); // link cũ goi=1..3 về Trọn căn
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
