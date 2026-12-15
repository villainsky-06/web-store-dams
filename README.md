# DAMSSTORE (backend + frontend)

## 1. Instalasi
Butuh Node.js 18 atau lebih baru.

```bash
npm install
cp .env.example .env   # lalu isi nilainya
npm start
```

Buka http://localhost:3000

Data lama (`data/db.json` dari versi sebelumnya) otomatis dimigrasi saat server dijalankan. Link lama masuk ke daftar link, dan kategori dikumpulkan dari produk yang sudah ada.

## 2. Banner
Simpan foto banner (ukuran disarankan 1600x500, JPG/PNG) dengan nama `banner.jpg` di folder `public/`.
Jika file tidak ada, banner otomatis tampil sebagai gradasi biru.

## 2b. Login & daftar dengan OTP (SMTP)
Daftar dan masuk sama-sama memakai kode OTP 6 digit yang dikirim ke email.
1. Isi `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (dan `SMTP_FROM`) di `.env`.
2. Masuk bisa memakai email atau username, lalu password, lalu kode OTP dari email.
3. Kode berlaku 5 menit, maksimal 5 kali salah, dan hanya bisa dipakai sekali. Kirim ulang tersedia setiap 30 detik.
4. Jika SMTP belum diisi, kode tidak terkirim ke email dan hanya dicetak di log server (untuk tes lokal).
5. Akun admin lama tanpa email: isi `ADMIN_EMAIL` di `.env`, lalu restart server.

Login Firebase sudah dihapus. Login Google (`GOOGLE_CLIENT_ID`) tetap tersedia.

## 3. Meldapay
- Isi `MELDAPAY_API_KEY` dan `MELDAPAY_WEBHOOK_SECRET` di `.env`.
- Daftarkan URL webhook di dashboard Meldapay: `PUBLIC_URL/api/webhook/meldapay`.
- Server memverifikasi tanda tangan HMAC-SHA256 dari body mentah. Nama header diatur lewat `MELDAPAY_SIGNATURE_HEADER`.
- Endpoint pembuatan pembayaran diatur lewat `MELDAPAY_BASE_URL` dan `MELDAPAY_CREATE_PATH`.
- Nama field request/response (`external_id`, `payment_url`, `status`, dan lainnya) harus disesuaikan dengan dokumentasi Meldapay yang berlaku.

## 3b. Pembayaran QRIS, DANA, OVO, GoPay
Semua diatur di `.env`. Metode yang kosong tidak tampil di halaman Top Up.

```
PAYMENT_QRIS_URL=https://domainmu.com/qris.jpg   # atau /qris.jpg bila fotonya ditaruh di folder public
PAYMENT_QRIS_NAME=DAMSSTORE
PAYMENT_DANA_NUMBER=081234567890
PAYMENT_DANA_NAME=Nama Pemilik
PAYMENT_OVO_NUMBER=081234567890
PAYMENT_GOPAY_NUMBER=081234567890
```

Alur: user memilih metode dan nominal, lalu melihat QRIS atau nomor tujuan, transfer, (opsional) upload bukti, dan menekan **Saya sudah bayar**. Owner dapat notifikasi Telegram. Admin membuka **Dashboard > Topup Menunggu Verifikasi**, mencocokkan dengan mutasi, lalu menekan **Setujui** (saldo langsung bertambah) atau **Tolak**. Meldapay tetap jalan otomatis bila `MELDAPAY_API_KEY` terisi.
Catatan: QRIS/e-wallet manual tidak punya verifikasi otomatis, jadi saldo baru masuk setelah admin menyetujui.

## 4. Telegram
1. Buat bot lewat @BotFather, lalu isi `TELEGRAM_BOT_TOKEN`.
2. Owner: kirim pesan ke bot, lalu buka `https://api.telegram.org/bot<TOKEN>/getUpdates` untuk melihat `chat.id`. Isi di `TELEGRAM_OWNER_ID`.
3. Channel: tambahkan bot sebagai admin channel, lalu isi ID channel (diawali `-100`) di `TELEGRAM_CHANNEL_ID`.

