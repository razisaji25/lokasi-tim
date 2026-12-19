// ================== PENGATURAN LOKASI TIM ==================
// Tempel "Web app URL" dari Apps Script (Deploy > Manage deployments).
// Harus berakhiran /exec
window.LOKASI_TIM_API = 'https://script.google.com/macros/s/AKfycbyeiM2ehD2LEQuFwNP2Jhe9AB2Jrhcy_zUNCcwpTho6S_DHeM-9jwangfSavVG85nfk/exec';
// ============================================================

// Fungsi pemanggil API (tidak perlu diubah)
window.panggilApi = function (aksi, data) {
  var url = window.LOKASI_TIM_API || '';
  if (!/^https:\/\/script\.google\.com\/.+\/exec$/.test(url) || /TEMPEL-ID/.test(url)) {
    return Promise.reject(new Error('Admin belum mengisi alamat server di config.js.'));
  }
  var isi = { aksi: aksi };
  for (var k in (data || {})) isi[k] = data[k];

  var pembatal = window.AbortController ? new AbortController() : null;
  var batasWaktu = setTimeout(function () { if (pembatal) pembatal.abort(); }, 45000);

  // Body berupa teks biasa (tanpa header khusus) supaya browser tidak perlu
  // izin CORS tambahan, dan tanpa cookie Google supaya akun di HP tidak berpengaruh.
  return fetch(url, {
    method: 'POST',
    body: JSON.stringify(isi),
    redirect: 'follow',
    credentials: 'omit',
    signal: pembatal ? pembatal.signal : undefined
  }).then(function (res) {
    // Server terhubung
    if (!res.ok) throw new Error('Server membalas kode ' + res.status + '.');
    return res.text();
  }, function (err) {
    // Gagal terhubung sama sekali
    clearTimeout(batasWaktu);
    if (err && err.name === 'AbortError') throw new Error('Server terlalu lama membalas (sinyal lemah?).');
    throw new Error('Tidak bisa menghubungi server. Cek sinyal internet. Kalau sinyal bagus, admin perlu memastikan "Who has access" = Anyone.');
  }).then(function (teks) {
    clearTimeout(batasWaktu);
    var j;
    try { j = JSON.parse(teks); } catch (e) {
      throw new Error('Balasan server tidak dikenali. Pastikan "Who has access" = Anyone lalu deploy versi baru.');
    }
    if (!j || !j.ok) throw new Error((j && j.galat) || 'Permintaan gagal.');
    return j.data;
  }, function (err) {
    clearTimeout(batasWaktu);
    throw err;
  });
};
