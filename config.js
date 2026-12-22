// =========================================================
// CONFIG.JS — Undangan Digital Modular (jawa-01)
// =========================================================

window.UNDANGAN_CONFIG = {
  sheets: {
    enabled: false,
    clientDataUrl: "",
    rsvpPostUrl: "",
    rsvpGetUrl: "",
    storageKey: "undangan_jawa01_rsvp_v4"
  },

  theme: {
    id: "jawa-01",
    label: "Tema Adat Jawa 01",
    animationPreset: "curtain-jawa",
    autoCurtainOpenMs: 260,
    autoScrollDefault: false,
    autoScrollSpeed: 0.45,
    showAdminPanelByDefault: false,
    sections: {
      unduhMantu: true,
      liveStreaming: true,
      dressCode: true,
      invitedFamilies: true
    }
  },

  assets: {
    bgTexture: "assets/themes/jawa-01/image/bg-texture.webp",
    frameTop: "assets/themes/jawa-01/image/frame-top.webp",
    heroPhoto: "assets/themes/jawa-01/image/couple-hero.webp",
    gunungan: "assets/themes/jawa-01/image/gunungan.webp",
    jogloBg: "assets/themes/jawa-01/image/joglo-bg.webp"
  },

  cover: {
    label: "Kepada Yth. Bapak/Ibu/Saudara/i",
    defaultGuest: "Tamu Undangan",
    title: "WEDDING INVITATION",
    coupleShort: "Rara & Dika",
    dateText: "Sabtu, 20 Desember 2026",
    hashtag: "#RaraDikaSelamanya",
    ctaText: "Buka Undangan"
  },

  quote: {
    mode: "islam",
    presets: {
      islam: {
        text: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
        source: "Q.S. Ar-Rum : 21"
      },
      kristen: {
        text: "Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.",
        source: "Matius 19 : 6"
      },
      katolik: {
        text: "Kasih itu sabar; kasih itu murah hati; ia tidak cemburu. Ia tidak memegahkan diri dan tidak sombong.",
        source: "1 Korintus 13 : 4"
      },
      hindu: {
        text: "Saling mengasihi dan menguatkanlah kalian dalam ikatan dharma, agar rumah tangga selalu dipenuhi kedamaian.",
        source: "Rgveda X.85"
      }
    },
    custom: { text: "", source: "" },
    openingGreeting: "Assalamualaikum Warahmatullaahi Wabarakaatuh",
    openingBody: "Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami:"
  },

  couple: {
    bride: {
      name: "Rara Ayuningtyas",
      childOrder: "Putri Pertama Dari",
      parents: "Bapak Hendra Wijaya & Ibu Sari Kusuma",
      photo: "assets/themes/jawa-01/image/couple-hero.webp"
    },
    groom: {
      name: "Dika Pratama",
      childOrder: "Putra Pertama Dari",
      parents: "Bapak Bambang Pratama (Alm) & Ibu Ratna Dewi",
      photo: "assets/themes/jawa-01/image/couple-hero.webp"
    }
  },

  eventCountdown: {
    heading: "Counting The Days",
    targetISO: "2027-01-19T08:00:00+07:00",
    photo: "assets/themes/jawa-01/image/couple-hero.webp",
    calendarTitle: "Pernikahan Rara & Dika",
    calendarLocation: "Pendopo Agung, Jakarta"
  },

  events: [
    {
      key: "akad",
      title: "Akad Nikah",
      date: "Sabtu, 20 Desember 2026",
      time: "08.00 - 10.00 WIB",
      venue: "Pendopo Agung, Jakarta",
      address: "Jl. Contoh No. 10, Jakarta Selatan",
      mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=-6.2088,106.8456"
    },
    {
      key: "resepsi",
      title: "Resepsi",
      date: "Sabtu, 20 Desember 2026",
      time: "11.00 - 14.00 WIB",
      venue: "Gedung Serbaguna, Jakarta",
      address: "Jl. Contoh No. 12, Jakarta Selatan",
      mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=-6.2297,106.8295"
    },
    {
      key: "unduhMantu",
      title: "Unduh Mantu",
      date: "Minggu, 27 Desember 2026",
      time: "10.00 WIB - Selesai",
      venue: "Kediaman Mempelai Pria",
      address: "Jl. Melati No. 5, Sleman, DI Yogyakarta",
      mapsUrl: "https://www.google.com/maps/dir/?api=1&destination=-7.7156,110.3556"
    }
  ],

  loveStory: [
    {
      frame: "FRAME 01",
      date: "2022",
      title: "Berkenalan",
      story: "Berawal dari obrolan sederhana yang sering berlanjut, kami mulai saling mengenal lebih dekat.",
      photo: "assets/themes/jawa-01/image/couple-hero.webp"
    },
    {
      frame: "FRAME 02",
      date: "2023",
      title: "Memulai Hubungan",
      story: "Setelah beberapa bulan saling menguatkan, kami memutuskan melangkah bersama sebagai pasangan.",
      photo: "assets/themes/jawa-01/image/couple-hero.webp"
    },
    {
      frame: "FRAME 03",
      date: "2025",
      title: "Lamaran & Tunangan",
      story: "Keluarga besar mempertemukan niat baik kami untuk menuju ikatan pernikahan yang suci.",
      photo: "assets/themes/jawa-01/image/couple-hero.webp"
    }
  ],

  liveStreaming: {
    heading: "Live Streaming",
    description: "Bagi keluarga & sahabat yang berhalangan hadir, silakan ikuti siaran langsung melalui tautan berikut.",
    buttonText: "Klik Disini",
    url: "https://youtube.com/"
  },

  gallery: [
    "assets/themes/jawa-01/image/couple-hero.webp",
    "assets/themes/jawa-01/image/couple-hero.webp",
    "assets/themes/jawa-01/image/couple-hero.webp",
    "assets/themes/jawa-01/image/couple-hero.webp"
  ],

  gifts: {
    heading: "Wedding Gift",
    subtitle: "Doa restu Anda merupakan karunia yang sangat berarti bagi kami.",
    physicalGift: {
      enabled: true,
      recipient: "Rara & Dika",
      address: "Jl. Contoh No. 10, Jakarta Selatan 12110"
    },
    accounts: [
      { label: "BCA", number: "1234567890", holder: "Rara Ayuningtyas" },
      { label: "Mandiri", number: "0987654321", holder: "Dika Pratama" },
      { label: "BNI", number: "1122334455", holder: "Rara Ayuningtyas" },
      { label: "GoPay / DANA", number: "081234567890", holder: "Dika Pratama" }
    ]
  },

  dressCode: {
    note: "Kami menganjurkan tamu mengenakan nuansa warna berikut pada hari bahagia kami.",
    colors: ["#5e161d", "#9a7432", "#3b241c", "#e7dfd3"]
  },

  invitedFamilies: {
    femaleSide: ["Keluarga Besar Rara Ayuningtyas"],
    maleSide: ["Keluarga Besar Dika Pratama"]
  },

  music: {
    activeChoice: "kusuma-wijaya",
    presets: [
      {
        id: "kusuma-wijaya",
        label: "Kusuma Wijaya",
        type: "audio",
        src: "assets/themes/jawa-01/audio/kusuma-wijaya.mp3"
      },
      {
        id: "sinarengan",
        label: "Sinarengan",
        type: "audio",
        src: "assets/themes/jawa-01/audio/sinarengan.mp3"
      }
    ],
    customOverride: {
      type: "audio",
      src: "",
      youtubeId: ""
    }
  },

  closing: {
    message: "Menjadi sebuah kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",
    brandLabel: "Tema Adat Jawa 01 by Umomen.id",
    coupleWish: "Turut berbahagia untuk Rara & Dika—semoga rumah tangganya selalu rukun, hangat, dan penuh berkah. Matur nuwun sanget sampun pitados dhateng Umomen.id.",
    tiktok: "https://tiktok.com/",
    instagram: "https://instagram.com/"
  }
};