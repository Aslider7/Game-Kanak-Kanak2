/* =========================================================
   ENJIN 5: ENGINE_MEMORI (Untuk 2 Game Kad Memori Terbalik)
   ========================================================= */

(function () {
  if (!document.getElementById("style-engine-memori")) {
    const style = document.createElement("style");
    style.id = "style-engine-memori";
    style.textContent = `
      .mm-wrap { display: flex; flex-direction: column; gap: 16px; }
      .mm-stats { display: flex; justify-content: space-between; font-weight: 800; font-size: 14px; color: #475569; }
      .mm-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
      @media (min-width: 520px) { .mm-grid { grid-template-columns: repeat(4, 1fr); } }
      .mm-card {
        aspect-ratio: 1 / 1; border-radius: 18px; border: 3px solid #C7D2FE;
        background: #4F46E5; color: #fff; font-size: 32px; font-weight: 900;
        cursor: pointer; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
        transition: transform 0.18s, background 0.18s, border-color 0.18s;
      }
      .mm-card:active { transform: scale(0.95); }
      .mm-card.flipped { background: #fff; color: #1E293B; border-color: #4F46E5; }
      .mm-card.matched { background: #DCFCE7; color: #166534; border-color: #10B981; pointer-events: none; }
      .mm-emoji { font-size: 38px; line-height: 1; }
      .mm-lbl { font-size: 12px; font-weight: 800; }
      .mm-result {
        background: #fff; border-radius: 24px; padding: 32px 20px; text-align: center;
        box-shadow: 0 10px 25px rgba(15,23,42,0.08);
      }
      .mm-stars-big { font-size: 52px; letter-spacing: 6px; margin: 10px 0; }
      .mm-actions { display: flex; gap: 10px; justify-content: center; margin-top: 20px; flex-wrap: wrap; }
    `;
    document.head.appendChild(style);
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  window.GameEngines["engine_memori"] = {
    mount(containerEl, gameConfig, dataset) {
      const lang = dataset.lang || "ms-MY";
      const pairCount = 6; // 12 kad
      let deck = [];
      let flipped = [];
      let matchedPairs = 0;
      let moves = 0;
      let locked = false;

      function start() {
        const chosen = shuffle(dataset.items).slice(0, pairCount);
        deck = shuffle([
          ...chosen.map((c, idx) => ({ uid: `a${idx}`, pairId: idx, ...c })),
          ...chosen.map((c, idx) => ({ uid: `b${idx}`, pairId: idx, ...c }))
        ]);
        flipped = [];
        matchedPairs = 0;
        moves = 0;
        locked = false;
        renderBoard();
      }

      function renderBoard() {
        containerEl.innerHTML = `
          <div class="mm-wrap">
            <div class="mm-stats">
              <span>Pasangan: <strong id="mmFound">0</strong> / ${pairCount}</span>
              <span>Cubaan: <strong id="mmMoves">0</strong></span>
            </div>
            <div class="mm-grid" id="mmGrid"></div>
          </div>
        `;

        const grid = document.getElementById("mmGrid");
        deck.forEach(card => {
          const btn = document.createElement("button");
          btn.className = "mm-card";
          btn.textContent = "❓";
          btn.onclick = () => onFlip(btn, card);
          grid.appendChild(btn);
        });
      }

      function onFlip(btn, card) {
        if (locked || btn.classList.contains("flipped") || btn.classList.contains("matched")) return;

        CoreAPI.playSFX("tap");
        btn.classList.add("flipped");
        btn.innerHTML = `<span class="mm-emoji">${card.visual}</span><span class="mm-lbl">${card.label}</span>`;
        flipped.push({ btn, card });

        if (flipped.length === 2) {
          moves += 1;
          document.getElementById("mmMoves").textContent = moves;
          locked = true;

          const [first, second] = flipped;
          if (first.card.pairId === second.card.pairId) {
            CoreAPI.playSFX("correct");
            CoreAPI.speak(first.card.label, lang);
            first.btn.classList.add("matched");
            second.btn.classList.add("matched");
            matchedPairs += 1;
            document.getElementById("mmFound").textContent = matchedPairs;
            flipped = [];
            locked = false;

            if (matchedPairs === pairCount) {
              setTimeout(renderResult, 700);
            }
          } else {
            CoreAPI.playSFX("wrong");
            setTimeout(() => {
              first.btn.classList.remove("flipped");
              second.btn.classList.remove("flipped");
              first.btn.textContent = "❓";
              second.btn.textContent = "❓";
              flipped = [];
              locked = false;
            }, 750);
          }
        }
      }

      function renderResult() {
        // <= 9 cubaan = 3 bintang, <= 13 = 2 bintang, lain = 1 bintang
        const score = moves <= 9 ? 10 : moves <= 13 ? 7 : 4;
        const res = CoreAPI.saveResult(gameConfig.id, score, 10);
        const starsStr = "⭐".repeat(res.starsEarned) + "☆".repeat(3 - res.starsEarned);

        CoreAPI.playSFX("win");
        CoreAPI.speak("Hebat! Ingatan kamu sangat kuat!", "ms-MY");

        containerEl.innerHTML = `
          <div class="mm-result">
            <div style="font-size:56px;">🧠</div>
            <h2>Semua Pasangan Ditemui!</h2>
            <div class="mm-stars-big">${starsStr}</div>
            <p class="muted" style="font-size:16px;">
              Jumlah Cubaan: <strong>${moves} kali</strong>
            </p>
            <div class="mm-actions">
              <button class="btn-primary" id="mmReplay">🔄 Main Lagi</button>
              <button class="btn-secondary" id="mmMenu">🏠 Menu Utama</button>
            </div>
          </div>
        `;

        document.getElementById("mmReplay").onclick = () => {
          CoreAPI.playSFX("tap");
          start();
        };
        document.getElementById("mmMenu").onclick = () => {
          CoreAPI.playSFX("tap");
          CoreAPI.exitGame();
        };
      }

      start();
    }
  };
})();