## 5. Alur transaksi
- User top up saldo lewat Meldapay. Saldo bertambah setelah webhook sukses (nominal diambil dari database, bukan dari body webhook).
- User membeli produk memakai saldo.
- Produk **file/aplikasi**: admin mengisi daftar link di menu Kelola. Setiap pembelian mengambil satu link dari daftar, jadi pembeli berikutnya mendapat link yang berbeda. Link yang sudah terkirim otomatis dihapus dari daftar, dan tidak bisa masuk lagi lewat form admin. Link muncul di Riwayat masing-masing pembeli. Jika daftar link habis, pesanan masuk ke Dashboard > Pesanan Menunggu Pengiriman dan owner mendapat notifikasi.
- Produk **akun premium**: owner mendapat notifikasi di Telegram. Admin mengisi detail akun di menu Dashboard > Pesanan Menunggu Pengiriman, lalu user melihatnya di Riwayat.

## 5b. Stok produk
Di menu **Kelola**, setiap produk punya kolom jumlah stok dan tombol **Set stok**. Setiap pembelian berhasil mengurangi stok 1. Stok 0 otomatis berstatus Habis dan tidak bisa dibeli. Produk lama yang hanya berstatus Tersedia/Habis dimigrasi: Habis menjadi 0, Tersedia menjadi jumlah link yang ada (atau 10), silakan sesuaikan.

### Stok unlimited
Di **Kelola**, pada tiap produk pilih status stok: **Ada (jumlah)**, **Habis**, atau **Unlimited**, lalu tekan **Set stok**. Produk unlimited tidak pernah berkurang stoknya.

### Varian (contoh: Panel Pterodactyl dengan RAM 1GB sampai 10GB + Unlimited)
1. Tambah produk seperti biasa (mis. "Panel Pterodactyl", jenis Akun premium).
2. Di baris produk tersebut buka **Varian / paket**.
3. Pakai **Buat otomatis (RAM)**: isi rentang (mis. 1 sampai 10), satuan (GB), harga per satuan, stok awal, dan centang "+ varian Unlimited" beserta harganya. Atau tambah satu per satu lewat **Tambah satu varian**.
4. Tiap varian bisa diubah sendiri: nama, **harga**, dan status stok (**Ada (jumlah)**, **Habis**, **Unlimited**).

Produk yang punya varian memakai harga dan stok per varian (harga dan stok produk induknya tidak dipakai). User memilih paket di halaman detail, dan nama paket ikut tercatat di Riwayat dan notifikasi Telegram.

## 6. Kategori
Admin membuka menu Kelola, lalu bagian **Kategori** di paling atas untuk menambah kategori baru. Kategori juga bisa dipilih di setiap produk lewat dropdown. Kategori yang masih dipakai produk tidak bisa dihapus, jadi pindahkan produknya dulu.

## 7. Foto profil
User dan admin bisa mengganti foto profil dari menu Profil (tombol "Ganti foto") atau lewat avatar di pojok kanan atas. Foto otomatis diperkecil sebelum disimpan. Tombol "Hapus foto" mengembalikan tampilan inisial.

## 7b. Edit profil
User dan admin membuka Profil, lalu **Edit Profil** untuk mengubah nama, username, email, password, dan foto profil. Ganti password butuh password saat ini (akun Google yang belum punya password boleh langsung membuat password baru). Email akun Google tidak bisa diubah karena terhubung ke akun Google-nya. Riwayat transaksi dan top up ikut pindah ke username baru.

