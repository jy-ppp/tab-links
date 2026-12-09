## Judul di Chrome Web Store
Tautan Tab – Salin URL Tab dan Buka Banyak Tautan

## Deskripsi singkat
Satu ekstensi sumber terbuka untuk menyalin URL tab dan membuka banyak tautan tanpa membaca papan klip atau mengakses jaringan.

## Deskripsi lengkap

Ekstensi Chrome ini menyalin URL dari tab yang dipilih, jendela saat ini, atau semua jendela, dan membuka banyak alamat sekaligus dari daftar yang Anda tempel. Pemrosesan berlangsung di perangkat Anda tanpa membaca papan klip atau mengirim permintaan jaringan. Kodenya menggunakan Manifest V3, berlisensi MIT, dan antarmukanya tersedia dalam lebih dari sepuluh bahasa.

### Bagaimana cara menggunakannya?

Klik ikon di bilah alat dan pilih cakupan. Hasilnya berisi satu alamat per baris. Klik kanan halaman web atau ikon ekstensi untuk melihat ketiga cakupan. Jika Chrome mendukung menu di bilah tab, klik kanan di sana untuk langsung menyalin tab yang dipilih. Untuk membuka daftar, tempelkan ke panel dan pilih **Buka semua**. Anda bisa menggunakan jendela saat ini atau jendela baru. Atur pintasan sendiri di `chrome://extensions/shortcuts`. Alamat dibuka sesuai urutan daftar, termasuk yang muncul lebih dari sekali.

### Untuk apa keempat izin itu?

`tabs` mengambil alamat tab, `contextMenus` menambahkan menu, `clipboardWrite` menulis hasil ke papan klip, dan `offscreen` memungkinkan penulisan di latar belakang melalui menu atau pintasan. Ekstensi ini tidak meminta akses ke situs web dan tidak mengumpulkan data.

### Bisakah saya menempel teks biasa?

Bisa. Panel mengenali alamat HTTP dan HTTPS di dalam teks.

[Izin](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/manifest.json) · [Privasi](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/PRIVACY.md) · [Pengujian penyalinan dan pembukaan](https://github.com/jy-ppp/tab-links-copy-open-urls/blob/main/urls.test.js)

Kode sumber tersedia di GitHub, dan jika ekstensi ini bermanfaat, silakan beri bintang. https://github.com/jy-ppp/tab-links-copy-open-urls
