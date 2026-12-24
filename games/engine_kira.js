/* =========================================================
   ENJIN 4: ENGINE_KIRA (Untuk 5 Game Kiraan & Latih Tubi Math)
   ========================================================= */

(function () {
  if (!document.getElementById("style-engine-kira")) {
    const style = document.createElement("style");
    style.id = "style-engine-kira";
    style.textContent = `
      .kr-wrap { display: flex; flex-direction: column; gap: 16px; }
      .kr-progress-row { display: flex; justify-content: space-between; font-weight: 800; font-size: 14px; color: #475569; }
      .kr-bar-bg { width: 100%; height: 12px; background: #E2E8F0; border-radius: 999px; overflow: hidden; }
      .kr-bar-fill { height: 100%; background: #10B981; width: 0%; transition: width 0.3s ease; border-radius: 999px; }
      .kr-card {
        background: #fff; border-radius: 22px; padding: 26px 16px; text-align: center;
        box-shadow: 0 6px 16px rgba(15,23,42,0.06); display: flex; flex-direction: column; align-items: center; gap: 12px;
      }
      .kr-equation { font-size: 46px; font-weight: 900; color: #1E293B; letter-spacing: 2px; line-height: 1.2; }
      .kr-objects { font-size: 36px; line-height: 1.4; max-width: 320px; word-spacing: 6px; }
      .kr-prompt { font-size: 16px; font-weight: 700; color: #64748B; margin: 0; }
      .kr-options { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }
      .kr-btn {
        background: #fff; border: 3px solid #E2E8F0; border-radius: 18px;
        min-height: 78px; font-size: 30px; font-weight: 900; color: #1E293B;
        cursor: pointer; font-family: inherit; transition: transform 0.12s, background 0.15s, border-color 0.15s;
      }
      .kr-btn:active { transform: scale(0.95); }
      .kr-btn.correct { background: #DCFCE7; border-color: #10B981; color: #166534; }
      .kr-btn.wrong { background: #FEE2E2; border-color: #EF4444; color: #991B1B; }
      .kr-result {
        background: #fff; border-radius: 24px; padding: 32px 20px; text-align: center;
        box-shadow: 0 10px 25px rgba(15,23,42,0.08);
      }
      .kr-stars-big { font-size: 52px; letter-spacing: 6px; margin: 10px 0; }
      .kr-actions { display: flex; gap: 10px; justify-content: center; margin-top: 20px; flex-wrap: wrap; }
    `;
    document.head.appendChild(style);
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function makeChoices(answer) {
    const set = new Set([answer]);
    let tries = 0;
    while (set.size < 4 && tries < 40) {
      tries++;
      const offset = randInt(-4, 4);
      const cand = answer + offset;
      if (cand >= 0 && cand !== answer) set.add(cand);
    }
    while (set.size < 4) set.add(answer + set.size);
    return shuffle([...set]);
  }

  function generateQuestions(dataset, total) {
    const list = [];
    if (dataset.mode === "count") {
      const emojis = dataset.emojis || ["🍎", "⭐", "🎈", "🚗", "🐱", "🍌", "⚽", "🦋"];
      for (let i = 0; i < total; i++) {
        const count = randInt(dataset.min || 1, dataset.max || 10);
        const emoji = emojis[i % emojis.length];
        list.push({
          isCount: true,
          visual: Array(count).fill(emoji).join(" "),
          prompt: "Ada berapa objek di atas?",
          answer: count,
          choices: makeChoices(count)
        });
      }
    } else {
      for (let i = 0; i < total; i++) {
        let a, b, ans, sym;
        if (dataset.op === "+") {
          a = randInt(dataset.minA, dataset.maxA);
          b = randInt(dataset.minB, dataset.maxB);
          ans = a + b;
          sym = "+";
        } else if (dataset.op === "-") {
          a = randInt(dataset.minA, dataset.maxA);
          b = randInt(dataset.minB, a); // elak jawapan negatif
          ans = a - b;
          sym = "−";
        } else {
          a = randInt(dataset.minA, dataset.maxA);
          b = randInt(dataset.minB, dataset.maxB);
          ans = a * b;
          sym = "×";
        }
        list.push({
          isCount: false,
          equation: `${a} ${sym} ${b} = ?`,
          prompt: dataset.prompt || "Pilih jawapan yang betul!",
          answer: ans,
          choices: makeChoices(ans)
        });
      }
    }
    return list;
  }

  window.GameEngines["engine_kira"] = {
    mount(containerEl, gameConfig, dataset) {
      const totalRounds = dataset.rounds || 8;
      let questions = generateQuestions(dataset, totalRounds);
      let currentIdx = 0;
      let score = 0;
      let locked = false;

      function renderQuestion() {
        locked = false;
        const q = questions[currentIdx];
        const pct = Math.round((currentIdx / totalRounds) * 100);

        containerEl.innerHTML = `
          <div class="kr-wrap">
            <div>
              <div class="kr-progress-row">
                <span>Soalan ${currentIdx + 1} / ${totalRounds}</span>
                <span>Skor: ${score}</span>
              </div>
              <div class="kr-bar-bg"><div class="kr-bar-fill" style="width:${pct}%"></div></div>
            </div>

            <div class="kr-card">
              <p class="kr-prompt">${q.prompt}</p>
              ${q.isCount
                ? `<div class="kr-objects">${q.visual}</div>`
                : `<div class="kr-equation">${q.equation}</div>`
              }
            </div>

            <div class="kr-options" id="krOptions"></div>
          </div>
        `;

        const optWrap = document.getElementById("krOptions");
        q.choices.forEach(num => {
          const btn = document.createElement("button");
          btn.className = "kr-btn";
          btn.textContent = num;
          btn.onclick = () => {
            if (locked) return;
            locked = true;
            if (num === q.answer) {
              score += 1;
              btn.classList.add("correct");
              CoreAPI.playSFX("correct");
            } else {
              btn.classList.add("wrong");
              CoreAPI.playSFX("wrong");
            }
            setTimeout(() => {
              currentIdx += 1;
              if (currentIdx < totalRounds) renderQuestion();
              else renderResult();
            }, 800);
          };
          optWrap.appendChild(btn);
        });
      }

      function renderResult() {
        const res = CoreAPI.saveResult(gameConfig.id, score, totalRounds);
        const starsStr = "⭐".repeat(res.starsEarned) + "☆".repeat(3 - res.starsEarned);
        CoreAPI.playSFX("win");
        CoreAPI.speak(res.starsEarned >= 2 ? "Syabas! Pandai mengira!" : "Bagus! Teruskan berlatih!", "ms-MY");

        containerEl.innerHTML = `
          <div class="kr-result">
            <div style="font-size:56px;">🧮</div>
            <h2>Tamat Latihan!</h2>
            <div class="kr-stars-big">${starsStr}</div>
            <p class="muted" style="font-size:16px;">
              Jawapan Betul: <strong>${score} / ${totalRounds}</strong> (${res.pct}%)
            </p>
            <div class="kr-actions">
              <button class="btn-primary" id="krReplay">🔄 Main Lagi</button>
              <button class="btn-secondary" id="krMenu">🏠 Menu Utama</button>
            </div>
          </div>
        `;

        document.getElementById("krReplay").onclick = () => {
          CoreAPI.playSFX("tap");
          questions = generateQuestions(dataset, totalRounds);
          currentIdx = 0;
          score = 0;
          renderQuestion();
        };
        document.getElementById("krMenu").onclick = () => {
          CoreAPI.playSFX("tap");
          CoreAPI.exitGame();
        };
      }

      renderQuestion();
    }
  };
})();
