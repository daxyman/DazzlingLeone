// Impostor — pass-and-play on one device.
// Plain JavaScript, no framework: state object + render functions that rebuild each screen.
"use strict";

/* ---------- Texts (FR / EN / ES) ---------- */
const LANGS = ["fr", "en", "es"]; // same order as the words in words.js
const T = {
  fr: {
    title: "IMPOSTEUR", language: "Langue",
    tabGame: "Partie", tabCats: "Catégories", tabScores: "Pointage",
    players: "Joueurs", addPlayer: "Ajouter", playerPh: "Nom du joueur", minPlayers: "Minimum 3 joueurs.",
    impostors: "Imposteurs", categories: "Catégories", nSelected: "{0} sélectionnée(s)", choose: "Choisir",
    options: "Options", showCatAll: "Tout le monde voit la catégorie", impHint: "L'imposteur voit la catégorie (indice)",
    timer: "Minuterie de discussion", off: "Aucune", start: "Commencer",
    errPlayers: "Ajoute au moins 3 joueurs.", errCats: "Choisis au moins une catégorie avec des mots.",
    passTo: "Passe le téléphone à", seeRole: "Je suis {0} — voir mon rôle", hideNext: "Cacher et passer",
    hideStart: "Cacher et commencer", youAreImp: "Tu es l'IMPOSTEUR", noHint: "Aucun indice. Bonne chance!",
    category: "Catégorie : {0}", nImps: "Il y a {0} imposteurs dans la partie.", secretWord: "Le mot secret",
    starts: "{0} commence", rules: "Chacun dit un mot lié au mot secret, à tour de rôle, pendant 2 à 4 tours. Ensuite, discutez et pointez l'imposteur au compte de trois.",
    reveal: "Révéler l'imposteur", cancelRound: "Annuler la manche", pause: "Pause", resume: "Reprendre", reset: "Réinitialiser", go: "Démarrer", timeUp: "Temps écoulé!",
    impWas: "L'imposteur était", impsWere: "Les imposteurs étaient", theWord: "Le mot était",
    whatHappened: "Qu'est-ce qui s'est passé?", caught: "Le groupe l'a trouvé (+1 chaque innocent)",
    escaped: "L'imposteur s'en est sorti (+2)", guessed: "L'imposteur a deviné le mot (+3)", pointsGiven: "Points ajoutés.",
    newRound: "Nouvelle manche", backSetup: "Retour aux paramètres",
    newCat: "Nouvelle catégorie", editCat: "Modifier la catégorie", catName: "Nom", catNamePh: "Ex. : Films de Noël",
    catWords: "Mots (un par ligne ou séparés par des virgules)", nWords: "{0} mot(s)",
    permanent: "Permanente", temporary: "Temporaire",
    permHelp: "Permanente : enregistrée sur le serveur, visible sur tous les appareils.",
    tempHelp: "Temporaire : seulement sur cet appareil, effacée quand l'onglet est fermé.",
    editCode: "Code d'édition", editCodePh: "Code pour modifier les catégories permanentes",
    codeSaved: "Code d'édition enregistré sur cet appareil.", forget: "Oublier",
    save: "Enregistrer", cancel: "Annuler", edit: "Modifier", del: "Supprimer", sure: "Sûr?",
    makePerm: "→ permanente", all: "Tout", none: "Aucune",
    grpPerm: "Permanentes", grpTemp: "Temporaires (cet onglet)", grpBuiltin: "Intégrées",
    loading: "Chargement…", offline: "Serveur injoignable : les catégories permanentes ne sont pas disponibles.",
    emptyPerm: "Aucune catégorie permanente pour l'instant.", emptyTemp: "Aucune catégorie temporaire.",
    tagPerm: "perm.", tagTemp: "temp.", saved: "Enregistré.",
    scores: "Pointage", noScores: "Aucun point pour l'instant.", resetScores: "Remettre à zéro",
    e_bad_code: "Code d'édition incorrect.", e_edit_code_not_configured: "Le serveur n'a pas de code d'édition (EDIT_CODE) configuré.",
    e_need_two_words: "Il faut au moins 2 mots différents.", e_name_required: "Donne un nom à la catégorie.",
    e_too_many_categories: "Trop de catégories (max. 200).", e_network: "Erreur réseau. Réessaie.",
    e_kv_not_bound: "Le stockage KV n'est pas relié au Worker.", e_code_required: "Entre le code d'édition.",
    e_generic: "Erreur : {0}",
  },
  en: {
    title: "IMPOSTOR", language: "Language",
    tabGame: "Game", tabCats: "Categories", tabScores: "Scores",
    players: "Players", addPlayer: "Add", playerPh: "Player name", minPlayers: "At least 3 players.",
    impostors: "Impostors", categories: "Categories", nSelected: "{0} selected", choose: "Choose",
    options: "Options", showCatAll: "Everyone sees the category", impHint: "Impostor sees the category (hint)",
    timer: "Discussion timer", off: "Off", start: "Start",
    errPlayers: "Add at least 3 players.", errCats: "Pick at least one category that has words.",
    passTo: "Pass the phone to", seeRole: "I'm {0} — show my role", hideNext: "Hide and pass",
    hideStart: "Hide and start", youAreImp: "You are the IMPOSTOR", noHint: "No hint. Good luck!",
    category: "Category: {0}", nImps: "There are {0} impostors this round.", secretWord: "The secret word",
    starts: "{0} goes first", rules: "Take turns saying one word related to the secret word, for 2 to 4 rounds. Then discuss and point at the impostor on a count of three.",
    reveal: "Reveal the impostor", cancelRound: "Cancel round", pause: "Pause", resume: "Resume", reset: "Reset", go: "Start", timeUp: "Time's up!",
    impWas: "The impostor was", impsWere: "The impostors were", theWord: "The word was",
    whatHappened: "What happened?", caught: "Group caught them (+1 each innocent)",
    escaped: "Impostor got away (+2)", guessed: "Impostor guessed the word (+3)", pointsGiven: "Points added.",
    newRound: "New round", backSetup: "Back to settings",
    newCat: "New category", editCat: "Edit category", catName: "Name", catNamePh: "e.g. Christmas movies",
    catWords: "Words (one per line or comma-separated)", nWords: "{0} word(s)",
    permanent: "Permanent", temporary: "Temporary",
    permHelp: "Permanent: saved on the server, visible on every device.",
    tempHelp: "Temporary: this device only, erased when the tab closes.",
    editCode: "Edit code", editCodePh: "Code to change permanent categories",
    codeSaved: "Edit code saved on this device.", forget: "Forget",
    save: "Save", cancel: "Cancel", edit: "Edit", del: "Delete", sure: "Sure?",
    makePerm: "→ permanent", all: "All", none: "None",
    grpPerm: "Permanent", grpTemp: "Temporary (this tab)", grpBuiltin: "Built-in",
    loading: "Loading…", offline: "Server unreachable: permanent categories are unavailable.",
    emptyPerm: "No permanent categories yet.", emptyTemp: "No temporary categories.",
    tagPerm: "perm.", tagTemp: "temp.", saved: "Saved.",
    scores: "Scores", noScores: "No points yet.", resetScores: "Reset to zero",
    e_bad_code: "Wrong edit code.", e_edit_code_not_configured: "The server has no edit code (EDIT_CODE) set.",
    e_need_two_words: "You need at least 2 different words.", e_name_required: "Give the category a name.",
    e_too_many_categories: "Too many categories (max 200).", e_network: "Network error. Try again.",
    e_kv_not_bound: "KV storage isn't bound to the Worker.", e_code_required: "Enter the edit code.",
    e_generic: "Error: {0}",
  },
  es: {
    title: "IMPOSTOR", language: "Idioma",
    tabGame: "Partida", tabCats: "Categorías", tabScores: "Puntos",
    players: "Jugadores", addPlayer: "Agregar", playerPh: "Nombre del jugador", minPlayers: "Mínimo 3 jugadores.",
    impostors: "Impostores", categories: "Categorías", nSelected: "{0} seleccionada(s)", choose: "Elegir",
    options: "Opciones", showCatAll: "Todos ven la categoría", impHint: "El impostor ve la categoría (pista)",
    timer: "Temporizador de discusión", off: "No", start: "Empezar",
    errPlayers: "Agrega al menos 3 jugadores.", errCats: "Elige al menos una categoría con palabras.",
    passTo: "Pásale el teléfono a", seeRole: "Soy {0} — ver mi rol", hideNext: "Ocultar y pasar",
    hideStart: "Ocultar y empezar", youAreImp: "Eres el IMPOSTOR", noHint: "Sin pistas. ¡Buena suerte!",
    category: "Categoría: {0}", nImps: "Hay {0} impostores en esta ronda.", secretWord: "La palabra secreta",
    starts: "Empieza {0}", rules: "Por turnos, cada uno dice una palabra relacionada con la palabra secreta, de 2 a 4 vueltas. Luego discutan y señalen al impostor a la cuenta de tres.",
    reveal: "Revelar al impostor", cancelRound: "Cancelar la ronda", pause: "Pausa", resume: "Continuar", reset: "Reiniciar", go: "Iniciar", timeUp: "¡Se acabó el tiempo!",
    impWas: "El impostor era", impsWere: "Los impostores eran", theWord: "La palabra era",
    whatHappened: "¿Qué pasó?", caught: "El grupo lo descubrió (+1 a cada inocente)",
    escaped: "El impostor se escapó (+2)", guessed: "El impostor adivinó la palabra (+3)", pointsGiven: "Puntos agregados.",
    newRound: "Nueva ronda", backSetup: "Volver a la configuración",
    newCat: "Nueva categoría", editCat: "Editar la categoría", catName: "Nombre", catNamePh: "Ej.: Películas de Navidad",
    catWords: "Palabras (una por línea o separadas por comas)", nWords: "{0} palabra(s)",
    permanent: "Permanente", temporary: "Temporal",
    permHelp: "Permanente: guardada en el servidor, visible en todos los dispositivos.",
    tempHelp: "Temporal: solo en este dispositivo, se borra al cerrar la pestaña.",
    editCode: "Código de edición", editCodePh: "Código para cambiar las categorías permanentes",
    codeSaved: "Código de edición guardado en este dispositivo.", forget: "Olvidar",
    save: "Guardar", cancel: "Cancelar", edit: "Editar", del: "Eliminar", sure: "¿Seguro?",
    makePerm: "→ permanente", all: "Todas", none: "Ninguna",
    grpPerm: "Permanentes", grpTemp: "Temporales (esta pestaña)", grpBuiltin: "Incluidas",
    loading: "Cargando…", offline: "Servidor inaccesible: las categorías permanentes no están disponibles.",
    emptyPerm: "Todavía no hay categorías permanentes.", emptyTemp: "No hay categorías temporales.",
    tagPerm: "perm.", tagTemp: "temp.", saved: "Guardado.",
    scores: "Puntos", noScores: "Todavía no hay puntos.", resetScores: "Reiniciar a cero",
    e_bad_code: "Código de edición incorrecto.", e_edit_code_not_configured: "El servidor no tiene un código de edición (EDIT_CODE) configurado.",
    e_need_two_words: "Se necesitan al menos 2 palabras diferentes.", e_name_required: "Ponle un nombre a la categoría.",
    e_too_many_categories: "Demasiadas categorías (máx. 200).", e_network: "Error de red. Inténtalo de nuevo.",
    e_kv_not_bound: "El almacenamiento KV no está conectado al Worker.", e_code_required: "Escribe el código de edición.",
    e_generic: "Error: {0}",
  },
};

