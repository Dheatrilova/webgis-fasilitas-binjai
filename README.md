# WebGIS Fasilitas Pelayanan Publik Kota Binjai

Dashboard WebGIS interaktif yang menampilkan persebaran fasilitas pelayanan publik di **Kota Binjai, Sumatera Utara**: pendidikan, pemerintahan, puskesmas, rumah sakit, dan arena olahraga. Peta berjalan langsung di browser tanpa server atau basis data.

Proyek ini dibuat dengan mengolah data spasial di **QGIS**, mengekspornya menjadi peta web dengan plugin **qgis2web** (berbasis **OpenLayers**), lalu mengembangkannya menjadi dashboard menggunakan HTML, CSS, dan JavaScript.

![Tampilan dashboard](docs/screenshots/dashboard.png)

## Fitur

- **Kartu statistik**: total fasilitas dan jumlah fasilitas pendidikan, pemerintahan, serta kesehatan.
- **Pencarian nama** fasilitas.
- **Filter kecamatan**: peta otomatis memusatkan tampilan ke kecamatan terpilih.
- **Filter kategori** fasilitas, serta tombol **Reset filter**.
- **Jendela informasi (popup)**: klik titik, poligon kecamatan, atau garis sungai untuk melihat atributnya.
- **Layer Control**: pilih peta dasar (Esri Satellite atau OpenStreetMap) dan tampilkan atau sembunyikan 7 layer tematik.
- **Alat ukur jarak** pada peta (meter atau kilometer).
- **Lokasi Saya**: menampilkan posisi pengguna pada peta.
- **Zoom wilayah** dan **layar penuh**.
- Tampilan responsif untuk layar kecil.

## Data

Seluruh layer berskala 1:50.000, disimpan sebagai GeoJSON di folder `layers/`.

| Layer | Geometri | Jumlah |
| --- | --- | --- |
| Batas administrasi kecamatan | Poligon | 5 |
| Arena olahraga | Titik | 1 |
| Pemerintahan | Titik | 59 |
| Pendidikan | Titik | 72 |
| Puskesmas | Titik | 10 |
| Rumah sakit | Titik | 2 |
| Sungai | Garis | 86 |

Total terdapat **144 titik fasilitas**. Kecamatan pada data: Binjai Barat, Binjai Kota, Binjai Selatan, Binjai Timur, dan Binjai Utara.

## Teknologi

- [QGIS](https://qgis.org/) dan [qgis2web](https://github.com/tomchadwin/qgis2web) untuk pengolahan dan ekspor peta
- [OpenLayers](https://openlayers.org/) 10.7.0 untuk peta interaktif
- HTML, CSS, dan JavaScript untuk dashboard
- Font Awesome untuk ikon
- Peta dasar: Esri World Imagery dan OpenStreetMap

## Cara Menjalankan

### Kebutuhan

- Browser modern (Chrome, Edge, atau Firefox)
- [Visual Studio Code](https://code.visualstudio.com/) dengan ekstensi **Live Server**
- Koneksi internet, untuk memuat peta dasar dan font

### Langkah

1. Unduh atau *clone* repositori ini.
   ```bash
   git clone https://github.com/USERNAME/NAMA-REPO.git
   ```
2. Buka folder proyek di Visual Studio Code.
3. Pasang ekstensi **Live Server** (bila belum ada).
4. Klik kanan `index.html`, lalu pilih **Open with Live Server**.
5. Dashboard akan terbuka di browser.

> **Penting:** jangan memindahkan `index.html` terpisah dari folder `layers`, `styles`, `resources`, dan `webfonts`, karena peta tidak akan tampil.

**Alternatif tanpa VS Code:** buka terminal di folder proyek, jalankan `python -m http.server 8000`, lalu buka `http://localhost:8000` di browser.

## Cara Menggunakan

### 1. Melihat ringkasan data

Panel kiri menampilkan jumlah fasilitas. Saat halaman dibuka, peta menampilkan seluruh wilayah Kota Binjai.

### 2. Mencari dan menyaring fasilitas

| Langkah | Fungsi |
| --- | --- |
| Ketik di kolom **Nama fasilitas** | Menampilkan fasilitas yang namanya mengandung kata tersebut |
| Pilih **Kecamatan** | Peta zoom ke kecamatan, hanya fasilitas di wilayah itu yang tampil |
| Pilih **Kategori fasilitas** | Menampilkan satu kategori saja |
| Klik **Reset filter** | Mengembalikan semua filter ke kondisi awal |

Ketiga filter dapat dipakai bersamaan. Jumlah hasil ditampilkan di bawah tombol Reset filter.

### 3. Melihat informasi objek

Klik titik fasilitas, poligon kecamatan, atau garis sungai pada peta. Jendela informasi muncul berisi nama dan atribut objek.

### 4. Mengatur layer dan peta dasar

1. Klik **ikon layer** di pojok kanan atas peta.
2. Pada bagian **BASEMAP**, pilih *Esri Satellite* atau *OpenStreetMap*.
3. Pada bagian **LAYER TEMATIK**, centang atau hilangkan centang untuk menampilkan atau menyembunyikan layer.

### 5. Mengukur jarak

1. Klik tombol **ukur** (ikon penggaris).
2. Klik titik-titik pada peta untuk membuat garis.
3. Klik dua kali untuk menyelesaikan. Jarak tampil dalam meter atau kilometer.
4. Klik tombol **×** untuk menghapus hasil pengukuran.

### 6. Menampilkan lokasi saya

Klik tombol **Lokasi Saya**, lalu izinkan akses lokasi pada browser. Posisimu akan ditandai pada peta.

### 7. Tampilan peta

- **Zoom wilayah**: kembali menampilkan seluruh Kota Binjai.
- **Layar penuh**: memperbesar peta ke layar penuh.

## Struktur Folder

```
webgis-binjai/
├── index.html          # halaman utama dashboard
├── dashboard.css       # tata letak dan tampilan
├── dashboard.js        # statistik, pencarian, filter, popup, ukur jarak, lokasi
├── layers/             # data layer GeoJSON dan definisi layer
├── styles/             # gaya simbol dan gambar legenda
├── resources/          # OpenLayers, proj4, dan pustaka hasil qgis2web
├── images/             # gambar ikon
└── webfonts/           # font ikon
```
