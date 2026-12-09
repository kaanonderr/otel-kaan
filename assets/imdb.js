// IMDb araması: IMDb'nin herkese açık öneri servisini kullanır (anahtar gerekmez).
// Önce fetch denenir; tarayıcı engellerse eski JSONP servisine düşer.
// Sonuçlar ve afişler bu tarayıcıda önbelleğe alınır.

const CK = "ok-imdb-v2", TTL = 14 * 864e5, MISS_TTL = 864e5;
let cache = {};
try { cache = JSON.parse(localStorage.getItem(CK) || "{}") || {}; } catch (e) { cache = {}; }
const save = () => { try { localStorage.setItem(CK, JSON.stringify(cache)); } catch (e) {} };

// Afiş adresini küçült (IMDb görsel sunucusu boyut parametresi alır).
export const small = (u, w = 300) => !u ? "" : /\._V1_.*\.(jpe?g|png)$/i.test(u) ? u.replace(/\._V1_.*\.(jpe?g|png)$/i, `._V1_QL75_UX${w}_.$1`) : u;

const fold = q => String(q || "").toLocaleLowerCase("tr").replace(/ı/g, "i").normalize("NFD").replace(/[̀-ͯ]/g, "");

function norm(list) {
  return (list || []).filter(x => x && /^tt\d+$/.test(x.id || "")).map(x => {
    const img = x.i ? (Array.isArray(x.i) ? x.i[0] : x.i.imageUrl) : "";
    return { id: x.id, t: x.l || "", y: x.y || "", kind: x.qid || x.q || "", stars: x.s || "", img: small(img) };
  });
}

function withTimeout(p, ms) { return Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error("timeout")), ms))]); }

async function viaFetch(q) {
  const r = await withTimeout(fetch(`https://v3.sg.media-imdb.com/suggestion/x/${encodeURIComponent(q.toLocaleLowerCase("tr"))}.json`), 7000);
  if (!r.ok) throw new Error("http " + r.status);
  const j = await r.json();
  return norm(j.d);
}

// Eski JSONP servisi 3+ kelimede geçersiz geri çağırma adı döndürüyor; bu yüzden
// en fazla iki kelimeyle sorulur, kalan kelimeler sonuçlar içinde süzülür.
const words = q => fold(q).replace(/[.'’]/g, "").replace(/[^a-z0-9 ]/g, " ").trim().split(/\s+/).filter(Boolean);
function viaJsonp(q) {
  const w = words(q), k = w.slice(0, 2).join("_").slice(0, 40);
  if (!k) return Promise.resolve([]);
  const rest = w.slice(2);
  const score = x => { const t = words(`${x.t} ${x.y} ${x.stars}`).join(" "); return rest.filter(r => t.includes(r)).length; };
  return withTimeout(new Promise((res, rej) => {
    const cb = "imdb$" + k, s = document.createElement("script");
    s.charset = "utf-8";
    const done = () => { try { delete window[cb]; } catch (e) { window[cb] = undefined; } s.remove(); };
    window[cb] = j => { done(); const r = norm(j && j.d); res(rest.length ? r.map((x, i) => [x, score(x), i]).sort((a, b) => b[1] - a[1] || a[2] - b[2]).map(a => a[0]) : r); };
    s.onerror = () => { done(); rej(new Error("jsonp")); };
    s.src = `https://sg.media-imdb.com/suggests/${k[0]}/${k}.json`;
    document.head.appendChild(s);
  }), 7000);
}

// IMDb'nin yeni servisi tarayıcıdan çağrıya izin vermiyor (CORS); JSONP birinci yol,
// fetch yalnızca JSONP çalışmazsa denenir.
let mode = null; // "jsonp" | "fetch"
export async function search(q) {
  q = String(q || "").trim();
  if (q.length < 2) return [];
  const key = "q:" + fold(q);
  const c = cache[key];
  if (c && Date.now() - c.at < TTL) return c.r;
  let r;
  if (mode !== "fetch") {
    try { r = await viaJsonp(q); mode = "jsonp"; } catch (e) { if (mode === "jsonp") throw e; }
  }
  if (!r) { r = await viaFetch(q); mode = "fetch"; }
  cache[key] = { at: Date.now(), r: r.slice(0, 10) }; save();
  return r;
}

const MOVIE = new Set(["movie", "feature"]);
export const isMovie = x => MOVIE.has(x.kind);

// Katalog filmi için afiş ve IMDb kimliğini bul.
export function cachedFilm(id) { const c = cache["f:" + id]; return c && c.v ? c.v : null; }
const pending = new Map(), queue = [];
let active = 0;
export function resolveFilm(f) {
  const key = "f:" + f.id, c = cache[key];
  if (c && Date.now() - c.at < (c.v ? TTL : MISS_TTL)) return Promise.resolve(c.v || null);
  if (pending.has(f.id)) return pending.get(f.id);
  const p = new Promise(res => { queue.push({ f, res }); pump(); });
  pending.set(f.id, p);
  return p;
}
function pump() {
  while (active < 3 && queue.length) {
    const { f, res } = queue.shift(); active++;
    (async () => {
      let v = null, ok = true;
      try {
        const r = await search(f.t);
        const hit = (f.imdb && r.find(x => x.id === f.imdb))
          || r.find(x => isMovie(x) && f.y && Math.abs((+x.y || 0) - f.y) <= 1)
          || r.find(isMovie) || r[0];
        if (hit) v = { id: f.imdb || hit.id, img: hit.img, stars: hit.stars };
      } catch (e) { v = null; ok = false; }
      if (ok) { cache["f:" + f.id] = { at: Date.now(), v }; save(); }
      pending.delete(f.id); active--; res(v); pump();
    })();
  }
}
export const imdbUrl = id => id ? `https://www.imdb.com/title/${id}/` : "";
export const imdbMode = () => mode;
