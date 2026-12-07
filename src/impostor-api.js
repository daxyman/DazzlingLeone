// Impostor game backend, mounted at /api/impostor by src/index.js.
//
// API
//   GET    /api/impostor/categories       -> list permanent categories (anyone)
//   POST   /api/impostor/verify           -> check the edit code
//   POST   /api/impostor/categories       -> create   (needs X-Edit-Code header)
//   PUT    /api/impostor/categories/:id   -> replace  (needs X-Edit-Code header)
//   DELETE /api/impostor/categories/:id   -> delete   (needs X-Edit-Code header)
//
// Storage: one KV key holding a JSON array. Simple, and plenty for a
// few dozen categories. KV is eventually consistent, so a change can
// take up to ~60 s to show up from other locations.

const KEY = "categories";
const MAX_CATEGORIES = 200;
const MAX_WORDS = 500;
const MAX_LEN = 40;      // category name
const MAX_WORD_LEN = 80; // "word" or "word = hint"

export const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" },
  });

async function load(env) {
  const raw = await env.CATEGORIES.get(KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const save = (env, list) => env.CATEGORIES.put(KEY, JSON.stringify(list));

// Constant-time comparison so response timing doesn't leak the code.
function sameSecret(a, b) {
  const enc = new TextEncoder();
  const x = enc.encode(a);
  const y = enc.encode(b);
  if (x.byteLength !== y.byteLength) return false;
  return crypto.subtle.timingSafeEqual(x, y);
}

function authError(request, env) {
  if (!env.EDIT_CODE) return json({ error: "edit_code_not_configured" }, 503);
  const given = request.headers.get("x-edit-code") || "";
  if (!sameSecret(given, env.EDIT_CODE)) return json({ error: "bad_code" }, 401);
  return null;
}

// Never trust what the browser sends: trim, cap lengths, drop duplicates.
function clean(body) {
  if (!body || typeof body !== "object") return { error: "bad_body" };
  const name = typeof body.name === "string" ? body.name.trim().slice(0, MAX_LEN) : "";
  if (!name) return { error: "name_required" };

  let words = body.words;
  if (typeof words === "string") words = words.split(/[\n,]/);
  if (!Array.isArray(words)) return { error: "words_required" };

  const seen = new Set();
  const out = [];
  for (const w of words) {
    if (typeof w !== "string") continue;
    const t = w.trim().slice(0, MAX_WORD_LEN);
    const k = t.toLowerCase();
    if (!t || seen.has(k)) continue;
    seen.add(k);
    out.push(t);
    if (out.length >= MAX_WORDS) break;
  }
  if (out.length < 2) return { error: "need_two_words" };
  return { name, words: out };
}

async function readBody(request) {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export async function impostorApi(request, env, url) {
  if (!env.CATEGORIES) return json({ error: "kv_not_bound" }, 503);

  // "/api/impostor/categories/abc" -> ["api", "categories", "abc"] (same shape as before)
  const parts = url.pathname.replace(/^\/api\/impostor/, "/api").split("/").filter(Boolean);
  const method = request.method;

  if (parts[1] === "verify" && method === "POST") {
    return authError(request, env) || json({ ok: true });
  }

  if (parts[1] !== "categories" || parts.length > 3) return json({ error: "not_found" }, 404);
  const id = parts[2];

  if (method === "GET" && !id) return json({ categories: await load(env) });

  const denied = authError(request, env);
  if (denied) return denied;

  if (method === "POST" && !id) {
    const c = clean(await readBody(request));
    if (c.error) return json(c, 400);
    const list = await load(env);
    if (list.length >= MAX_CATEGORIES) return json({ error: "too_many_categories" }, 400);
    const cat = { id: crypto.randomUUID(), ...c, createdAt: Date.now() };
    list.push(cat);
    await save(env, list);
    return json({ category: cat }, 201);
  }

  if (method === "PUT" && id) {
    const c = clean(await readBody(request));
    if (c.error) return json(c, 400);
    const list = await load(env);
    const i = list.findIndex((x) => x.id === id);
    if (i < 0) return json({ error: "not_found" }, 404);
    list[i] = { ...list[i], ...c, updatedAt: Date.now() };
    await save(env, list);
    return json({ category: list[i] });
  }

  if (method === "DELETE" && id) {
    const list = await load(env);
    const next = list.filter((x) => x.id !== id);
    if (next.length === list.length) return json({ error: "not_found" }, 404);
    await save(env, next);
    return json({ ok: true });
  }

  return json({ error: "method_not_allowed" }, 405);
}
