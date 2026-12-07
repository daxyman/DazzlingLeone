// Who Am I? — one device, passed around.
// Each player secretly chooses a character (types anyone, or picks from the lists).
// The host then keeps the device: they see every character and a private point counter.
// A player wins by guessing an opponent's character or by reaching the target score.
//
// Screens: setup -> (gate -> pick) for each player -> gate -> play (host) -> result
//
// Nothing is saved: everything lives in S, so leaving or reloading the page starts from zero.
"use strict";

/* ---------- Texts (FR / EN / ES) ---------- */
const T = {
  fr: {
    title: "Qui suis-je?", language: "Langue", reset: "↺ Effacer", resetHelp: "Tout effacer et recommencer à zéro", sure: "Sûr?",
    players: "Joueurs", playerPh: "Nom du joueur", add: "Ajouter", remove: "Retirer {0}",
    host: "Meneur (voit tout et donne les points)", target: "Points pour gagner", other: "Autre nombre de points",
    lists: "Listes où piger (mélange permis)", custom: "Personnalisée",
    customLabel: "Tes personnages (un par ligne ou séparés par des virgules)", start: "Commencer",
    errPlayers: "Il faut au moins 3 joueurs : 1 meneur et 2 adversaires.", errTarget: "Entre un nombre de points de 1 à 999.",
    passTo: "Passe l'écran à", lookAway: "Les autres ne doivent pas regarder!", open: "Je suis {0} — voir l'écran",
    pickTitle: "{0}, choisis ton personnage", pickHelp: "Garde-le secret : les autres joueurs vont essayer de le deviner.",
    pickLabel: "Écris n'importe quel personnage", pickPh: "Ex. : Gojo", pickList: "Ou choisis dans les listes",
    pickNone: "— choisir —", random: "🎲 Au hasard", pickDone: "Confirmer et cacher",
    playHelp: "Premier à {0} points, ou premier à deviner le personnage d'un adversaire. Tu donnes les points à qui tu veux.",
    secret: "Personnage secret", plus: "Ajouter un point à {0}", minus: "Enlever un point à {0}", guessed: "✅ {0} a deviné un adversaire",
    hide: "🙈 Cacher l'écran", quit: "Arrêter et changer les paramètres",
    wins: "{0} gagne!", byGuess: "A deviné le personnage d'un adversaire.", byPoints: "A atteint {0} points.",
    everyone: "Tout le monde", next: "Nouvelle manche — meneur : {0}", again: "Rejouer avec le même meneur",
    undo: "↩ Erreur, reprendre la manche", settings: "Changer les joueurs ou les paramètres",
  },
  en: {
    title: "Who Am I?", language: "Language", reset: "↺ Reset", resetHelp: "Erase everything and start from zero", sure: "Sure?",
    players: "Players", playerPh: "Player name", add: "Add", remove: "Remove {0}",
    host: "Host (sees everything and gives the points)", target: "Points to win", other: "Another number of points",
    lists: "Lists to pick from (mix as many as you like)", custom: "Custom",
    customLabel: "Your characters (one per line or comma-separated)", start: "Start",
    errPlayers: "You need at least 3 players: 1 host and 2 opponents.", errTarget: "Enter a number of points from 1 to 999.",
    passTo: "Pass the screen to", lookAway: "Everyone else, look away!", open: "I'm {0} — show the screen",
    pickTitle: "{0}, choose your character", pickHelp: "Keep it secret: the other players will try to guess it.",
    pickLabel: "Type any character", pickPh: "e.g. Gojo", pickList: "Or choose from the lists",
    pickNone: "— choose —", random: "🎲 Random", pickDone: "Confirm and hide",
    playHelp: "First to {0} points, or first to guess an opponent's character. You give points to whoever you want.",
    secret: "Secret character", plus: "Add a point to {0}", minus: "Remove a point from {0}", guessed: "✅ {0} guessed an opponent",
    hide: "🙈 Hide the screen", quit: "Stop and change settings",
    wins: "{0} wins!", byGuess: "Guessed an opponent's character.", byPoints: "Reached {0} points.",
    everyone: "Everyone", next: "New round — host: {0}", again: "Play again with the same host",
    undo: "↩ Mistake, resume the round", settings: "Change players or settings",
  },
  es: {
    title: "¿Quién soy?", language: "Idioma", reset: "↺ Borrar", resetHelp: "Borrar todo y empezar de cero", sure: "¿Seguro?",
    players: "Jugadores", playerPh: "Nombre del jugador", add: "Agregar", remove: "Quitar a {0}",
    host: "Anfitrión (ve todo y da los puntos)", target: "Puntos para ganar", other: "Otra cantidad de puntos",
    lists: "Listas para elegir (se pueden mezclar)", custom: "Personalizada",
    customLabel: "Tus personajes (uno por línea o separados por comas)", start: "Empezar",
    errPlayers: "Se necesitan al menos 3 jugadores: 1 anfitrión y 2 rivales.", errTarget: "Escribe una cantidad de puntos de 1 a 999.",
    passTo: "Pásale la pantalla a", lookAway: "¡Los demás no pueden mirar!", open: "Soy {0} — ver la pantalla",
    pickTitle: "{0}, elige tu personaje", pickHelp: "Mantenlo en secreto: los demás van a intentar adivinarlo.",
    pickLabel: "Escribe cualquier personaje", pickPh: "Ej.: Gojo", pickList: "O elige de las listas",
    pickNone: "— elegir —", random: "🎲 Al azar", pickDone: "Confirmar y ocultar",
    playHelp: "Gana quien llegue primero a {0} puntos o adivine el personaje de un rival. Tú das los puntos a quien quieras.",
    secret: "Personaje secreto", plus: "Dar un punto a {0}", minus: "Quitar un punto a {0}", guessed: "✅ {0} adivinó a un rival",
    hide: "🙈 Ocultar la pantalla", quit: "Parar y cambiar la configuración",
    wins: "¡{0} gana!", byGuess: "Adivinó el personaje de un rival.", byPoints: "Llegó a {0} puntos.",
    everyone: "Todos", next: "Nueva ronda — anfitrión: {0}", again: "Jugar otra vez con el mismo anfitrión",
    undo: "↩ Error, seguir con la ronda", settings: "Cambiar jugadores o configuración",
  },
};

