WEBGIS BINJAI — DASHBOARD (HASIL PENGEMBANGAN QGIS2WEB)

Cara menjalankan:
1. Ekstrak seluruh folder.
2. Buka folder ini di VS Code.
3. Jalankan index.html menggunakan ekstensi Live Server (klik kanan index.html > Open with Live Server).
4. Jangan memindahkan index.html terpisah dari folder layers, styles, resources, dan webfonts.

File tambahan:
- dashboard.css : tata letak dashboard dan responsif.
- dashboard.js  : statistik, pencarian, filter kategori, dan filter kecamatan.

Catatan teknis:
- Peta tetap memakai OpenLayers dan layer hasil ekspor qgis2web.
- Filter kecamatan dihitung secara spasial dari posisi titik terhadap polygon administrasi karena atribut WADMKC pada data ekspor kosong.
- Angka statistik dihitung langsung dari fitur pada layer titik.
- Basemap tetap Esri World Imagery. Koneksi internet dibutuhkan untuk memuat tile basemap dan Google Fonts.
- Jangan hapus atau ubah nama file di dalam layers/, styles/, resources/, dan webfonts/ tanpa memperbarui pemanggilannya di index.html.
- Filter kecamatan sekarang memusatkan peta ke wilayah terpilih, menyisakan poligon kecamatan tersebut, dan menyaring titik fasilitas serta sungai yang beririsan.
- Panel Interaksi Tambahan menyediakan pengukuran jarak garis: tekan Mulai, klik titik-titik pada peta, lalu klik dua kali untuk menyelesaikan. Gunakan Hapus untuk membersihkan hasil.
