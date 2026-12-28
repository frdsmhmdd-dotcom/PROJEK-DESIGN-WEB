# KilatBox Express - Sistem Inventaris & Pengiriman Barang

KilatBox Express adalah aplikasi web statis bertema sistem manajemen inventaris gudang dan pengiriman barang ekspedisi. Proyek ini dibangun untuk menampilkan informasi layanan distribusi, pemantauan ketersediaan stok barang gudang, dokumentasi operasional, pelacakan nomor resi, serta formulir pemesanan pengiriman barang dalam satu halaman web responsif.

## Identitas Penyusun

- Firdaus Muhammad Dedi Riyadihd (25670061)
- Sheril Zalfaul Latif (25670018)

## Teknologi yang Digunakan

- **HTML5**: Menyusun struktur semantik halaman web.
- **CSS3**: Mengatur tata letak, skema warna, tipografi, animasi transisi, serta tampilan responsif pada perangkat desktop maupun mobile.
- **JavaScript (Vanilla JS)**: Mengelola interaktivitas halaman tanpa dependensi framework tambahan.
- **Bootstrap 5.3.3 & Bootstrap Icons 1.11.3**: Digunakan melalui CDN untuk sistem grid, komponen antarmuka (navbar, kartu, tabel, carousel, formulir), serta ikon.
- **Google Fonts**: Menggunakan jenis huruf `Plus Jakarta Sans` untuk teks antarmuka dan `JetBrains Mono` untuk kode SKU serta nomor resi.

## Struktur Direktori

```text
DESIGN WEB/
├── Aset/
│   ├── k.jpeg
│   ├── WhatsApp Image 2026-12-21 at 00.14.01.jpeg
│   └── WhatsApp Image 2026-12-21 at 00.14.26.jpeg
├── index.html
├── style.css
├── script.js
└── README.md
```

- `index.html`: Berisi struktur utama halaman, mulai dari navigasi, hero section, layanan, katalog stok, galeri, pelacakan resi, formulir pemesanan, hingga footer.
- `style.css`: Berisi definisi variabel warna (`--brand`, `--navy`, `--surface`), gaya navbar, hero section, tabel stok, galeri beserta thumbnail, timeline pelacakan, serta media query responsif.
- `script.js`: Berisi data inventaris awal, data resi contoh, logika filter/pencarian stok, kalkulasi estimasi biaya kirim, pembuatan nomor resi otomatis saat formulir dikirim, serta scroll-spy navigasi.
- `Aset/`: Berisi foto dokumentasi aktivitas gudang, armada pengiriman, dan serah terima paket.

## Fitur Utama

1. **Navigasi Responsif dan Scroll-Spy**
   Navbar tetap berada di bagian atas layar (`fixed-top`), menyesuaikan tampilan menjadi menu lipat pada layar kecil, serta menandai menu aktif secara otomatis sesuai bagian halaman yang sedang dilihat.

2. **Beranda dan Layanan (`#beranda`, `#layanan`)**
   Menyajikan ringkasan sistem, statistik operasional, tiga poin keunggulan layanan, serta alur proses pemesanan dalam empat tahapan.

3. **Katalog dan Status Stok Gudang (`#stok`)**
   Menampilkan daftar perlengkapan gudang beserta kode SKU, kategori berat, lokasi rak, sisa unit, dan status ketersediaan (`Tersedia` atau `Menipis`). Pengguna dapat mencari barang berdasarkan nama, SKU, atau kategori, menyaring berdasarkan status, serta menekan tombol **Pilih** untuk langsung mengisi jenis barang dan catatan pada formulir pemesanan.

4. **Galeri Operasional (`#galeri`)**
   Menampilkan tiga tahap aktivitas logistik menggunakan komponen carousel yang dilengkapi keterangan gambar serta tombol thumbnail di bagian bawah untuk berpindah slide.

5. **Lacak Status Pengiriman (`#lacak`)**
   Memungkinkan pengguna memeriksa riwayat perjalanan paket berdasarkan nomor resi. Sistem menyediakan dua resi contoh (`KBX-202601` dan `KBX-202602`) serta mendukung pelacakan resi baru yang dibuat dari formulir pemesanan pada sesi berjalan.

6. **Formulir Pemesanan dan Estimasi Biaya (`#pemesanan`)**
   Pengguna dapat mengisi data pemesan/PIC, nomor telepon, kategori berat barang, jumlah unit, pilihan layanan (`Kilat Express`, `Reguler`, atau `Ambil di Gudang`), alamat tujuan, dan catatan. Panel samping akan menghitung estimasi ongkos kirim secara otomatis, menerbitkan nomor resi baru dengan format `KBX-...` setelah formulir dikirim, serta mencatatnya pada daftar pesanan terbaru selama sesi browser aktif.

## Cara Menjalankan Proyek

1. Pastikan seluruh file dan folder `Aset/` berada dalam satu direktori yang sama.
2. Buka file `index.html` menggunakan peramban web modern (seperti Google Chrome, Microsoft Edge, atau Mozilla Firefox).
3. Pastikan perangkat terhubung ke internet agar Bootstrap, Bootstrap Icons, dan Google Fonts dapat dimuat dari CDN.
"# PROJEK-DESIGN-WEB" 
"# PROJEK-DEISGN-WEB" 
"# PROJEK-DEISGN-WEB" 
"# PROJEK-DEISGN-WEB" 
"# PROJEK-DESIGN-WEB" 
