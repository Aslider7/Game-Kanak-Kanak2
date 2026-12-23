/* =========================================================
   PINTAR24 — CORE ENGINE & HUB CONTROLLER
   ========================================================= */

window.GameEngines = window.GameEngines || {};
window.GameDatasets = window.GameDatasets || {};

const STORAGE_KEY = "PINTAR24_STATE";

// Senarai Kod Akses Sah (Boleh tambah/tukar ikut batch jualan)
const VALID_ACCESS_CODES = ["PINTAR2026", "PRO24GAME", "LIFETIME24"];

// Katalog Lengkap 24 Game
const GAME_CATALOG = [
  // Modul 1: Asas KSPK (4-6 Thn)
  { id: "g01", mod: 1, title: "Kenal Warna & Objek", emoji: "🎨", engine: "engine_kuiz", free: true },
  { id: "g02", mod: 1, title: "Kenal Bentuk 2D", emoji: "🔺", engine: "engine_padan", free: false },
  { id: "g03", mod: 1, title: "Huruf Besar & Kecil", emoji: "🔤", engine: "engine_padan", free: false },
  { id: "g04", mod: 1, title: "Kenal Nombor 1–20", emoji: "🔢", engine: "engine_kuiz", free: false },
  { id: "g05", mod: 1, title: "Kira Objek Bergambar", emoji: "🍎", engine: "engine_kira", free: false },
  { id: "g06", mod: 1, title: "Memori Haiwan & Buah", emoji: "🐾", engine: "engine_memori", free: false },

  // Modul 2: Membaca BM & BI (5-8 Thn)
  { id: "g07", mod: 2, title: "Suku Kata Terbuka (KV)", emoji: "🗣️", engine: "engine_kuiz", free: true },
  { id: "g08", mod: 2, title: "Cantum Suku Kata", emoji: "🧩", engine: "engine_susun", free: false },
  { id: "g09", mod: 2, title: "Eja Perkataan", emoji: "✏️", engine: "engine_susun", free: false },
  { id: "g10", mod: 2, title: "English Phonics (A–Z)", emoji: "🇬🇧", engine: "engine_kuiz", free: false },
  { id: "g11", mod: 2, title: "Kosa Kata BM–BI", emoji: "📖", engine: "engine_padan", free: false },
  { id: "g12", mod: 2, title: "Susun Ayat Mudah", emoji: "📝", engine: "engine_susun", free: false },

  // Modul 3: Matematik KSSR (6-9 Thn)
  { id: "g13", mod: 3, title: "Tambah Pantas (1–20)", emoji: "➕", engine: "engine_kira", free: true },
  { id: "g14", mod: 3, title: "Tolak Pantas (1–20)", emoji: "➖", engine: "engine_kira", free: false },
  { id: "g15", mod: 3, title: "Cabaran Sifir 2–5", emoji: "✖️", engine: "engine_kira", free: false },
  { id: "g16", mod: 3, title: "Cabaran Sifir 6–12", emoji: "🚀", engine: "engine_kira", free: false },
  { id: "g17", mod: 3, title: "Kenal Wang (RM)", emoji: "💵", engine: "engine_kuiz", free: false },
  { id: "g18", mod: 3, title: "Baca Jam & Masa", emoji: "⏰", engine: "engine_kuiz", free: false },

  // Modul 4: Jawi, Ibadah & Logik (4-9 Thn)
  { id: "g19", mod: 4, title: "Kenal Huruf Hijaiyah", emoji: "🕌", engine: "engine_kuiz", free: false },
  { id: "g20", mod: 4, title: "Rumi ke Jawi Asas", emoji: "🌙", engine: "engine_padan", free: false },
  { id: "g21", mod: 4, title: "Susun Tertib Wuduk", emoji: "💧", engine: "engine_susun", free: false },
  { id: "g22", mod: 4, title: "Susun Hari & Bulan", emoji: "📅", engine: "engine_susun", free: false },
  { id: "g23", mod: 4, title: "Memori Emosi & Cuaca", emoji: "⛅", engine: "engine_memori", free: false },
  { id: "g24", mod: 4, title: "Cari Pola & Logik", emoji: "🧠", engine: "engine_kuiz", free: false }
];

