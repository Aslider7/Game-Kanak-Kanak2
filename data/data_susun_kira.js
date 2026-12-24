/* =========================================================
   DATA SILIBUS KSPK & KSSR — 5 GAME SUSUN & 5 GAME KIRA
   (g08, g09, g12, g21, g22 | g05, g13, g14, g15, g16)
   ========================================================= */

window.GameDatasets = window.GameDatasets || {};

// --- 5 GAME ENJIN SUSUN ---

// 1. G08: CANTUM SUKU KATA (KVKV)
window.GameDatasets["g08"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Cantum suku kata: BAJU", visual: "👕", speak: "Cantum suku kata baju", parts: ["BA", "JU"] },
    { prompt: "Cantum suku kata: BOLA", visual: "⚽", speak: "Cantum suku kata bola", parts: ["BO", "LA"] },
    { prompt: "Cantum suku kata: BUKU", visual: "📖", speak: "Cantum suku kata buku", parts: ["BU", "KU"] },
    { prompt: "Cantum suku kata: SUSU", visual: "🥛", speak: "Cantum suku kata susu", parts: ["SU", "SU"] },
    { prompt: "Cantum suku kata: MATA", visual: "👀", speak: "Cantum suku kata mata", parts: ["MA", "TA"] },
    { prompt: "Cantum suku kata: KAKI", visual: "🦶", speak: "Cantum suku kata kaki", parts: ["KA", "KI"] },
    { prompt: "Cantum suku kata: ROTI", visual: "🍞", speak: "Cantum suku kata roti", parts: ["RO", "TI"] },
    { prompt: "Cantum suku kata: TOPI", visual: "🧢", speak: "Cantum suku kata topi", parts: ["TO", "PI"] }
  ]
};

// 2. G09: EJA PERKATAAN BERGAMBAR
window.GameDatasets["g09"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Eja perkataan: IKAN", visual: "🐟", speak: "Eja perkataan ikan", parts: ["I", "K", "A", "N"] },
    { prompt: "Eja perkataan: EPAL", visual: "🍎", speak: "Eja perkataan epal", parts: ["E", "P", "A", "L"] },
    { prompt: "Eja perkataan: AYAM", visual: "🐓", speak: "Eja perkataan ayam", parts: ["A", "Y", "A", "M"] },
    { prompt: "Eja perkataan: BEG", visual: "🎒", speak: "Eja perkataan beg", parts: ["B", "E", "G"] },
    { prompt: "Eja perkataan: JAM", visual: "⏰", speak: "Eja perkataan jam", parts: ["J", "A", "M"] },
    { prompt: "Eja perkataan: KEK", visual: "🎂", speak: "Eja perkataan kek", parts: ["K", "E", "K"] }
  ]
};

// 3. G12: SUSUN AYAT MUDAH
window.GameDatasets["g12"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Susun menjadi ayat yang betul:", visual: "🍚", speak: "Saya makan nasi", parts: ["Saya", "makan", "nasi"] },
    { prompt: "Susun menjadi ayat yang betul:", visual: "⚽", speak: "Ali main bola", parts: ["Ali", "main", "bola"] },
    { prompt: "Susun menjadi ayat yang betul:", visual: "📖", speak: "Ibu baca buku", parts: ["Ibu", "baca", "buku"] },
    { prompt: "Susun menjadi ayat yang betul:", visual: "🏫", speak: "Adik pergi sekolah", parts: ["Adik", "pergi", "sekolah"] },
    { prompt: "Susun menjadi ayat yang betul:", visual: "🥛", speak: "Kucing minum susu", parts: ["Kucing", "minum", "susu"] },
    { prompt: "Susun menjadi ayat yang betul:", visual: "🚗", speak: "Ayah pandu kereta", parts: ["Ayah", "pandu", "kereta"] }
  ]
};

// 4. G21: SUSUN TERTIB WUDUK
window.GameDatasets["g21"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Susun 4 langkah awal wuduk:", visual: "💧", speak: "Susun empat langkah awal wuduk", parts: ["Niat", "Basuh Muka", "Basuh Tangan", "Sapu Kepala"] },
    { prompt: "Susun 4 langkah akhir wuduk:", visual: "🕌", speak: "Susun empat langkah akhir wuduk", parts: ["Sapu Kepala", "Basuh Telinga", "Basuh Kaki", "Tertib & Doa"] },
    { prompt: "Susun rukun wuduk mengikut urutan:", visual: "🤲", speak: "Susun rukun wuduk mengikut urutan", parts: ["Niat", "Muka", "Tangan ke Siku", "Kepala", "Kaki"] }
  ]
};

// 5. G22: SUSUN HARI & BULAN
window.GameDatasets["g22"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Susun 4 hari pertama seminggu:", visual: "📅", speak: "Susun empat hari pertama seminggu", parts: ["Isnin", "Selasa", "Rabu", "Khamis"] },
    { prompt: "Susun 3 hari hujung minggu:", visual: "🗓️", speak: "Susun tiga hari hujung minggu", parts: ["Jumaat", "Sabtu", "Ahad"] },
    { prompt: "Susun 4 bulan pertama:", visual: "📆", speak: "Susun empat bulan pertama", parts: ["Januari", "Februari", "Mac", "April"] },
    { prompt: "Susun 4 bulan seterusnya:", visual: "🌞", speak: "Susun bulan Mei hingga Ogos", parts: ["Mei", "Jun", "Julai", "Ogos"] },
    { prompt: "Susun 4 bulan terakhir:", visual: "🎉", speak: "Susun bulan September hingga Disember", parts: ["September", "Oktober", "November", "Disember"] }
  ]
};

// --- 5 GAME ENJIN KIRA ---

// 6. G05: KIRA OBJEK BERGAMBAR (KSPK)
window.GameDatasets["g05"] = {
  mode: "count",
  min: 1,
  max: 10,
  rounds: 8
};

// 7. G13: TAMBAH PANTAS (1–20)
window.GameDatasets["g13"] = {
  mode: "math",
  op: "+",
  minA: 1, maxA: 10,
  minB: 1, maxB: 10,
  rounds: 8,
  prompt: "Kira hasil tambah:"
};

// 8. G14: TOLAK PANTAS (1–20)
window.GameDatasets["g14"] = {
  mode: "math",
  op: "-",
  minA: 5, maxA: 20,
  minB: 1, maxB: 10,
  rounds: 8,
  prompt: "Kira hasil tolak:"
};

// 9. G15: CABARAN SIFIR 2–5
window.GameDatasets["g15"] = {
  mode: "math",
  op: "*",
  minA: 2, maxA: 5,
  minB: 1, maxB: 12,
  rounds: 8,
  prompt: "Selesaikan sifir ini:"
};

// 10. G16: CABARAN SIFIR 6–12
window.GameDatasets["g16"] = {
  mode: "math",
  op: "*",
  minA: 6, maxA: 12,
  minB: 2, maxB: 12,
  rounds: 8,
  prompt: "Cabaran sifir pantas:"
};