/* ---------- Storage helpers (never crash if storage is blocked) ---------- */
const store = {
  get(area, key, fallback) {
    try { const v = window[area].getItem(key); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(area, key, value) {
    try { window[area].setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
  },
  del(area, key) { try { window[area].removeItem(key); } catch { /* ignore */ } },
};

/* ---------- State ---------- */
const saved = store.get("localStorage", "imp.settings", {});
const browserLang = (navigator.language || "").slice(0, 2);
const S = {
  // Last choice, else the browser's language, else French.
  lang: [saved.lang, browserLang].find((l) => LANGS.includes(l)) || "fr",
  players: Array.isArray(saved.players) ? saved.players : [],
  impostors: saved.impostors || 1,
  showCatAll: saved.showCatAll ?? true,
  impHint: saved.impHint ?? false,
  timerMin: saved.timerMin ?? 0,
  selected: new Set(saved.selected || window.BUILTIN.map((c) => c.id)),
  code: store.get("localStorage", "imp.code", ""),
  scores: store.get("localStorage", "imp.scores", {}),
  temp: store.get("sessionStorage", "imp.temp", []),       // temporary categories
  used: new Set(store.get("sessionStorage", "imp.used", [])), // words already played this session
  perm: [], permStatus: "loading",                          // permanent categories (server)
  tab: "setup", round: null, editing: null, timer: null,
};

function persist() {
  store.set("localStorage", "imp.settings", {
    lang: S.lang, players: S.players, impostors: S.impostors, showCatAll: S.showCatAll,
    impHint: S.impHint, timerMin: S.timerMin, selected: [...S.selected],
  });
  store.set("localStorage", "imp.scores", S.scores);
  store.set("sessionStorage", "imp.temp", S.temp);
  store.set("sessionStorage", "imp.used", [...S.used]);
}

/* ---------- Small helpers ---------- */
const $ = (id) => document.getElementById(id);
const t = (k, ...a) => (T[S.lang][k] ?? k).replace(/\{(\d)\}/g, (_, i) => a[i]);
const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];

// el("button", {class: "x", onclick: fn}, "text", child...) — builds DOM safely (textContent, never innerHTML).
function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props || {})) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "class") n.className = v;
    else if (k === "value") n.value = v;
    else if (k === "checked" || k === "disabled") n[k] = !!v;
    else n.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat(Infinity)) if (c != null && c !== false) n.append(c.nodeType ? c : document.createTextNode(String(c)));
  return n;
}

