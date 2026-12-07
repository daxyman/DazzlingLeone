// Who Am I? — one device, held by the host.
// The host sees everyone's secret character and a private point counter.
// A player wins by guessing their character or by reaching the target score.
//
// Screens: setup -> gate ("pass the screen to the host") -> assign -> play -> result
"use strict";

/* ---------- Texts (FR / EN / ES) ---------- */
const T = {
  fr: {
    title: "Qui suis-je?", players: "Joueurs", playerPh: "Nom du joueur", add: "Ajouter", remove: "Retirer {0}",
    host: "Meneur (seul à voir l'écran)", target: "Points pour gagner", lists: "Listes de personnages (mélange permis)",
    custom: "Personnalisée", customLabel: "Tes personnages (un par ligne ou séparés par des virgules)",
    customHelp: "Enregistrés sur cet appareil.", start: "Commencer",
    errPlayers: "Il faut au moins 3 joueurs : 1 meneur et 2 qui devinent.", errTarget: "Entre un nombre de points de 1 à 999.",
    errPool: "Pas assez de personnages : il en faut au moins {0}.",
    passTo: "Passe l'écran à", lookAway: "Les autres ne doivent pas regarder!", open: "Je suis {0} — voir l'écran",
    assignTitle: "Personnages secrets", assignHelp: "Tirés au hasard. Relance ou choisis toi-même si tu veux.",
    reroll: "🎲 Relancer", pick: "Choisir pour {0}", begin: "Lancer la partie",
    playHelp: "Premier à {0} points, ou premier à deviner son personnage. Tu donnes les points à qui tu veux.",
    plus: "Ajouter un point à {0}", minus: "Enlever un point à {0}", guessed: "✅ A deviné!", sure: "Sûr?",
    hide: "🙈 Cacher l'écran", quit: "Annuler la manche",
    wins: "{0} gagne!", byGuess: "A deviné son personnage.", byPoints: "A atteint {0} points.",
    everyone: "Tout le monde", next: "Nouvelle manche — meneur : {0}", again: "Rejouer avec le même meneur",
    undo: "↩ Erreur, reprendre la manche", settings: "Retour aux paramètres", language: "Langue",
  },
  en: {
    title: "Who Am I?", players: "Players", playerPh: "Player name", add: "Add", remove: "Remove {0}",
    host: "Host (the only one who sees the screen)", target: "Points to win", lists: "Character lists (mix as many as you like)",
    custom: "Custom", customLabel: "Your characters (one per line or comma-separated)",
    customHelp: "Saved on this device.", start: "Start",
    errPlayers: "You need at least 3 players: 1 host and 2 guessers.", errTarget: "Enter a number of points from 1 to 999.",
    errPool: "Not enough characters: you need at least {0}.",
    passTo: "Pass the screen to", lookAway: "Everyone else, look away!", open: "I'm {0} — show the screen",
    assignTitle: "Secret characters", assignHelp: "Drawn at random. Reroll or pick one yourself if you want.",
    reroll: "🎲 Reroll", pick: "Choose for {0}", begin: "Start the game",
    playHelp: "First to {0} points, or first to guess their character. You give points to whoever you want.",
    plus: "Add a point to {0}", minus: "Remove a point from {0}", guessed: "✅ Guessed it!", sure: "Sure?",
    hide: "🙈 Hide the screen", quit: "Cancel round",
    wins: "{0} wins!", byGuess: "Guessed their character.", byPoints: "Reached {0} points.",
    everyone: "Everyone", next: "New round — host: {0}", again: "Play again with the same host",
    undo: "↩ Mistake, resume the round", settings: "Back to settings", language: "Language",
  },
  es: {
    title: "¿Quién soy?", players: "Jugadores", playerPh: "Nombre del jugador", add: "Agregar", remove: "Quitar a {0}",
    host: "Anfitrión (el único que ve la pantalla)", target: "Puntos para ganar", lists: "Listas de personajes (se pueden mezclar)",
    custom: "Personalizada", customLabel: "Tus personajes (uno por línea o separados por comas)",
    customHelp: "Se guardan en este dispositivo.", start: "Empezar",
    errPlayers: "Se necesitan al menos 3 jugadores: 1 anfitrión y 2 que adivinan.", errTarget: "Escribe una cantidad de puntos de 1 a 999.",
    errPool: "No hay suficientes personajes: se necesitan al menos {0}.",
    passTo: "Pásale la pantalla a", lookAway: "¡Los demás no pueden mirar!", open: "Soy {0} — ver la pantalla",
    assignTitle: "Personajes secretos", assignHelp: "Elegidos al azar. Puedes cambiarlos o elegirlos tú.",
    reroll: "🎲 Cambiar", pick: "Elegir para {0}", begin: "Empezar la partida",
    playHelp: "Gana quien llegue primero a {0} puntos o adivine su personaje. Tú das los puntos a quien quieras.",
    plus: "Dar un punto a {0}", minus: "Quitar un punto a {0}", guessed: "✅ ¡Adivinó!", sure: "¿Seguro?",
    hide: "🙈 Ocultar la pantalla", quit: "Cancelar la ronda",
    wins: "¡{0} gana!", byGuess: "Adivinó su personaje.", byPoints: "Llegó a {0} puntos.",
    everyone: "Todos", next: "Nueva ronda — anfitrión: {0}", again: "Jugar otra vez con el mismo anfitrión",
    undo: "↩ Error, seguir con la ronda", settings: "Volver a la configuración", language: "Idioma",
  },
};

