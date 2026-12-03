/**
 * ============================================================================
 * MASTER DATA UNDANGAN PERNIKAHAN DIGITAL — ADIB & ZAKIYA
 * ============================================================================
 * Data di bawah ini sudah disesuaikan 100% dengan jawaban Google Form klien.
 * Urutan bagian sama persis dengan Google Form agar mudah diedit ulang.
 * ============================================================================
 */

window.WEDDING_DATA = {
  // ==========================================================================
  // 0. PENGATURAN BRAND & TEMA WARNA
  // ==========================================================================
  brand: {
    name: "ihan.zf",
    logoImage: "assets/images/footer-brand-ihan.png",
    instagramUrl: "https://instagram.com/ihan.zf",
    showWatermark: false,
  },

  theme: {
    bgCream: "#F4EFE1",
    bgCard: "#FFFFFF",
    textPrimary: "#3B3832",
    textMuted: "#746E64",
    accentYellow: "#E8B526",
    accentYellowHover: "#D9A418",
    accentGreen: "#7A936B",
  },

  // ==========================================================================
  // 1. COVER & KONSEP UMUM (Sesuai Section 1 Google Form)
  // ==========================================================================
  cover: {
    language: "id",                   // Pilihan dari Form: Bahasa Indonesia
    coupleShortName: "Adib & Zakiya",
    coupleLine1: "Adib",
    coupleLine2: "& Zakiya",
    mainDate: "2026-12-26",           // Sabtu, 26 Desember 2026
    defaultGuestName: "Tamu Undangan",
    openingVideo: "assets/video/opening-cover.mp4?v=3",
    openingPoster: "assets/images/opening-poster.jpg?v=3",
    openingVideoFullFrame: true,
    openingBgColor: "#5C6F53",
    coverImage: "assets/images/couple-cover.jpg",
  },

  hero: {
    fullBannerImage: "assets/images/hero-getting-married.jpg?v=3",
  },

  music: {
    enabled: true,
    audioSrc: "assets/audio/backsound.mp3?v=2",
    songTitle: "Ini Abadi — Perunggu",
    promptText: "",
  },

  // ==========================================================================
  // 2. KUTIPAN / AYAT & SALAM PEMBUKA (Sesuai Section 2 Google Form)
  // ==========================================================================
  quote: {
    enabled: true,
    fullBannerImage: "assets/images/quote-hill-clean.jpg?v=3",
    text: "",                         // Default QS. Ar-Rum ayat 21
    source: "",
    hillIllustration: "assets/images/couple-hill-dance.jpg",
  },

  greeting: {
    showBismillah: true,
    sageTheme: true,
    bismillahImage: "assets/images/bismillah-white.png",
    bridePortraitArt: "assets/images/bride-frame-art.jpg?v=3",
    groomPortraitArt: "assets/images/groom-frame-art.jpg?v=3",
    salutation: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
    introMessage: "",
  },

  // ==========================================================================
  // 3. DATA MEMPELAI (Sesuai Section 3 Google Form)
  // ==========================================================================
  couple: {
    bride: {
      fullName: "Zakiyatur Rosyidah",
      parentsLine: "Putri tercinta dari Bapak Wahyudi & Ibu Nurhamidah",
    },
    groom: {
      fullName: "Adib Nurfais",
      parentsLine: "Putra tercinta dari Bapak Imron Rosadi & Ibu Umi Mahyati",
    },
  },

  // ==========================================================================
  // 4. SAVE THE DATE & DETAIL ACARA 1 (Sesuai Section 4 Google Form)
  // ==========================================================================
  saveTheDate: {
    enabled: true,
    skyTheme: true,
    skyBackground: "assets/images/save-date-sky.jpg",
    venueIllustration: "assets/images/save-date-venue.jpg",
  },

  event1: {
    enabled: true,
    title: "Akad Nikah",
    date: "2026-12-26",
    time: "08.30 WIB - selesai",
    venueName: "Masjid Al-Hidayah Blok F Batumarta VI",
    address: "Blok F Batumarta VI, Kec. Madang Suku III, Kab. OKU Timur, Sumatera Selatan",
    mapsUrl: "https://maps.app.goo.gl/QqphX4QGop6J9CaL9?g_st=ac",
    showMapButton: true,
  },

  // ==========================================================================
  // 5. DETAIL ACARA 2 / RESEPSI (Sesuai Section 5 Google Form)
  // ==========================================================================
  event2: {
    enabled: true,
    title: "Resepsi",
    date: "2026-12-26",
    time: "12.00 WIB - selesai",
    venueName: "",
    address: "Blok F Batumarta VI, Kec. Madang Suku III, Kab. OKU Timur, Sumatera Selatan",
    mapsUrl: "https://maps.app.goo.gl/QqphX4QGop6J9CaL9?g_st=ac",
    showMapButton: true,
  },

  // ==========================================================================
  // 6. THE WEDDING GIFT (Sesuai Section 6 Google Form)
  // ==========================================================================
  weddingGift: {
    enabled: true,
    message: "",
    accounts: [
      {
        bank: "Mandiri",
        logo: "assets/images/logo-mandiri.png",
        number: "1120023938231",
        holder: "ZAKIYATUR ROSYIDAH",
      },
      // Rekening 2 ("Nyusul" di form) — hapus tanda komentar di bawah jika sudah ada:
      // {
      //   bank: "BCA",
      //   logo: "assets/images/logo-bca.png",
      //   number: "0000000000",
      //   holder: "ADIB NURFAIS",
      // },
    ],
    whatsappGift: {
      enabled: true,
      note: "",
      phoneNumber: "628154058831",    // 08154058831
      prefilledMessage: "Halo, saya ingin mengirimkan kado pernikahan untuk Adib & Zakiya. Boleh minta alamat pengirimannya?",
    },
  },

  // ==========================================================================
  // 7. FITUR TAMBAHAN: RSVP, WISH, COUNTDOWN & CALENDAR (Section 7 Form)
  // ==========================================================================
  features: {
    rsvp: {
      enabled: false,                 // Pilihan dari Form: Tidak
      maxGuests: 5,
    },
    wish: {
      enabled: true,                  // Pilihan dari Form: Ya
      pageSize: 4,
      demoWishes: [
        {
          name: "Dina & Fajar",
          message: "MasyaAllah, selamat menempuh hidup baru Adib & Zakiya! Semoga menjadi keluarga sakinah, mawaddah, warahmah sampai akhir hayat. Aamiin.",
          time: "2 jam lalu",
        },
      ],
    },
    countdown: {
      enabled: true,
      targetEvent: "event1",          // Pilihan dari Form: Acara 1 (Akad Nikah)
      targetTimeStart: "08:30",
      targetTimeEnd: "11:00",
      timezoneOffset: "+07:00",
    },
    closing: {
      fullSceneImage: "assets/images/closing-scene-clean.jpg?v=3",
      illustration: "assets/images/couple-hill-closing.jpg",
    },
  },

  // ==========================================================================
  // 8. INTEGRASI BACKEND RSVP & WISH (GOOGLE SHEETS)
  // ==========================================================================
  integrations: {
    googleSheetsUrl: "https://script.google.com/macros/s/AKfycbz-vYHs0nrETrfkr9XRNItryCH_UV42LD421VmIFIUG8RrWiBnmoq5wTrouZLLYmrwPVg/exec",
  },
};