function parseWords(text) {
  const seen = new Set(), out = [];
  for (const w of String(text).split(/[\n,]/)) {
    const s = w.trim().slice(0, 40), k = s.toLowerCase();
    if (s && !seen.has(k)) { seen.add(k); out.push(s); }
  }
  return out;
}

// A button that needs two taps (no browser confirm() popups).
function confirmBtn(label, action, cls = "small") {
  const b = el("button", { type: "button", class: cls }, label);
  let armed = false;
  b.addEventListener("click", (e) => {
    e.stopPropagation();
    if (!armed) { armed = true; b.textContent = t("sure"); setTimeout(() => { armed = false; b.textContent = label; }, 2500); return; }
    action();
  });
  return b;
}

/* ---------- Categories ---------- */
// Every category in one shape: {key, name, words, kind, id}
function allCats() {
  const i = LANGS.indexOf(S.lang);
  return [
    ...S.perm.map((c) => ({ key: "p:" + c.id, id: c.id, name: c.name, words: c.words, kind: "perm" })),
    ...S.temp.map((c) => ({ key: c.id, id: c.id, name: c.name, words: c.words, kind: "temp" })),
    ...window.BUILTIN.map((c) => ({ key: c.id, id: c.id, name: c[S.lang], words: c.words.map((w) => w[i]), kind: "builtin" })),
  ];
}
const pool = () => allCats().filter((c) => S.selected.has(c.key) && c.words.length);

