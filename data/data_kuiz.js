/* =========================================================
   DATA SILIBUS KSPK & KSSR — 8 GAME ENJIN KUIZ
   (g01, g04, g07, g10, g17, g18, g19, g24)
   ========================================================= */

window.GameDatasets = window.GameDatasets || {};

// 1. G01: KENAL WARNA & OBJEK (KSPK)
window.GameDatasets["g01"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Manakah warna MERAH?", visual: "🍎", speak: "Manakah warna merah?", options: [{ visual: "🔴", label: "Merah" }, { visual: "🔵", label: "Biru" }, { visual: "🟢", label: "Hijau" }, { visual: "🟡", label: "Kuning" }], answer: 0 },
    { prompt: "Manakah warna BIRU?", visual: "🐳", speak: "Manakah warna biru?", options: [{ visual: "🔵", label: "Biru" }, { visual: "🟠", label: "Oren" }, { visual: "🟣", label: "Ungu" }, { visual: "🔴", label: "Merah" }], answer: 0 },
    { prompt: "Manakah warna KUNING?", visual: "🍌", speak: "Manakah warna kuning?", options: [{ visual: "🟡", label: "Kuning" }, { visual: "🟢", label: "Hijau" }, { visual: "⚫", label: "Hitam" }, { visual: "🔵", label: "Biru" }], answer: 0 },
    { prompt: "Manakah warna HIJAU?", visual: "🐸", speak: "Manakah warna hijau?", options: [{ visual: "🟢", label: "Hijau" }, { visual: "🔴", label: "Merah" }, { visual: "🟡", label: "Kuning" }, { visual: "🟣", label: "Ungu" }], answer: 0 },
    { prompt: "Manakah warna OREN?", visual: "🍊", speak: "Manakah warna oren?", options: [{ visual: "🟠", label: "Oren" }, { visual: "🔵", label: "Biru" }, { visual: "⚪", label: "Putih" }, { visual: "🟢", label: "Hijau" }], answer: 0 },
    { prompt: "Manakah warna UNGU?", visual: "🍇", speak: "Manakah warna ungu?", options: [{ visual: "🟣", label: "Ungu" }, { visual: "🟡", label: "Kuning" }, { visual: "🔴", label: "Merah" }, { visual: "🟤", label: "Coklat" }], answer: 0 },
    { prompt: "Manakah warna HITAM?", visual: "🐈‍⬛", speak: "Manakah warna hitam?", options: [{ visual: "⚫", label: "Hitam" }, { visual: "⚪", label: "Putih" }, { visual: "🟠", label: "Oren" }, { visual: "🟢", label: "Hijau" }], answer: 0 },
    { prompt: "Manakah warna COKLAT?", visual: "🐻", speak: "Manakah warna coklat?", options: [{ visual: "🟤", label: "Coklat" }, { visual: "🔵", label: "Biru" }, { visual: "🟣", label: "Ungu" }, { visual: "🟡", label: "Kuning" }], answer: 0 }
  ]
};

// 2. G04: KENAL NOMBOR 1–20 (KSPK)
window.GameDatasets["g04"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Pilih nombor LIMA", visual: "🖐️", speak: "Pilih nombor lima", options: [{ label: "5" }, { label: "3" }, { label: "8" }, { label: "2" }], answer: 0 },
    { prompt: "Pilih nombor LAPAN", visual: "🐙", speak: "Pilih nombor lapan", options: [{ label: "8" }, { label: "6" }, { label: "9" }, { label: "4" }], answer: 0 },
    { prompt: "Pilih nombor SEPULUH", visual: "🔟", speak: "Pilih nombor sepuluh", options: [{ label: "10" }, { label: "1" }, { label: "12" }, { label: "20" }], answer: 0 },
    { prompt: "Pilih nombor DUA BELAS", visual: "🕛", speak: "Pilih nombor dua belas", options: [{ label: "12" }, { label: "21" }, { label: "11" }, { label: "14" }], answer: 0 },
    { prompt: "Pilih nombor LIMA BELAS", visual: "⭐", speak: "Pilih nombor lima belas", options: [{ label: "15" }, { label: "5" }, { label: "13" }, { label: "18" }], answer: 0 },
    { prompt: "Pilih nombor TUJUH BELAS", visual: "🎈", speak: "Pilih nombor tujuh belas", options: [{ label: "17" }, { label: "7" }, { label: "16" }, { label: "19" }], answer: 0 },
    { prompt: "Pilih nombor DUA PULUH", visual: "🏆", speak: "Pilih nombor dua puluh", options: [{ label: "20" }, { label: "12" }, { label: "10" }, { label: "2" }], answer: 0 },
    { prompt: "Apakah nama nombor ini?", visual: "9", speak: "Apakah nama nombor ini?", options: [{ label: "Sembilan" }, { label: "Enam" }, { label: "Tujuh" }, { label: "Empat" }], answer: 0 }
  ]
};