/* ---------- Storage (never crash if storage is blocked) ---------- */
const store = {
  get(area, key, fallback) {
    try { const v = window[area].getItem(key); return v == null ? fallback : JSON.parse(v); } catch { return fallback; }
  },
  set(area, key, value) { try { window[area].setItem(key, JSON.stringify(value)); } catch { /* ignore */ } },
};

/* ---------- State ---------- */
const saved = store.get("localStorage", "who.settings", {});
const browserLang = (navigator.language || "").slice(0, 2);
const S = {
  lang: T[saved.lang] ? saved.lang : T[browserLang] ? browserLang : "fr",
  players: saved.players || [],
  host: saved.host || "",
  target: saved.target || 10,
  lists: new Set(saved.lists || ["cartoon", "anime", "irl"]),
  custom: saved.custom || "",                                  // raw text of the custom list
  used: new Set(store.get("sessionStorage", "who.used", [])),  // characters already played
  round: store.get("sessionStorage", "who.round", null),       // survives an accidental reload
  open: false, // is the host's secret screen visible? Never saved, so a reload hides it.
};

function persist() {
  store.set("localStorage", "who.settings", {
    lang: S.lang, players: S.players, host: S.host, target: S.target, lists: [...S.lists], custom: S.custom,
  });
  store.set("sessionStorage", "who.used", [...S.used]);
  store.set("sessionStorage", "who.round", S.round);
}

/* ---------- Small helpers ---------- */
const $ = (id) => document.getElementById(id);
const t = (k, ...a) => T[S.lang][k].replace(/\{(\d)\}/g, (_, i) => a[i]);
const tr = (x) => (typeof x === "string" ? x : x[S.lang]); // "Goku" or {fr, en, es}
const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];
const update = () => { persist(); render(); };

// Builds DOM safely: text is always added as text, never as HTML.
function el(tag, props = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
    else if (k === "class") n.className = v;
    else if (k === "value") n.value = v;
    else n.setAttribute(k, v === true ? "" : v);
  }
  for (const c of kids.flat(Infinity)) if (c != null && c !== false) n.append(c);
  return n;
}
const btn = (label, onclick, cls = "", props = {}) => el("button", { type: "button", class: cls, onclick, ...props }, label);

// A button that needs two taps, so one slip doesn't end the round.
function confirmBtn(label, action, cls) {
  let armed = false;
  const b = btn(label, () => {
    if (armed) return action();
    armed = true; b.textContent = t("sure");
    setTimeout(() => { armed = false; b.textContent = label; }, 2500);
  }, cls);
  return b;
}

/* ---------- Characters ---------- */
// Every character as {id, name, from}. The id doesn't depend on the language.
const BUILTIN = window.CHARACTERS.map((c) => ({
  id: c.id, name: c.name, emoji: c.emoji,
  chars: c.groups.flatMap((g) => g.names.map((n) => ({ id: c.id + "|" + (n.en || n), name: n, from: g.from }))),
}));
const BY_ID = new Map(BUILTIN.flatMap((c) => c.chars).map((c) => [c.id, c]));

const customChar = (name) => ({ id: "custom|" + name, name, from: "" });
const getChar = (id) => BY_ID.get(id) || customChar(id.slice("custom|".length));

function customChars() {
  const seen = new Set();
  return S.custom.split(/[\n,]/).map((s) => s.trim().slice(0, 60))
    .filter((s) => s && !seen.has(s.toLowerCase()) && seen.add(s.toLowerCase())).map(customChar);
}
const allLists = () => [...BUILTIN, { id: "custom", name: T[S.lang].custom, emoji: "✏️", chars: customChars() }];

// The selected lists. A custom name that is already in a selected built-in list is dropped (no duplicates).
function pool() {
  const lists = allLists().filter((l) => S.lists.has(l.id));
  const names = new Set(lists.filter((l) => l.id !== "custom").flatMap((l) => l.chars.map((c) => tr(c.name).toLowerCase())));
  return lists.map((l) => (l.id === "custom" ? { ...l, chars: l.chars.filter((c) => !names.has(c.name.toLowerCase())) } : l));
}