const DEFAULT_STATE = {
  isPro: false,
  accessCodeUsed: "",
  activeProfileId: "p1",
  profiles: [
    { id: "p1", name: "Aiman", age: 6, avatar: "🦁", totalStars: 0, badges: [], progress: {} }
  ]
};

let appState = loadState();
let currentFilter = "all";
let gateExpectedAnswer = 42;
let selectedAvatar = "🦁";

// --- STATE & STORAGE ---
function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    if (!parsed.profiles || !parsed.profiles.length) return structuredClone(DEFAULT_STATE);
    return parsed;
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

// --- WEB AUDIO API (SFX TANPA MP3) ---
const AudioCtx = window.AudioContext || window.webkitAudioContext;
let audioCtx = null;

function playTone(freq, duration, type = "sine", delay = 0) {
  if (!AudioCtx) return;
  if (!audioCtx) audioCtx = new AudioCtx();
  if (audioCtx.state === "suspended") audioCtx.resume();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime + delay);
  gain.gain.setValueAtTime(0.18, audioCtx.currentTime + delay);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + delay + duration);

  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start(audioCtx.currentTime + delay);
  osc.stop(audioCtx.currentTime + delay + duration);
}

// --- GLOBAL CORE API (DIGUNAKAN OLEH SEMUA ENJIN GAME) ---
window.CoreAPI = {
  getActiveProfile() {
    return appState.profiles.find(p => p.id === appState.activeProfileId) || appState.profiles[0];
  },

  saveResult(gameId, score, totalQuestions) {
    const profile = this.getActiveProfile();
    const pct = totalQuestions > 0 ? (score / totalQuestions) * 100 : 0;
    const starsEarned = pct >= 90 ? 3 : pct >= 60 ? 2 : pct >= 30 ? 1 : 0;

    if (!profile.progress[gameId]) {
      profile.progress[gameId] = { played: 0, bestScore: 0, stars: 0 };
    }
    const rec = profile.progress[gameId];
    rec.played += 1;
    if (pct > rec.bestScore) rec.bestScore = Math.round(pct);
    if (starsEarned > rec.stars) {
      profile.totalStars += (starsEarned - rec.stars);
      rec.stars = starsEarned;
    }

    saveState();
    renderHeader();
    return { starsEarned, pct: Math.round(pct) };
  },

  playSFX(type) {
    if (type === "tap") playTone(520, 0.08, "triangle");
    if (type === "correct") {
      playTone(587, 0.12, "sine", 0);
      playTone(880, 0.18, "sine", 0.1);
    }
    if (type === "wrong") {
      playTone(220, 0.18, "sawtooth", 0);
      playTone(170, 0.22, "sawtooth", 0.12);
    }
    if (type === "win") {
      [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.2, "triangle", i * 0.12));
    }
  },

  speak(text, lang = "ms-MY") {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang;
    utter.rate = 0.92;
    window.speechSynthesis.speak(utter);
  },

  exitGame() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    document.getElementById("gameView").classList.add("hidden");
    document.getElementById("mainHeader").classList.remove("hidden");
    document.getElementById("hubView").classList.remove("hidden");
    renderGameGrid();
  },

  exportBackup() {
    return btoa(unescape(encodeURIComponent(JSON.stringify(appState))));
  },

  importBackup(code) {
    try {
      const json = decodeURIComponent(escape(atob(code.trim())));
      const parsed = JSON.parse(json);
      if (!parsed.profiles) return false;
      appState = parsed;
      saveState();
      renderAll();
      return true;
    } catch {
      return false;
    }
  }
};

// --- RENDER UI HUB ---
function renderHeader() {
  const p = CoreAPI.getActiveProfile();
  document.getElementById("activeAvatar").textContent = p.avatar;
  document.getElementById("activeName").textContent = p.name;
  document.getElementById("activeStars").textContent = p.totalStars;
  document.getElementById("gameProfileMini").textContent = `${p.avatar} ⭐ ${p.totalStars}`;

  const proBtn = document.getElementById("btnUnlockPro");
  if (appState.isPro) {
    proBtn.textContent = "👑 PRO AKTIF";
    proBtn.classList.add("is-pro");
  } else {
    proBtn.textContent = "🔓 Buka Pro";
    proBtn.classList.remove("is-pro");
  }
}

