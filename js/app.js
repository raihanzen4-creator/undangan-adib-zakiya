/**
 * ============================================================================
 * WEDDING INVITATION MASTER TEMPLATE — ENGINE (REVISED WITH RICH MOTION)
 * ============================================================================
 * Membaca seluruh konfigurasi dari window.WEDDING_DATA (data.js)
 * dan menghidupkan seluruh fitur & koreografi animasi scroll.
 * ============================================================================
 */

(function () {
  "use strict";

  const DATA = window.WEDDING_DATA;
  if (!DATA) {
    console.error("WEDDING_DATA tidak ditemukan. Pastikan data.js dimuat sebelum app.js.");
    return;
  }

  // ==========================================================================
  // 1. KAMUS BAHASA (EN & ID)
  // ==========================================================================
  const I18N = {
    en: {
      dear: "Dear,",
      youAreInvited: "You're Invited!",
      openInvitation: "Open Invitation",
      gettingMarried: "We're Getting Married!",
      musicPrompt: 'Click "play" button to listen our song..',
      defaultQuote:
        "And one of His signs is that He created for you spouses from among yourselves so that you may find comfort in them. And He has placed between you compassion and mercy. Surely in this are signs for people who reflect.",
      defaultQuoteSource: "Surah Ar-Rum 21",
      defaultIntro:
        "With the blessing of Allah, together with our families, we invite you to join us in celebrating the union of our love as we become one.",
      theWord: "The",
      brideAndGroom: "BRIDE & GROOM",
      saveTheDate: "Save the Date",
      seeLocation: "See Location",
      weddingGiftCaps: "WEDDING\nGIFT",
      defaultGiftMessage:
        "Your presence is the most meaningful gift of all. We'll be delighted and forever grateful to receive your love. Thank you.",
      copy: "Copy",
      copied: "Copied ✓",
      defaultPhysicalGiftNote:
        "Thinking of sending a gift? Just drop us a message on WhatsApp first and we'll share our address with you!",
      whatsappButton: "Whatsapp Number",
      rsvpLead:
        "We would love to have you at our special moment. Kindly fill in the form below to confirm your attendance.",
      name: "Nama",
      presence: "Attendance",
      attend: "Accept with pleasure",
      decline: "Decline with regret",
      totalGuests: "Total Guest(s)",
      guestOption: (n) => `${n}`,
      send: "Send",
      sending: "Sending...",
      rsvpThanks: "Thank you! Your attendance confirmation has been recorded.",
      rsvpNameRequired: "Please enter your name first.",
      fullName: "Full Name",
      writeMessage: "Write a Message",
      wishPlaceholderName: "Your full name",
      wishPlaceholderMsg: "Write your warmest wishes & prayers...",
      wishThanks: "Thank you for your lovely wishes!",
      wishRequired: "Please fill in both your name and message.",
      loadMore: "Load More",
      seeYouThere: "See you there!",
      days: "Days",
      hours: "Hours",
      mins: "Mins",
      secs: "Secs",
      addToCalendar: "Add to Calendar",
      toastCopied: "Account number copied!",
      toastLiked: "Loved our wedding song ♥",
      toastAdded: "Song saved to favorites",
      months: [
        "January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December",
      ],
      weekdays: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      weekdaysShort: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    },
    id: {
      dear: "Kepada Yth.",
      youAreInvited: "You're Invited!",
      openInvitation: "Buka Undangan",
      gettingMarried: "We're Getting Married!",
      musicPrompt: 'Klik tombol "play" untuk memutar lagu kami..',
      defaultQuote:
        "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
      defaultQuoteSource: "QS. Ar-Rum: 21",
      defaultIntro:
        "Dengan memohon rahmat dan ridho Allah SWT, bersama kedua keluarga besar, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri hari bahagia pernikahan kami.",
      theWord: "Mempelai",
      brideAndGroom: "WANITA & PRIA",
      saveTheDate: "Save the Date",
      seeLocation: "Lihat Lokasi",
      weddingGiftCaps: "WEDDING\nGIFT",
      defaultGiftMessage:
        "Kehadiran dan doa restu Anda adalah hadiah terindah bagi kami. Namun jika berkenan memberikan tanda kasih, dapat disampaikan melalui informasi berikut. Terima kasih.",
      copy: "Salin",
      copied: "Tersalin ✓",
      defaultPhysicalGiftNote:
        "Berencana mengirimkan kado fisik? Silakan hubungi kami lewat WhatsApp terlebih dahulu agar kami bisa membagikan alamat pengiriman.",
      whatsappButton: "Hubungi WhatsApp",
      rsvpLead:
        "Merupakan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir. Mohon konfirmasi kehadiran di bawah ini.",
      name: "Nama Lengkap",
      presence: "Kehadiran",
      attend: "Hadir dengan senang hati",
      decline: "Maaf, berhalangan hadir",
      totalGuests: "Jumlah Tamu",
      guestOption: (n) => `${n} Orang`,
      send: "Kirim",
      sending: "Mengirim...",
      rsvpThanks: "Terima kasih! Konfirmasi kehadiran Anda sudah tercatat.",
      rsvpNameRequired: "Mohon isi nama Anda terlebih dahulu.",
      fullName: "Nama Lengkap",
      writeMessage: "Tulis Ucapan & Doa",
      wishPlaceholderName: "Nama lengkap Anda",
      wishPlaceholderMsg: "Tuliskan ucapan & doa terbaik untuk mempelai...",
      wishThanks: "Terima kasih atas ucapan dan doa baiknya!",
      wishRequired: "Mohon isi nama dan ucapan terlebih dahulu.",
      loadMore: "Muat Lebih Banyak",
      seeYouThere: "Sampai Jumpa!",
      days: "Hari",
      hours: "Jam",
      mins: "Menit",
      secs: "Detik",
      addToCalendar: "Simpan ke Kalender",
      toastCopied: "Nomor rekening berhasil disalin!",
      toastLiked: "Menyukai lagu pernikahan kami ♥",
      toastAdded: "Lagu ditandai sebagai favorit",
      months: [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember",
      ],
      weekdays: ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"],
      weekdaysShort: ["Min", "Sen", "Sel", "Rab", "Kam", "Jum", "Sab"],
    },
  };

  const lang = DATA.cover?.language === "id" ? "id" : "en";
  const T = I18N[lang];

  // ==========================================================================
  // 2. HELPERS
  // ==========================================================================
  const $ = (id) => document.getElementById(id);

  function parseDateISO(isoStr) {
    if (!isoStr) return new Date();
    const parts = isoStr.split("-").map(Number);
    return new Date(parts[0], (parts[1] || 1) - 1, parts[2] || 1);
  }

  function ordinal(day) {
    if (day > 3 && day < 21) return `${day}th`;
    switch (day % 10) {
      case 1: return `${day}st`;
      case 2: return `${day}nd`;
      case 3: return `${day}rd`;
      default: return `${day}th`;
    }
  }

  function formatFullDate(isoStr) {
    const d = parseDateISO(isoStr);
    const weekday = T.weekdays[d.getDay()];
    const day = d.getDate();
    const month = T.months[d.getMonth()];
    const year = d.getFullYear();
    if (lang === "id") {
      return `${weekday}, ${day} ${month} ${year}`;
    }
    return `${weekday}, ${ordinal(day)} ${month} ${year}`;
  }

  function getGuestNameFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const raw = params.get("to") || params.get("tamu") || params.get("guest") || "";
    const cleaned = raw.trim();
    return cleaned || DATA.cover?.defaultGuestName || "Guest";
  }

  let toastTimer = null;
  function showToast(msg) {
    const toast = $("toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitials(name) {
    const parts = String(name || "G").trim().split(/\s+/);
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return parts[0].slice(0, 2).toUpperCase();
  }

  // ==========================================================================
  // 3. APPLY THEME COLORS
  // ==========================================================================
  function applyTheme() {
    const root = document.documentElement;
    const th = DATA.theme || {};
    if (th.bgCream) root.style.setProperty("--bg-cream", th.bgCream);
    if (th.bgCard) root.style.setProperty("--bg-card", th.bgCard);
    if (th.textPrimary) root.style.setProperty("--text-primary", th.textPrimary);
    if (th.textMuted) root.style.setProperty("--text-muted", th.textMuted);
    if (th.accentYellow) root.style.setProperty("--accent-yellow", th.accentYellow);
    if (th.accentYellowHover) root.style.setProperty("--accent-yellow-hover", th.accentYellowHover);
    if (th.accentGreen) root.style.setProperty("--accent-green", th.accentGreen);
  }

  // ==========================================================================
  // 4. POPULATE ALL SECTIONS FROM DATA.JS
  // ==========================================================================
  function populateContent() {
    const guestName = getGuestNameFromUrl();
    const coupleShort = DATA.cover?.coupleShortName || "Bride & Groom";

    document.documentElement.lang = lang;
    document.title = `${coupleShort} — Wedding Invitation`;

    // --- Cover ---
    $("cover-dear").textContent = T.dear;
    $("cover-guest-name").textContent = guestName;
    $("cover-headline").textContent = T.youAreInvited;
    $("cover-couple-name").textContent = coupleShort;
    $("cover-date").textContent = formatFullDate(DATA.cover?.mainDate);
    $("btn-open-label").textContent = T.openInvitation;
    if (DATA.cover?.coverImage) {
      $("cover-image").src = DATA.cover.coverImage;
      $("hero-image").src = DATA.cover.coverImage;
    }

    // Full-Frame Untouched Opening Video Mode (preserves 100% of client's video text & design)
    const openingVideoSrc = (DATA.cover?.openingVideo || "").trim();
    if (openingVideoSrc && DATA.cover?.openingVideoFullFrame !== false) {
      const overlay = $("cover-overlay");
      const stage = $("cover-fullvideo-stage");
      const videoEl = $("cover-video");

      overlay.classList.add("has-opening-video");
      if (DATA.cover.openingBgColor) {
        overlay.style.setProperty("--cover-video-bg", DATA.cover.openingBgColor);
      }
      $("cover-inner").classList.add("hidden");
      stage.classList.remove("hidden");

      if (DATA.cover.openingPoster) {
        videoEl.poster = DATA.cover.openingPoster;
      }
      videoEl.src = openingVideoSrc;
      videoEl.muted = true;
      videoEl.play().catch(() => {});
    }

    // --- Hero & Music ---
    const heroBannerSrc = (DATA.hero?.fullBannerImage || "").trim();
    if (heroBannerSrc) {
      $("section-hero").classList.add("has-hero-banner");
      $("hero-default-block").classList.add("hidden");
      $("hero-banner-stage").classList.remove("hidden");
      $("hero-banner-image").src = heroBannerSrc;
    }

    $("hero-heading").textContent = T.gettingMarried;
    if (!DATA.music?.enabled) {
      $("music-player-block").classList.add("hidden");
    } else {
      $("music-prompt").textContent = DATA.music.promptText || T.musicPrompt;
      $("music-track-title").textContent = DATA.music.songTitle || "Our Wedding Song";
    }

    // --- Quote & Hill Illustration ---
    const quoteBannerSrc = (DATA.quote?.fullBannerImage || "").trim();
    if (!DATA.quote?.enabled) {
      $("quote-default-block").classList.add("hidden");
    } else if (quoteBannerSrc) {
      $("section-hero").classList.add("has-quote-banner");
      $("quote-default-block").classList.add("hidden");
      $("quote-banner-stage").classList.remove("hidden");
      $("quote-banner-image").src = quoteBannerSrc;

      // Populate live animated quote & couple name overlaid on clean watercolor sky
      const qText = DATA.quote.text || T.defaultQuote;
      $("sky-quote-text").textContent = `“${qText}”`;
      $("sky-quote-source").textContent = DATA.quote.source || T.defaultQuoteSource;

      let line1 = DATA.cover?.coupleLine1;
      let line2 = DATA.cover?.coupleLine2;
      if (!line1 || !line2) {
        const parts = coupleShort.split("&").map((s) => s.trim());
        line1 = parts[0] || coupleShort;
        line2 = parts[1] ? `& ${parts[1]}` : "";
      }
      $("sky-couple-line1").textContent = line1;
      $("sky-couple-line2").textContent = line2;
    } else {
      $("quote-text").textContent = DATA.quote.text || T.defaultQuote;
      $("quote-source").textContent = DATA.quote.source || T.defaultQuoteSource;
      if (DATA.quote?.hillIllustration) {
        $("hill-dance-image").src = DATA.quote.hillIllustration;
      } else {
        $("hill-dance-block").classList.add("hidden");
      }
      $("hill-couple-name").textContent = coupleShort;
    }

    // --- Greeting & Bride and Groom ---
    const sageCouple = DATA.greeting?.sageTheme !== false;
    if (sageCouple) {
      $("section-couple").classList.add("is-sage-theme");
      $("section-couple").classList.remove("section-tone-warm");
      $("couple-scallop-top").classList.remove("hidden");
      $("couple-scallop-bottom").classList.remove("hidden");
      $("couple-soft-divider").classList.add("hidden");
    }

    const bismillahImgSrc = (DATA.greeting?.bismillahImage || "").trim();
    if (!DATA.greeting?.showBismillah) {
      $("bismillah-text").classList.add("hidden");
      $("bismillah-img-wrap").classList.add("hidden");
    } else if (bismillahImgSrc) {
      $("bismillah-text").classList.add("hidden");
      $("bismillah-img-wrap").classList.remove("hidden");
      $("bismillah-img").src = bismillahImgSrc;
    }

    const brideArtSrc = (DATA.greeting?.bridePortraitArt || "").trim();
    if (brideArtSrc) {
      $("bride-art-stage").classList.remove("hidden");
      $("bride-art-img").src = brideArtSrc;
    }

    const groomArtSrc = (DATA.greeting?.groomPortraitArt || "").trim();
    if (groomArtSrc) {
      $("groom-art-stage").classList.remove("hidden");
      $("groom-art-img").src = groomArtSrc;
    }

    $("salutation-text").textContent = DATA.greeting?.salutation || "";
    if (!DATA.greeting?.salutation) $("salutation-text").classList.add("hidden");
    $("intro-message").textContent = DATA.greeting?.introMessage || T.defaultIntro;

    $("couple-heading-top").textContent = T.theWord;
    $("couple-heading-main").textContent = T.brideAndGroom;
    $("bride-name").textContent = DATA.couple?.bride?.fullName || "";
    $("bride-parents").textContent = DATA.couple?.bride?.parentsLine || "";
    $("groom-name").textContent = DATA.couple?.groom?.fullName || "";
    $("groom-parents").textContent = DATA.couple?.groom?.parentsLine || "";

    // --- Save the Date Calendar Strip (with watercolor sky & stroke-animated SVG heart) ---
    if (!DATA.saveTheDate?.enabled) {
      $("section-save-date").classList.add("hidden");
    } else {
      const skyBgSrc = (DATA.saveTheDate?.skyBackground || "").trim();
      if (DATA.saveTheDate?.skyTheme !== false && skyBgSrc) {
        $("section-save-date").classList.add("has-sky-bg");
        const skyEl = $("save-date-sky-bg");
        skyEl.style.backgroundImage = `url("${skyBgSrc}")`;
        skyEl.classList.remove("hidden");
      }
      renderCalendarStrip(DATA.cover?.mainDate);
      if (DATA.saveTheDate?.venueIllustration) {
        $("venue-image").src = DATA.saveTheDate.venueIllustration;
      } else {
        $("venue-illustration-wrap").classList.add("hidden");
      }
    }

    // --- Events (Event 1 & Event 2) ---
    populateEvent("event1", DATA.event1);
    populateEvent("event2", DATA.event2);
    if (!DATA.event1?.enabled && !DATA.event2?.enabled) {
      $("section-events").classList.add("hidden");
    }

    // --- Wedding Gift ---
    if (!DATA.weddingGift?.enabled) {
      $("section-gift").classList.add("hidden");
    } else {
      $("gift-heading-top").textContent = T.theWord;
      $("gift-heading-main").innerHTML = T.weddingGiftCaps.replace("\n", "<br />");
      $("gift-message").textContent = DATA.weddingGift.message || T.defaultGiftMessage;
      renderBankAccounts(DATA.weddingGift.accounts || []);

      const wa = DATA.weddingGift.whatsappGift;
      if (!wa?.enabled || !wa.phoneNumber) {
        $("physical-gift-block").classList.add("hidden");
      } else {
        $("physical-gift-note").textContent = wa.note || T.defaultPhysicalGiftNote;
        $("btn-whatsapp-label").textContent = T.whatsappButton;
        const cleanPhone = String(wa.phoneNumber).replace(/[^\d]/g, "");
        const waMsg = encodeURIComponent(wa.prefilledMessage || "");
        $("btn-whatsapp-gift").href = `https://wa.me/${cleanPhone}${waMsg ? `?text=${waMsg}` : ""}`;
      }
    }

    // --- RSVP ---
    if (!DATA.features?.rsvp?.enabled) {
      $("section-rsvp").classList.add("hidden");
      $("section-wish").classList.add("is-first-sky-card");
    } else {
      $("rsvp-lead").textContent = T.rsvpLead;
      $("label-rsvp-name").textContent = T.name;
      $("label-rsvp-presence").textContent = T.presence;
      $("opt-rsvp-attend").textContent = T.attend;
      $("opt-rsvp-decline").textContent = T.decline;
      $("label-rsvp-guests").textContent = T.totalGuests;
      $("btn-rsvp-label").textContent = T.send;

      if (guestName && guestName !== DATA.cover?.defaultGuestName) {
        $("rsvp-name").value = guestName;
      }

      const maxG = Math.max(1, Number(DATA.features.rsvp.maxGuests) || 5);
      const selectEl = $("rsvp-guests");
      selectEl.innerHTML = "";
      for (let i = 1; i <= maxG; i++) {
        const opt = document.createElement("option");
        opt.value = String(i);
        opt.textContent = T.guestOption(i);
        selectEl.appendChild(opt);
      }
    }

    // --- Wish ---
    if (!DATA.features?.wish?.enabled) {
      $("section-wish").classList.add("hidden");
    } else {
      $("label-wish-name").textContent = T.fullName;
      $("label-wish-message").textContent = T.writeMessage;
      $("wish-name").placeholder = T.wishPlaceholderName;
      $("wish-message").placeholder = T.wishPlaceholderMsg;
      $("btn-wish-label").textContent = T.send;
      $("btn-wish-more").textContent = T.loadMore;

      if (guestName && guestName !== DATA.cover?.defaultGuestName) {
        $("wish-name").value = guestName;
      }
    }

    // --- Countdown & Closing ---
    if (!DATA.features?.countdown?.enabled) {
      $("countdown-block").classList.add("hidden");
    } else {
      $("closing-heading").textContent = T.seeYouThere;
      $("cd-label-days").textContent = T.days;
      $("cd-label-hours").textContent = T.hours;
      $("cd-label-mins").textContent = T.mins;
      $("cd-label-secs").textContent = T.secs;
      $("btn-calendar-label").textContent = T.addToCalendar;
      setupCountdownAndCalendar();
    }

    // --- Closing Full Scene vs Default Illustration ---
    const closingSceneSrc = (DATA.features?.closing?.fullSceneImage || "").trim();
    if (closingSceneSrc) {
      $("section-closing").classList.add("has-closing-scene");
      $("closing-scene-bg").src = closingSceneSrc;
      $("closing-scene-bg").classList.remove("hidden");
      $("closing-default-feature").classList.add("hidden");
    } else if (DATA.features?.closing?.illustration) {
      $("closing-image").src = DATA.features.closing.illustration;
    }
    $("closing-couple-name").textContent = coupleShort;

    // --- Footer & Watermark ---
    const brandName = DATA.brand?.name || "ihan.zf";
    $("footer-brand-name").textContent = brandName;

    const brandLogoSrc = (DATA.brand?.logoImage || "").trim();
    if (brandLogoSrc) {
      $("footer-brand-logo").src = brandLogoSrc;
      $("footer-logo-wrap").classList.remove("hidden");
      $("footer-credit-text").classList.add("hidden");
    }

    if (DATA.brand?.instagramUrl) {
      $("footer-ig-link").href = DATA.brand.instagramUrl;
    } else {
      $("footer-ig-link").classList.add("hidden");
    }
    if (DATA.brand?.showWatermark) {
      const wm = $("brand-watermark");
      wm.textContent = brandName;
      wm.classList.remove("hidden");
    }
  }

  function populateEvent(prefix, ev) {
    const block = $(`${prefix}-block`);
    if (!ev || !ev.enabled) {
      block.classList.add("hidden");
      return;
    }
    $(`${prefix}-title`).textContent = ev.title || "";
    $(`${prefix}-date`).textContent = formatFullDate(ev.date);
    $(`${prefix}-time`).textContent = ev.time || "";
    const venueEl = $(`${prefix}-venue`);
    venueEl.textContent = ev.venueName || "";
    venueEl.classList.toggle("hidden", !ev.venueName);
    $(`${prefix}-address`).textContent = ev.address || "";

    const mapBtn = $(`${prefix}-map-btn`);
    if (ev.showMapButton && ev.mapsUrl) {
      mapBtn.href = ev.mapsUrl;
      mapBtn.querySelector("[data-i18n='seeLocation']").textContent = T.seeLocation;
      mapBtn.classList.remove("hidden");
    } else {
      mapBtn.classList.add("hidden");
    }
  }

  function renderCalendarStrip(isoStr) {
    const centerDate = parseDateISO(isoStr);
    $("calendar-month").textContent = T.months[centerDate.getMonth()].toUpperCase();
    $("calendar-year").textContent = String(centerDate.getFullYear());

    const container = $("calendar-days");
    container.innerHTML = "";

    for (let offset = -2; offset <= 2; offset++) {
      const d = new Date(centerDate);
      d.setDate(centerDate.getDate() + offset);
      const isCenter = offset === 0;
      const idx = offset + 2;

      const item = document.createElement("div");
      item.className = `cal-day-item${isCenter ? " is-wedding-day" : ""}`;
      item.style.transitionDelay = `${idx * 75}ms`;
      item.setAttribute("role", "listitem");

      // Clean numeric calendar strip with animated blush-pink heart SVG around the wedding date
      item.innerHTML = `
        <span class="cal-day-num">${d.getDate()}</span>
        ${
          isCenter
            ? `<svg class="cal-heart-svg" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                 <path class="cal-heart-path" pathLength="100" d="M32 54 C14 41 6 30 8 19 C10 10 21 8 29 15 C31 17 32 19 32 19 C32 19 33 17 35 15 C43 8 54 10 56 19 C58 30 50 41 32 54 Z"></path>
               </svg>`
            : ""
        }
      `;
      container.appendChild(item);
    }
  }

  function renderBankAccounts(accounts) {
    const list = $("bank-list");
    list.innerHTML = "";
    if (!accounts.length) {
      list.classList.add("hidden");
      return;
    }

    accounts.forEach((acc, index) => {
      const card = document.createElement("div");
      card.className = "bank-card";
      card.dataset.delay = String(index * 170);

      const logoHtml = acc.logo
        ? `<img src="${escapeHtml(acc.logo)}" alt="${escapeHtml(acc.bank)}" class="bank-logo-img" />`
        : `<span class="bank-name-fallback">${escapeHtml(acc.bank)}</span>`;

      const holderPrefix = lang === "id" ? "Atas nama:" : "Account name:";

      card.innerHTML = `
        <svg class="bank-ticket-frame" viewBox="0 0 360 220" preserveAspectRatio="none" aria-hidden="true">
          <path d="M 20 3 H 340 A 17 17 0 0 0 357 20 V 200 A 17 17 0 0 0 340 217 H 20 A 17 17 0 0 0 3 200 V 20 A 17 17 0 0 0 20 3 Z" fill="#FAF8F1" stroke="#133463" stroke-width="2.1" vector-effect="non-scaling-stroke" />
          <path d="M 25 9 H 335 A 20 20 0 0 0 351 25 V 195 A 20 20 0 0 0 335 211 H 25 A 20 20 0 0 0 9 195 V 25 A 20 20 0 0 0 25 9 Z" fill="none" stroke="#133463" stroke-width="1.25" vector-effect="non-scaling-stroke" />
        </svg>
        <div class="bank-logo-row">${logoHtml}</div>
        <div class="bank-number-row">
          <span class="bank-number">${escapeHtml(acc.number)}</span>
          <button type="button" class="btn-copy" data-copy="${escapeHtml(String(acc.number).replace(/\s+/g, ""))}">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="9" y="9" width="13" height="13" rx="2"></rect>
              <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
            </svg>
            <span>${T.copy}</span>
          </button>
        </div>
        <div class="bank-divider" aria-hidden="true"></div>
        <span class="bank-holder-label">${holderPrefix}</span>
        <span class="bank-holder">${escapeHtml(acc.holder)}</span>
      `;
      list.appendChild(card);
    });

    list.addEventListener("click", async (e) => {
      const btn = e.target.closest(".btn-copy");
      if (!btn) return;
      const num = btn.getAttribute("data-copy");
      try {
        await navigator.clipboard.writeText(num);
      } catch (_) {
        const tmp = document.createElement("textarea");
        tmp.value = num;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand("copy");
        document.body.removeChild(tmp);
      }
      const labelSpan = btn.querySelector("span");
      btn.classList.add("is-copied");
      labelSpan.textContent = T.copied;
      showToast(T.toastCopied);
      setTimeout(() => {
        btn.classList.remove("is-copied");
        labelSpan.textContent = T.copy;
      }, 2000);
    });
  }

  // ==========================================================================
  // 5. MUSIC PLAYER (REAL MP3 + GENTLE BUILT-IN WEDDING MELODY FALLBACK)
  // ==========================================================================
  const MusicEngine = {
    isPlaying: false,
    useSynthFallback: false,
    audioEl: $("bg-audio"),
    audioCtx: null,
    synthTimer: null,
    synthStep: 0,
    progressPct: 0,

    init() {
      if (!DATA.music?.enabled) return;

      const src = (DATA.music.audioSrc || "").trim();
      if (src) {
        this.audioEl.src = src;
        this.audioEl.addEventListener("error", () => {
          this.useSynthFallback = true;
        });
        this.audioEl.addEventListener("timeupdate", () => {
          if (this.audioEl.duration) {
            const pct = (this.audioEl.currentTime / this.audioEl.duration) * 100;
            $("music-progress-fill").style.width = `${pct}%`;
          }
        });
      } else {
        this.useSynthFallback = true;
      }

      $("btn-music-play").addEventListener("click", () => this.toggle());
      $("floating-music-btn").addEventListener("click", () => this.toggle());
      $("btn-music-prev").addEventListener("click", () => this.restart());
      $("btn-music-next").addEventListener("click", () => this.restart());

      $("btn-music-heart").addEventListener("click", (e) => {
        const btn = e.currentTarget;
        const liked = btn.classList.toggle("is-liked");
        if (liked) showToast(T.toastLiked);
      });

      $("btn-music-plus").addEventListener("click", () => {
        showToast(T.toastAdded);
      });

      // Wire the 5 interactive music buttons overlaid on the full Hero Banner image
      const bPlay = $("banner-btn-play");
      const bPrev = $("banner-btn-prev");
      const bNext = $("banner-btn-next");
      const bHeart = $("banner-btn-heart");
      const bPlus = $("banner-btn-plus");

      if (bPlay) bPlay.addEventListener("click", () => this.toggle());
      if (bPrev) bPrev.addEventListener("click", () => this.restart());
      if (bNext) bNext.addEventListener("click", () => this.restart());
      if (bHeart) {
        bHeart.addEventListener("click", () => {
          const heartSvg = bHeart.querySelector(".banner-heart-filled");
          const liked = heartSvg.classList.toggle("hidden") === false;
          if (liked) showToast(T.toastLiked);
        });
      }
      if (bPlus) bPlus.addEventListener("click", () => showToast(T.toastAdded));
    },

    async play() {
      if (!DATA.music?.enabled || this.isPlaying) return;

      if (!this.useSynthFallback && this.audioEl.src) {
        try {
          await this.audioEl.play();
          this.isPlaying = true;
          this.updateUI();
          return;
        } catch (_) {
          this.useSynthFallback = true;
        }
      }

      this.startSynthMelody();
      this.isPlaying = true;
      this.updateUI();
    },

    pause() {
      if (!this.isPlaying) return;
      if (!this.useSynthFallback) {
        this.audioEl.pause();
      }
      this.stopSynthMelody();
      this.isPlaying = false;
      this.updateUI();
    },

    toggle() {
      if (this.isPlaying) this.pause();
      else this.play();
    },

    restart() {
      if (!this.useSynthFallback) {
        this.audioEl.currentTime = 0;
      } else {
        this.synthStep = 0;
        this.progressPct = 0;
        $("music-progress-fill").style.width = "0%";
      }
      if (!this.isPlaying) this.play();
    },

    startSynthMelody() {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.audioCtx) this.audioCtx = new AudioCtx();
      if (this.audioCtx.state === "suspended") this.audioCtx.resume();

      const notes = [
        261.63, 329.63, 392.0, 523.25,
        196.0, 246.94, 293.66, 392.0,
        220.0, 261.63, 329.63, 440.0,
        164.81, 196.0, 246.94, 329.63,
        174.61, 220.0, 261.63, 349.23,
        261.63, 329.63, 392.0, 523.25,
        174.61, 220.0, 261.63, 349.23,
        196.0, 246.94, 293.66, 392.0,
      ];

      const playNextNote = () => {
        if (!this.audioCtx) return;
        const freq = notes[this.synthStep % notes.length];
        this.synthStep += 1;

        const now = this.audioCtx.currentTime;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.045, now + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.35);

        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start(now);
        osc.stop(now + 1.4);

        this.progressPct = ((this.synthStep % notes.length) / notes.length) * 100;
        $("music-progress-fill").style.width = `${this.progressPct}%`;
      };

      playNextNote();
      this.synthTimer = setInterval(playNextNote, 620);
    },

    stopSynthMelody() {
      if (this.synthTimer) {
        clearInterval(this.synthTimer);
        this.synthTimer = null;
      }
    },

    updateUI() {
      const playIcon = $("btn-music-play").querySelector(".icon-play");
      const pauseIcon = $("btn-music-play").querySelector(".icon-pause");
      const floatingBtn = $("floating-music-btn");
      const bannerPause = $("banner-btn-play")?.querySelector(".banner-pause-badge");

      playIcon.classList.toggle("hidden", this.isPlaying);
      pauseIcon.classList.toggle("hidden", !this.isPlaying);
      floatingBtn.classList.toggle("is-playing", this.isPlaying);
      if (bannerPause) {
        bannerPause.classList.toggle("hidden", !this.isPlaying);
      }
    },
  };

  // ==========================================================================
  // 6. COVER OPEN TRANSITION
  // ==========================================================================
  function setupCover() {
    const openHandler = () => {
      $("cover-overlay").classList.add("is-opened");
      document.body.classList.remove("cover-locked");
      window.scrollTo({ top: 0, behavior: "instant" });

      // Pause cover video once lifted so it saves battery/CPU
      const coverVid = $("cover-video");
      if (coverVid && !coverVid.paused) {
        setTimeout(() => coverVid.pause(), 900);
      }

      if (DATA.music?.enabled) {
        $("floating-music-btn").classList.remove("hidden");
        MusicEngine.play();
      }

      // Initialize scroll choreographer right after cover lifts so above-fold/nearby items animate visibly
      setTimeout(setupScrollChoreography, 260);
    };

    $("btn-open-invitation").addEventListener("click", openHandler);
    const hotspot = $("btn-open-video-hotspot");
    if (hotspot) {
      hotspot.addEventListener("click", openHandler);
    }
  }

  // ==========================================================================
  // 7. RSVP & WISH (GOOGLE SHEETS OR LOCAL DEMO STORAGE)
  // ==========================================================================
  const STORAGE_KEY_WISHES = `wedding_wishes_${(DATA.cover?.coupleShortName || "demo").toLowerCase().replace(/\s+/g, "_")}`;

  function setupRsvp() {
    if (!DATA.features?.rsvp?.enabled) return;

    const form = $("rsvp-form");
    const guestsGroup = $("rsvp-guests-group");
    const feedback = $("rsvp-feedback");
    const submitBtn = $("btn-rsvp-submit");
    const submitLabel = $("btn-rsvp-label");

    const radios = form.querySelectorAll('input[name="presence"]');
    const syncPresenceUI = () => {
      let isDecline = false;
      radios.forEach((r) => {
        const bar = r.closest(".rsvp-choice-bar");
        if (bar) bar.classList.toggle("is-active", r.checked);
        if (r.value === "decline" && r.checked) isDecline = true;
      });
      guestsGroup.classList.toggle("is-disabled", isDecline);
    };
    radios.forEach((radio) => radio.addEventListener("change", syncPresenceUI));
    syncPresenceUI();

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("rsvp-name").value.trim();
      const presenceVal = form.querySelector('input[name="presence"]:checked')?.value || "attend";
      const presenceLabel = presenceVal === "attend" ? T.attend : T.decline;
      const guests = presenceVal === "attend" ? Number($("rsvp-guests").value || 1) : 0;

      if (!name) {
        feedback.textContent = T.rsvpNameRequired;
        feedback.classList.remove("hidden");
        feedback.classList.add("is-error");
        return;
      }

      submitBtn.disabled = true;
      submitLabel.textContent = T.sending;
      feedback.classList.add("hidden");
      feedback.classList.remove("is-error");

      const sheetsUrl = DATA.integrations?.googleSheetsUrl?.trim();
      try {
        if (sheetsUrl) {
          await fetch(sheetsUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({
              type: "rsvp",
              name,
              presence: presenceLabel,
              guests,
            }),
          });
        }
        feedback.textContent = T.rsvpThanks;
        feedback.classList.remove("hidden");
      } catch (_) {
        feedback.textContent = "Failed to send. Please try again.";
        feedback.classList.remove("hidden");
        feedback.classList.add("is-error");
      } finally {
        submitBtn.disabled = false;
        submitLabel.textContent = T.send;
      }
    });
  }

  let allWishes = [];
  let visibleWishCount = Number(DATA.features?.wish?.pageSize) || 4;

  function renderWishes() {
    const feed = $("wish-feed");
    const moreBtn = $("btn-wish-more");
    feed.innerHTML = "";

    const slice = allWishes.slice(0, visibleWishCount);
    slice.forEach((w, idx) => {
      const card = document.createElement("article");
      card.className = "wish-card";
      card.dataset.delay = String(Math.min(idx, 3) * 90);
      card.innerHTML = `
        <div class="wish-card-header">
          <div class="wish-avatar">${escapeHtml(getInitials(w.name))}</div>
          <div class="wish-meta">
            <span class="wish-author">${escapeHtml(w.name)}</span>
            ${w.time ? `<span class="wish-time">${escapeHtml(w.time)}</span>` : ""}
          </div>
        </div>
        <p class="wish-body">${escapeHtml(w.message)}</p>
      `;
      feed.appendChild(card);
    });

    moreBtn.classList.toggle("hidden", allWishes.length <= visibleWishCount);
    observeDynamicElements(feed.querySelectorAll(".wish-card"));
  }

  async function loadWishes() {
    const sheetsUrl = DATA.integrations?.googleSheetsUrl?.trim();
    if (sheetsUrl) {
      try {
        const res = await fetch(sheetsUrl);
        const json = await res.json();
        if (json.ok && Array.isArray(json.wishes)) {
          allWishes = json.wishes.map((item) => ({
            name: item.name,
            message: item.message,
            time: item.timestamp ? new Date(item.timestamp).toLocaleDateString() : "",
          }));
          renderWishes();
          return;
        }
      } catch (_) {}
    }

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY_WISHES) || "null");
      if (Array.isArray(saved) && saved.length) {
        allWishes = saved;
      } else {
        allWishes = [...(DATA.features?.wish?.demoWishes || [])];
      }
    } catch (_) {
      allWishes = [...(DATA.features?.wish?.demoWishes || [])];
    }
    renderWishes();
  }

  function setupWish() {
    if (!DATA.features?.wish?.enabled) return;

    const form = $("wish-form");
    const feedback = $("wish-feedback");
    const submitBtn = $("btn-wish-submit");
    const submitLabel = $("btn-wish-label");
    const pageSize = Number(DATA.features?.wish?.pageSize) || 4;

    $("btn-wish-more").addEventListener("click", () => {
      visibleWishCount += pageSize;
      renderWishes();
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = $("wish-name").value.trim();
      const message = $("wish-message").value.trim();

      if (!name || !message) {
        feedback.textContent = T.wishRequired;
        feedback.classList.remove("hidden");
        feedback.classList.add("is-error");
        return;
      }

      submitBtn.disabled = true;
      submitLabel.textContent = T.sending;
      feedback.classList.add("hidden");
      feedback.classList.remove("is-error");

      const newWish = {
        name,
        message,
        time: lang === "id" ? "Baru saja" : "Just now",
      };

      const sheetsUrl = DATA.integrations?.googleSheetsUrl?.trim();
      try {
        if (sheetsUrl) {
          await fetch(sheetsUrl, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify({ type: "wish", name, message }),
          });
        }

        allWishes.unshift(newWish);
        try {
          localStorage.setItem(STORAGE_KEY_WISHES, JSON.stringify(allWishes));
        } catch (_) {}

        renderWishes();
        $("wish-message").value = "";
        feedback.textContent = T.wishThanks;
        feedback.classList.remove("hidden");
      } catch (_) {
        feedback.textContent = "Failed to send. Please try again.";
        feedback.classList.remove("hidden");
        feedback.classList.add("is-error");
      } finally {
        submitBtn.disabled = false;
        submitLabel.textContent = T.send;
      }
    });

    loadWishes();
  }

  // ==========================================================================
  // 8. COUNTDOWN (WITH MICRO-TICK POP) & ADD TO CALENDAR
  // ==========================================================================
  function setupCountdownAndCalendar() {
    const cd = DATA.features?.countdown || {};
    const targetEv = cd.targetEvent === "event1" && DATA.event1?.enabled
      ? DATA.event1
      : DATA.event2?.enabled
        ? DATA.event2
        : DATA.event1;

    const dateStr = targetEv?.date || DATA.cover?.mainDate || "2026-12-19";
    const startClock = cd.targetTimeStart || "10:00";
    const endClock = cd.targetTimeEnd || "12:00";
    const tz = cd.timezoneOffset || "+07:00";

    const startDate = new Date(`${dateStr}T${startClock}:00${tz}`);
    const endDate = new Date(`${dateStr}T${endClock}:00${tz}`);

    let lastSec = -1;
    function tick() {
      const diff = Math.max(0, startDate.getTime() - Date.now());
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const mins = Math.floor((diff / (1000 * 60)) % 60);
      const secs = Math.floor((diff / 1000) % 60);

      $("cd-days").textContent = String(days).padStart(2, "0");
      $("cd-hours").textContent = String(hours).padStart(2, "0");
      $("cd-mins").textContent = String(mins).padStart(2, "0");

      const secEl = $("cd-secs");
      secEl.textContent = String(secs).padStart(2, "0");
      if (lastSec !== -1 && secs !== lastSec) {
        secEl.classList.remove("is-ticking");
        void secEl.offsetWidth;
        secEl.classList.add("is-ticking");
      }
      lastSec = secs;
    }

    tick();
    setInterval(tick, 1000);

    const toGCalStamp = (d) =>
      d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");

    const title = encodeURIComponent(
      `The Wedding of ${DATA.cover?.coupleShortName || "Bride & Groom"} (${targetEv?.title || "Wedding"})`
    );
    const location = encodeURIComponent(
      [targetEv?.venueName, targetEv?.address].filter(Boolean).join(", ")
    );
    const details = encodeURIComponent(
      `Join us to celebrate the wedding of ${DATA.couple?.bride?.fullName || ""} & ${DATA.couple?.groom?.fullName || ""}.`
    );
    const dates = `${toGCalStamp(startDate)}/${toGCalStamp(endDate)}`;

    $("btn-add-calendar").href =
      `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&location=${location}&details=${details}`;
  }

  // ==========================================================================
  // 9. CHOREOGRAPHED SCROLL OBSERVER (ENTRANCE + SMOOTH RE-TRIGGER ON SCROLL)
  // ==========================================================================
  let motionObserver = null;

  function createMotionObserver() {
    if (!("IntersectionObserver" in window)) return null;

    return new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const el = entry.target;
          const delayMs = Number(el.dataset.delay || 0);

          if (entry.isIntersecting) {
            el.style.transitionDelay = `${delayMs}ms`;
            el.classList.add("is-visible");
          } else {
            // Re-arm animations when element scrolls well out of view so scrolling back replays them!
            const rect = entry.boundingClientRect;
            if (rect.top > window.innerHeight + 24 || rect.bottom < -40) {
              el.style.transitionDelay = "0ms";
              el.classList.remove("is-visible");
            }
          }
        });
      },
      { threshold: 0.18, rootMargin: "0px 0px -8% 0px" }
    );
  }

  function observeDynamicElements(nodeList) {
    if (!nodeList || !nodeList.length) return;
    if (document.body.classList.contains("cover-locked")) return;
    if (!motionObserver) {
      nodeList.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    nodeList.forEach((el) => motionObserver.observe(el));
  }

  function setupScrollChoreography() {
    if (motionObserver) motionObserver.disconnect();
    motionObserver = createMotionObserver();

    const targets = document.querySelectorAll(".anim, .bank-card, .wish-card");
    targets.forEach((el) => {
      el.style.transitionDelay = "0ms";
      el.classList.remove("is-visible");
    });
    observeDynamicElements(targets);
  }

  // ==========================================================================
  // BOOTSTRAP
  // ==========================================================================
  applyTheme();
  populateContent();
  MusicEngine.init();
  setupCover();
  setupRsvp();
  setupWish();
  // Only start scroll choreography immediately if cover is not locked; otherwise it launches on Open Invitation
  if (!document.body.classList.contains("cover-locked")) {
    setupScrollChoreography();
  }
})();