// Pick a list first, then a character in it: a short custom list gets the same chance as a long one.
function draw(taken) {
  const available = (skipUsed) => pool()
    .map((l) => l.chars.filter((c) => !taken.includes(c.id) && !(skipUsed && S.used.has(c.id))))
    .filter((chars) => chars.length);
  let lists = available(true);
  if (!lists.length) { S.used.clear(); lists = available(false); } // everything was played: start over
  if (!lists.length) return null;
  const c = rand(rand(lists));
  S.used.add(c.id);
  return c.id;
}

/* ---------- Setup ---------- */
function setupError() {
  if (S.players.length < 3) return t("errPlayers");
  if (!(S.target >= 1 && S.target <= 999)) return t("errTarget");
  const need = S.players.length - 1;
  return pool().reduce((n, l) => n + l.chars.length, 0) < need ? t("errPool", need) : "";
}

function renderSetup() {
  if (!S.players.includes(S.host)) S.host = S.players[0] || "";

  const err = el("p", { class: "err", role: "status" });
  const start = btn(t("start"), () => startRound(S.host), "primary big");
  // Called while typing: rebuilding the whole screen would close the phone's keyboard.
  const check = () => { err.textContent = setupError(); start.disabled = !!err.textContent; };

  const input = el("input", { type: "text", id: "playerName", maxlength: "20", placeholder: t("playerPh"), "aria-label": t("playerPh"), enterkeyhint: "done" });
  const addPlayer = () => {
    const name = input.value.trim();
    if (!name || S.players.length >= 20 || S.players.some((p) => p.toLowerCase() === name.toLowerCase())) return input.select();
    S.players.push(name);
    update();
    $("playerName").focus();
  };
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") addPlayer(); });

  const customCount = el("span", { class: "muted" });
  const showCount = () => (customCount.textContent = customChars().length);
  showCount();

  const listBtn = (l) => btn(
    [el("span", { class: "box", "aria-hidden": "true" }, S.lists.has(l.id) ? "✓" : ""), el("span", { class: "grow" }, l.emoji + " " + tr(l.name)),
      l.id === "custom" ? customCount : el("span", { class: "muted" }, String(l.chars.length))],
    () => { if (!S.lists.delete(l.id)) S.lists.add(l.id); update(); },
    "cat" + (S.lists.has(l.id) ? " on" : ""), { "aria-pressed": String(S.lists.has(l.id)) });

  $("app").replaceChildren(
    el("div", { class: "card" },
      el("h2", {}, t("players") + " (" + S.players.length + ")"),
      el("div", { class: "row" }, el("div", { class: "grow" }, input), btn(t("add"), addPlayer)),
      el("div", { class: "chips" }, S.players.map((p, i) => el("span", { class: "chip" }, p,
        btn("×", () => { S.players.splice(i, 1); update(); }, "", { "aria-label": t("remove", p) }))))),

    el("div", { class: "card" },
      S.players.length ? [
        el("label", { for: "host" }, t("host")),
        el("select", { id: "host", onchange: (e) => { S.host = e.target.value; persist(); } },
          S.players.map((p) => el("option", { value: p, selected: p === S.host }, p)))] : null,
      el("label", { for: "target" }, t("target")),
      el("input", { type: "number", id: "target", min: "1", max: "999", inputmode: "numeric", value: S.target,
        oninput: (e) => { S.target = Math.floor(+e.target.value); persist(); check(); } })),

    el("div", { class: "card" },
      el("h2", {}, t("lists")),
      allLists().map(listBtn),
      S.lists.has("custom") ? [
        el("label", { for: "custom" }, t("customLabel")),
        el("textarea", { id: "custom", value: S.custom, oninput: (e) => { S.custom = e.target.value; persist(); showCount(); check(); } }),
        el("p", { class: "muted" }, t("customHelp"))] : null),

    err, start,
  );
  check();
}

/* ---------- Round ---------- */
function startRound(host) {
  S.host = host;
  if (setupError()) { S.round = null; return update(); }
  const seats = [];
  for (const name of S.players) {
    if (name !== host) seats.push({ name, points: 0, char: draw(seats.map((s) => s.char)) });
  }
  S.round = { phase: "assign", host, target: S.target, seats, winner: null };
  S.open = false;
  update();
}

// Shown before every secret screen, so the host can take the device first.
function renderGate() {
  const r = S.round;
  $("app").replaceChildren(el("div", { class: "card gate" },
    el("div", {}, t("passTo")),
    el("div", { class: "who" }, r.host),
    el("p", { class: "note" }, t("lookAway")),
    btn(t("open", r.host), () => { S.open = true; render(); }, "primary big")));
}

