# Lokasi Tim v2: deteksi lokasi beberapa gadget

## Apa yang berubah dari versi 1?

Di versi 1, halaman HP dibuka langsung dari link Apps Script. Kalau HP login ke beberapa akun Google atau memakai akun kantor, Google menolak membukanya dan muncul pesan *"Sorry, unable to open the file at this time"*.

Di versi 2, pembagian tugasnya seperti ini:

| Bagian | Tempatnya | Fungsinya |
|---|---|---|
| **Server** (`Code.gs`) | Apps Script, di Google Sheet yang sama | Menerima dan menyimpan data lokasi |
| **Halaman HP** (`index.html`) | GitHub Pages | Dibuka anggota tim, lalu mengirim lokasi |
| **Dashboard** (`dashboard.html`) | GitHub Pages | Peta, rute, dan download Excel (pakai PIN) |
| **Pengaturan** (`config.js`) | GitHub Pages | Berisi alamat server |

Halaman di GitHub Pages mengirim data **tanpa membawa akun Google** yang login di HP, jadi masalah multi-akun tidak terjadi lagi. Ada dua bonus:

- Di sebagian besar HP, halaman bisa **menjaga layar tetap menyala**.
- Nama dan antrean lokasi di HP tersimpan lebih andal.

Data lama di Google Sheet tetap terpakai.

---

## A. Perbarui server Apps Script (±5 menit, pakai laptop)

1. Buka Google Sheet **Lokasi Tim**, lalu pilih **Ekstensi > Apps Script**.
2. Buka `Code.gs`, hapus semua isinya, lalu tempel isi **Code.gs versi 2**.
3. **Isi lagi** `KODE_TIM` dan `PIN_ADMIN` di baris atas, sama seperti sebelumnya.
4. Simpan dengan Ctrl+S.
5. File `Lapor` dan `Dashboard` di Apps Script sudah tidak dipakai. Boleh dihapus lewat titik tiga di samping nama file, lalu **Delete**.
6. Klik **Deploy > Manage deployments**, lalu klik **ikon pensil**:
   - **Version:** pilih **New version**
   - **Execute as:** *Me*
   - **Who has access:** **Anyone**. Jangan pilih *Anyone with Google account*.
   - Klik **Deploy**. Link `/exec` tetap sama seperti sebelumnya.

> Kalau ini pemasangan baru (belum pernah pakai versi 1), jalankan dulu fungsi **setup** sekali (pilih *setup*, lalu **Run**, lalu izinkan aksesnya). Setelah itu baru Deploy > **New deployment** > **Web app**.

### Tes server (penting)
Buka jendela **Samaran/Incognito** di laptop (Ctrl+Shift+N), lalu buka:
```
https://script.google.com/macros/s/XXXX/exec?api=ping
```
Ganti `XXXX` dengan ID deployment Anda. Hasilnya:

- **Muncul `{"ok":true,"data":{"pesan":"API Lokasi Tim aktif","versi":2}}`:** server siap, lanjut ke bagian B.
- **Muncul halaman login Google atau "unable to open the file":** server belum bisa diakses umum.
  1. Cek lagi **Who has access = Anyone**, lalu deploy **New version**.
  2. Kalau sudah *Anyone* tetapi tetap gagal, dan Sheet dibuat dengan **akun kantor**, berarti admin kantor memblokir akses dari luar. Pasang ulang Sheet dan Apps Script di **akun Gmail pribadi**, atau minta izin ke admin Google Workspace kantor.

---

## B. Pasang halaman di GitHub Pages (±10 menit, gratis)

### 1. Isi alamat server di `config.js`
Buka `config.js` dengan Notepad, lalu ganti baris ini:
```js
window.LOKASI_TIM_API = 'https://script.google.com/macros/s/TEMPEL-ID-DEPLOYMENT/exec';
```
Isi dengan **Web app URL** Anda, yang berakhiran `/exec`. Simpan.

### 2. Buat repository di GitHub
1. Login ke https://github.com (akun **razisaji25**).
2. Klik **+** di kanan atas, pilih **New repository**.
3. **Repository name:** `lokasi-tim`. Pilih **Public**, karena GitHub Pages gratis hanya untuk repository publik.
4. Klik **Create repository**.

> Repository publik aman untuk aplikasi ini. File-nya tidak berisi kode tim, PIN, ataupun data lokasi. Semua itu tetap tersimpan di Apps Script dan Google Sheet Anda.

### 3. Upload 3 file
1. Di halaman repository, klik **uploading an existing file**.
2. Seret file **`index.html`**, **`dashboard.html`**, dan **`config.js`**. `Code.gs` dan `README.md` tidak perlu diupload.
3. Klik **Commit changes**.

### 4. Nyalakan GitHub Pages
1. Buka **Settings**, lalu **Pages** di menu kiri.
2. Di **Source**, pilih **Deploy from a branch**.
3. Di **Branch**, pilih **main** dan folder **/ (root)**, lalu klik **Save**.
4. Tunggu 1–2 menit sampai muncul tulisan *"Your site is live at …"*.

### 5. Link Anda
- **Link untuk HP tim:** `https://razisaji25.github.io/lokasi-tim/`
- **Link dashboard:** `https://razisaji25.github.io/lokasi-tim/dashboard.html`

