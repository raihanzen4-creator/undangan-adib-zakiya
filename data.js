/**
 * ============================================================================
 * MASTER DATA UNDANGAN PERNIKAHAN DIGITAL
 * ============================================================================
 * Cukup edit isi file ini setiap kali ada klien baru!
 * Urutan bagian di bawah ini disusun SAMA PERSIS dengan Google Form klien
 * agar tinggal copy-paste tanpa perlu mengubah kode HTML/CSS/JS.
 * ============================================================================
 */

window.WEDDING_DATA = {
  // ==========================================================================
  // 0. PENGATURAN BRAND & TEMA WARNA
  // ==========================================================================
  brand: {
    name: "ihan.zf",                  // Nama brand kamu di footer ("Made with ♥ by ...")
    logoImage: "assets/images/footer-brand-ihan.png", // Logo footer custom (kosongkan "" untuk teks biasa)
    instagramUrl: "https://instagram.com/ihan.zf",    // Link Instagram brand kamu (kosongkan "" jika tidak perlu)
    showWatermark: false,             // true = tampilkan watermark kecil di pojok, false = sembunyikan
  },

  theme: {
    bgCream: "#F4EFE1",               // Warna latar utama (ivory cream hangat selaras ilustrasi)
    bgCard: "#FFFFFF",                // Warna kartu/form lembut
    textPrimary: "#3B3832",           // Warna teks utama (charcoal hangat)
    textMuted: "#746E64",             // Warna teks sekunder
    accentYellow: "#E8B526",          // Warna tombol CTA (marigold / mustard)
    accentYellowHover: "#D9A418",     // Warna tombol saat disentuh
    accentGreen: "#7A936B",           // Warna aksen hijau lembut (bukit/daun)
  },

  // ==========================================================================
  // 1. COVER & KONSEP UMUM (Sesuai Section 1 Google Form)
  // ==========================================================================
  cover: {
    language: "en",                   // Pilihan: "en" (Bahasa Inggris) atau "id" (Bahasa Indonesia)
    coupleShortName: "Adib & Zakya",  // Nama panggilan pasangan (otomatis tampil di langit beranimasi, cover, & penutup)
    coupleLine1: "Adib",              // Baris 1 teks besar di langit awan
    coupleLine2: "& Zakya",           // Baris 2 teks besar di langit awan
    mainDate: "2026-12-26",           // Format WAJIB: YYYY-MM-DD (dipakai untuk Cover & Save the Date)
    defaultGuestName: "Tamu Undangan", // Ditampilkan jika link dibuka tanpa ?to=Nama+Tamu
    // Video animasi opening UTUH (tanpa mengubah tulisan apa pun di dalam video).
    // Kosongkan "" jika ingin memakai cover gambar statis + teks HTML dari data.js.
    openingVideo: "assets/video/opening-cover.mp4",
    openingPoster: "assets/images/opening-poster.jpg",
    openingVideoFullFrame: true,      // true = tampilkan video opening 100% utuh apa adanya (klik langsung di tombol Open Invitation dalam video)
    openingBgColor: "#505C48",        // Warna latar sage-green serasi dengan tepi video opening
    coverImage: "assets/images/couple-cover.jpg", // Gambar cover statis (dipakai saat openingVideo kosong)
  },

  hero: {
    // Gambar penuh halaman pertama setelah klik Open Invitation (menggantikan blok "We're Getting Married!" + pemutar musik).
    // Kosongkan "" jika ingin memakai tampilan teks & kartu musik HTML bawaan.
    fullBannerImage: "assets/images/hero-getting-married.jpg",
  },

  music: {
    enabled: true,                    // true = aktifkan pemutar musik, false = sembunyikan
    // Taruh file MP3 klien di folder assets/audio/ lalu isi misal: "assets/audio/backsound.mp3"
    // Jika dibiarkan kosong "", template otomatis memutar melodi piano lembut bawaan.
    audioSrc: "assets/audio/backsound.mp3?v=2",
    songTitle: "Ini Abadi — Perunggu",
    promptText: "",                   // Kosongkan "" untuk teks default sesuai bahasa
  },

  // ==========================================================================
  // 2. KUTIPAN / AYAT & SALAM PEMBUKA (Sesuai Section 2 Google Form)
  // ==========================================================================
  quote: {
    enabled: true,                    // false = sembunyikan bagian kutipan
    // Gambar langit awan bersih + pasangan di bukit (teks Surah Ar-Rum & nama pasangan dianimasikan hidup di atasnya!).
    // Kosongkan "" jika ingin memakai tampilan polos tanpa langit awan.
    fullBannerImage: "assets/images/quote-hill-clean.jpg",
    // Jika teks dikosongkan "", otomatis pakai QS. Ar-Rum ayat 21 sesuai bahasa (en/id)
    text: "",
    source: "",                       // Contoh: "Surah Ar-Rum 21"
    hillIllustration: "assets/images/couple-hill-dance.jpg",
  },

  greeting: {
    showBismillah: true,              // true = tampilkan kaligrafi Bismillah Arab
    sageTheme: true,                  // true = latar hijau sage #59654D dengan renda putih & ilustrasi bingkai emas
    bismillahImage: "assets/images/bismillah-white.png", // Kaligrafi Bismillah putih transparan
    bridePortraitArt: "assets/images/bride-frame-art.jpg", // Potret mempelai wanita berbingkai emas & siluet buket
    groomPortraitArt: "assets/images/groom-frame-art.jpg", // Potret mempelai pria berbingkai emas & siluet garis emas
    salutation: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    // Kosongkan "" untuk kalimat pembuka default sesuai bahasa
    introMessage: "",
  },

  // ==========================================================================
  // 3. DATA MEMPELAI (Sesuai Section 3 Google Form)
  // ==========================================================================
  couple: {
    bride: {
      fullName: "Zakyatur Rosydah",
      // Contoh: "Putri tercinta dari Bapak ... dan Ibu ..." atau "The beloved daughter of Mr. ... and Mrs. ..."
      parentsLine: "The beloved daughter of Mr. Hendra Wijaya and Mrs. Ratna Sari",
    },
    groom: {
      fullName: "Adib",
      parentsLine: "The beloved son of Mr. Budi Santoso (Alm.) and Mrs. Dewi Lestari",
    },
  },

  // ==========================================================================
  // 4. SAVE THE DATE & DETAIL ACARA 1 (Sesuai Section 4 Google Form)
  // ==========================================================================
  saveTheDate: {
    enabled: true,
    skyTheme: true,                   // true = latar awan biru watercolor yang memudar halus ke krem (seperti IG)
    skyBackground: "assets/images/save-date-sky.jpg",
    venueIllustration: "assets/images/save-date-venue.jpg", // Ilustrasi line-art gedung venue
  },

  event1: {
    enabled: true,
    title: "Akad",                    // Contoh: "Akad" / "Akad Nikah" / "Holy Matrimony"
    date: "2026-12-26",               // Format: YYYY-MM-DD
    time: "09.00 – 10.30 WIB",
    venueName: "Masjid Agung Sunda Kelapa",
    address: "Jl. Taman Sunda Kelapa No.16, RT.6/RW.4, Menteng, Kec. Menteng, Kota Jakarta Pusat 10310",
    mapsUrl: "https://maps.google.com/?q=Masjid+Agung+Sunda+Kelapa+Jakarta",
    showMapButton: false,             // true = tampilkan tombol See Location di Acara 1 juga
  },

  // ==========================================================================
  // 5. DETAIL ACARA 2 / RESEPSI (Sesuai Section 5 Google Form)
  // ==========================================================================
  event2: {
    enabled: true,                    // Ubah ke false jika klien hanya memiliki 1 acara
    title: "Wedding Reception",       // Contoh: "Wedding Reception" / "Resepsi Pernikahan"
    date: "2026-12-26",               // Format: YYYY-MM-DD
    time: "19.00 – 21.30 WIB",
    venueName: "Amanaia Menteng",
    address: "Jl. Prajurit KKO Usman dan Harun No.12, RT.3/RW.1, Kwitang, Kec. Senen, Kota Jakarta Pusat, DKI Jakarta 10410",
    mapsUrl: "https://maps.google.com/?q=Amanaia+Menteng+Jakarta",
    showMapButton: true,
  },

  // ==========================================================================
  // 6. THE WEDDING GIFT (Sesuai Section 6 Google Form)
  // ==========================================================================
  weddingGift: {
    enabled: true,                    // Ubah ke false jika klien tidak ingin menampilkan Wedding Gift
    message: "",                      // Kosongkan "" untuk pesan default sesuai bahasa
    accounts: [
      {
        bank: "BCA",
        logo: "assets/images/logo-bca.png",
        number: "0031433117",
        holder: "Adib",
      },
      {
        bank: "Mandiri",
        logo: "assets/images/logo-mandiri.png",
        number: "9000024570302",
        holder: "Zakiyatur Rosydah",
      },
      // Bisa tambah rekening ke-3 atau hapus salah satu jika cuma 1 rekening
    ],
    whatsappGift: {
      enabled: true,                  // true = tampilkan bagian konfirmasi alamat kirim kado via WA
      note: "",                       // Kosongkan "" untuk teks default sesuai bahasa
      phoneNumber: "628154058831",    // 08154058831 (format internasional tanpa "+")
      prefilledMessage: "Halo, saya ingin mengirimkan kado pernikahan. Boleh minta alamat pengirimannya?",
    },
  },

  // ==========================================================================
  // 7. FITUR TAMBAHAN: RSVP, WISH, COUNTDOWN & CALENDAR (Section 7 Form)
  // ==========================================================================
  features: {
    rsvp: {
      enabled: true,                  // true = tampilkan form RSVP
      maxGuests: 5,                   // Pilihan dropdown jumlah tamu (1 s/d maxGuests)
    },
    wish: {
      enabled: true,                  // true = tampilkan kolom Ucapan & Doa
      pageSize: 4,                    // Jumlah ucapan yang tampil awal sebelum klik "Load More"
      // Ucapan contoh awal (hanya dipakai saat mode demo / Google Sheets belum disambungkan)
      demoWishes: [
        {
          name: "Dina & Fajar",
          message: "MasyaAllah, selamat menempuh hidup baru Adib & Zakya! Semoga menjadi keluarga sakinah, mawaddah, warahmah sampai akhir hayat. Aamiin.",
          time: "2 hours ago",
        },
        {
          name: "Ayu Rahmawati",
          message: "Happy wedding!! Can't wait to celebrate your special day together. Wishing you endless love and laughter.",
          time: "5 hours ago",
        },
        {
          name: "Reza Mahendra",
          message: "Selamat berbahagia bro Adib & Zakya! Lancar-lancar sampai hari H, semoga selalu kompak dan penuh berkah.",
          time: "1 day ago",
        },
      ],
    },
    countdown: {
      enabled: true,
      targetEvent: "event2",          // Pilihan: "event1" atau "event2"
      targetTimeStart: "19:00",       // Jam mulai acara target (HH:MM, format 24 jam)
      targetTimeEnd: "21:30",         // Jam selesai acara target (untuk tombol Add to Calendar)
      timezoneOffset: "+07:00",       // WIB = "+07:00", WITA = "+08:00", WIT = "+09:00"
    },
    closing: {
      // Gambar latar penuh penutup "See you there!" + pasangan duduk di bukit (teks & timer dianimasikan hidup di atasnya!).
      // Kosongkan "" jika ingin memakai tampilan penutup krem polos.
      fullSceneImage: "assets/images/closing-scene-clean.jpg",
      illustration: "assets/images/couple-hill-closing.jpg",
    },
  },

  // ==========================================================================
  // 8. INTEGRASI BACKEND RSVP & WISH (GOOGLE SHEETS - OPSIONAL)
  // ==========================================================================
  integrations: {
    // URL Web App Google Apps Script — otomatis menyimpan RSVP & Wish ke Spreadsheet "RSVP & Wish - Adib & Zakiya"
    googleSheetsUrl: "https://script.google.com/macros/s/AKfycbz-vYHs0nrETrfkr9XRNItryCH_UV42LD421VmIFIUG8RrWiBnmoq5wTrouZLLYmrwPVg/exec",
  },
};