const charBox = (id) => {
  const c = getChar(id);
  return el("div", { class: "char" }, tr(c.name), c.from ? el("small", {}, tr(c.from)) : null);
};

function renderAssign() {
  const r = S.round;
  $("app").replaceChildren(
    el("h2", {}, t("assignTitle")),
    el("p", { class: "muted" }, t("assignHelp")),
    el("div", {}, r.seats.map((seat) => {
      const taken = r.seats.map((s) => s.char);
      const others = taken.filter((id) => id !== seat.char);
      return el("div", { class: "card" },
        el("b", {}, seat.name), charBox(seat.char),
        el("div", { class: "row" },
          btn(t("reroll"), () => { seat.char = draw(taken) || seat.char; update(); }),
          el("select", { class: "grow", "aria-label": t("pick", seat.name), onchange: (e) => { seat.char = e.target.value; S.used.add(seat.char); update(); } },
            pool().map((l) => el("optgroup", { label: tr(l.name) },
              l.chars.filter((c) => !others.includes(c.id))
                .map((c) => el("option", { value: c.id, selected: c.id === seat.char }, tr(c.name))))))));
    })),
    btn(t("begin"), () => { r.phase = "play"; update(); window.scrollTo(0, 0); }, "primary big"),
    el("div", { class: "row spaced" },
      btn(t("hide"), () => { S.open = false; render(); }, "grow"),
      confirmBtn(t("quit"), () => { S.round = null; update(); }, "ghost")),
  );
}

function win(seat, how) {
  S.round.winner = { name: seat.name, how };
  S.round.phase = "result";
  update();
  window.scrollTo(0, 0);
}

function renderPlay() {
  const r = S.round;
  const addPoint = (seat) => { seat.points++; if (seat.points >= r.target) win(seat, "points"); else update(); };
  $("app").replaceChildren(
    el("p", { class: "muted" }, t("playHelp", r.target)),
    el("div", {}, r.seats.map((seat) => el("div", { class: "card" },
      el("div", { class: "row" }, el("b", { class: "grow" }, seat.name), confirmBtn(t("guessed"), () => win(seat, "guess"), "ok")),
      charBox(seat.char),
      el("div", { class: "row" },
        btn("−", () => { seat.points--; update(); }, "pt", { "aria-label": t("minus", seat.name), disabled: seat.points === 0 }),
        el("div", { class: "score grow" }, seat.points + " / " + r.target),
        btn("+1", () => addPoint(seat), "pt primary", { "aria-label": t("plus", seat.name) }))))),
    btn(t("hide"), () => { S.open = false; render(); }, "big"),
    el("div", { class: "row spaced" }, confirmBtn(t("quit"), () => { S.round = null; update(); }, "ghost")),
  );
}

function renderResult() {
  const r = S.round, w = r.winner;
  const nextHost = S.players[(S.players.indexOf(r.host) + 1) % S.players.length];
  const undo = () => {
    if (w.how === "points") r.seats.find((s) => s.name === w.name).points--;
    r.winner = null; r.phase = "play"; S.open = false;
    update();
  };
  $("app").replaceChildren(
    el("div", { class: "card center" },
      el("div", { class: "trophy" }, "🏆"),
      el("div", { class: "who" }, t("wins", w.name)),
      el("p", { class: "muted" }, w.how === "guess" ? t("byGuess") : t("byPoints", r.target))),
    el("div", { class: "card" },
      el("h2", {}, t("everyone")),
      el("table", {}, el("tbody", {}, [...r.seats].sort((a, b) => b.points - a.points).map((s) =>
        el("tr", {}, el("td", {}, s.name), el("td", {}, tr(getChar(s.char).name)), el("td", {}, String(s.points))))))),
    el("div", { class: "stack" },
      btn(t("next", nextHost), () => startRound(nextHost), "primary big"),
      btn(t("again"), () => startRound(r.host), "big"),
      btn(t("settings"), () => { S.round = null; update(); }, "big"),
      btn(t("undo"), undo, "ghost")),
  );
}

/* ---------- Render ---------- */
function render() {
  document.documentElement.lang = S.lang;
  document.title = t("title") + " · dazzlingLeone";
  $("title").textContent = t("title");
  $("lang").value = S.lang;
  $("lang").setAttribute("aria-label", t("language"));
  const r = S.round;
  if (!r) renderSetup();
  else if (r.phase === "result") renderResult();
  else if (!S.open) renderGate();
  else if (r.phase === "assign") renderAssign();
  else renderPlay();
}

$("lang").addEventListener("change", (e) => { S.lang = e.target.value; update(); });
render();
