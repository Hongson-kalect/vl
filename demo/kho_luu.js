/* Kho lưu (KLU): chỗ DUY NHẤT chạm bộ nhớ của bản lưu ván (KE-HOACH-CODE-EA 0.1, 2026-12-23). luu.js chỉ đưa chữ vào / lấy chữ ra.
   Trình duyệt: IndexedDB, nén gzip (localStorage chỉ chứa ≈ 5 triệu ký tự, 3 ô ở năm 10 không đủ). Không có IndexedDB (Node, trình duyệt chặn): localStorage như cũ.
   Đọc là đồng bộ: các ô được giải nén vào RAM lúc mở trang (chờ KLU.san). Ghi thì RAM có ngay, đĩa ghi nền; lời hứa của KLU.dat cho biết đã xuống đĩa thật chưa.
   Lên Steam / Android: đặt window.KLU_LOP trước file này, cùng 3 hàm bất đồng bộ doc(k) / ghi(k, muc) / xoa(dau) là đổi được chỗ lưu. */
(function () {
  const DAU = 'thanhha_dd_save_', TAM = /^dol_/;      // dol_: iframe đo, chỉ giữ trong RAM
  const ram = new Map(), cho = new Map(), bo = []; let khoa = [], dang = null, xong = false;
  let ls = !window.KLU_LOP && typeof indexedDB === 'undefined';

  // ---------- lớp đĩa: IndexedDB ----------
  const IDB = (() => {
    let p = null;
    const mo = () => p || (p = new Promise((ok, sai) => { const r = indexedDB.open('thanhha_luu', 1); r.onupgradeneeded = () => r.result.createObjectStore('o');
      r.onerror = () => { p = null; sai(r.error); }; r.onsuccess = () => { const db = r.result; db.onversionchange = () => { db.close(); p = null; }; db.onclose = () => { p = null; }; ok(db); }; }));
    const gd = async (kieu, f) => { const db = await mo(); return new Promise((ok, sai) => { const t = db.transaction('o', kieu), q = f(t.objectStore('o')); t.oncomplete = () => ok(q.result); t.onabort = t.onerror = () => sai(t.error || q.error || new Error('giao dịch bị huỷ')); }); };
    return { doc: k => gd('readonly', o => o.get(k)), ghi: (k, m) => gd('readwrite', o => o.put(m, k)), xoa: dau => gd('readwrite', o => o.delete(IDBKeyRange.bound(dau, dau + '\uffff'))) };
  })();
  const lop = window.KLU_LOP || IDB;

  // ---------- nén ----------
  const quaDong = (x, d) => new Response(new Blob([x]).stream().pipeThrough(d));
  const nen = async s => typeof CompressionStream === 'undefined' ? { v: 1, s } : { v: 1, gz: await quaDong(s, new CompressionStream('gzip')).arrayBuffer() };
  const go = async m => m.gz ? quaDong(m.gz, new DecompressionStream('gzip')).text() : m.s;
  const docDia = async k => { const m = await lop.doc(k); if (!m) return null; try { return await go(m); } catch (e) { return '(hỏng)'; } };   // không giải nén được: để luu.js báo «hỏng»
  const ghiDia = async (k, s) => { if (ls) localStorage.setItem(k, s); else await lop.ghi(k, await nen(s)); };

  // ---------- ô cũ trong localStorage: chép sang, đọc lại đúng rồi mới xoá ----------
  const gio = s => { try { return +JSON.parse(s).t || 0; } catch (e) { return 0; } };
  async function chuyenCu() {
    Object.keys(localStorage).filter(k => k.startsWith('hat_' + DAU) && k.endsWith('_hat')).forEach(k => localStorage.removeItem(k));      // bản tạm của hạt test cũ, nay chỉ để RAM
    const ds = Object.keys(localStorage).filter(k => k.startsWith(DAU) || k.startsWith('hat_' + DAU)); let n = 0;
    for (const k of ds) {
      try {
        const cu = localStorage.getItem(k), moi = await docDia(k);
        if (moi !== null && moi !== cu && gio(moi) >= gio(cu)) continue;      // bên mới hơn: giữ cả hai, không đè
        if (moi !== cu) await ghiDia(k, cu);
        if (await docDia(k) === cu && localStorage.getItem(k) === cu) { localStorage.removeItem(k); n++; }
      } catch (e) { console.warn('[kho] chưa chuyển được ' + k, e); }
    }
    return n;
  }

  const KLU = window.KLU = { get cho() { return !xong; }, get lop() { return ls ? 'localStorage' : window.KLU_LOP ? 'rieng' : 'indexedDB'; }, chuyen: 0 };
  // gọi một lần lúc mở trang với các khoá cần đọc; trả lời hứa «đọc xong»
  KLU.mo = ds => {
    khoa = ds; if (ls) { xong = true; return KLU.san = Promise.resolve(); }
    return KLU.san = (async () => {
      try { if (!window.KLU_LOP) await lop.doc('_thu'); } catch (e) { console.warn('[kho] không mở được IndexedDB, dùng localStorage', e); ls = true; xong = true; return; }
      try { if (!window.KLU_LOP) KLU.chuyen = await chuyenCu(); } catch (e) { console.warn('[kho]', e); }
      await Promise.all(khoa.map(async k => { try { const s = await docDia(k); if (s !== null && !ram.has(k) && !bo.some(d => k.startsWith(d))) ram.set(k, s); } catch (e) { console.warn('[kho] không đọc được ' + k, e); } }));
      xong = true;
    })();
  };
  KLU.doc = k => ram.has(k) ? ram.get(k) : ls || !xong ? localStorage.getItem(k) : null;
  KLU.tam = (k, s) => { ram.set(k, s); };      // chỉ để trong RAM, mất khi đóng trang (hạt test)
  // ném lỗi ngay nếu là localStorage và đầy; còn lại báo qua lời hứa {ok, loi}
  KLU.dat = (k, s) => {
    if (TAM.test(k)) { ram.set(k, s); return Promise.resolve({ ok: true }); }
    if (ls) { localStorage.setItem(k, s); ram.delete(k); return Promise.resolve({ ok: true }); }
    ram.set(k, s);
    return new Promise(ok => { const c = cho.get(k); cho.set(k, { s, ok: (c ? c.ok : []).concat(ok) }); if (!dang) dang = ghiHet(); });   // ghi dồn: bản mới thay bản đang chờ
  };
  async function ghiHet() {
    await KLU.san;
    while (cho.size) {
      const [k, v] = cho.entries().next().value; cho.delete(k); let kq = { ok: true };
      try { await ghiDia(k, v.s); if (kenh) kenh.postMessage(k); }
      catch (e) { kq = { ok: false, loi: e }; let cu = null; try { cu = ls ? null : await docDia(k); } catch (e2) { } if (ram.get(k) === v.s) { if (cu === null) ram.delete(k); else ram.set(k, cu); } }   // ghi trượt: RAM quay về đúng bản còn trên đĩa
      v.ok.forEach(f => f(kq));
    }
    dang = null;
  }
  KLU.xong = async () => { while (dang) await dang; };      // chờ ghi hết, trước khi nạp lại trang
  KLU.xoaDau = async dau => { bo.push(dau); [ram, cho].forEach(m => [...m.keys()].forEach(k => { if (k.startsWith(dau)) { const v = m.get(k); m.delete(k); if (v && v.ok) v.ok.forEach(f => f({ ok: false, loi: new Error('đã xoá') })); } }));
    Object.keys(localStorage).filter(k => k.startsWith(dau)).forEach(k => localStorage.removeItem(k)); if (!ls) { await KLU.xong(); await lop.xoa(dau); } };
  // hai tab cùng mở: tab kia vừa ghi ô nào thì đọc lại ô đó
  const kenh = !ls && typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('thanhha_luu') : null;
  if (kenh) kenh.onmessage = async e => { const k = e.data; if (!khoa.includes(k) || cho.has(k)) return; await KLU.san; const s = await docDia(k).catch(() => null); if (s !== null && !cho.has(k)) ram.set(k, s); };
})();