// Pick a category first (so small categories get a fair chance), then an unused word in it.
function pickWord() {
  const cats = pool();
  const fresh = (c) => c.words.filter((w) => !S.used.has(c.key + "|" + w));
  let candidates = cats.filter((c) => fresh(c).length);
  if (!candidates.length) { S.used.clear(); candidates = cats; } // everything played: start over
  const cat = rand(candidates);
  const word = rand(fresh(cat).length ? fresh(cat) : cat.words);
  S.used.add(cat.key + "|" + word);
  return { cat: cat.name, word };
}

/* ---------- Server API ---------- */
async function api(path, opts = {}) {
  let res;
  try {
    res = await fetch("/api/impostor" + path, {
      ...opts,
      headers: { "content-type": "application/json", ...(opts.code ? { "x-edit-code": opts.code } : {}) },
    });
  } catch { throw Object.assign(new Error("network"), { code: "network" }); }
  let data = {};
  try { data = await res.json(); } catch { /* empty body */ }
  if (!res.ok) throw Object.assign(new Error(data.error || String(res.status)), { code: data.error || String(res.status) });
  return data;
}
const errText = (e) => (T[S.lang]["e_" + e.code] ? t("e_" + e.code) : t("e_generic", e.code || e.message));

async function loadPerm() {
  try {
    const d = await api("/categories");
    S.perm = d.categories || [];
    S.permStatus = "ok";
  } catch { S.permStatus = "offline"; }
  render();
}

/* ---------- Views ---------- */
const VIEWS = ["setup", "cats", "scores", "reveal", "play", "result"];
function show(view) {
  for (const v of VIEWS) $("view-" + v).classList.toggle("hidden", v !== view);
  const inMenu = ["setup", "cats", "scores"].includes(view);
  $("tabs").classList.toggle("hidden", !inMenu);
  $("lang").classList.toggle("hidden", !inMenu);
  document.querySelectorAll("#tabs button").forEach((b) => b.classList.toggle("on", b.dataset.tab === view));
}

