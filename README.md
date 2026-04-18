# Website Klinik Gigi

Project ini adalah website statis sederhana untuk profil klinik gigi. Website dibuat dengan:

- `index.html` untuk isi halaman
- `style.css` untuk tampilan
- `script.js` untuk interaksi sederhana
- `reservasi.html` untuk halaman reservasi online
- `reservasi.js` untuk membuat dokumen Word dan membuka WhatsApp

## Cara membuka website

Paling mudah, cukup buka file `index.html` di browser.

Kalau ingin menjalankan server lokal:

```bash
python3 -m http.server 8000
```

Setelah itu buka:

```text
http://localhost:8000
```

## Bagian yang biasanya perlu diganti

Di file `index.html`, Anda bisa mengganti:

- Nama klinik: `Studio Gigi`
- Nomor WhatsApp: `6285117657294`
- Alamat klinik: `Jl. Setia Budhi No. 56, Ambon`
- Email: `hello@studiogigi.id`
- Nama dokter: `drg. Lisye Loei`
- Promo, layanan, dan testimoni sesuai kebutuhan klinik Anda
- Link Google Maps dan tampilan halaman reservasi online

## Saran langkah berikutnya

Kalau Anda mau, tahap berikutnya saya bisa bantu:

1. Mengganti semua isi dengan nama klinik Anda yang asli
2. Menambahkan halaman khusus layanan dan harga
3. Menambahkan galeri foto klinik
4. Menyiapkan tombol peta Google Maps
5. Membuat versi online agar bisa diakses orang lain

## Catatan keamanan

- Website ini sudah memakai pembatasan dasar di HTML untuk `Content-Security-Policy`, `Referrer-Policy`, dan `Permissions-Policy`
- Form reservasi sudah dibatasi panjang input dan disanitasi sebelum dipakai ke dokumen Word
- Untuk keamanan yang lebih kuat saat online, aktifkan `HTTPS`, gunakan hosting terpercaya, dan pasang header keamanan di server/CDN, bukan hanya di HTML
- Jika nanti ingin kirim data reservasi ke database atau WhatsApp API, backend wajib memakai validasi server-side, rate limit, dan proteksi spam