/* ---------- State ---------- */
const TARGETS = [3, 5, 10, 15, 20]; // quick choices for "points to win"
const freshState = () => ({
  players: [], host: "", target: 10,
  lists: new Set(["cartoon", "anime", "irl"]),
  custom: "",   // raw text of the custom list
  round: null,
  open: false,  // is a secret screen visible?
});
const S = { lang: "en", ...freshState() };

// Back to zero. Only the language stays, so the group doesn't have to choose it again.
function resetAll() { Object.assign(S, freshState()); render(); window.scrollTo(0, 0); }

/* ---------- Small helpers ---------- */
const $ = (id) => document.getElementById(id);
const t = (k, ...a) => T[S.lang][k].replace(/\{(\d)\}/g, (_, i) => a[i]);
const tr = (x) => (typeof x === "string" ? x : x[S.lang]); // "Goku" or {fr, en, es}
const rand = (arr) => arr[Math.floor(Math.random() * arr.length)];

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
function confirmBtn(label, action, cls, props) {
  let armed = false;
  const b = btn(label, () => {
    if (armed) return action();
    armed = true; b.textContent = t("sure");
    setTimeout(() => { armed = false; b.textContent = label; }, 2500);
  }, cls, props);
  return b;
}

/* ---------- Characters ---------- */
// Every character as {name, from}. "from" (the show or profession) helps the host.
const BUILTIN = window.CHARACTERS.map((c) => ({
  id: c.id, name: c.name, emoji: c.emoji,
  chars: c.groups.flatMap((g) => g.names.map((name) => ({ name, from: g.from }))),
}));

function customChars() {
  const seen = new Set();
  return S.custom.split(/[\n,]/).map((s) => s.trim().slice(0, 60))
    .filter((s) => s && !seen.has(s.toLowerCase()) && seen.add(s.toLowerCase())).map((name) => ({ name, from: "" }));
}
const allLists = () => [...BUILTIN, { id: "custom", name: T[S.lang].custom, emoji: "✏️", chars: customChars() }];
const pool = () => allLists().filter((l) => S.lists.has(l.id) && l.chars.length);

// Typed text -> character. If we know the name (in any language), the host also sees where it's from.
function findChar(text) {
  const k = text.toLowerCase();
  return BUILTIN.flatMap((l) => l.chars).find((c) => [c.name].flatMap((n) => (typeof n === "string" ? n : Object.values(n)))
    .some((n) => n.toLowerCase() === k)) || { name: text, from: "" };
}

/* ---------- Setup ---------- */
function setupError() {
  if (S.players.length < 3) return t("errPlayers");
  return S.target >= 1 && S.target <= 999 ? "" : t("errTarget");
}