// 3. G07: SUKU KATA TERBUKA KV (BM)
window.GameDatasets["g07"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Suku kata awal untuk BAJU?", visual: "👕", speak: "Suku kata awal untuk baju", options: [{ label: "BA" }, { label: "BO" }, { label: "BU" }, { label: "BI" }], answer: 0 },
    { prompt: "Suku kata awal untuk BOLA?", visual: "⚽", speak: "Suku kata awal untuk bola", options: [{ label: "BO" }, { label: "BA" }, { label: "BE" }, { label: "BU" }], answer: 0 },
    { prompt: "Suku kata awal untuk CILI?", visual: "🌶️", speak: "Suku kata awal untuk cili", options: [{ label: "CI" }, { label: "CA" }, { label: "CU" }, { label: "CE" }], answer: 0 },
    { prompt: "Suku kata awal untuk GAJAH?", visual: "🐘", speak: "Suku kata awal untuk gajah", options: [{ label: "GA" }, { label: "GI" }, { label: "GU" }, { label: "GO" }], answer: 0 },
    { prompt: "Suku kata awal untuk KASUT?", visual: "👟", speak: "Suku kata awal untuk kasut", options: [{ label: "KA" }, { label: "KI" }, { label: "KU" }, { label: "KO" }], answer: 0 },
    { prompt: "Suku kata awal untuk MATA?", visual: "👀", speak: "Suku kata awal untuk mata", options: [{ label: "MA" }, { label: "MI" }, { label: "MU" }, { label: "ME" }], answer: 0 },
    { prompt: "Suku kata awal untuk PAYUNG?", visual: "☂️", speak: "Suku kata awal untuk payung", options: [{ label: "PA" }, { label: "PI" }, { label: "PU" }, { label: "PO" }], answer: 0 },
    { prompt: "Suku kata awal untuk SUSU?", visual: "🥛", speak: "Suku kata awal untuk susu", options: [{ label: "SU" }, { label: "SA" }, { label: "SI" }, { label: "SO" }], answer: 0 }
  ]
};

// 4. G10: ENGLISH PHONICS A–Z
window.GameDatasets["g10"] = {
  lang: "en-US",
  questions: [
    { prompt: "Which letter starts APPLE?", visual: "🍎", speak: "Which letter starts apple?", options: [{ label: "A" }, { label: "B" }, { label: "E" }, { label: "O" }], answer: 0 },
    { prompt: "Which letter starts CAT?", visual: "🐱", speak: "Which letter starts cat?", options: [{ label: "C" }, { label: "K" }, { label: "S" }, { label: "T" }], answer: 0 },
    { prompt: "Which letter starts DOG?", visual: "🐶", speak: "Which letter starts dog?", options: [{ label: "D" }, { label: "B" }, { label: "G" }, { label: "P" }], answer: 0 },
    { prompt: "Which letter starts FISH?", visual: "🐟", speak: "Which letter starts fish?", options: [{ label: "F" }, { label: "V" }, { label: "P" }, { label: "H" }], answer: 0 },
    { prompt: "Which letter starts MOON?", visual: "🌙", speak: "Which letter starts moon?", options: [{ label: "M" }, { label: "N" }, { label: "W" }, { label: "R" }], answer: 0 },
    { prompt: "Which letter starts SUN?", visual: "☀️", speak: "Which letter starts sun?", options: [{ label: "S" }, { label: "C" }, { label: "Z" }, { label: "T" }], answer: 0 },
    { prompt: "Which letter starts TIGER?", visual: "🐯", speak: "Which letter starts tiger?", options: [{ label: "T" }, { label: "D" }, { label: "L" }, { label: "K" }], answer: 0 },
    { prompt: "Which letter starts ZEBRA?", visual: "🦓", speak: "Which letter starts zebra?", options: [{ label: "Z" }, { label: "S" }, { label: "X" }, { label: "J" }], answer: 0 }
  ]
};

