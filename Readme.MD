# ARR Shop — E-Catalog

Website e-catalog untuk ARR Shop. Data produk diambil dari Google Sheets secara otomatis.

## Setup

### 1. Google Sheets
- Buka `app.js`
- Ganti `SHEET_ID` dengan ID Google Sheets lo
- ID ada di URL Sheets: `https://docs.google.com/spreadsheets/d/INI_SHEET_ID_LO/edit`
- Pastiin Sheets lo sudah di-share: **Anyone with the link can view**

### 2. Nomor WhatsApp
- Di `app.js`, ganti `WA_NUMBER` dengan nomor WA bisnis lo
- Format: `628XXXXXXXXXX` (tanpa + dan spasi)

### 3. Format Google Sheets
Kolom yang dibutuhkan (baris pertama adalah header):

| id | name | category | price | description | image_url | available |
|----|------|----------|-------|-------------|-----------|-----------|
| 1 | Nama Produk | Kategori | 85000 | Deskripsi singkat | https://link-foto.com | TRUE |

- `price` → angka saja, tanpa titik/koma
- `available` → TRUE atau FALSE
- `image_url` → link foto produk (dari ImgBB)

### 4. Foto Produk (via ImgBB)
1. Buka **imgbb.com**
2. Upload foto produk lo
3. Setelah upload, di bagian **Embed codes** ganti dropdown ke **"HTML full linked"**
4. Akan muncul kode seperti ini:
   ```html
   <a href="..."><img src="https://i.ibb.co.com/xxxx/nama-foto.jpg" alt="..." border="0"></a>
   ```
5. Ambil bagian `src="..."` aja, contoh:
   ```
   https://i.ibb.co.com/FLZ2v2Cc/topi-boboiboy.jpg
   ```
6. Paste link itu ke kolom `image_url` di Google Sheets

> Ulangi flow ini untuk setiap foto produk.

### 5. Deploy ke GitHub Pages
1. Buat repo baru di GitHub (misal: `arr-shop`)
2. Upload semua file (index.html, style.css, app.js)
3. Settings → Pages → Source: main branch
4. Website live di: `https://username.github.io/arr-shop`

## Struktur File
```
arr-shop/
├── index.html    ← halaman utama
├── style.css     ← tampilan
├── app.js        ← logic + konfigurasi
└── README.md
```

## Update Produk
Cukup edit Google Sheets lo — website otomatis update tanpa perlu edit kode apapun.