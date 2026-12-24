/* =========================================================
   DATA SILIBUS KSPK & KSSR — 4 GAME PADAN & 2 GAME MEMORI
   (g02, g03, g11, g20, g06, g23)
   ========================================================= */

window.GameDatasets = window.GameDatasets || {};

// 1. G02: KENAL BENTUK 2D (PADAN)
window.GameDatasets["g02"] = {
  lang: "ms-MY",
  instruction: "Padankan bentuk dengan namanya!",
  pairs: [
    { left: { visual: "🔴" }, right: { label: "Bulat" }, speak: "Bulat" },
    { left: { visual: "🟦" }, right: { label: "Segi Empat Sama" }, speak: "Segi empat sama" },
    { left: { visual: "🔺" }, right: { label: "Segi Tiga" }, speak: "Segi tiga" },
    { left: { visual: "⭐" }, right: { label: "Bintang" }, speak: "Bintang" },
    { left: { visual: "❤️" }, right: { label: "Hati" }, speak: "Hati" },
    { left: { visual: "🔶" }, right: { label: "Berlian" }, speak: "Berlian" },
    { left: { visual: "🌙" }, right: { label: "Bulan Sabit" }, speak: "Bulan sabit" },
    { left: { visual: "🥚" }, right: { label: "Bujur" }, speak: "Bujur" }
  ]
};

// 2. G03: HURUF BESAR & KECIL A–Z (PADAN)
window.GameDatasets["g03"] = {
  lang: "ms-MY",
  instruction: "Padankan huruf BESAR dengan huruf kecil!",
  pairs: [
    { left: { label: "A" }, right: { label: "a" }, speak: "A" },
    { left: { label: "B" }, right: { label: "b" }, speak: "B" },
    { left: { label: "D" }, right: { label: "d" }, speak: "D" },
    { left: { label: "E" }, right: { label: "e" }, speak: "E" },
    { left: { label: "G" }, right: { label: "g" }, speak: "G" },
    { left: { label: "H" }, right: { label: "h" }, speak: "H" },
    { left: { label: "M" }, right: { label: "m" }, speak: "M" },
    { left: { label: "Q" }, right: { label: "q" }, speak: "Q" },
    { left: { label: "R" }, right: { label: "r" }, speak: "R" },
    { left: { label: "T" }, right: { label: "t" }, speak: "T" }
  ]
};

// 3. G11: KOSA KATA BM – BI (PADAN)
window.GameDatasets["g11"] = {
  lang: "en-US",
  instruction: "Padankan perkataan Bahasa Melayu dengan Bahasa Inggeris!",
  pairs: [
    { left: { visual: "🐱", label: "Kucing" }, right: { label: "Cat" }, speak: "Cat" },
    { left: { visual: "📚", label: "Buku" }, right: { label: "Book" }, speak: "Book" },
    { left: { visual: "🏠", label: "Rumah" }, right: { label: "House" }, speak: "House" },
    { left: { visual: "💧", label: "Air" }, right: { label: "Water" }, speak: "Water" },
    { left: { visual: "☀️", label: "Matahari" }, right: { label: "Sun" }, speak: "Sun" },
    { left: { visual: "🌳", label: "Pokok" }, right: { label: "Tree" }, speak: "Tree" },
    { left: { visual: "🐟", label: "Ikan" }, right: { label: "Fish" }, speak: "Fish" },
    { left: { visual: "🚗", label: "Kereta" }, right: { label: "Car" }, speak: "Car" }
  ]
};

// 4. G20: PADAN RUMI KE JAWI ASAS (PADAN)
window.GameDatasets["g20"] = {
  lang: "ms-MY",
  instruction: "Padankan perkataan Rumi dengan ejaan Jawi!",
  pairs: [
    { left: { label: "Ibu" }, right: { label: "ايبو" }, speak: "Ibu" },
    { left: { label: "Bapa" }, right: { label: "باڤ" }, speak: "Bapa" },
    { left: { label: "Bola" }, right: { label: "بولا" }, speak: "Bola" },
    { left: { label: "Baju" }, right: { label: "باجو" }, speak: "Baju" },
    { left: { label: "Buku" }, right: { label: "بوکو" }, speak: "Buku" },
    { left: { label: "Susu" }, right: { label: "سوسو" }, speak: "Susu" },
    { left: { label: "Mata" }, right: { label: "مات" }, speak: "Mata" },
    { left: { label: "Kaki" }, right: { label: "کاکي" }, speak: "Kaki" }
  ]
};

// 5. G06: MEMORI HAIWAN & BUAH (MEMORI)
window.GameDatasets["g06"] = {
  lang: "ms-MY",
  items: [
    { visual: "🦁", label: "Singa" },
    { visual: "🐘", label: "Gajah" },
    { visual: "🐼", label: "Panda" },
    { visual: "🐸", label: "Katak" },
    { visual: "🍎", label: "Epal" },
    { visual: "🍌", label: "Pisang" },
    { visual: "🍇", label: "Anggur" },
    { visual: "🍓", label: "Strawberi" }
  ]
};

// 6. G23: MEMORI EMOSI & CUACA (MEMORI)
window.GameDatasets["g23"] = {
  lang: "ms-MY",
  items: [
    { visual: "😊", label: "Gembira" },
    { visual: "😢", label: "Sedih" },
    { visual: "😠", label: "Marah" },
    { visual: "😮", label: "Terkejut" },
    { visual: "☀️", label: "Panas" },
    { visual: "🌧️", label: "Hujan" },
    { visual: "⛈️", label: "Ribut" },
    { visual: "🌈", label: "Pelangi" }
  ]
};