// 5. G17: KENAL WANG MALAYSIA (RM)
window.GameDatasets["g17"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Wang kertas warna BIRU bernilai?", visual: "💵 🔵", speak: "Wang kertas warna biru bernilai berapa ringgit?", options: [{ label: "RM 1" }, { label: "RM 5" }, { label: "RM 10" }, { label: "RM 20" }], answer: 0 },
    { prompt: "Wang kertas warna HIJAU bernilai?", visual: "💵 🟢", speak: "Wang kertas warna hijau bernilai berapa ringgit?", options: [{ label: "RM 5" }, { label: "RM 1" }, { label: "RM 10" }, { label: "RM 50" }], answer: 0 },
    { prompt: "Wang kertas warna MERAH bernilai?", visual: "💵 🔴", speak: "Wang kertas warna merah bernilai berapa ringgit?", options: [{ label: "RM 10" }, { label: "RM 5" }, { label: "RM 20" }, { label: "RM 100" }], answer: 0 },
    { prompt: "Wang kertas warna OREN bernilai?", visual: "💵 🟠", speak: "Wang kertas warna oren bernilai berapa ringgit?", options: [{ label: "RM 20" }, { label: "RM 10" }, { label: "RM 50" }, { label: "RM 5" }], answer: 0 },
    { prompt: "Wang kertas warna UNGU bernilai?", visual: "💵 🟣", speak: "Wang kertas warna ungu bernilai berapa ringgit?", options: [{ label: "RM 100" }, { label: "RM 50" }, { label: "RM 20" }, { label: "RM 10" }], answer: 0 },
    { prompt: "RM 1 + RM 1 = ?", visual: "💵 + 💵", speak: "Satu ringgit tambah satu ringgit sama dengan?", options: [{ label: "RM 2" }, { label: "RM 3" }, { label: "RM 5" }, { label: "RM 1" }], answer: 0 },
    { prompt: "RM 5 + RM 5 = ?", visual: "💵 + 💵", speak: "Lima ringgit tambah lima ringgit sama dengan?", options: [{ label: "RM 10" }, { label: "RM 15" }, { label: "RM 20" }, { label: "RM 8" }], answer: 0 },
    { prompt: "50 sen + 50 sen = ?", visual: "🪙 + 🪙", speak: "Lima puluh sen tambah lima puluh sen sama dengan?", options: [{ label: "RM 1" }, { label: "50 sen" }, { label: "RM 2" }, { label: "80 sen" }], answer: 0 }
  ]
};

// 6. G18: BACA JAM & MASA
window.GameDatasets["g18"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Pukul berapakah ini?", visual: "🕒", speak: "Pukul berapakah ini?", options: [{ label: "3:00" }, { label: "12:00" }, { label: "6:00" }, { label: "9:00" }], answer: 0 },
    { prompt: "Pukul berapakah ini?", visual: "🕕", speak: "Pukul berapakah ini?", options: [{ label: "6:00" }, { label: "3:00" }, { label: "12:00" }, { label: "1:00" }], answer: 0 },
    { prompt: "Pukul berapakah ini?", visual: "🕘", speak: "Pukul berapakah ini?", options: [{ label: "9:00" }, { label: "3:00" }, { label: "8:00" }, { label: "10:00" }], answer: 0 },
    { prompt: "Pukul berapakah ini?", visual: "🕛", speak: "Pukul berapakah ini?", options: [{ label: "12:00" }, { label: "6:00" }, { label: "1:00" }, { label: "11:00" }], answer: 0 },
    { prompt: "Pukul berapakah ini?", visual: "🕜", speak: "Pukul berapakah ini?", options: [{ label: "1:30" }, { label: "1:00" }, { label: "6:30" }, { label: "2:30" }], answer: 0 },
    { prompt: "Pukul berapakah ini?", visual: "🕢", speak: "Pukul berapakah ini?", options: [{ label: "7:30" }, { label: "7:00" }, { label: "6:30" }, { label: "8:30" }], answer: 0 },
    { prompt: "Matahari terbit pada waktu?", visual: "🌅", speak: "Matahari terbit pada waktu apa?", options: [{ label: "Pagi" }, { label: "Malam" }, { label: "Tengah Malam" }, { label: "Petang" }], answer: 0 },
    { prompt: "Bulan dan bintang muncul pada waktu?", visual: "🌙⭐", speak: "Bulan dan bintang muncul pada waktu apa?", options: [{ label: "Malam" }, { label: "Pagi" }, { label: "Tengah Hari" }, { label: "Subuh" }], answer: 0 }
  ]
};

