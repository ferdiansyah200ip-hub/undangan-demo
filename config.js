window.INVITATION_CONFIG = {
  // 1. Identitas & Bahasa ("id" untuk Indonesia, "en" untuk internasional)
  locale: "id",
  themeId: "jawa-01",

  // 2. Data Mempelai
  couple: {
    bride: "Rara",
    brideFull: "Rara Ayuningtyas",
    groom: "Dika",
    groomFull: "Dika Pratama",
    eventDateText: "Sabtu, 20 Desember 2026"
  },

  // 3. Jadwal Acara
  events: [
    {
      title: "Akad Nikah",
      time: "08.00 - 10.00 WIB",
      place: "Pendopo Agung, Jakarta",
      mapsUrl: "https://maps.google.com"
    },
    {
      title: "Resepsi",
      time: "11.00 - 14.00 WIB",
      place: "Gedung Serbaguna, Jakarta",
      mapsUrl: "https://maps.google.com"
    }
  ],

  // 4. Tampilan Warna (nuansa Sogan & Emas Jawa)
  colors: {
    bg: "#f5efe6",
    text: "#2c221b",
    accent: "#8f6938"
  },

  // 5. Aset Visual Berlapis per Tema
  assets: {
    bgTexture: "assets/themes/jawa-01/bg-texture.webp",
    frameTop: "assets/themes/jawa-01/frame-top.webp",
    heroPhoto: "assets/themes/jawa-01/couple-hero.webp"
  },

  // 6. Amplop Digital / Hadiah
  gifts: [
    {
      bank: "BCA",
      accountNumber: "1234567890",
      accountHolder: "Rara Ayuningtyas"
    },
    {
      bank: "Mandiri",
      accountNumber: "0987654321",
      accountHolder: "Dika Pratama"
    }
  ],

  // 7. Musik Latar Opsional
  audio: {
    src: ""
  }
};