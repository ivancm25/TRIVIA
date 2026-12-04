// Lógica del juego TRIVIA
(() => {
  const QUESTIONS_PER_GAME = 10;
  const TIME_PER_QUESTION = 20; // segundos
  const POINTS_CORRECT = 100;
  const POINTS_PER_SECOND = 5;  // bonus por segundo restante
  const LIFELINES_PER_GAME = 2; // comodines 50/50 por partida
  const RECORD_KEY = "gaime-record";
  const CATEGORY_NAMES = { ia: "IA general", claude: "Claude Code" };
  const LEVEL_NAMES = { junior: "Junior", mid: "Mid", senior: "Senior", lead: "Lead" };

  const $ = (id) => document.getElementById(id);

  let category = "mixto";
  let level = "junior";
  let round = [];
  let index = 0;
  let score = 0;
  let correct = 0;
  let timeLeft = 0;
  let timerId = null;
  let answered = false;
  let lifelines = 0;
  let lifelineUsed = false; // si ya se usó el 50/50 en la pregunta actual

  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const getRecord = () => Number(localStorage.getItem(RECORD_KEY)) || 0;

  const showScreen = (id) => {
    document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
    $(id).classList.add("active");
  };

  // ── Inicio ──
  document.querySelectorAll(".category").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".category").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      category = btn.dataset.category;
    });
  });

  document.querySelectorAll(".level").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".level").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      level = btn.dataset.level;
    });
  });

  $("btn-play").addEventListener("click", startGame);
  $("btn-again").addEventListener("click", () => {
    $("record-start").textContent = getRecord();
    showScreen("screen-start");
  });
  $("btn-next").addEventListener("click", nextQuestion);
  $("btn-fifty").addEventListener("click", useFiftyFifty);

  function startGame() {
    const pool = QUESTIONS.filter(
      (q) => q.level === level && (category === "mixto" || q.category === category)
    );
    round = shuffle(pool).slice(0, QUESTIONS_PER_GAME).map((q) => {
      // Barajar opciones manteniendo la referencia a la correcta
      const opts = shuffle(q.options.map((text, i) => ({ text, isCorrect: i === q.answer })));
      return { ...q, opts };
    });
    index = 0;
    score = 0;
    correct = 0;
    lifelines = LIFELINES_PER_GAME;
    showScreen("screen-question");
    renderQuestion();
  }

  // ── Pregunta ──
  function renderQuestion() {
    const q = round[index];
    answered = false;

    $("hud-counter").textContent = `Pregunta ${index + 1}/${round.length}`;
    $("hud-score").textContent = `${score} pts`;
    $("progress-bar").style.width = `${(index / round.length) * 100}%`;
    $("q-category").textContent = `${CATEGORY_NAMES[q.category]} · ${LEVEL_NAMES[q.level]}`;
    $("q-text").innerHTML = q.question;
    $("feedback").classList.add("hidden");

    const container = $("options");
    container.innerHTML = "";
    q.opts.forEach((opt) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.innerHTML = opt.text;
      btn.addEventListener("click", () => answer(btn, opt.isCorrect));
      container.appendChild(btn);
    });

    lifelineUsed = false;
    updateLifelines();
    startTimer();
  }

  // ── Comodín 50/50 ──
  function updateLifelines() {
    $("lifelines-left").textContent = `(${lifelines} ${lifelines === 1 ? "restante" : "restantes"})`;
    $("btn-fifty").disabled = answered || lifelineUsed || lifelines <= 0;
  }

  function useFiftyFifty() {
    if (answered || lifelineUsed || lifelines <= 0) return;
    const q = round[index];
    const buttons = [...document.querySelectorAll(".option")];
    const wrong = buttons.filter((b, i) => !q.opts[i].isCorrect);
    shuffle(wrong).slice(0, 2).forEach((b) => {
      b.disabled = true;
      b.classList.add("removed");
    });
    lifelines--;
    lifelineUsed = true;
    updateLifelines();
  }

  function startTimer() {
    clearInterval(timerId);
    timeLeft = TIME_PER_QUESTION;
    updateTimer();
    timerId = setInterval(() => {
      timeLeft--;
      updateTimer();
      if (timeLeft <= 0) answer(null, false);
    }, 1000);
  }

  function updateTimer() {
    const bar = $("timer-bar");
    const pct = (timeLeft / TIME_PER_QUESTION) * 100;
    bar.style.width = `${pct}%`;
    bar.classList.toggle("warn", pct <= 50 && pct > 25);
    bar.classList.toggle("danger", pct <= 25);
    $("timer-text").textContent = timeLeft;
  }

  function answer(btn, isCorrect) {
    if (answered) return;
    answered = true;
    clearInterval(timerId);
    updateLifelines();

    const q = round[index];
    const buttons = [...document.querySelectorAll(".option")];
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (q.opts[i].isCorrect) b.classList.add("correct");
    });

    const title = $("feedback-title");
    if (isCorrect) {
      const gained = POINTS_CORRECT + timeLeft * POINTS_PER_SECOND;
      score += gained;
      correct++;
      title.textContent = `✅ ¡Correcto! +${gained} pts`;
      title.className = "ok";
    } else {
      if (btn) btn.classList.add("wrong");
      title.textContent = btn ? "❌ Incorrecto" : "⏰ ¡Se acabó el tiempo!";
      title.className = "ko";
    }

    $("hud-score").textContent = `${score} pts`;
    $("feedback-text").innerHTML = q.explanation;
    $("btn-next").textContent = index + 1 < round.length ? "Siguiente" : "Ver resultado";
    $("feedback").classList.remove("hidden");
    $("btn-next").focus();
  }

  function nextQuestion() {
    index++;
    if (index < round.length) renderQuestion();
    else endGame();
  }

  // ── Final ──
  function endGame() {
    $("progress-bar").style.width = "100%";
    const previous = getRecord();
    const isRecord = score > previous;
    if (isRecord) localStorage.setItem(RECORD_KEY, score);

    const ratio = correct / round.length;
    let message;
    if (ratio === 1) message = "🤖 ¡Perfecto! Eres una IA disfrazada de humano.";
    else if (ratio >= 0.8) message = "🚀 ¡Excelente! Dominas la IA y Claude Code.";
    else if (ratio >= 0.5) message = "👍 ¡Bien! Vas por buen camino.";
    else message = "📚 Toca repasar un poco… ¡inténtalo otra vez!";

    $("end-message").textContent = `Nivel ${LEVEL_NAMES[level]} — ${message}`;
    $("end-correct").textContent = `${correct}/${round.length}`;
    $("end-score").textContent = score;
    $("end-record").textContent = Math.max(score, previous);
    $("new-record").classList.toggle("hidden", !isRecord);
    showScreen("screen-end");
  }

  $("record-start").textContent = getRecord();
})();