function render() {
  document.documentElement.lang = S.lang;
  $("lang").value = S.lang;
  $("lang").setAttribute("aria-label", t("language"));
  $("title1").textContent = t("title").slice(0, 5); // white part
  $("title2").textContent = t("title").slice(5);    // red part
  document.title = t("title") + " · dazzlingLeone";
  document.querySelectorAll("[data-i18n]").forEach((n) => (n.textContent = t(n.dataset.i18n)));
  if (S.round) {
    if (S.round.phase === "reveal") renderReveal();
    else if (S.round.phase === "play") renderPlay();
    else renderResult();
    show(S.round.phase);
  } else {
    ({ setup: renderSetup, cats: renderCats, scores: renderScores })[S.tab]();
    show(S.tab);
  }
}

/* --- Setup --- */
function maxImpostors() { return Math.max(1, Math.floor((S.players.length - 1) / 2)); }

function renderSetup() {
  const v = $("view-setup");
  const input = el("input", { type: "text", maxlength: "20", placeholder: t("playerPh"), enterkeyhint: "done" });
  const add = () => {
    const name = input.value.trim();
    if (name && S.players.length < 20 && !S.players.some((p) => p.toLowerCase() === name.toLowerCase())) {
      S.players.push(name); persist(); render(); $("view-setup").querySelector("input").focus();
    } else input.select();
  };
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") add(); });

  S.impostors = Math.min(S.impostors, maxImpostors());
  const selCats = pool();
  const errs = [];
  if (S.players.length < 3) errs.push(t("errPlayers"));
  if (!selCats.length) errs.push(t("errCats"));

  v.replaceChildren(
    el("div", { class: "card" },
      el("h2", {}, t("players"), " (", S.players.length, ")"),
      el("div", { class: "row" }, el("div", { class: "grow" }, input), el("button", { type: "button", onclick: add }, t("addPlayer"))),
      el("div", { class: "chips", style: "margin-top:10px" },
        S.players.map((p, i) => el("span", { class: "chip" }, p,
          el("button", { type: "button", "aria-label": "×", onclick: () => { S.players.splice(i, 1); persist(); render(); } }, "×")))),
      S.players.length < 3 ? el("p", { class: "muted" }, t("minPlayers")) : null),

    el("div", { class: "card" },
      el("h2", {}, t("impostors")),
      el("div", { class: "stepper" },
        el("button", { type: "button", disabled: S.impostors <= 1, onclick: () => { S.impostors--; persist(); render(); } }, "−"),
        el("b", {}, S.impostors),
        el("button", { type: "button", disabled: S.impostors >= maxImpostors(), onclick: () => { S.impostors++; persist(); render(); } }, "+"))),

    el("div", { class: "card" },
      el("h2", {}, t("categories")),
      el("div", { class: "row" },
        el("div", { class: "grow muted" }, t("nSelected", selCats.length), selCats.length ? " — " + selCats.map((c) => c.name).join(", ") : ""),
        el("button", { type: "button", onclick: () => { S.tab = "cats"; render(); } }, t("choose")))),

    el("div", { class: "card" },
      el("h2", {}, t("options")),
      el("label", { class: "switch" }, t("showCatAll"),
        el("input", { type: "checkbox", checked: S.showCatAll, onchange: (e) => { S.showCatAll = e.target.checked; persist(); } })),
      el("label", { class: "switch" }, t("impHint"),
        el("input", { type: "checkbox", checked: S.impHint, onchange: (e) => { S.impHint = e.target.checked; persist(); } })),
      el("label", { class: "switch" }, t("timer"),
        el("select", { style: "width:auto", onchange: (e) => { S.timerMin = +e.target.value; persist(); } },
          [0, 1, 2, 3, 5, 8].map((m) => el("option", { value: m, selected: S.timerMin === m || null }, m ? m + " min" : t("off")))))),

    errs.length ? el("p", { class: "err" }, errs.join(" ")) : "", // "" and not null: replaceChildren(null) prints "null"
    el("button", { type: "button", class: "primary big", disabled: errs.length > 0, onclick: startRound }, t("start")),
  );
}

/* --- Round flow --- */
function startRound() {
  const n = S.players.length;
  const imps = new Set();
  while (imps.size < Math.min(S.impostors, maxImpostors())) imps.add(Math.floor(Math.random() * n));
  const { cat, word } = pickWord();
  S.round = {
    players: [...S.players], imps, cat, word, idx: 0, shown: false, phase: "reveal",
    starter: Math.floor(Math.random() * n), scored: false,
  };
  persist();
  render();
}

