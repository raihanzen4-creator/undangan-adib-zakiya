# Panduan Pemakaian Master Template Undangan Digital

Template ini dirancang supaya kamu bisa **langsung mengganti data klien dalam 5 menit** tanpa perlu bongkar kode HTML/CSS/JavaScript.

---

## Struktur Folder

```text
template-undangan-digital/
├── index.html                   # Halaman utama undangan (jangan diubah kecuali perlu)
├── data.js                      # ★ FILE UTAMA: Semua data klien ada di sini!
├── css/
│   └── style.css                # Styling tampilan & animasi
├── js/
│   └── app.js                   # Mesin penggerak fitur (musik, kalender, RSVP, Wish, countdown)
├── assets/
│   ├── images/                  # Taruh gambar ilustrasi / foto klien di sini
│   │   ├── couple-cover.jpg
│   │   ├── couple-hill-dance.jpg
│   │   ├── venue-lineart.jpg
│   │   └── couple-hill-closing.jpg
│   └── audio/
│       └── song.mp3             # Taruh file musik latar MP3 klien di sini (opsional)
└── google-sheets-script/
    └── Code.gs                  # Script gratis agar RSVP & Wish masuk ke Google Sheets
```

---

## Cara Pakai untuk Klien Baru (Step-by-Step)

1. **Duplikat folder** `template-undangan-digital` lalu beri nama sesuai nama klien (misalnya `undangan-tami-adri`).
2. **Buka `data.js`** lalu ganti datanya sesuai jawaban Google Form klien:
   - `brand.name` → Nama brand undangan kamu di footer.
   - `cover.language` → Pilih `"id"` (Bahasa Indonesia) atau `"en"` (Bahasa Inggris).
   - `cover.coupleShortName` & `cover.mainDate` → Nama panggilan & tanggal utama (`YYYY-MM-DD`).
   - `couple` → Nama lengkap mempelai wanita, pria, dan orang tua.
   - `event1` & `event2` → Detail Akad & Resepsi (ubah `event2.enabled: false` jika klien hanya 1 acara).
   - `weddingGift` → Rekening bank & nomor WA kirim kado (ubah `enabled: false` jika tidak dipakai).
   - `features` → Aktif/nonaktifkan RSVP, Wish, dan pilih target acara Countdown.
3. **Ganti gambar & lagu:**
   - Timpa file gambar di `assets/images/` dengan ilustrasi/foto klien (atau ubah nama file-nya di `data.js`).
   - Taruh file lagu MP3 klien sebagai `assets/audio/song.mp3`. *(Jika tidak ada file MP3, template otomatis memainkan melodi piano lembut bawaan.)*
4. **Sambungkan RSVP & Wish ke Google Sheets (opsional tapi disarankan untuk klien):**
   - Ikuti petunjuk singkat di bagian atas file `google-sheets-script/Code.gs`.
   - Copy URL Web App lalu tempel ke `integrations.googleSheetsUrl` di `data.js`.
5. **Upload / Deploy Gratis:**
   - Tinggal drag-and-drop foldernya ke **Netlify Drop** (app.netlify.com/drop), **Vercel**, atau **GitHub Pages**.

---

## Cara Membuat Link Nama Tamu Otomatis

Tambahkan `?to=Nama+Tamu` di belakang URL undangan. Contoh:

- `https://undangan-klien.netlify.app/?to=Bapak+Budi+Santoso`  
  → Otomatis tampil: **Dear, Bapak Budi Santoso**
- `https://undangan-klien.netlify.app/?to=Siti+%26+Partner`  
  → Otomatis tampil: **Dear, Siti & Partner**