function renderSetup() {
  if (!S.players.includes(S.host)) S.host = S.players[0] || "";

  const err = el("p", { class: "err", role: "status" });
  const start = btn(t("start"), () => startRound(S.host), "primary big");
  const targetBtns = TARGETS.map((n) => btn(String(n), () => { S.target = n; render(); }));
  // Called while typing: rebuilding the whole screen would close the phone's keyboard.
  const check = () => {
    err.textContent = setupError();
    start.disabled = !!err.textContent;
    targetBtns.forEach((b, i) => {
      b.classList.toggle("primary", TARGETS[i] === S.target);
      b.setAttribute("aria-pressed", String(TARGETS[i] === S.target));
    });
  };

  const input = el("input", { type: "text", id: "playerName", maxlength: "20", autocomplete: "off", placeholder: t("playerPh"), "aria-label": t("playerPh"), enterkeyhint: "done" });
  const addPlayer = () => {
    const name = input.value.trim();
    if (!name || S.players.length >= 20 || S.players.some((p) => p.toLowerCase() === name.toLowerCase())) return input.select();
    S.players.push(name);
    render();
    $("playerName").focus();
  };
  input.addEventListener("keydown", (e) => { if (e.key === "Enter") addPlayer(); });

  const customCount = el("span", { class: "muted" });
  const showCount = () => (customCount.textContent = customChars().length);
  showCount();

  const listBtn = (l) => btn(
    [el("span", { class: "box", "aria-hidden": "true" }, S.lists.has(l.id) ? "✓" : ""), el("span", { class: "grow" }, l.emoji + " " + tr(l.name)),
      l.id === "custom" ? customCount : el("span", { class: "muted" }, String(l.chars.length))],
    () => { if (!S.lists.delete(l.id)) S.lists.add(l.id); render(); },
    "cat" + (S.lists.has(l.id) ? " on" : ""), { "aria-pressed": String(S.lists.has(l.id)) });

  $("app").replaceChildren(
    el("div", { class: "card" },
      el("h2", {}, t("players") + " (" + S.players.length + ")"),
      el("div", { class: "row" }, el("div", { class: "grow" }, input), btn(t("add"), addPlayer)),
      el("div", { class: "chips" }, S.players.map((p, i) => el("span", { class: "chip" }, p,
        btn("×", () => { S.players.splice(i, 1); render(); }, "", { "aria-label": t("remove", p) })))),
      S.players.length ? [
        el("label", { for: "host" }, t("host")),
        el("select", { id: "host", onchange: (e) => { S.host = e.target.value; } },
          S.players.map((p) => el("option", { value: p, selected: p === S.host }, p)))] : null),

    el("div", { class: "card" },
      el("h2", {}, t("target")),
      el("div", { class: "row targets" }, targetBtns),
      el("label", { for: "target" }, t("other")),
      el("input", { type: "number", id: "target", min: "1", max: "999", inputmode: "numeric", value: S.target || "",
        oninput: (e) => { S.target = Math.floor(+e.target.value); check(); } })),

    el("div", { class: "card" },
      el("h2", {}, t("lists")),
      allLists().map(listBtn),
      S.lists.has("custom") ? [
        el("label", { for: "custom" }, t("customLabel")),
        el("textarea", { id: "custom", value: S.custom, oninput: (e) => { S.custom = e.target.value; showCount(); } })] : null),

    err, start,
  );
  check();
}

/* ---------- Round ---------- */
function startRound(host) {
  S.host = host;
  S.open = false;
  S.round = {
    phase: "pick", host, target: S.target, winner: null,
    turn: 0, draft: "", // whose turn it is to choose, and what they typed so far
    seats: S.players.filter((p) => p !== host).map((name) => ({ name, points: 0, char: null })),
  };
  render();
  window.scrollTo(0, 0);
}
const stopRound = () => { S.round = null; S.open = false; render(); };

// Shown before every secret screen, so the right person can take the device first.
function renderGate(name) {
  $("app").replaceChildren(
    el("div", { class: "card gate" },
      el("div", {}, t("passTo")),
      el("div", { class: "who" }, name),
      el("p", { class: "note" }, t("lookAway")),
      btn(t("open", name), () => { S.open = true; render(); }, "primary big")),
    confirmBtn(t("quit"), stopRound, "ghost"));
}