## 7c. Produk populer
Di menu Kelola, tekan tombol **☆ Populer** pada produk (atau pilih "Produk populer" saat menambah produk). Produk yang ditandai tampil di slider "Produk Populer" yang bergerak pelan dari kanan ke kiri, di atas katalog. Slider berhenti saat disentuh atau di-hover, dan user bisa menggesernya sendiri (sentuh/geser di HP, drag mouse atau scroll horizontal di komputer). Setelah dilepas, slider jalan lagi pelan-pelan. Disembunyikan jika belum ada produk populer.

## 8. Cek di HP
Ada tiga cara. Cara 1 paling cepat untuk tes, cara 2 dibutuhkan untuk Google Login dan webhook Meldapay.

**Cara 1: HP dan komputer di Wi-Fi yang sama**
1. Jalankan `npm start` di komputer.
2. Di terminal akan muncul baris `Buka dari HP (Wi-Fi yang sama): http://192.168.x.x:3000`. Salin alamat itu.
3. Buka alamat tersebut di browser HP (Chrome atau Safari).
4. Jika tidak bisa dibuka, izinkan Node.js di firewall. Windows biasanya menampilkan permintaan izin saat pertama kali server jalan. Port 3000 juga bisa diizinkan lewat Windows Defender Firewall.

**Cara 2: dari mana saja lewat tunnel HTTPS**
1. Pasang `cloudflared` (atau `ngrok`), lalu jalankan:
   `cloudflared tunnel --url http://localhost:3000`
   atau `ngrok http 3000`
2. Akan muncul alamat HTTPS publik (misalnya `https://xxxx.trycloudflare.com`). Buka alamat itu di HP.
3. Isi `PUBLIC_URL` di `.env` dengan alamat tersebut, lalu restart server, supaya return URL dan webhook Meldapay benar.
4. Untuk Google Sign-In, tambahkan alamat tersebut sebagai origin di Google Cloud Console.
Catatan: alamat `trycloudflare.com` gratis berubah setiap kali tunnel dijalankan ulang.

**Cara 3: simulasi di komputer**
Di Chrome, tekan F12, lalu Ctrl+Shift+M (Cmd+Shift+M di Mac) untuk mode tampilan HP.

**Tes beli tanpa bayar sungguhan**
Topup membutuhkan Meldapay. Untuk tes cepat, matikan server, buka `data/db.json`, lalu tambahkan saldo ke field `balance` user yang ingin dites. Jalankan ulang server.

## 9. Catatan keamanan
- Jangan commit file `.env`. Ganti `ADMIN_PASSWORD` sebelum dipakai. Password admin di `.env` otomatis disinkronkan ke database setiap server dijalankan, kecuali admin sudah mengganti password lewat Edit Profil (setelah itu password dari Edit Profil yang dipakai).
- Data disimpan di `data/db.json`. Untuk trafik besar, pindahkan ke database (misalnya PostgreSQL atau SQLite).
- Untuk Google Sign-In, buat OAuth Client ID (tipe Web) dan tambahkan origin domain kamu di Google Cloud Console.
- Link produk hanya menerima alamat `http://` atau `https://`.

## Koneksi WhatsApp (channel WA + bot)

1. Pasang library (sekali saja, lalu commit `package.json` dan `package-lock.json`): `npm install baileys` (butuh Node 20+).
2. Isi `WA_CHANNEL_ID` di `.env` (ID channel `...@newsletter` atau link channel). Nomor yang ditautkan harus pemilik atau admin channel.
3. Di Railway, arahkan `WA_SESSION_DIR` ke Volume (contoh `/data/wa-session`) supaya sesi tidak hilang saat deploy ulang.
4. Buka menu Kelola > Koneksi WhatsApp, isi nomor, tekan Buat pairing code, lalu masukkan kodenya di WhatsApp (Perangkat tertaut > Tautkan dengan nomor telepon).

Catatan: ini memakai jalur tidak resmi (Baileys), jadi gunakan nomor khusus. Setiap notifikasi yang dikirim ke Telegram juga dikirim ke channel WA.