// 7. G19: KENAL HURUF HIJAIYAH
window.GameDatasets["g19"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Pilih huruf ALIF", visual: "🕌", speak: "Pilih huruf alif", options: [{ label: "ا" }, { label: "ب" }, { label: "ت" }, { label: "ج" }], answer: 0 },
    { prompt: "Pilih huruf BA (1 titik bawah)", visual: "🕌", speak: "Pilih huruf ba", options: [{ label: "ب" }, { label: "ت" }, { label: "ث" }, { label: "ن" }], answer: 0 },
    { prompt: "Pilih huruf TA (2 titik atas)", visual: "🕌", speak: "Pilih huruf ta", options: [{ label: "ت" }, { label: "ب" }, { label: "ث" }, { label: "ي" }], answer: 0 },
    { prompt: "Pilih huruf THA (3 titik atas)", visual: "🕌", speak: "Pilih huruf tha", options: [{ label: "ث" }, { label: "ت" }, { label: "ب" }, { label: "ش" }], answer: 0 },
    { prompt: "Pilih huruf JIM", visual: "🕌", speak: "Pilih huruf jim", options: [{ label: "ج" }, { label: "ح" }, { label: "خ" }, { label: "ع" }], answer: 0 },
    { prompt: "Pilih huruf SIN", visual: "🕌", speak: "Pilih huruf sin", options: [{ label: "س" }, { label: "ش" }, { label: "ص" }, { label: "ض" }], answer: 0 },
    { prompt: "Pilih huruf MIM", visual: "🕌", speak: "Pilih huruf mim", options: [{ label: "م" }, { label: "ن" }, { label: "ل" }, { label: "ك" }], answer: 0 },
    { prompt: "Pilih huruf NUN", visual: "🕌", speak: "Pilih huruf nun", options: [{ label: "ن" }, { label: "ب" }, { label: "ت" }, { label: "ق" }], answer: 0 }
  ]
};

// 8. G24: CARI POLA & LOGIK
window.GameDatasets["g24"] = {
  lang: "ms-MY",
  questions: [
    { prompt: "Apakah seterusnya?", visual: "🔴 🔵 🔴 🔵 ❓", speak: "Apakah warna seterusnya?", options: [{ visual: "🔴" }, { visual: "🔵" }, { visual: "🟢" }, { visual: "🟡" }], answer: 0 },
    { prompt: "Apakah seterusnya?", visual: "🍎 🍌 🍎 🍌 ❓", speak: "Apakah buah seterusnya?", options: [{ visual: "🍎" }, { visual: "🍌" }, { visual: "🍇" }, { visual: "🍊" }], answer: 0 },
    { prompt: "Apakah seterusnya?", visual: "⭐ ⭐ 🌙 ⭐ ⭐ ❓", speak: "Apakah bentuk seterusnya?", options: [{ visual: "🌙" }, { visual: "⭐" }, { visual: "☀️" }, { visual: "☁️" }], answer: 0 },
    { prompt: "Yang manakah BERBEZA?", visual: "🐶 🐱 🐰 🚗", speak: "Yang manakah berbeza?", options: [{ visual: "🚗", label: "Kereta" }, { visual: "🐶", label: "Anjing" }, { visual: "🐱", label: "Kucing" }, { visual: "🐰", label: "Arnab" }], answer: 0 },
    { prompt: "Yang manakah BERBEZA?", visual: "🍎 🍌 🍇 👟", speak: "Yang manakah berbeza?", options: [{ visual: "👟", label: "Kasut" }, { visual: "🍎", label: "Epal" }, { visual: "🍌", label: "Pisang" }, { visual: "🍇", label: "Anggur" }], answer: 0 },
    { prompt: "Nombor seterusnya: 2, 4, 6, ...?", visual: "2️⃣ 4️⃣ 6️⃣ ❓", speak: "Apakah nombor seterusnya? Dua, empat, enam?", options: [{ label: "8" }, { label: "7" }, { label: "9" }, { label: "10" }], answer: 0 },
    { prompt: "Haiwan manakah boleh TERBANG?", visual: "☁️", speak: "Haiwan manakah boleh terbang?", options: [{ visual: "🦅", label: "Helang" }, { visual: "🐘", label: "Gajah" }, { visual: "🐟", label: "Ikan" }, { visual: "🐢", label: "Kura-kura" }], answer: 0 },
    { prompt: "Haiwan manakah tinggal di dalam AIR?", visual: "🌊", speak: "Haiwan manakah tinggal di dalam air?", options: [{ visual: "🐠", label: "Ikan" }, { visual: "🦁", label: "Singa" }, { visual: "🐒", label: "Monyet" }, { visual: "🐓", label: "Ayam" }], answer: 0 }
  ]
};