function renderGameGrid() {
  const grid = document.getElementById("gameGrid");
  const profile = CoreAPI.getActiveProfile();
  grid.innerHTML = "";

  const list = currentFilter === "all"
    ? GAME_CATALOG
    : GAME_CATALOG.filter(g => String(g.mod) === String(currentFilter));

  list.forEach(game => {
    const isUnlocked = game.free || appState.isPro;
    const rec = profile.progress[game.id] || { stars: 0 };
    const starText = "⭐".repeat(rec.stars) + "☆".repeat(3 - rec.stars);

    const card = document.createElement("div");
    card.className = `game-card ${isUnlocked ? "" : "locked"}`;
    card.innerHTML = `
      <span class="${isUnlocked ? "badge-free" : "badge-lock"}">${isUnlocked ? (game.free ? "PERCUMA" : "PRO") : "🔒 PRO"}</span>
      <div class="game-emoji">${game.emoji}</div>
      <div class="game-card-title">${game.title}</div>
      <div class="game-card-stars">${starText}</div>
    `;

    card.addEventListener("click", () => {
      CoreAPI.playSFX("tap");
      if (!isUnlocked) {
        openModal("modalUnlock");
      } else {
        launchGame(game);
      }
    });
    grid.appendChild(card);
  });
}

function launchGame(game) {
  document.getElementById("mainHeader").classList.add("hidden");
  document.getElementById("hubView").classList.add("hidden");
  document.getElementById("gameView").classList.remove("hidden");
  document.getElementById("currentGameTitle").textContent = `${game.emoji} ${game.title}`;

  const stage = document.getElementById("gameStage");
  stage.innerHTML = "";

  const engine = window.GameEngines[game.engine];
  const dataset = window.GameDatasets[game.id];

  if (engine && dataset) {
    engine.mount(stage, game, dataset);
  } else {
    // Enjin ujian sementara (sebelum Fasa 3 ditambah)
    stage.innerHTML = `
      <div style="background:#fff; padding:24px; border-radius:18px; text-align:center;">
        <div style="font-size:56px;">${game.emoji}</div>
        <h3>${game.title}</h3>
        <p class="muted">Enjin <code>${game.engine}</code> & data <code>${game.id}</code> sedia disambungkan dalam Fasa 3.</p>
        <button class="btn-primary" id="btnTestWin">🧪 Uji Menang (+3 Bintang)</button>
      </div>
    `;
    document.getElementById("btnTestWin").onclick = () => {
      CoreAPI.playSFX("win");
      CoreAPI.speak("Tahniah! Hebat sekali!");
      CoreAPI.saveResult(game.id, 10, 10);
      alert("Rekod 3 bintang berjaya disimpan untuk " + CoreAPI.getActiveProfile().name + "!");
      CoreAPI.exitGame();
    };
  }
}

// --- PROFIL ANAK ---
function renderProfileModal() {
  const list = document.getElementById("profileList");
  list.innerHTML = "";
  appState.profiles.forEach(p => {
    const row = document.createElement("div");
    row.className = `profile-row ${p.id === appState.activeProfileId ? "active" : ""}`;
    row.innerHTML = `
      <div><strong>${p.avatar} ${p.name}</strong> (${p.age} thn)</div>
      <div>⭐ ${p.totalStars}</div>
    `;
    row.onclick = () => {
      appState.activeProfileId = p.id;
      saveState();
      renderAll();
      closeModal("modalProfile");
    };
    list.appendChild(row);
  });
}

// --- LAPORAN IBU BAPA ---
function renderParentReport() {
  const area = document.getElementById("parentReportArea");
  area.innerHTML = appState.profiles.map(p => {
    const playedCount = Object.keys(p.progress).length;
    return `
      <div class="report-card">
        <strong>${p.avatar} ${p.name} (${p.age} Tahun)</strong><br/>
        <span class="muted small">Jumlah Bintang: ⭐ ${p.totalStars} | Game Dimainkan: ${playedCount} / 24</span>
      </div>
    `;
  }).join("");
}