function renderPick() {
  const r = S.round, seat = r.seats[r.turn];
  const done = btn(t("pickDone"), () => {
    seat.char = findChar(r.draft.trim());
    r.draft = ""; S.open = false;
    if (++r.turn === r.seats.length) r.phase = "play";
    render();
    window.scrollTo(0, 0);
  }, "primary big");
  // autocomplete off: otherwise the browser could suggest what the previous player typed.
  const input = el("input", { type: "text", id: "pick", maxlength: "60", autocomplete: "off", placeholder: t("pickPh"), value: r.draft,
    oninput: (e) => setDraft(e.target.value) });
  const setDraft = (text) => { r.draft = text; done.disabled = !text.trim(); if (input.value !== text) input.value = text; };
  const lists = pool();
  const select = el("select", { id: "pickList", onchange: (e) => { if (e.target.value) setDraft(e.target.value); } },
    el("option", { value: "" }, t("pickNone")),
    lists.map((l) => el("optgroup", { label: tr(l.name) }, l.chars.map((c) => el("option", { value: tr(c.name) }, tr(c.name))))));

  $("app").replaceChildren(
    el("div", { class: "card" },
      el("h2", {}, t("pickTitle", seat.name)),
      el("p", { class: "muted" }, t("pickHelp")),
      el("label", { for: "pick" }, t("pickLabel")), input,
      lists.length ? [
        el("label", { for: "pickList" }, t("pickList")),
        el("div", { class: "row" }, el("div", { class: "grow" }, select),
          // A list first, then a character: a short custom list gets the same chance as a long one.
          btn(t("random"), () => { setDraft(tr(rand(rand(lists).chars).name)); select.value = input.value; }))] : null),
    done);
  setDraft(r.draft);
}

function win(seat, how) {
  S.round.winner = { name: seat.name, how };
  S.round.phase = "result";
  render();
  window.scrollTo(0, 0);
}

function renderPlay() {
  const r = S.round;
  const addPoint = (seat) => { seat.points++; if (seat.points >= r.target) win(seat, "points"); else render(); };
  $("app").replaceChildren(
    el("p", { class: "muted" }, t("playHelp", r.target)),
    el("div", {}, r.seats.map((seat) => el("div", { class: "card" },
      el("div", { class: "name" }, seat.name),
      el("div", { class: "muted" }, t("secret")),
      el("div", { class: "char" }, tr(seat.char.name), seat.char.from ? el("small", {}, tr(seat.char.from)) : null),
      el("div", { class: "row" },
        btn("−", () => { seat.points--; render(); }, "pt", { "aria-label": t("minus", seat.name), disabled: seat.points === 0 }),
        el("div", { class: "score grow" }, seat.points + " / " + r.target),
        btn("+1", () => addPoint(seat), "pt primary", { "aria-label": t("plus", seat.name) })),
      confirmBtn(t("guessed", seat.name), () => win(seat, "guess"), "ok wide")))),
    btn(t("hide"), () => { S.open = false; render(); }, "big"),
    el("div", { class: "spaced" }, confirmBtn(t("quit"), stopRound, "ghost")),
  );
}

function renderResult() {
  const r = S.round, w = r.winner;
  const nextHost = S.players[(S.players.indexOf(r.host) + 1) % S.players.length];
  const undo = () => {
    if (w.how === "points") r.seats.find((s) => s.name === w.name).points--;
    r.winner = null; r.phase = "play"; S.open = false;
    render();
  };
  $("app").replaceChildren(
    el("div", { class: "card center" },
      el("div", { class: "trophy" }, "🏆"),
      el("div", { class: "who" }, t("wins", w.name)),
      el("p", { class: "muted" }, w.how === "guess" ? t("byGuess") : t("byPoints", r.target))),
    el("div", { class: "card" },
      el("h2", {}, t("everyone")),
      el("table", {}, el("tbody", {}, [...r.seats].sort((a, b) => b.points - a.points).map((s) =>
        el("tr", {}, el("td", {}, s.name), el("td", {}, tr(s.char.name)), el("td", {}, String(s.points))))))),
    el("div", { class: "stack" },
      btn(t("next", nextHost), () => startRound(nextHost), "primary big"),
      btn(t("again"), () => startRound(r.host), "big"),
      btn(t("settings"), stopRound, "big"),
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
  $("reset").replaceChildren(confirmBtn(t("reset"), resetAll, "", { title: t("resetHelp") }));
  const r = S.round;
  if (!r) renderSetup();
  else if (r.phase === "result") renderResult();
  else if (!S.open) renderGate(r.phase === "pick" ? r.seats[r.turn].name : r.host);
  else if (r.phase === "pick") renderPick();
  else renderPlay();
}

/* ---------- Boot ---------- */
// Delete what older versions of the game saved on this device.
try {
  localStorage.removeItem("who.settings");
  sessionStorage.removeItem("who.used");
  sessionStorage.removeItem("who.round");
} catch { /* storage blocked: nothing to delete */ }
// The Back button can bring back a frozen copy of the page, old game included: reload instead.
window.addEventListener("pageshow", (e) => { if (e.persisted) location.reload(); });
$("lang").addEventListener("change", (e) => { S.lang = e.target.value; render(); });
render();
