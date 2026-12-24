/* =========================================================
   ENJIN 1: ENGINE_KUIZ (Untuk 8 Game Kuiz Audio & Visual)
   ========================================================= */

(function () {
  // Suntik CSS khas enjin kuiz sekali sahaja
  if (!document.getElementById("style-engine-kuiz")) {
    const style = document.createElement("style");
    style.id = "style-engine-kuiz";
    style.textContent = `
      .qz-wrap { display: flex; flex-direction: column; gap: 16px; }
      .qz-progress-row { display: flex; justify-content: space-between; align-items: center; font-weight: 700; font-size: 14px; color: #475569; }
      .qz-bar-bg { width: 100%; height: 12px; background: #E2E8F0; border-radius: 999px; overflow: hidden; }
      .qz-bar-fill { height: 100%; background: #4F46E5; width: 0%; transition: width 0.3s ease; border-radius: 999px; }
      .qz-card {
        background: #fff; border-radius: 22px; padding: 24px 16px; text-align: center;
        box-shadow: 0 6px 16px rgba(15,23,42,0.06); display: flex; flex-direction: column; align-items: center; gap: 12px;
      }
      .qz-visual { font-size: 62px; line-height: 1.1; font-weight: 900; min-height: 68px; display: flex; align-items: center; justify-content: center; }
      .qz-prompt { font-size: 20px; font-weight: 800; color: #1E293B; margin: 0; line-height: 1.3; }
      .qz-btn-speak {
        background: #EEF2FF; color: #4F46E5; border: 2px solid #C7D2FE;
        padding: 8px 16px; border-radius: 999px; font-weight: 800; font-size: 14px; cursor: pointer;
      }
      .qz-options { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
      .qz-opt-btn {
        background: #fff; border: 3px solid #E2E8F0; border-radius: 18px;
        padding: 16px 10px; min-height: 76px; cursor: pointer;
        display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px;
        font-family: inherit; transition: transform 0.12s, border-color 0.15s, background 0.15s;
      }
      .qz-opt-btn:active { transform: scale(0.96); }
      .qz-opt-vis { font-size: 32px; line-height: 1; }
      .qz-opt-lbl { font-size: 17px; font-weight: 800; color: #1E293B; }
      .qz-opt-btn.correct { background: #DCFCE7; border-color: #10B981; }
      .qz-opt-btn.wrong { background: #FEE2E2; border-color: #EF4444; }
      .qz-result {
        background: #fff; border-radius: 24px; padding: 32px 20px; text-align: center;
        box-shadow: 0 10px 25px rgba(15,23,42,0.08);
      }
      .qz-stars-big { font-size: 52px; letter-spacing: 6px; margin: 10px 0; }
      .qz-actions { display: flex; gap: 10px; justify-content: center; margin-top: 20px; flex-wrap: wrap; }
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

  window.GameEngines["engine_kuiz"] = {
    mount(containerEl, gameConfig, dataset) {
      const lang = dataset.lang || "ms-MY";
      const totalRounds = Math.min(8, dataset.questions.length);
      let sessionQuestions = shuffle(dataset.questions).slice(0, totalRounds);
      let currentIdx = 0;
      let score = 0;
      let locked = false;

      function renderQuestion() {
        locked = false;
        const q = sessionQuestions[currentIdx];
        const pct = Math.round((currentIdx / totalRounds) * 100);

        // Rawak susunan pilihan jawapan sambil kekalkan tanda jawapan betul
        const mappedOptions = q.options.map((opt, idx) => ({
          ...opt,
          isCorrect: idx === q.answer
        }));
        const shuffledOpts = shuffle(mappedOptions);

        containerEl.innerHTML = `
          <div class="qz-wrap">
            <div>
              <div class="qz-progress-row">
                <span>Soalan ${currentIdx + 1} / ${totalRounds}</span>
                <span>Skor: ${score}</span>
              </div>
              <div class="qz-bar-bg"><div class="qz-bar-fill" style="width:${pct}%"></div></div>
            </div>

            <div class="qz-card">
              ${q.visual ? `<div class="qz-visual">${q.visual}</div>` : ""}
              <p class="qz-prompt">${q.prompt}</p>
              <button class="qz-btn-speak" id="qzBtnSpeak">🔊 Dengar Soalan</button>
            </div>

            <div class="qz-options" id="qzOptions"></div>
          </div>
        `;

        const speakText = q.speak || q.prompt;
        document.getElementById("qzBtnSpeak").onclick = () => {
          CoreAPI.playSFX("tap");
          CoreAPI.speak(speakText, lang);
        };

        // Baca soalan secara automatik
        CoreAPI.speak(speakText, lang);

        const optWrap = document.getElementById("qzOptions");
        shuffledOpts.forEach(opt => {
          const btn = document.createElement("button");
          btn.className = "qz-opt-btn";
          btn.innerHTML = `
            ${opt.visual ? `<span class="qz-opt-vis">${opt.visual}</span>` : ""}
            ${opt.label ? `<span class="qz-opt-lbl">${opt.label}</span>` : ""}
          `;
          btn.onclick = () => handleAnswer(btn, opt.isCorrect, optWrap);
          optWrap.appendChild(btn);
        });
      }

      function handleAnswer(clickedBtn, isCorrect, optWrap) {
        if (locked) return;
        locked = true;

        if (isCorrect) {
          score += 1;
          clickedBtn.classList.add("correct");
          CoreAPI.playSFX("correct");
        } else {
          clickedBtn.classList.add("wrong");
          CoreAPI.playSFX("wrong");
        }

        setTimeout(() => {
          currentIdx += 1;
          if (currentIdx < totalRounds) {
            renderQuestion();
          } else {
            renderResult();
          }
        }, 900);
      }

      function renderResult() {
        const res = CoreAPI.saveResult(gameConfig.id, score, totalRounds);
        const starsStr = "⭐".repeat(res.starsEarned) + "☆".repeat(3 - res.starsEarned);
        CoreAPI.playSFX("win");
        CoreAPI.speak(
          res.starsEarned >= 2 ? "Tahniah! Hebat sekali!" : "Bagus! Mari cuba lagi!",
          "ms-MY"
        );

        containerEl.innerHTML = `
          <div class="qz-result">
            <div style="font-size:56px;">${res.starsEarned >= 2 ? "🏆" : "👏"}</div>
            <h2>Tamat Permainan!</h2>
            <div class="qz-stars-big">${starsStr}</div>
            <p class="muted" style="font-size:16px;">
              Jawapan Betul: <strong>${score} / ${totalRounds}</strong> (${res.pct}%)
            </p>
            <div class="qz-actions">
              <button class="btn-primary" id="qzReplay">🔄 Main Lagi</button>
              <button class="btn-secondary" id="qzMenu">🏠 Menu Utama</button>
            </div>
          </div>
        `;

        document.getElementById("qzReplay").onclick = () => {
          CoreAPI.playSFX("tap");
          sessionQuestions = shuffle(dataset.questions).slice(0, totalRounds);
          currentIdx = 0;
          score = 0;
          renderQuestion();
        };
        document.getElementById("qzMenu").onclick = () => {
          CoreAPI.playSFX("tap");
          CoreAPI.exitGame();
        };
      }

      renderQuestion();
    }
  };
})();