function renderReveal() {
  const r = S.round, name = r.players[r.idx], isImp = r.imps.has(r.idx), last = r.idx === r.players.length - 1;
  const v = $("view-reveal");
  if (!r.shown) {
    v.replaceChildren(el("div", { class: "card reveal" },
      el("div", { class: "muted" }, r.idx + 1, " / ", r.players.length),
      el("div", {}, t("passTo")),
      el("div", { class: "who" }, name),
      el("button", { type: "button", class: "primary big", onclick: () => { r.shown = true; render(); } }, t("seeRole", name))));
    return;
  }
  const body = isImp
    ? [el("div", { class: "secret imp" }, t("youAreImp")),
       el("div", {}, S.impHint ? t("category", r.cat) : t("noHint")),
       r.imps.size > 1 ? el("div", { class: "note" }, t("nImps", r.imps.size)) : null]
    : [el("div", { class: "muted" }, t("secretWord")),
       el("div", { class: "secret" }, r.word),
       S.showCatAll ? el("div", { class: "muted" }, t("category", r.cat)) : null];
  v.replaceChildren(el("div", { class: "card reveal" },
    el("div", { class: "who" }, name), ...body,
    el("button", { type: "button", class: "ok big", onclick: () => {
      r.shown = false;
      if (last) { r.phase = "play"; r.timeLeft = S.timerMin * 60; } else r.idx++;
      render();
    } }, last ? t("hideStart") : t("hideNext"))));
}

function stopTimer() { clearInterval(S.timer); S.timer = null; }

function renderPlay() {
  const r = S.round, v = $("view-play");
  const fmt = (s) => String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0");
  const timerBox = S.timerMin
    ? el("div", { class: "card center" },
        el("div", { class: "timer", id: "timerTxt" }, r.timeLeft > 0 ? fmt(r.timeLeft) : t("timeUp")),
        el("div", { class: "row", style: "justify-content:center" },
          el("button", { type: "button", disabled: r.timeLeft <= 0, onclick: () => {
            if (S.timer) { stopTimer(); return render(); }
            S.timer = setInterval(() => {
              r.timeLeft--;
              const n = $("timerTxt");
              if (n) n.textContent = r.timeLeft > 0 ? fmt(r.timeLeft) : t("timeUp");
              if (r.timeLeft <= 0) { stopTimer(); if (navigator.vibrate) navigator.vibrate([300, 150, 300]); render(); }
            }, 1000);
            render();
          } }, S.timer ? t("pause") : (r.timeLeft < S.timerMin * 60 ? t("resume") : t("go"))),
          el("button", { type: "button", onclick: () => { stopTimer(); r.timeLeft = S.timerMin * 60; render(); } }, t("reset"))))
    : "";
  v.replaceChildren(
    el("div", { class: "card center" },
      el("div", { class: "who" }, t("starts", r.players[r.starter])),
      el("p", { class: "muted" }, t("rules")),
      S.showCatAll ? el("p", {}, t("category", r.cat)) : null),
    timerBox,
    el("button", { type: "button", class: "primary big", onclick: () => { stopTimer(); r.phase = "result"; render(); } }, t("reveal")),
    el("p", {}),
    confirmBtn(t("cancelRound"), () => { stopTimer(); S.round = null; render(); }, "ghost"),
  );
}

function award(kind) {
  const r = S.round;
  if (r.scored) return;
  r.scored = true;
  r.players.forEach((p, i) => {
    const imp = r.imps.has(i);
    const pts = kind === "caught" ? (imp ? 0 : 1) : kind === "escaped" ? (imp ? 2 : 0) : (imp ? 3 : 0);
    S.scores[p] = (S.scores[p] || 0) + pts;
  });
  persist();
  render();
}

function renderResult() {
  const r = S.round, imps = [...r.imps].map((i) => r.players[i]);
  $("view-result").replaceChildren(
    el("div", { class: "card center" },
      el("div", { class: "muted" }, imps.length > 1 ? t("impsWere") : t("impWas")),
      el("div", { class: "secret imp" }, imps.join(", ")),
      el("div", { class: "muted", style: "margin-top:12px" }, t("theWord")),
      el("div", { class: "secret" }, r.word),
      el("div", { class: "muted" }, t("category", r.cat))),
    el("div", { class: "card" },
      el("h2", {}, t("whatHappened")),
      r.scored
        ? el("p", { class: "muted" }, t("pointsGiven"))
        : el("div", { style: "display:grid;gap:8px" },
            el("button", { type: "button", onclick: () => award("caught") }, t("caught")),
            el("button", { type: "button", onclick: () => award("escaped") }, t("escaped")),
            el("button", { type: "button", onclick: () => award("guessed") }, t("guessed")))),
    el("button", { type: "button", class: "primary big", onclick: startRound }, t("newRound")),
    el("p", {}),
    el("button", { type: "button", class: "big", onclick: () => { S.round = null; S.tab = "setup"; render(); } }, t("backSetup")),
  );
}

