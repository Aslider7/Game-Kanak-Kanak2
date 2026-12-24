/* =========================================================
   ENJIN 3: ENGINE_SUSUN (Untuk 5 Game Susun Suku Kata/Ayat/Tertib)
   ========================================================= */

(function () {
  if (!document.getElementById("style-engine-susun")) {
    const style = document.createElement("style");
    style.id = "style-engine-susun";
    style.textContent = `
      .ss-wrap { display: flex; flex-direction: column; gap: 16px; }
      .ss-progress-row { display: flex; justify-content: space-between; font-weight: 800; font-size: 14px; color: #475569; }
      .ss-bar-bg { width: 100%; height: 12px; background: #E2E8F0; border-radius: 999px; overflow: hidden; }
      .ss-bar-fill { height: 100%; background: #4F46E5; width: 0%; transition: width 0.3s ease; border-radius: 999px; }
      .ss-card {
        background: #fff; border-radius: 22px; padding: 20px 16px; text-align: center;
        box-shadow: 0 6px 16px rgba(15,23,42,0.06); display: flex; flex-direction: column; align-items: center; gap: 10px;
      }
      .ss-visual { font-size: 54px; line-height: 1.1; }
      .ss-prompt { font-size: 18px; font-weight: 800; color: #1E293B; margin: 0; }
      .ss-btn-speak {
        background: #EEF2FF; color: #4F46E5; border: 2px solid #C7D2FE;
        padding: 7px 14px; border-radius: 999px; font-weight: 800; font-size: 13px; cursor: pointer;
      }
      .ss-slots {
        min-height: 72px; background: #F8FAFC; border: 3px dashed #CBD5E1; border-radius: 18px;
        padding: 12px; display: flex; flex-wrap: wrap; gap: 8px; align-items: center; justify-content: center;
        transition: border-color 0.2s, background 0.2s;
      }
      .ss-slots.correct { border-color: #10B981; background: #DCFCE7; border-style: solid; }
      .ss-slots.wrong { border-color: #EF4444; background: #FEE2E2; border-style: solid; }
      .ss-pool {
        display: flex; flex-wrap: wrap; gap: 10px; justify-content: center; padding: 6px 0;
      }
      .ss-tile {
        background: #fff; border: 3px solid #4F46E5; color: #1E293B; border-radius: 14px;
        padding: 12px 18px; font-size: 18px; font-weight: 800; cursor: pointer;
        box-shadow: 0 4px 0 #C7D2FE; transition: transform 0.1s, opacity 0.15s;
        font-family: inherit;
      }
      .ss-tile:active { transform: translateY(2px); box-shadow: none; }
      .ss-tile.used { opacity: 0.25; pointer-events: none; }
      .ss-tile.placed { background: #4F46E5; color: #fff; box-shadow: none; }
      .ss-controls { display: flex; gap: 10px; justify-content: center; }
      .ss-result {
        background: #fff; border-radius: 24px; padding: 32px 20px; text-align: center;
        box-shadow: 0 10px 25px rgba(15,23,42,0.08);
      }
      .ss-stars-big { font-size: 52px; letter-spacing: 6px; margin: 10px 0; }
      .ss-actions { display: flex; gap: 10px; justify-content: center; margin-top: 20px; flex-wrap: wrap; }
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

  window.GameEngines["engine_susun"] = {
    mount(containerEl, gameConfig, dataset) {
      const lang = dataset.lang || "ms-MY";
      const totalRounds = Math.min(6, dataset.questions.length);
      let sessionQuestions = shuffle(dataset.questions).slice(0, totalRounds);
      let currentIdx = 0;
      let score = 0;
      let locked = false;

      function renderQuestion() {
        locked = false;
        const q = sessionQuestions[currentIdx];
        const pct = Math.round((currentIdx / totalRounds) * 100);

        // Pastikan susunan rawak tidak sama dengan jawapan asal
        let poolItems = q.parts.map((text, idx) => ({ id: idx, text }));
        let shuffledPool = shuffle(poolItems);
        if (q.parts.length > 1 && shuffledPool.map(x => x.text).join("|") === q.parts.join("|")) {
          shuffledPool.reverse();
        }

        let placed = [];

        containerEl.innerHTML = `
          <div class="ss-wrap">
            <div>
              <div class="ss-progress-row">
                <span>Soalan ${currentIdx + 1} / ${totalRounds}</span>
                <span>Skor: ${score}</span>
              </div>
              <div class="ss-bar-bg"><div class="ss-bar-fill" style="width:${pct}%"></div></div>
            </div>

            <div class="ss-card">
              ${q.visual ? `<div class="ss-visual">${q.visual}</div>` : ""}
              <p class="ss-prompt">${q.prompt}</p>
              <button class="ss-btn-speak" id="ssSpeak">🔊 Dengar Arahan</button>
            </div>

            <div class="ss-slots" id="ssSlots"><span class="muted small">Tekan jubin di bawah mengikut urutan...</span></div>
            <div class="ss-pool" id="ssPool"></div>

            <div class="ss-controls">
              <button class="btn-secondary" id="ssReset">🔄 Susun Semula</button>
              <button class="btn-primary" id="ssCheck">✅ Semak Jawapan</button>
            </div>
          </div>
        `;

        const speakText = q.speak || q.prompt;
        document.getElementById("ssSpeak").onclick = () => {
          CoreAPI.playSFX("tap");
          CoreAPI.speak(speakText, lang);
        };
        CoreAPI.speak(speakText, lang);

        const slotsEl = document.getElementById("ssSlots");
        const poolEl = document.getElementById("ssPool");

        function redraw() {
          // Lukis kotak jawapan
          if (placed.length === 0) {
            slotsEl.innerHTML = `<span class="muted small">Tekan jubin di bawah mengikut urutan...</span>`;
          } else {
            slotsEl.innerHTML = "";
            placed.forEach((item, posIdx) => {
              const btn = document.createElement("button");
              btn.className = "ss-tile placed";
              btn.textContent = item.text;
              btn.onclick = () => {
                if (locked) return;
                CoreAPI.playSFX("tap");
                placed.splice(posIdx, 1);
                redraw();
              };
              slotsEl.appendChild(btn);
            });
          }

          // Lukis jubin pilihan
          poolEl.innerHTML = "";
          shuffledPool.forEach(item => {
            const isUsed = placed.some(p => p.id === item.id);
            const btn = document.createElement("button");
            btn.className = `ss-tile ${isUsed ? "used" : ""}`;
            btn.textContent = item.text;
            btn.onclick = () => {
              if (locked || isUsed) return;
              CoreAPI.playSFX("tap");
              placed.push(item);
              redraw();
            };
            poolEl.appendChild(btn);
          });
        }

        document.getElementById("ssReset").onclick = () => {
          if (locked) return;
          CoreAPI.playSFX("tap");
          placed = [];
          slotsEl.classList.remove("wrong", "correct");
          redraw();
        };

        document.getElementById("ssCheck").onclick = () => {
          if (locked || placed.length < q.parts.length) {
            CoreAPI.playSFX("wrong");
            return;
          }
          locked = true;
          const userAns = placed.map(p => p.text).join("|");
          const correctAns = q.parts.join("|");

          if (userAns === correctAns) {
            score += 1;
            slotsEl.classList.add("correct");
            CoreAPI.playSFX("correct");
            CoreAPI.speak(q.parts.join(" "), lang);
          } else {
            slotsEl.classList.add("wrong");
            CoreAPI.playSFX("wrong");
          }

          setTimeout(() => {
            currentIdx += 1;
            if (currentIdx < totalRounds) renderQuestion();
            else renderResult();
          }, 1100);
        };

        redraw();
      }

      function renderResult() {
        const res = CoreAPI.saveResult(gameConfig.id, score, totalRounds);
        const starsStr = "⭐".repeat(res.starsEarned) + "☆".repeat(3 - res.starsEarned);
        CoreAPI.playSFX("win");
        CoreAPI.speak("Tahniah! Susunan kamu hebat!", "ms-MY");

        containerEl.innerHTML = `
          <div class="ss-result">
            <div style="font-size:56px;">🧩</div>
            <h2>Tamat Permainan!</h2>
            <div class="ss-stars-big">${starsStr}</div>
            <p class="muted" style="font-size:16px;">
              Jawapan Betul: <strong>${score} / ${totalRounds}</strong> (${res.pct}%)
            </p>
            <div class="ss-actions">
              <button class="btn-primary" id="ssReplay">🔄 Main Lagi</button>
              <button class="btn-secondary" id="ssMenu">🏠 Menu Utama</button>
            </div>
          </div>
        `;

        document.getElementById("ssReplay").onclick = () => {
          CoreAPI.playSFX("tap");
          sessionQuestions = shuffle(dataset.questions).slice(0, totalRounds);
          currentIdx = 0;
          score = 0;
          renderQuestion();
        };
        document.getElementById("ssMenu").onclick = () => {
          CoreAPI.playSFX("tap");
          CoreAPI.exitGame();
        };
      }

      renderQuestion();
    }
  };
})();