Buka kedua link di **Chrome biasa** di HP. Tidak perlu mode Samaran.

> Kalau nanti `config.js` diubah, upload ulang file itu ke repository yang sama. Perubahannya bisa butuh beberapa menit sebelum terlihat di HP.

---

## C. Cara pakai

### Di HP anggota tim
1. Buka link HP tim di Chrome (Android) atau Safari (iPhone).
2. Isi **Nama**, **Nama perangkat**, dan **Kode tim**, lalu tekan **Mulai bagikan lokasi**. Pilih **Izinkan** saat HP meminta izin lokasi.
3. **Biarkan halaman tetap terbuka.** Jangan pindah ke aplikasi lain atau mengunci layar.
4. Supaya mudah dibuka lagi, tambahkan ke layar utama: buka menu Chrome (titik tiga), lalu **Tambahkan ke layar utama**.

Baris **Layar** di halaman menunjukkan apakah HP mengizinkan halaman menjaga layar tetap menyala:
- **"Dijaga tetap menyala":** aman.
- **"Atur manual":** atur waktu layar mati di **Pengaturan HP > Layar** ke waktu yang lama.

### Di dashboard (admin)
- **Tab Perangkat:** posisi semua gadget beserta statusnya.
  - Hijau: aktif (≤ 3 menit lalu)
  - Kuning: ≤ 30 menit lalu
  - Abu-abu: tidak aktif

  Tersedia pilihan **Peta jalan / Satelit**.
- **Tab Rute:** jalur perjalanan per tanggal, lengkap dengan jarak tempuh dan jam.
- **Tab Excel & Link:** download Excel berisi sheet Riwayat, Ringkasan Harian, dan Posisi Terakhir. Link HP tim juga bisa disalin dari sini.

---

## D. Kalau muncul pesan error

| Pesan di HP atau dashboard | Artinya dan cara memperbaiki |
|---|---|
| *Admin belum mengisi alamat server di config.js* | `config.js` belum diisi atau belum diupload ulang. Ulangi langkah B.1 dan B.3. |
| *Tidak bisa menghubungi server…* | Kalau sinyal bagus, berarti server belum bisa diakses umum. Lakukan **Tes server** di bagian A. |
| *Balasan server tidak dikenali…* | Kode baru belum di-deploy. Pilih **Manage deployments > pensil > New version > Deploy**. |
| *Kode tim salah* | Kode yang diketik tidak sama dengan `KODE_TIM` di `Code.gs`. |
| *PIN salah* | PIN tidak sama dengan `PIN_ADMIN`. Setelah 20 kali salah, terkunci 15 menit. |
| *Izin lokasi ditolak* | Di Chrome, ketuk ikon di kiri alamat web, pilih **Izin**, lalu ubah **Lokasi** menjadi **Izinkan**. |

---

## E. Batasan

1. **Halaman harus tetap terbuka.** Browser tidak bisa melacak lokasi di latar belakang. Kalau tim perlu dilacak di latar belakang sepanjang hari, gunakan aplikasi khusus seperti Traccar.
2. **Akurasi laptop rendah.** Laptop membaca lokasi dari Wi-Fi, jadi titik dengan akurasi lebih dari 100 m disaring di tab Rute.
3. **Baterai.** GPS dan layar yang terus menyala menguras baterai. Sebaiknya HP dicolok ke charger saat bertugas.
4. **Info baterai** hanya muncul di Chrome Android.

## F. Pengaturan yang bisa diubah

- **`index.html`**:
  - `CEK_DETIK` (30): seberapa sering GPS dicek
  - `DETAK_DETIK` (120): kirim minimal tiap 2 menit walaupun diam
  - `JARAK_MIN_M` (20): kirim lebih cepat kalau pindah ≥ 20 m
- **`dashboard.html`**:
  - `BATAS_AKTIF`: batas status aktif (3 menit)
  - `BATAS_BARU`: batas status kuning (30 menit)
  - `AKURASI_MAKS`: batas akurasi titik di tab Rute (100 m)
  - `SEGAR_DETIK`: dashboard refresh tiap 30 detik

Setelah mengubah file HTML, upload ulang ke GitHub. Setelah mengubah `Code.gs`, deploy **New version**.

## G. Kapasitas dan privasi

- Satu HP yang bergerak terus selama 10 jam menghasilkan sekitar 1.200 baris per hari. Batas Google Sheet sekitar **1 juta baris** di sheet Riwayat, jadi **arsipkan tiap bulan**: salin sheet Riwayat ke file lain, lalu hapus baris bulan lama (jangan hapus baris judul).
- Beri tahu tim untuk apa lokasi dipakai dan kapan perlu dinyalakan. Tiap orang bisa berhenti kapan saja.
- Jangan bagikan PIN admin atau link Google Sheet.

## Isi paket

| File | Diupload ke |
|---|---|
| `Code.gs` | Apps Script, menggantikan versi 1 |
| `index.html` | GitHub |
| `dashboard.html` | GitHub |
| `config.js` | GitHub, setelah diisi alamat server |
| `README.md` | Panduan ini, tidak perlu diupload |
