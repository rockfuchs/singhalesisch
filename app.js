(function () {
  const STORAGE_KEY = "singhalesisch-known-v1";
  const state = {
    category: VOCAB[0].id,
    mode: "list",          // "list" oder "quiz"
    known: loadKnown(),
    quizIndex: 0,
    quizShow: false,
    quizList: []
  };

  const $ = (sel) => document.querySelector(sel);

  function loadKnown() {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; }
    catch { return {}; }
  }
  function saveKnown() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state.known)); } catch {}
  }
  function keyOf(catId, ro) { return catId + "|" + ro; }

  function allItems() {
    return VOCAB.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.id })));
  }

  function renderProgress() {
    const items = allItems();
    const done = items.filter((i) => state.known[keyOf(i.cat, i.ro)]).length;
    const pct = items.length ? Math.round((done / items.length) * 100) : 0;
    $("#bar").style.width = pct + "%";
    $("#progressText").textContent = `${done} von ${items.length} Wörtern gelernt (${pct} %)`;
  }

  function renderNav() {
    const nav = $("#nav");
    nav.innerHTML = "";
    VOCAB.forEach((c) => {
      const b = document.createElement("button");
      b.textContent = c.title;
      b.className = c.id === state.category && state.mode === "list" ? "active" : "";
      b.onclick = () => { state.category = c.id; state.mode = "list"; render(); };
      nav.appendChild(b);
    });
    const q = document.createElement("button");
    q.textContent = "Üben";
    q.className = state.mode === "quiz" ? "active" : "";
    q.onclick = () => startQuiz();
    nav.appendChild(q);
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) { alert("Sprachausgabe wird auf diesem Gerät nicht unterstützt."); return; }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const voices = window.speechSynthesis.getVoices();
    const si = voices.find((v) => v.lang && v.lang.toLowerCase().startsWith("si"));
    if (si) u.voice = si; else u.lang = "en-US"; // Fallback: ohne singhalesische Stimme wird Umschrift englisch gelesen
    window.speechSynthesis.speak(u);
  }

  function renderList() {
    const cat = VOCAB.find((c) => c.id === state.category);
    const view = $("#view");
    view.innerHTML = "";
    cat.items.forEach((item) => {
      const k = keyOf(cat.id, item.ro);
      const isDone = !!state.known[k];
      const card = document.createElement("div");
      card.className = "card" + (isDone ? " done" : "");
      card.innerHTML = `
        <div class="ro"></div>
        <div class="de"></div>
        ${item.note ? '<div class="note"></div>' : ""}
        <div class="actions">
          <button data-act="speak">🔊 Anhören</button>
          <button data-act="known" class="${isDone ? "on" : ""}">${isDone ? "✓ Gelernt" : "Als gelernt markieren"}</button>
        </div>`;
      card.querySelector(".ro").textContent = item.ro;
      card.querySelector(".de").textContent = item.de;
      const n = card.querySelector(".note");
      if (n) n.textContent = item.note;
      card.querySelector('[data-act="speak"]').onclick = () => speak(item.ro);
      card.querySelector('[data-act="known"]').onclick = () => {
        state.known[k] = !state.known[k];
        if (!state.known[k]) delete state.known[k];
        saveKnown();
        render();
      };
      view.appendChild(card);
    });
  }

  function startQuiz() {
    state.mode = "quiz";
    const unknown = allItems().filter((i) => !state.known[keyOf(i.cat, i.ro)]);
    const pool = unknown.length ? unknown : allItems();
    state.quizList = shuffle(pool.slice());
    state.quizIndex = 0;
    state.quizShow = false;
    render();
  }

  function renderQuiz() {
    const view = $("#view");
    const list = state.quizList;
    if (!list.length) { view.innerHTML = "<p>Keine Wörter vorhanden.</p>"; return; }
    if (state.quizIndex >= list.length) {
      view.innerHTML = `<div class="quiz"><p class="big">Runde geschafft!</p>
        <button class="primary" id="again">Neue Runde</button></div>`;
      $("#again").onclick = startQuiz;
      return;
    }
    const item = list[state.quizIndex];
    view.innerHTML = `
      <div class="card quiz">
        <div>${state.quizIndex + 1} / ${list.length}</div>
        <div class="big"></div>
        <div class="big de-answer"></div>
        <div class="actions" style="justify-content:center">
          <button class="secondary" id="speakQ">🔊 Anhören</button>
        </div>
        <div style="margin-top:18px">
          <button class="secondary" id="showQ">Auflösen</button>
          <button class="primary" id="gotQ">Gewusst</button>
          <button class="secondary" id="skipQ">Weiter</button>
        </div>
      </div>`;
    const big = view.querySelector(".big");
    big.textContent = item.ro;
    const ans = view.querySelector(".de-answer");
    ans.textContent = state.quizShow ? item.de : "";
    ans.classList.toggle("hidden", !state.quizShow);
    if (state.quizShow && item.note) ans.textContent += "\n" + item.note;

    $("#speakQ").onclick = () => speak(item.ro);
    $("#showQ").onclick = () => { state.quizShow = true; renderQuiz(); };
    $("#skipQ").onclick = () => { state.quizIndex++; state.quizShow = false; renderQuiz(); };
    $("#gotQ").onclick = () => {
      state.known[keyOf(item.cat, item.ro)] = true;
      saveKnown();
      state.quizIndex++;
      state.quizShow = false;
      renderProgress();
      renderQuiz();
    };
  }

  function shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function render() {
    renderNav();
    renderProgress();
    if (state.mode === "quiz") renderQuiz(); else renderList();
  }

  function setupOffline() {
    const info = $("#offlineInfo");
    if (!("serviceWorker" in navigator)) { info.textContent = "Offline-Nutzung wird von diesem Browser nicht unterstützt."; return; }
    navigator.serviceWorker.register("sw.js").then(() => {
      info.textContent = navigator.onLine ? "Offline-Nutzung bereit, sobald die App einmal vollständig geladen wurde." : "Du bist offline. Die App läuft mit der gespeicherten Kopie.";
    }).catch(() => { info.textContent = "Offline-Speicherung konnte nicht aktiviert werden."; });
  }

  // Stimmen laden (manche Browser laden sie verzögert)
  if ("speechSynthesis" in window) window.speechSynthesis.onvoiceschanged = () => {};

  render();
  setupOffline();
})();