// --- MODAL HELPERS ---
function openModal(id) { document.getElementById(id).classList.remove("hidden"); }
function closeModal(id) { document.getElementById(id).classList.add("hidden"); }

function renderAll() {
  renderHeader();
  renderGameGrid();
}

// --- EVENT LISTENERS ---
document.addEventListener("DOMContentLoaded", () => {
  renderAll();

  // Tabs modul
  document.querySelectorAll("#moduleTabs .tab").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll("#moduleTabs .tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.mod;
      renderGameGrid();
    };
  });

  // Tutup modal
  document.querySelectorAll("[data-close]").forEach(btn => {
    btn.onclick = () => closeModal(btn.dataset.close);
  });

  // Keluar game
  document.getElementById("btnExitGame").onclick = () => CoreAPI.exitGame();

  // Profil
  document.getElementById("btnSwitchProfile").onclick = () => {
    renderProfileModal();
    openModal("modalProfile");
  };

  document.querySelectorAll(".av-opt").forEach(btn => {
    btn.onclick = () => {
      document.querySelectorAll(".av-opt").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedAvatar = btn.dataset.av;
    };
  });

  document.getElementById("formAddProfile").onsubmit = (e) => {
    e.preventDefault();
    if (appState.profiles.length >= 5) return alert("Maksimum 5 profil anak sahaja.");
    const name = document.getElementById("newChildName").value.trim();
    const age = Number(document.getElementById("newChildAge").value);
    const id = "p" + Date.now();
    appState.profiles.push({ id, name, age, avatar: selectedAvatar, totalStars: 0, badges: [], progress: {} });
    appState.activeProfileId = id;
    saveState();
    e.target.reset();
    renderAll();
    closeModal("modalProfile");
  };

  // Buka kunci Pro
  document.getElementById("btnUnlockPro").onclick = () => openModal("modalUnlock");
  document.getElementById("formUnlock").onsubmit = (e) => {
    e.preventDefault();
    const code = document.getElementById("inputAccessCode").value.trim().toUpperCase();
    const msg = document.getElementById("unlockMsg");
    if (VALID_ACCESS_CODES.includes(code)) {
      appState.isPro = true;
      appState.accessCodeUsed = code;
      saveState();
      CoreAPI.playSFX("win");
      msg.style.color = "green";
      msg.textContent = "✅ Berjaya! Semua 24 game kini dibuka seumur hidup.";
      renderAll();
      setTimeout(() => closeModal("modalUnlock"), 1000);
    } else {
      CoreAPI.playSFX("wrong");
      msg.style.color = "red";
      msg.textContent = "❌ Kod tidak sah. Cuba lagi.";
    }
  };

  // Parent Gate
  document.getElementById("btnParentGate").onclick = () => {
    const a = Math.floor(Math.random() * 6) + 4;
    const b = Math.floor(Math.random() * 6) + 3;
    gateExpectedAnswer = a * b;
    document.getElementById("gateQuestion").textContent = `${a} × ${b} = ?`;
    document.getElementById("gateAnswer").value = "";
    openModal("modalParentGate");
  };

  document.getElementById("formParentGate").onsubmit = (e) => {
    e.preventDefault();
    if (Number(document.getElementById("gateAnswer").value) === gateExpectedAnswer) {
      closeModal("modalParentGate");
      renderParentReport();
      openModal("modalParentDash");
    } else {
      CoreAPI.playSFX("wrong");
      alert("Jawapan salah.");
    }
  };

  // Backup / Restore
  document.getElementById("btnExportBackup").onclick = () => {
    const code = CoreAPI.exportBackup();
    const box = document.getElementById("backupBox");
    box.value = code;
    box.select();
    navigator.clipboard?.writeText(code);
    alert("Kod sandaran disalin!");
  };

  document.getElementById("btnImportBackup").onclick = () => {
    const code = document.getElementById("backupBox").value;
    if (CoreAPI.importBackup(code)) {
      alert("Data berjaya dipulihkan!");
      closeModal("modalParentDash");
    } else {
      alert("Kod sandaran tidak sah.");
    }
  };
});