/* --- Scores --- */
function renderScores() {
  const rows = Object.entries(S.scores).sort((a, b) => b[1] - a[1]);
  $("view-scores").replaceChildren(el("div", { class: "card" },
    el("h2", {}, t("scores")),
    rows.length
      ? el("table", {}, el("tbody", {}, rows.map(([n, s]) => el("tr", {}, el("td", {}, n), el("td", {}, s)))))
      : el("p", { class: "muted" }, t("noScores")),
    el("p", {}),
    rows.length ? confirmBtn(t("resetScores"), () => { S.scores = {}; persist(); render(); }, "") : null));
}

/* --- Categories manager --- */
function renderCats() {
  const ed = S.editing; // null = creating; {kind, id, name, words} = editing
  const name = el("input", { type: "text", maxlength: "40", placeholder: t("catNamePh"), value: ed ? ed.name : "" });
  const words = el("textarea", { placeholder: "…" });
  words.value = ed ? ed.words.join("\n") : "";
  const count = el("span", { class: "muted" }, t("nWords", parseWords(words.value).length));
  words.addEventListener("input", () => (count.textContent = t("nWords", parseWords(words.value).length)));

  let kind = ed ? ed.kind : (S.permStatus === "ok" ? "perm" : "temp");
  const help = el("p", { class: "muted" });
  const codeWrap = el("div", { style: "margin-top:8px" });
  const codeInput = el("input", { type: "password", placeholder: t("editCodePh"), autocomplete: "off" });
  const err = el("p", { class: "err" });
  const updateKind = () => {
    help.textContent = kind === "perm" ? t("permHelp") : t("tempHelp");
    codeWrap.replaceChildren();
    if (kind !== "perm") return;
    if (S.code) codeWrap.append(el("div", { class: "row" }, el("span", { class: "muted grow" }, t("codeSaved")),
      el("button", { type: "button", class: "small", onclick: () => { S.code = ""; store.del("localStorage", "imp.code"); updateKind(); } }, t("forget"))));
    else codeWrap.append(el("label", { class: "muted" }, t("editCode")), codeInput);
  };
  const radio = (val, label) => el("label", {},
    el("input", { type: "radio", name: "kind", value: val, checked: kind === val, disabled: !!ed || (val === "perm" && S.permStatus !== "ok"),
      onchange: () => { kind = val; updateKind(); } }), el("span", {}, label));
  updateKind();

  const onSave = async (btn) => {
    err.textContent = "";
    const data = { name: name.value.trim(), words: parseWords(words.value) };
    if (!data.name) return (err.textContent = t("e_name_required"));
    if (data.words.length < 2) return (err.textContent = t("e_need_two_words"));
    if (kind === "temp") {
      if (ed) Object.assign(S.temp.find((c) => c.id === ed.id), data);
      else { const id = "t-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6); S.temp.push({ id, ...data }); S.selected.add(id); }
      S.editing = null; persist(); return render();
    }
    const code = S.code || codeInput.value.trim();
    if (!code) return (err.textContent = t("e_code_required"));
    btn.disabled = true;
    try {
      const res = ed && ed.id
        ? await api("/categories/" + encodeURIComponent(ed.id), { method: "PUT", body: JSON.stringify(data), code })
        : await api("/categories", { method: "POST", body: JSON.stringify(data), code });
      S.code = code; store.set("localStorage", "imp.code", code);
      if (ed && ed.fromTemp) { S.temp = S.temp.filter((c) => c.id !== ed.fromTemp); S.selected.delete(ed.fromTemp); }
      if (!ed || ed.fromTemp) S.selected.add("p:" + res.category.id);
      S.editing = null; persist();
      await loadPerm();
    } catch (e) {
      if (e.code === "bad_code") { S.code = ""; store.del("localStorage", "imp.code"); updateKind(); }
      err.textContent = errText(e);
      btn.disabled = false;
    }
  };

  const saveBtn = el("button", { type: "button", class: "ok" }, t("save"));
  saveBtn.addEventListener("click", () => onSave(saveBtn));

  const form = el("div", { class: "card" },
    el("h2", {}, ed ? t("editCat") : t("newCat")),
    el("label", { class: "muted" }, t("catName")), name,
    el("div", { class: "row", style: "margin-top:10px" }, el("label", { class: "muted grow" }, t("catWords")), count),
    words,
    el("div", { class: "seg", style: "margin-top:10px" }, radio("perm", t("permanent")), radio("temp", t("temporary"))),
    help, codeWrap, err,
    el("div", { class: "row" }, saveBtn,
      ed ? el("button", { type: "button", onclick: () => { S.editing = null; render(); } }, t("cancel")) : null));

  // Selectable list, grouped
  const row = (c) => {
    const on = S.selected.has(c.key);
    const actions = [];
    if (c.kind === "temp") {
      actions.push(el("button", { type: "button", class: "small", onclick: (e) => { e.stopPropagation(); S.editing = { kind: "temp", id: c.id, name: c.name, words: c.words }; render(); window.scrollTo(0, 0); } }, t("edit")));
      if (S.permStatus === "ok") actions.push(el("button", { type: "button", class: "small", onclick: (e) => {
        e.stopPropagation(); S.editing = { kind: "perm", id: null, name: c.name, words: c.words, fromTemp: c.id }; render(); window.scrollTo(0, 0);
      } }, t("makePerm")));
      actions.push(confirmBtn(t("del"), () => { S.temp = S.temp.filter((x) => x.id !== c.id); S.selected.delete(c.key); persist(); render(); }));
    }
    if (c.kind === "perm") {
      actions.push(el("button", { type: "button", class: "small", onclick: (e) => { e.stopPropagation(); S.editing = { kind: "perm", id: c.id, name: c.name, words: c.words }; render(); window.scrollTo(0, 0); } }, t("edit")));
      actions.push(confirmBtn(t("del"), async () => {
        // No saved code yet: it gets saved the first time a permanent category is created or edited.
        if (!S.code) return alertInline(t("e_code_required") + " (" + t("edit") + " → " + t("editCode") + ")");
        try { await api("/categories/" + encodeURIComponent(c.id), { method: "DELETE", code: S.code }); S.selected.delete(c.key); persist(); await loadPerm(); }
        catch (e) { alertInline(errText(e)); }
      }));
    }
    return el("div", { class: "cat" + (on ? " on" : ""), onclick: () => { on ? S.selected.delete(c.key) : S.selected.add(c.key); persist(); render(); } },
      el("span", { class: "box" }, on ? "✓" : ""),
      el("span", { class: "grow" }, c.name, " ", el("span", { class: "muted" }, "(", c.words.length, ")")),
      c.kind !== "builtin" ? el("span", { class: "tag " + c.kind }, t(c.kind === "perm" ? "tagPerm" : "tagTemp")) : null,
      actions.length ? el("div", { class: "acts" }, actions) : null);
  };
  const cats = allCats();
  const group = (title, kind, emptyMsg) => {
    const list = cats.filter((c) => c.kind === kind);
    return [el("h2", { style: "margin-top:14px" }, title), list.length ? list.map(row) : el("p", { class: "muted" }, emptyMsg)];
  };
  const setAll = (on) => { cats.forEach((c) => (on ? S.selected.add(c.key) : S.selected.delete(c.key))); persist(); render(); };

  $("view-cats").replaceChildren(
    form,
    el("div", { class: "card" },
      el("div", { class: "row" }, el("span", { class: "grow muted", id: "catMsg" }, t("nSelected", pool().length)),
        el("button", { type: "button", class: "small", onclick: () => setAll(true) }, t("all")),
        el("button", { type: "button", class: "small", onclick: () => setAll(false) }, t("none"))),
      el("h2", { style: "margin-top:14px" }, t("grpPerm")),
      S.permStatus === "loading" ? el("p", { class: "muted" }, t("loading"))
        : S.permStatus === "offline" ? el("p", { class: "note" }, t("offline"))
        : (cats.some((c) => c.kind === "perm") ? cats.filter((c) => c.kind === "perm").map(row) : el("p", { class: "muted" }, t("emptyPerm"))),
      group(t("grpTemp"), "temp", t("emptyTemp")),
      group(t("grpBuiltin"), "builtin", "")),
  );
}
function alertInline(msg) { const n = $("catMsg"); if (n) { n.textContent = msg; n.className = "grow err"; } }

/* ---------- Boot ---------- */
$("lang").addEventListener("change", (e) => { S.lang = e.target.value; persist(); render(); });
document.querySelectorAll("#tabs button").forEach((b) => b.addEventListener("click", () => { S.tab = b.dataset.tab; S.editing = null; render(); }));
render();
loadPerm();
