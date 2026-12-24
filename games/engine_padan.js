/* =========================================================
   ENJIN 2: ENGINE_PADAN (Untuk 4 Game Padanan Pasangan)
   ========================================================= */

(function () {
  if (!document.getElementById("style-engine-padan")) {
    const style = document.createElement("style");
    style.id = "style-engine-padan";
    style.textContent = `
      .pd-wrap { display: flex; flex-direction: column; gap: 16px; }
      .pd-header { display: flex; justify-content: space-between; align-items: center; font-weight: 800; font-size: 14px; color: #475569; }
      .pd-inst {
        background: #EEF2FF; color: #3730A3; padding: 12px 14px; border-radius: 14px;
        font-weight: 800; font-size: 15px; text-align: center;
      }
      .pd-board { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
      .pd-col { display: flex; flex-direction: column; gap: 10px; }
      .pd-card {
        background: #fff; border: 3px solid #E2E8F0; border-radius: 16px;
        min-height: 74px; padding: 12px 8px; cursor: pointer;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
        font-family: inherit; font-weight: 800; color: #1E293B;
        transition: transform 0.12s, border-color 0.15s, background 0.15s, opacity 0.2s;
      }
      .pd-card:active { transform: scale(0.96); }
      .pd-card .pd-vis { font-size: 30px; line-height: 1.1; }
      .pd-card .pd-txt { font-size: 18px; line-height: 1.2; text-align: center; }
      .pd-card.selected { border-color: #4F46E5; background: #EEF2FF; transform: scale(1.02); }
      .pd-card.matched { border-color: #10B981; background: #DCFCE7; opacity: 0.55; pointer-events: none; }
      .pd-card.wrong { border-color: #EF4444; background: #FEE2E2; }
      .pd-result {
        background: #fff; border-radius: 24px; padding: 32px 20px; text-align: center;
        box-shadow: 0 10px 25px rgba(15,23,42,0.08);
      }
      .pd-stars-big { font-size: 52px; letter-spacing: 6px; margin: 10px 0; }
      .pd-actions { display: flex; gap: 10px; justify-content: center; margin-top: 20px; flex-wrap: wrap; }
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

  window.GameEngines["engine_padan"] = {
    mount(containerEl, gameConfig, dataset) {
      const lang = dataset.lang || "ms-MY";
      const pairsPerRound = 4;
      const totalRounds = 2;
      let allPairs = shuffle(dataset.pairs).slice(0, pairsPerRound * totalRounds);
      let round = 0;
      let mistakes = 0;
      let selectedLeft = null;
      let matchedCount = 0;
      let locked = false;

      function renderRound() {
        selectedLeft = null;
        matchedCount = 0;
        locked = false;

        const roundPairs = allPairs.slice(round * pairsPerRound, (round + 1) * pairsPerRound);
        const leftItems = shuffle(roundPairs.map((p, idx) => ({ id: idx, ...p.left, speak: p.speak })));
        const rightItems = shuffle(roundPairs.map((p, idx) => ({ id: idx, ...p.right })));

        containerEl.innerHTML = `
          <div class="pd-wrap">
            <div class="pd-header">
              <span>Pusingan ${round + 1} / ${totalRounds}</span>
              <span>Salah: ${mistakes}</span>
            </div>
            <div class="pd-inst">${dataset.instruction || "Tekan satu di kiri, kemudian pilih pasangannya di kanan!"}</div>
            <div class="pd-board">
              <div class="pd-col" id="pdLeft"></div>
              <div class="pd-col" id="pdRight"></div>
            </div>
          </div>
        `;

        const leftCol = document.getElementById("pdLeft");
        const rightCol = document.getElementById("pdRight");

        leftItems.forEach(item => {
          const btn = document.createElement("button");
          btn.className = "pd-card";
          btn.dataset.id = item.id;
          btn.innerHTML = `
            ${item.visual ? `<span class="pd-vis">${item.visual}</span>` : ""}
            ${item.label ? `<span class="pd-txt">${item.label}</span>` : ""}
          `;
          btn.onclick = () => {
            if (locked || btn.classList.contains("matched")) return;
            CoreAPI.playSFX("tap");
            if (item.speak) CoreAPI.speak(item.speak, lang);
            leftCol.querySelectorAll(".pd-card").forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
            selectedLeft = { id: item.id, el: btn };
          };
          leftCol.appendChild(btn);
        });

        rightItems.forEach(item => {
          const btn = document.createElement("button");
          btn.className = "pd-card";
          btn.dataset.id = item.id;
          btn.innerHTML = `
            ${item.visual ? `<span class="pd-vis">${item.visual}</span>` : ""}
            ${item.label ? `<span class="pd-txt">${item.label}</span>` : ""}
          `;
          btn.onclick = () => {
            if (locked || !selectedLeft || btn.classList.contains("matched")) return;
            locked = true;

            if (Number(selectedLeft.id) === Number(item.id)) {
              CoreAPI.playSFX("correct");
              selectedLeft.el.classList.remove("selected");
              selectedLeft.el.classList.add("matched");
              btn.classList.add("matched");
              selectedLeft = null;
              matchedCount += 1;
              locked = false;

              if (matchedCount === roundPairs.length) {
                setTimeout(() => {
                  round += 1;
                  if (round < totalRounds) renderRound();
                  else renderResult();
                }, 650);
              }
            } else {
              mistakes += 1;
              CoreAPI.playSFX("wrong");
              btn.classList.add("wrong");
              selectedLeft.el.classList.add("wrong");
              const prevLeft = selectedLeft.el;
              setTimeout(() => {
                btn.classList.remove("wrong");
                prevLeft.classList.remove("wrong", "selected");
                selectedLeft = null;
                locked = false;
                const headerSalah = containerEl.querySelector(".pd-header span:last-child");
                if (headerSalah) headerSalah.textContent = `Salah: ${mistakes}`;
              }, 600);
            }
          };
          rightCol.appendChild(btn);
        });
      }

      function renderResult() {
        const totalPairs = pairsPerRound * totalRounds;
        const effectiveScore = Math.max(0, totalPairs - Math.floor(mistakes / 2));
        const res = CoreAPI.saveResult(gameConfig.id, effectiveScore, totalPairs);
        const starsStr = "⭐".repeat(res.starsEarned) + "☆".repeat(3 - res.starsEarned);

        CoreAPI.playSFX("win");
        CoreAPI.speak("Tahniah! Semua pasangan berjaya dipadankan!", "ms-MY");

        containerEl.innerHTML = `
          <div class="pd-result">
            <div style="font-size:56px;">🧩</div>
            <h2>Semua Berjaya Dipadankan!</h2>
            <div class="pd-stars-big">${starsStr}</div>
            <p class="muted" style="font-size:16px;">
              Kesilapan: <strong>${mistakes}</strong> | Ketepatan: <strong>${res.pct}%</strong>
            </p>
            <div class="pd-actions">
              <button class="btn-primary" id="pdReplay">🔄 Main Lagi</button>
              <button class="btn-secondary" id="pdMenu">🏠 Menu Utama</button>
            </div>
          </div>
        `;

        document.getElementById("pdReplay").onclick = () => {
          CoreAPI.playSFX("tap");
          allPairs = shuffle(dataset.pairs).slice(0, pairsPerRound * totalRounds);
          round = 0;
          mistakes = 0;
          renderRound();
        };
        document.getElementById("pdMenu").onclick = () => {
          CoreAPI.playSFX("tap");
          CoreAPI.exitGame();
        };
      }

      renderRound();
    }
  };
})();
