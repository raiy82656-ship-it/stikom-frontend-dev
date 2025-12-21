# Mini SPA (Single Page Application)

Aplikasi ini merupakan Mini Single Page Application (SPA)** sederhana berbasis **HTML, CSS, dan JavaScript tanpa framework.

Aplikasi disediakan untuk tujuan pembelajaran konsep SPA, routing, dan state management sederhana.

---

## Struktur Proyek

```text
/spa2/
│── index.html
│── app.js
│── router.js
│── serve.php
│── store.js
└── /components/
    ├── home/
    │   ├── home.html
    │   └── home.js
    └── about/
        ├── about.html
        └── about.js
```

---

## Cara Menjalankan Aplikasi

Aplikasi Mini SPA ini dapat dijalankan dengan 2 (dua) cara, sesuai kebutuhan.

---

## 1 Menjalankan Langsung melalui Web Server (Document Root)

### Langkah-langkah:

1. Clone repository:

   ```bash
   git clone https://github.com/putuariepra/Stikom-Frontend-Dev-VA244.git
   ```
2. Pindahkan folder proyek ke direktori web server aktif
   (contoh: `htdocs` pada XAMPP atau `www` pada Apache).
3. Akses melalui browser (sesuaikan nama folder dan sub folder dengan kondisi di direktori web server):

   ```text
   http://localhost/folder/subfolder/
   ```

### Kelemahan Metode Ini:

* Jika aplikasi diakses langsung ke route tertentu, misalnya:

  ```text
  http://localhost/spa2/about
  ```
* Web server akan mengembalikan response:

  ```text
  404 Not Found
  ```
* Hal ini terjadi karena web server belum dikonfigurasi untuk mengarahkan semua request ke `index.html`, sebagaimana yang dibutuhkan oleh SPA.

### Catatan:

Metode ini cocok untuk pengujian sederhana, namun tidak optimal untuk pengujian routing SPA tanpa konfigurasi tambahan seperti `.htaccess` atau virtual host.

---

## 2 Menjalankan dengan PHP Built-in Server (Direkomendasikan)

Metode ini menggunakan PHP built-in development server dengan file router `serve.php`.

### Prasyarat:

* PHP sudah terinstall
* PHP versi 7.4 atau lebih baru direkomendasikan

### Langkah-langkah:

1. Masuk ke folder aplikasi:

   ```bash
   cd spa2
   ```
2. Jalankan server:

   ```bash
   php -S localhost:8000 serve.php
   ```
3. Akses aplikasi melalui browser:

   ```text
   http://localhost:8000
   ```

### Keunggulan Metode Ini:

* Routing SPA berjalan dengan baik
* Akses langsung ke route tertentu tetap berfungsi:

  ```text
  http://localhost:8000/home
  http://localhost:8000/about
  ```
* Tidak memerlukan konfigurasi web server tambahan

---

## Tentang `serve.php`

File `serve.php` berfungsi sebagai fallback router yang:

* Mengecek keberadaan file statis
* Mengarahkan seluruh request yang tidak ditemukan ke `index.html`
* Mencegah error 404 Not Found pada client-side routing

File ini mensimulasikan perilaku server produksi untuk aplikasi SPA.