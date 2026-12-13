/* Tes konfigurasi SMTP: node scripts/test-smtp.js email-tujuan@contoh.com
   Membaca SMTP_* dari .env yang sama dengan server. */
require('dotenv').config();
const nodemailer = require('nodemailer');

const to = process.argv[2];
if (!to) { console.log('Pakai: node scripts/test-smtp.js email-tujuan@contoh.com'); process.exit(1); }
const port = Number(process.env.SMTP_PORT) || 587;
if (!process.env.SMTP_HOST || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
  console.log('SMTP_HOST, SMTP_USER, dan SMTP_PASS wajib diisi di .env'); process.exit(1);
}
const t = nodemailer.createTransport({
  host: process.env.SMTP_HOST, port,
  secure: port === 465 || String(process.env.SMTP_SECURE || '').toLowerCase() === 'true',
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  connectionTimeout: 15000, greetingTimeout: 15000, socketTimeout: 20000
});
(async () => {
  try {
    await t.verify();
    console.log('✔ Koneksi & login SMTP berhasil');
    await t.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER, to,
      subject: 'Tes SMTP DAMSSTORE', text: 'Jika kamu menerima email ini, pengaturan SMTP sudah benar.'
    });
    console.log('✔ Email tes terkirim ke', to);
  } catch (e) {
    console.log('✘ Gagal:', e.code || '', e.message);
    process.exit(1);
  }
})();
