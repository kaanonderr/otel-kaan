// Otel Kaan · uygulama
import { CONFIG } from "./config.js";
import { connect, DEMO, ops } from "./data.js";
import { SPOTS, ZONES, floorSVG } from "./floor.js";
import { GAMES, fmtScore } from "./games.js";
import { FILMS, GENRE_COLORS, DINNER, BREAKFAST, DRINK, BRING, RULES, FAQ, PACK, DEFAULT_TASKS, STEPS, DEFAULT_CFG, COLORS } from "./content.js";

/* ───────────── yardımcılar ───────────── */
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const okColor = c => /^#[0-9a-f]{6}$/i.test(c || "") ? c : "#9aa1ad";
const initial = n => String(n || "?").trim().charAt(0).toLocaleUpperCase("tr") || "?";
const TL = v => new Intl.NumberFormat("tr-TR", { style: "currency", currency: "TRY", maximumFractionDigits: 0 }).format(Math.round(v || 0));
const tmin = s => { const m = /^(\d{1,2}):(\d{2})$/.exec(String(s || "")); return m ? (+m[1]) * 60 + (+m[2]) : null; };
const hm = n => { n = ((Math.round(n) % 1440) + 1440) % 1440; return String(Math.floor(n / 60)).padStart(2, "0") + ":" + String(n % 60).padStart(2, "0"); };
const at = (day, min) => new Date(`${day ? CONFIG.checkOut : CONFIG.checkIn}T${hm(min)}:00${CONFIG.tz}`).getTime();
const ago = t => { const s = Math.max(0, (Date.now() - (t || 0)) / 1000); if (s < 45) return "az önce"; if (s < 3600) return Math.round(s / 60) + " dk önce"; if (s < 86400) return Math.round(s / 3600) + " sa önce"; return new Date(t).toLocaleDateString("tr-TR", { day: "numeric", month: "short" }); };
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

const I = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  pass: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M15 6v12" stroke-dasharray="2 2"/><path d="M7 10h4M7 14h3"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.5a6 6 0 0 1 3.5 5.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  bus: '<rect x="5" y="3" width="14" height="15" rx="3"/><path d="M5 11h14M8 18v2M16 18v2"/><circle cx="8.5" cy="14.5" r=".6"/><circle cx="15.5" cy="14.5" r=".6"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  shield: '<path d="M12 3l7 3v6c0 4-3 7.5-7 9-4-1.5-7-5-7-9V6z"/><path d="M9 12l2 2 4-4"/>',
  film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/>',
  food: '<path d="M4 3v8a3 3 0 0 0 6 0V3M7 3v18M17 3c-2 0-3 2.5-3 6s1 5 3 5v7"/>',
  box: '<path d="M3 7l9-4 9 4-9 4z"/><path d="M3 7v10l9 4 9-4V7M12 11v10"/>',
  music: '<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
  game: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3M5.5 12.5h3"/><circle cx="16" cy="11.5" r=".8"/><circle cx="18" cy="13.5" r=".8"/>',
  chat: '<path d="M4 5h16v11H9l-5 4z"/>',
  poll: '<path d="M5 20V10M12 20V4M19 20v-7"/>',
  wallet: '<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M16 15h2"/>',
  tasks: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3.5 6l1.5 1.5L7.5 5M3.5 12l1.5 1.5L7.5 11M3.5 18l1.5 1.5L7.5 17"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  cog: '<path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7"/>', lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  taxi: '<path d="M5 16V11l2-5h10l2 5v5M3 16h18v3H3zM9 3h6"/><circle cx="7.5" cy="13.5" r=".6"/><circle cx="16.5" cy="13.5" r=".6"/>',
  send: '<path d="M4 12l16-8-6 16-2-7z"/>', moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  cat: '<path d="M5 20v-9l-1-6 4 3h8l4-3-1 6v9z"/><circle cx="9.5" cy="13" r=".7"/><circle cx="14.5" cy="13" r=".7"/>',
  bed: '<path d="M3 18V7M3 13h18v5M21 13a3 3 0 0 0-3-3h-8v3"/><circle cx="7" cy="10.5" r="1.8"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  logout: '<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>', door: '<path d="M6 21V4h12v17M3 21h18M14 12h.5"/>',
  bolt: '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>', eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'
};
const ic = n => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${I[n] || ""}</svg>`;
const av = (m, cls = "", dot = false) => `<span class="av ${cls}" style="--c:${okColor(m && m.color)}">${esc(initial(m && m.name))}${dot ? `<i class="dot${online(m) ? " on" : ""}"></i>` : ""}</span>`;
const chip = (name, value, label, type = "radio", checked = false, disabled = false) => `<label class="chip"><input type="${type}" name="${name}" value="${esc(value)}"${checked ? " checked" : ""}${disabled ? " disabled" : ""}><span>${esc(label)}</span></label>`;
function toast(msg, kind = "") { const w = $("#toasts"); if (!w) return; const t = document.createElement("div"); t.className = "toast " + kind; t.textContent = msg; w.appendChild(t); setTimeout(() => t.remove(), 3600); while (w.children.length > 3) w.firstChild.remove(); }
const errMsg = e => { const c = String((e && (e.code || e.message)) || e); if (c.includes("taken")) return "Bu yer az önce başkası tarafından alındı."; if (c.includes("permission")) return "Bu işlem için yetkin yok."; if (c.includes("wrong-password") || c.includes("invalid-credential")) return "E-posta ya da şifre yanlış."; if (c.includes("popup-closed") || c.includes("cancelled-popup")) return "Giriş penceresi kapatıldı."; if (c.includes("unauthorized-domain")) return "Bu adres Firebase'de yetkili değil."; if (c.includes("network")) return "Bağlantı sorunu, tekrar dene."; return "Bir şeyler ters gitti, tekrar dene."; };

/* ───────────── durum ───────────── */
const S = { user: null, me: null, priv: null, cfg: { ...DEFAULT_CFG }, members: [], spots: [], bath: [], chat: [], feed: [], polls: [], songs: [], ideas: [], films: [], scores: [], expenses: [], tasks: [], invites: [], live: false, kicked: false };
let joining = false, api = null, unsubs = [], beat = null, raf = 0, dirty = false, feedSeen = null, cleanup = null, lastRoute = null, sheetOpen = false;

const uid = () => S.user && S.user.uid;
const isAdmin = () => !!(S.user && S.user.isAdmin);
const guests = () => S.members.filter(m => !m.host);
const approved = () => guests().filter(m => m.status === "approved");
const hostM = () => S.members.find(m => m.host);
const online = m => !!m && Date.now() - (m.lastSeen || 0) < 150000;
const byId = id => S.members.find(m => m.id === id);
const required = () => STEPS.filter(s => (S.cfg.required || []).includes(s.id));
const prog = m => { const r = required(); if (!m || m.host || !r.length) return 100; return Math.round(r.filter(s => s.ok(m)).length / r.length * 100); };
const nextStep = m => required().find(s => !s.ok(m));
const spotMap = () => new Map(S.spots.map(s => [s.id, s]));
const allFilms = () => [...FILMS, ...S.films.map(f => ({ id: "c_" + f.id, t: f.title, y: "", g: "Öneri", dk: null, w: `${f.name} önerdi`, custom: f }))];
const filmVotes = id => S.members.filter(m => (m.films || []).includes(id)).length;
const filmLeader = () => { let b = null, bv = 0; allFilms().forEach(f => { const v = filmVotes(f.id); if (v > bv) { bv = v; b = f; } }); return b; };
const showFilm = () => allFilms().find(f => f.id === S.cfg.filmFinal) || filmLeader();
const dinnerLeader = () => { let b = null, bv = 0; DINNER.forEach(d => { const v = S.members.filter(m => m.dinner === d.id).length; if (v > bv) { bv = v; b = d; } }); return b; };
const showDinner = () => DINNER.find(d => d.id === S.cfg.dinnerFinal) || dinnerLeader();
const riders = () => [hostM(), ...approved().filter(m => m.from === "okul")].filter(Boolean);
const taxis = () => Math.max(1, Math.ceil(riders().length / 4));
const taxiTotal = () => taxis() * (S.cfg.taxiFare || 0);
const pledged = () => approved().reduce((s, m) => s + (+m.pledge || 0), 0);
const so = () => tmin(S.cfg.schoolOut) ?? 930;
const arrival = () => so() + 20 + (S.cfg.transport === "taksi" ? (+S.cfg.taxiTravel || 20) : (+S.cfg.travel || 40));

async function feed(text, type = "info") { if (!uid() || !S.me) return; try { await api.add("feed", { uid: uid(), name: S.me.name, color: S.me.color, type, text: String(text).slice(0, 200), at: Date.now() }); } catch (e) {} }
async function patchMe(d, silent) { try { await api.patch("members/" + uid(), d); return true; } catch (e) { if (!silent) toast(errMsg(e)); return false; } }
async function flag(name) { if (S.me && !(S.me.flags && S.me.flags[name])) await patchMe({ ["flags." + name]: true }, true); }

/* ───────────── başlatma ───────────── */
(async function boot() {
  try { api = await connect(); }
  catch (e) { $("#app").innerHTML = `<div class="boot"><div class="card" style="max-width:420px"><h3>Bağlantı kurulamadı</h3><p class="mut" style="margin-top:6px">İnternet bağlantını kontrol edip sayfayı yenile.</p></div></div>`; return; }
  const app = $("#app");
  app.addEventListener("click", onClick);
  app.addEventListener("change", onChange);
  app.addEventListener("submit", onSubmit);
  addEventListener("keydown", e => { if (e.key === "Escape" && sheetOpen) sheet(false); });
  api.onAuth(u => { S.user = u; if (!joining) onUser(); });
  addEventListener("hashchange", () => { sheet(false); render(true); });
  document.addEventListener("focusout", () => { if (dirty) setTimeout(() => { if (!typing()) { dirty = false; renderView(); } }, 60); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) heartbeat(); });
  setInterval(() => { if (S.live) { const c = $("#cd"); if (c) c.innerHTML = cdHTML(); } }, 30000);
})();

async function onUser() {
  stopLive(); S.me = null; S.kicked = false;
  if (!S.user) { render(true); return; }
  try {
    if (S.user.isAdmin) {
      const h = await api.get("members/" + S.user.uid);
      if (!h) await api.set("members/" + S.user.uid, { ...blankMember(CONFIG.host, "", "HOST"), host: true, status: "approved", color: "#ff6a3d", cls: "Ev sahibi", rulesOk: true, parentsOk: true, stay: "gece", from: "okul" });
    }
    const m = await api.get("members/" + S.user.uid);
    if (m) { S.me = m; startLive(); }
  } catch (e) { console.warn(e); }
  render(true);
}

function blankMember(name, cls, code) {
  return { name, cls, code, color: COLORS[Math.floor(Math.random() * COLORS.length)], status: "draft", createdAt: Date.now(), lastSeen: Date.now(), spot: "", bath: "", stay: "gece", from: "", late: "", tr: "fark", pledge: 0, films: [], dinner: "", dinnerNote: "", breakfast: "", drink: "", bring: [], bringOther: "", flags: {}, rulesOk: false, parentsOk: false, pv: {} };
}

function startLive() {
  stopLive(); S.live = true; feedSeen = null;
  const w = (path, key, after) => unsubs.push(api.watch(path, v => { S[key] = v; after && after(v); schedule(); }, e => { if (key === "members") kicked(); }));
  w("config/main", "cfgRaw", v => { S.cfg = { ...DEFAULT_CFG, ...(v || {}) }; });
  w("members", "members", () => { const m = S.members.find(x => x.id === uid()); if (m) S.me = m; else if (S.me) kicked(); });
  w("private/" + uid(), "priv");
  ["spots", "bath", "chat", "polls", "songs", "ideas", "films", "scores", "expenses", "tasks"].forEach(k => w(k, k));
  w("feed", "feed", onFeed);
  if (isAdmin()) w("invites", "invites");
  heartbeat(); beat = setInterval(heartbeat, 60000);
}
function stopLive() { unsubs.forEach(u => { try { u(); } catch (e) {} }); unsubs = []; clearInterval(beat); S.live = false; }
function heartbeat() { if (S.live && S.me && !document.hidden) api.patch("members/" + uid(), { lastSeen: Date.now() }).catch(() => {}); }
function kicked() { if (!S.live) return; stopLive(); S.me = null; S.kicked = true; render(true); }
function onFeed(list) {
  const ids = new Set(list.map(f => f.id));
  if (feedSeen) list.filter(f => !feedSeen.has(f.id) && f.uid !== uid()).sort((a, b) => a.at - b.at).slice(-3).forEach(f => toast(`${f.name} ${f.text}`));
  feedSeen = ids;
}

/* ───────────── yönlendirme ───────────── */
const NAV = [
  ["Genel", [["", "Ana sayfa", "home"], ["pasaport", "Pasaport", "pass"], ["misafirler", "Misafirler", "users"], ["program", "Program", "clock"]]],
  ["Konaklama", [["plan", "Kat planı", "map", "yer"], ["ulasim", "Ulaşım", "bus", "ulasim"], ["banyo", "Banyo sırası", "drop", "banyo"], ["kurallar", "Kurallar", "shield", "kurallar"]]],
  ["Etkinlik", [["sinema", "Sinema", "film", "film"], ["yemek", "Yemek", "food", "yemek"], ["minibar", "Minibar", "box", "minibar"], ["muzik", "Müzik", "music", "muzik"], ["oyunlar", "Oyunlar", "game", "oyun"], ["lobi", "Lobi", "chat", "lobi"], ["anketler", "Anketler", "poll"]]],
  ["Ortak", [["masraf", "Masraf defteri", "wallet"], ["gorevler", "Görevler ve bavul", "tasks"]]],
  ["Hesap", [["profil", "Profil", "user", "profil"], ["admin", "Yönetim", "cog"]]]
];
const routeOf = () => (location.hash.replace(/^#\/?/, "").split("?")[0] || "");
const typing = () => { const a = document.activeElement; return !!(a && a.closest && a.closest("#main") && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)); };
function schedule() { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; chrome(); const v = VIEWS[routeOf()]; if (v && v.live && lastRoute === routeOf()) { v.live($("#main")); return; } if (typing()) { dirty = true; return; } renderView(); }); }

function render(full) {
  const r = routeOf();
  if (!S.user || !S.me) { stopViewCleanup(); lastRoute = null; $("#app").innerHTML = r === "admin" ? adminLogin() : landing(); bindLanding(); return; }
  if (!$("#main")) shell();
  chrome(); renderView();
}

function shell() {
  $("#app").innerHTML = `<div class="shell"><aside class="side" id="side"></aside><div><header class="top" id="top"></header><main class="main" id="main" tabindex="-1"></main></div></div><nav class="tabbar" id="tabbar" aria-label="Hızlı menü"></nav><div class="sheet" id="sheet" hidden></div>`;
}

function navHTML() {
  const r = routeOf(), me = S.me;
  const unread = S.chat.filter(c => c.at > store.get("ok-lobi-seen", 0) && c.uid !== uid()).length;
  return NAV.map(([g, items]) => `<h6>${g}</h6>` + items.filter(i => i[0] !== "admin" || isAdmin()).map(([k, t, icn, step]) => {
    const st = step && !me.host && (S.cfg.required || []).includes(step) ? (STEPS.find(s => s.id === step).ok(me) ? `<span class="st done">${ic("check")}</span>` : `<span class="st need" title="Zorunlu adım"></span>`) : "";
    const cnt = k === "lobi" && unread && r !== "lobi" ? `<span class="cnt">${unread}</span>` : k === "admin" && guests().filter(m => m.status === "pending").length ? `<span class="cnt">${guests().filter(m => m.status === "pending").length}</span>` : "";
    return `<a href="#/${k}" class="${r === k ? "on" : ""}">${ic(icn)}<span>${t}</span>${cnt || st}</a>`;
  }).join("")).join("");
}
function chrome() {
  const me = S.me; if (!me || !$("#side")) return;
  const p = prog(me), stat = statusLabel(me);
  $("#side").innerHTML = `<a class="brand" href="#/">${logo()}<div><b>${esc(CONFIG.brand)}</b><small>25–26 Aralık 2026</small></div></a>
  <a class="pp" href="#/pasaport"><span class="ring" style="--p:${p}" data-v="${p}%"></span><div><b>Pasaport</b><small>${stat}</small></div></a>
  <nav class="nav">${navHTML()}</nav>
  <div class="me">${av(me, "", true)}<div style="flex:1;min-width:0"><b>${esc(me.name)}</b><small>${esc(me.cls || "")}${me.host ? "" : " · " + stat}</small></div><button class="btn gh sm" data-act="theme" aria-label="Tema değiştir">${ic(document.documentElement.dataset.theme === "light" ? "moon" : "sun")}</button></div>`;
  $("#top").innerHTML = `<a class="brand" href="#/">${logo()}<div><b>${esc(CONFIG.brand)}</b><small>25–26 Aralık</small></div></a><span class="sp"></span><a href="#/pasaport" aria-label="Pasaport ilerlemesi"><span class="ring" style="--p:${p}" data-v="${p}%"></span></a><a href="#/profil" aria-label="Profil">${av(me, "", true)}</a>`;
  const r = routeOf(), unread = S.chat.filter(c => c.at > store.get("ok-lobi-seen", 0) && c.uid !== uid()).length;
  const t = (k, label, icn, extra = "") => `<a href="#/${k}" class="${r === k ? "on" : ""}">${ic(icn)}<span>${label}</span>${extra}</a>`;
  $("#tabbar").innerHTML = t("", "Ana", "home") + t("pasaport", "Pasaport", "pass") + t("plan", "Plan", "map") + t("lobi", "Lobi", "chat", unread && r !== "lobi" ? `<span class="cnt">${unread}</span>` : "") + `<button type="button" data-act="sheet">${ic("menu")}<span>Menü</span></button>`;
  if (sheetOpen) $("#sheet").innerHTML = `<div class="in2"><div class="row" style="justify-content:space-between;padding:0 6px 6px"><b>Tüm bölümler</b><button class="btn gh sm" data-act="sheet" aria-label="Kapat">${ic("x")}</button></div><nav class="nav">${navHTML()}</nav></div>`;
}
const logo = () => `<span class="logo">K</span>`;
const statusLabel = m => m.host ? "Ev sahibi" : m.status === "approved" ? "Onaylandı" : m.status === "pending" ? "Onay bekliyor" : `%${prog(m)} tamamlandı`;
function sheet(open) { sheetOpen = open; const s = $("#sheet"); if (!s) return; s.hidden = !open; if (open) chrome(); }

function stopViewCleanup() { if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; } }
function renderView() {
  const r = routeOf(), v = VIEWS[r] || VIEWS[""], main = $("#main"); if (!main) return;
  const changed = lastRoute !== r;
  if (changed) stopViewCleanup();
  if (r === "admin" && !isAdmin()) { main.innerHTML = `<div class="card"><h3>Yönetim</h3><p class="mut" style="margin-top:6px">Bu bölüm sadece ev sahibine açık.</p><a class="btn gh" style="margin-top:14px" href="#/">Ana sayfaya dön</a></div>`; lastRoute = r; return; }
  const y = scrollY;
  main.innerHTML = (S.cfg.notice ? `<div class="notice">${ic("bolt")}<span>${esc(S.cfg.notice)}</span></div>` : "") + v.html();
  if (v.mount) { const c = v.mount(main); if (c && changed) cleanup = c; }
  if (changed) { scrollTo(0, 0); lastRoute = r; if (r === "lobi") store.set("ok-lobi-seen", Date.now()); } else scrollTo(0, y);
  document.title = `${v.t} · ${CONFIG.brand}`;
}

/* ───────────── olaylar ───────────── */
const ACT = {}, CHG = {}, SUB = {};
function onClick(e) { if (e.target.id === "sheet") { sheet(false); return; } const a = e.target.closest("[data-act]"); if (a && ACT[a.dataset.act]) { e.preventDefault(); ACT[a.dataset.act](a, e); } }
function onChange(e) { const f = e.target.closest("[data-chg]"); if (f && CHG[f.dataset.chg]) CHG[f.dataset.chg](e.target, f, e); }
function onSubmit(e) { const f = e.target.closest("form[data-sub]"); if (f && SUB[f.dataset.sub]) { e.preventDefault(); SUB[f.dataset.sub](f, new FormData(f), e); } }
ACT.theme = () => { const t = document.documentElement.dataset.theme === "light" ? "dark" : "light"; document.documentElement.dataset.theme = t; try { localStorage.setItem("ok-theme", t); } catch (e) {} chrome(); if (routeOf() === "profil") renderView(); };
ACT.sheet = () => sheet(!sheetOpen);

/* ───────────── giriş (davet) ekranı ───────────── */
function cdHTML() {
  const st = at(0, so()), en = at(1, 12 * 60), n = Date.now();
  if (n >= en) return `<div><b>Bitti</b><span>görüşmek üzere</span></div>`;
  if (n >= st) return `<div><b>Şu an</b><span>misafirler evde</span></div>`;
  const s = Math.floor((st - n) / 1000);
  return [[Math.floor(s / 86400), "gün"], [Math.floor(s % 86400 / 3600), "saat"], [Math.floor(s % 3600 / 60), "dakika"]].map(([v, u]) => `<div><b>${v}</b><span>${u}</span></div>`).join("");
}
function landing() {
  const feats = [["map", "Kat planı", "Yatacağın yeri plandan kendin seç"], ["bus", "Okuldan transfer", "Okul çıkışı grup halinde"], ["film", "Sinema oylaması", "Gecenin filmini birlikte seçin"], ["game", "Mini oyunlar", "Liderlik tablosunda yerini al"], ["chat", "Canlı lobi", "Herkes burada, gerçek zamanlı"], ["wallet", "Masraf defteri", "Kim kime ne kadar borçlu, otomatik"]];
  const k = S.kicked;
  return `<div class="land"><section class="l">
  <a class="brand" href="#/">${logo()}<div><b>${esc(CONFIG.brand)}</b><small>Davetli misafirler için</small></div></a>
  <div><h1>Tek gece.<br>Okuldan direkt.</h1><p class="lead">25 Aralık Cuma son zilden sonra okuldan birlikte çıkıp ${esc(CONFIG.host)}'ın evinde kalıyoruz. Rezervasyon onaylı; yerini, yemeğini ve filmini buradan seç.</p></div>
  <div class="cd" id="cd">${cdHTML()}</div>
  <div class="feat">${feats.map(([i, t, d]) => `<div>${ic(i)}<span><b>${t}</b><small>${d}</small></span></div>`).join("")}</div>
  </section><section class="r"><div class="join card">
  ${k ? `<div class="notice">${ic("lock")}<span>Rezervasyonun kaldırıldı ya da bu cihazdaki oturum kapandı.</span></div>` : ""}
  <h2>Rezervasyona başla</h2><p class="mut" style="margin-top:6px">Davet kodunu ${esc(CONFIG.host)}'dan alırsın. Kayıt bu cihazda tutulur; başka cihazdan girersen yeni kayıt açılır.</p>
  <form id="joinf" novalidate>
  <label class="field">Davet kodu<input name="code" autocomplete="off" autocapitalize="characters" maxlength="24" required placeholder="Örn. ${DEMO ? esc(CONFIG.demoInvite) : "KAAN-2512"}"></label>
  <label class="field">Adın soyadın<input name="name" autocomplete="name" maxlength="32" required></label>
  <label class="field">Sınıf / şube<input name="cls" maxlength="10" placeholder="Örn. 11-B" required></label>
  <p class="small" id="jerr" role="alert" style="color:var(--bad);min-height:1.4em;margin-top:10px"></p>
  <button class="btn block" type="submit">Devam et ${ic("arrow")}</button></form>
  ${DEMO ? `<p class="demo" style="margin-top:14px">Demo modu: veriler sadece bu tarayıcıda. Davet kodu: <b>${esc(CONFIG.demoInvite)}</b> · Her yeni sekme ayrı bir misafir gibi davranır.</p>` : ""}
  <p class="small mut" style="margin-top:14px">Ev sahibi misin? <a href="#/admin">Yönetim girişi</a></p>
  </div></section></div>`;
}
function bindLanding() {
  const f = $("#joinf"); if (f) f.addEventListener("submit", joinSubmit);
  const a = $("#adminf"); if (a) a.addEventListener("submit", adminSubmit);
}
async function joinSubmit(e) {
  e.preventDefault(); const f = e.target, fd = new FormData(f), er = $("#jerr"), btn = f.querySelector("button");
  const code = String(fd.get("code") || "").trim().toUpperCase().replace(/\s+/g, ""), name = String(fd.get("name") || "").trim().replace(/\s+/g, " ").slice(0, 32), cls = String(fd.get("cls") || "").trim().slice(0, 10);
  if (!code || !name || !cls) { er.textContent = "Üç alanı da doldur."; return; }
  if (!/^[A-Z0-9-]{3,24}$/.test(code)) { er.textContent = "Davet kodu geçersiz görünüyor."; return; }
  btn.disabled = true; er.textContent = ""; joining = true;
  try {
    const u = S.user || await api.guest();
    const inv = await api.get("invites/" + code);
    if (!inv) { er.textContent = "Bu davet kodu geçerli değil."; btn.disabled = false; joining = false; return; }
    const ban = await api.get("banned/" + u.uid).catch(() => null);
    if (ban) { er.textContent = "Bu cihazla rezervasyon yapılamıyor."; btn.disabled = false; joining = false; return; }
    await api.set("members/" + u.uid, blankMember(name, cls, code));
    S.user = u; S.me = await api.get("members/" + u.uid);
    joining = false; startLive(); location.hash = "#/pasaport"; render(true);
    setTimeout(() => feed("otele giriş yaptı", "join"), 400);
  } catch (err) { console.warn(err); joining = false; er.textContent = errMsg(err); btn.disabled = false; }
}
function adminLogin() {
  if (S.user && S.user.isAdmin && !S.me) return `<div class="boot">Yükleniyor…</div>`;
  return `<div class="land"><section class="l"><a class="brand" href="#/">${logo()}<div><b>${esc(CONFIG.brand)}</b><small>Yönetim</small></div></a><div><h1>Ev sahibi girişi</h1><p class="lead">Rezervasyonları onaylamak, ayarları değiştirmek ve davet kodlarını yönetmek için giriş yap.</p></div></section>
  <section class="r"><div class="join card"><h2>Giriş</h2><form id="adminf" novalidate>
  ${DEMO ? `<label class="field">Şifre<input name="pw" type="password" autocomplete="current-password"></label>` : `<p class="mut" style="margin-top:8px">Yönetim paneline sadece ev sahibinin Google hesabıyla girilir.</p>`}
  <p class="small" id="aerr" role="alert" style="color:var(--bad);min-height:1.4em;margin-top:10px"></p>
  <button class="btn block" type="submit">${DEMO ? "Giriş yap" : "Google ile giriş yap"}</button></form>
  ${DEMO ? `<p class="demo" style="margin-top:14px">Demo modu şifresi: <b>${esc(CONFIG.demoAdminPassword)}</b></p>` : (!(CONFIG.adminEmail || CONFIG.adminEmailHash) ? `<p class="demo" style="margin-top:14px">config.js içinde yönetici e-postası tanımlı değil. README'deki adımları uygula.</p>` : "")}
  <p class="small mut" style="margin-top:14px"><a href="#/">Misafir girişine dön</a></p></div></section></div>`;
}
async function adminSubmit(e) {
  e.preventDefault(); const fd = new FormData(e.target), er = $("#aerr"), btn = e.target.querySelector("button");
  btn.disabled = true; er.textContent = "";
  try { const u = await api.adminLogin("admin@demo", String(fd.get("pw") || "")); if (!u) return; if (!u.isAdmin) { er.textContent = "Bu hesap yönetici değil."; await api.logout(); btn.disabled = false; return; } location.hash = "#/admin"; }
  catch (err) { er.textContent = errMsg(err); btn.disabled = false; }
}

/* ───────────── görünümler ───────────── */
const head = (t, d, right = "") => `<div class="vh"><div><h1>${t}</h1>${d ? `<p>${d}</p>` : ""}</div>${right}</div>`;
const stepBadge = id => { const s = STEPS.find(x => x.id === id); if (!s || !(S.cfg.required || []).includes(id)) return ""; return s.ok(S.me) ? `<span class="badge ok">${ic("check")} Adım tamam</span>` : `<span class="badge acc">Pasaport adımı</span>`; };
const VIEWS = {};

/* Ana sayfa */
VIEWS[""] = {
  t: "Ana sayfa",
  html() {
    const me = S.me, p = prog(me), nx = nextStep(me), f = showFilm(), beds = S.spots.length, ap = approved();
    const onl = S.members.filter(online);
    const items = programItems(); const now = Date.now(); const upcoming = items.find(i => i.ts > now) || items[items.length - 1];
    let cta;
    if (me.host) cta = `<a class="btn" href="#/admin">${ic("cog")} Yönetim paneli</a>`;
    else if (me.status === "approved") cta = `<span class="badge ok">${ic("check")} Rezervasyonun onaylandı</span>`;
    else if (me.status === "pending") cta = `<span class="badge warn">Onay bekliyor</span>`;
    else if (nx) cta = `<a class="btn" href="#/${nx.r}">Sıradaki adım: ${esc(nx.t)} ${ic("arrow")}</a>`;
    else cta = `<a class="btn" href="#/pasaport">Rezervasyonu gönder ${ic("arrow")}</a>`;
    const tf = S.cfg.taxiFare ? `${TL(pledged())} / ${TL(taxiTotal())}` : TL(pledged());
    return `<div class="hero"><div class="row"><div style="flex:1;min-width:240px"><p class="mut small" style="font-weight:700">${esc(CONFIG.brand)} · 25–26 Aralık</p><h1 style="margin-top:6px">Merhaba, ${esc(me.name.split(" ")[0])}.</h1>
      <p class="mut" style="margin-top:8px;max-width:52ch">${me.host ? "Rezervasyonları onaylayıp evi hazırlarken misafirlerin burada her şeyi birlikte seçiyor." : me.status === "approved" ? "Yerin ayrıldı. Program, sohbet ve oyunlar seni bekliyor." : `Rezervasyonunun tamamlanması için ${required().length} adımın hepsini bitirmen gerekiyor.`}</p>
      <div class="row" style="margin-top:18px">${cta}</div></div>
      <div class="bigring" style="--p:${p}"><div><span><b>${p}%</b><br><small>pasaport</small></span></div></div></div></div>
    <div class="stats" style="margin-top:16px">
      <div class="stat"><span>Yatak yerleri</span><b>${beds} / ${SPOTS.length}</b><small>${SPOTS.length - beds} boş yer</small></div>
      <div class="stat"><span>Onaylı misafir</span><b>${ap.length} / ${S.cfg.cap}</b><small>${guests().filter(m => m.status === "pending").length} onay bekliyor</small></div>
      <div class="stat"><span>Gecenin filmi</span><b style="font-size:18px">${f ? esc(f.t) : "Oy yok"}</b><small>${S.cfg.filmFinal ? "Kesinleşti" : f ? filmVotes(f.id) + " oy" : "Sinema bölümünde oy ver"}</small></div>
      <div class="stat"><span>Taksi fonu</span><b style="font-size:20px">${tf}</b><small>${S.cfg.transport === "taksi" ? "Taksi onaylandı" : "Varsayılan: toplu taşıma"}</small></div></div>
    <div class="cols" style="margin-top:16px"><div class="stack">
      <div class="card"><div class="ch"><h3>Check-in'e kalan</h3><a class="small mut" href="#/program">Program</a></div><div class="cd" id="cd">${cdHTML()}</div>
      ${upcoming ? `<div class="next" style="margin-top:16px"><time>${hm(upcoming.min)}</time><div><b>${esc(upcoming.t)}</b><p class="mut small">${esc(upcoming.d)}</p></div></div>` : ""}</div>
      <div class="card"><div class="ch"><h3>Canlı akış</h3><span class="badge">${S.feed.length} hareket</span></div>${feedList(14)}</div></div>
    <div class="stack"><div class="card"><div class="ch"><h3>Şu an çevrimiçi</h3><span class="badge ok">${onl.length}</span></div>${onl.length ? `<div class="list">${onl.slice(0, 10).map(m => `<div class="row">${av(m, "sm", true)}<span style="font-weight:600">${esc(m.name)}</span>${m.host ? `<span class="badge acc">Ev sahibi</span>` : ""}</div>`).join("")}</div>` : `<p class="mut small">Şu an kimse yok.</p>`}</div>
      <div class="card"><div class="ch"><h3>Eksik adımların</h3><a class="small mut" href="#/pasaport">Tümü</a></div>${me.host ? `<p class="mut small">Ev sahibi için adım yok.</p>` : required().filter(s => !s.ok(me)).length ? `<div class="list">${required().filter(s => !s.ok(me)).slice(0, 5).map(s => `<a class="li" href="#/${s.r}" style="text-decoration:none"><div class="grow"><b>${esc(s.t)}</b><small>${esc(s.d)}</small></div>${ic("arrow")}</a>`).join("")}</div>` : `<p class="mut small">Hepsi tamam.</p>`}</div>
      <div class="card"><h3>Lobide son mesaj</h3>${(() => { const c = [...S.chat].sort((a, b) => b.at - a.at)[0]; return c ? `<div class="row" style="margin-top:12px;align-items:flex-start">${av(c, "sm")}<div><b class="small">${esc(c.name)}</b><p style="font-size:14px">${esc(c.text)}</p><small class="dim">${ago(c.at)}</small></div></div>` : `<p class="mut small" style="margin-top:8px">Henüz mesaj yok.</p>`; })()}<a class="btn gh sm" style="margin-top:12px" href="#/lobi">Lobiye git</a></div></div></div>`;
  }
};
function feedList(n) {
  const l = [...S.feed].sort((a, b) => b.at - a.at).slice(0, n);
  if (!l.length) return `<p class="mut small">Henüz hareket yok.</p>`;
  return `<div class="feed">${l.map(f => `<div class="fi">${av(f, "sm")}<div><p><b>${esc(f.name)}</b> ${esc(f.text)}</p><small>${ago(f.at)}</small></div></div>`).join("")}</div>`;
}

/* Pasaport */
VIEWS.pasaport = {
  t: "Pasaport",
  html() {
    const me = S.me, req = required(), done = req.filter(s => s.ok(me)).length, all = done === req.length;
    const st = me.status, pend = st === "pending", ok = st === "approved";
    if (me.host) return head("Pasaport", "Ev sahibi olarak pasaporta gerek yok. Misafirlerin ilerlemesini Yönetim panelinden takip edebilirsin.") + `<a class="btn" href="#/admin">Yönetim paneli</a>`;
    return head("Pasaport", "Rezervasyonun, aşağıdaki adımların hepsi tamamlanınca gönderilebilir. Her adım ilgili bölümde bir şey yapmanı ister.", `<span class="badge ${ok ? "ok" : pend ? "warn" : "acc"}">${statusLabel(me)}</span>`) +
      `<div class="card"><div class="row" style="justify-content:space-between"><div><h3>${done} / ${req.length} adım tamam</h3><p class="mut small">${all ? "Hepsi tamam, gönderebilirsin." : `${req.length - done} adım kaldı.`}</p></div>
      ${ok ? `<span class="badge ok">${ic("check")} Onaylandı</span>` : pend ? `<span class="badge warn">Kaan'ın onayını bekliyor</span>` : `<button class="btn" data-act="submitRes"${all && S.cfg.resOpen !== false ? "" : " disabled"}>Rezervasyonu gönder</button>`}</div>
      <div class="meter" style="margin-top:14px"><i style="width:${req.length ? done / req.length * 100 : 100}%"></i></div>
      <div class="status"><div class="${st === "draft" ? "on" : "done"}">1 · Adımlar</div><div class="${pend ? "on" : ok ? "done" : ""}">2 · Gönderildi</div><div class="${ok ? "on" : ""}">3 · Onaylandı</div></div>
      ${S.cfg.resOpen === false && st === "draft" ? `<p class="small" style="color:var(--warn)">Rezervasyonlar şu an kapalı.</p>` : ""}</div>
      <div class="steps" style="margin-top:16px">${req.map((s, i) => { const d = s.ok(me); return `<a class="step${d ? " done" : ""}" href="#/${s.r}"><div class="row"><span class="num">${d ? ic("check") : i + 1}</span>${d ? `<span class="badge ok">Tamam</span>` : `<span class="badge acc">Yapılacak</span>`}</div><div><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></div></a>`; }).join("")}</div>
      ${STEPS.filter(s => !req.includes(s)).length ? `<h3 style="margin:24px 0 10px">İsteğe bağlı</h3><div class="steps">${STEPS.filter(s => !req.includes(s)).map(s => `<a class="step${s.ok(me) ? " done" : ""}" href="#/${s.r}"><h3>${esc(s.t)}</h3><p>${esc(s.d)}</p></a>`).join("")}</div>` : ""}`;
  }
};
ACT.submitRes = async b => {
  const me = S.me; if (required().some(s => !s.ok(me))) { toast("Önce tüm adımları tamamla."); return; }
  b.disabled = true;
  if (await patchMe({ status: "pending", submittedAt: Date.now() })) { toast("Rezervasyon talebin gönderildi."); feed("rezervasyon talebini gönderdi", "submit"); }
  else b.disabled = false;
};

/* Misafirler */
VIEWS.misafirler = {
  t: "Misafirler",
  html() {
    const list = [hostM(), ...approved()].filter(Boolean), sm = spotMap(), pend = guests().filter(m => m.status === "pending").length, draft = guests().filter(m => m.status === "draft").length;
    const spotOf = m => { const s = SPOTS.find(x => x.id === m.spot); return m.host ? "Kendi odası" : m.stay === "gunubirlik" ? "Günübirlik" : s ? s.name : "Yer seçmedi"; };
    return head("Misafirler", `Onaylanmış misafirler. ${pend ? `${pend} talep onay bekliyor. ` : ""}${draft ? `${draft} kişi pasaportunu dolduruyor.` : ""}`, `<span class="badge">${approved().length} / ${S.cfg.cap} onaylı</span>`) +
      `<div class="grid2">${list.map(m => `<div class="card"><div class="row">${av(m, "lg", true)}<div style="flex:1;min-width:0"><h3>${esc(m.name)}</h3><p class="mut small">${esc(m.cls || "")} · ${online(m) ? "çevrimiçi" : "son görülme " + ago(m.lastSeen)}</p></div>${m.host ? `<span class="badge acc">Ev sahibi</span>` : `<span class="badge ok">Onaylı</span>`}</div>
      <dl class="kv" style="margin-top:14px"><dt>Yatak</dt><dd>${esc(spotOf(m))}</dd><dt>Katılım</dt><dd>${m.from === "sonra" ? "Sonradan, " + esc(m.late) : "Okuldan birlikte"}</dd><dt>Film oyları</dt><dd>${esc((m.films || []).map(id => (allFilms().find(f => f.id === id) || {}).t).filter(Boolean).join(", ") || "—")}</dd><dt>Minibar</dt><dd>${esc([...(m.bring || []).map(b => (BRING.find(x => x.id === b) || {}).t), m.bringOther].filter(Boolean).join(", ") || "—")}</dd></dl></div>`).join("")}</div>
      ${approved().length ? "" : `<p class="empty" style="margin-top:12px">Henüz onaylanmış misafir yok.</p>`}`;
  }
};

/* Program */
function programItems() {
  const c = S.cfg, f = showFilm(), d = showDinner(), a = arrival();
  const L = [
    [0, so(), "Son zil", `Okul çıkışı; buluşma: ${c.meet}.`],
    [0, so() + 20, "Yola çıkış", c.transport === "taksi" ? `${taxis()} taksiyle grup halinde.` : "Toplu taşımayla grup halinde."],
    [0, a, "Varış ve check-in", "Ayakkabılar kapıda, çantalar yerine, yataklar belli."],
    [0, a + 30, "Serbest zaman", "Takılma, sohbet, balkon, mini oyunlar."],
    [0, 19 * 60 + 30, "Akşam yemeği", d ? `${d.t}${c.dinnerFinal ? "" : " (oylamada önde)"}.` : "Oylamada kazanan sipariş edilir."],
    [0, 21 * 60, "Film", f ? `${f.t}${c.filmFinal ? "" : " (oylamada önde)"}${f.dk ? `; bitiş yaklaşık ${hm(21 * 60 + f.dk)}` : ""}.` : "Sinema oylamasında kazanan film."],
    [0, 23 * 60 + 30, "Gece atıştırması", "Çay, çekirdek, sohbet; isteyene ikinci film."],
    [1, 90, "Sessiz saatler", "Işıklar kısılır, uyumak isteyene saygı."],
    [1, tmin(c.bathFrom) ?? 525, "Banyo sırası başlar", "Saatini Banyo sırası bölümünden al."],
    [1, 10 * 60 + 30, "Kahvaltı", "Menemen, simit, peynir, zeytin, çay."],
    [1, 11 * 60 + 30, "Toparlama", "Görev kurasındaki işler yapılır."],
    [1, 12 * 60, "Check-out", "Şarj aletleri prizlerde unutulmaz."]
  ];
  return L.map(([day, min, t, d]) => ({ day, min, t, d, ts: at(day, min) })).sort((x, y) => x.ts - y.ts);
}
VIEWS.program = {
  t: "Program",
  html() {
    const items = programItems(), now = Date.now(); let cur = -1; items.forEach((it, i) => { if (it.ts <= now) cur = i; });
    const li = (it, i) => `<li class="${i < cur ? "past" : i === cur ? "now" : ""}"><time>${hm(it.min)}</time><i></i><div><b>${esc(it.t)}</b><span>${esc(it.d)}</span></div></li>`;
    const d0 = items.map((it, i) => [it, i]).filter(([it]) => it.ts < at(1, 0)), d1 = items.map((it, i) => [it, i]).filter(([it]) => it.ts >= at(1, 0));
    return head("Program", "Saatler okul çıkışına, yol süresine ve oylamalara göre kendiliğinden güncellenir. Gece boyunca şu anki adım vurgulanır.") +
      `<div class="grid2"><div class="card"><p class="dayh">CUMA · 25 ARALIK</p><ol class="tl">${d0.map(([it, i]) => li(it, i)).join("")}</ol></div><div class="card"><p class="dayh">CUMARTESİ · 26 ARALIK</p><ol class="tl">${d1.map(([it, i]) => li(it, i)).join("")}</ol></div></div>`;
  }
};

/* Kat planı */
let planSel = null, planView = null;
VIEWS.plan = {
  t: "Kat planı",
  html() {
    const me = S.me, sm = spotMap(), off = new Set(S.cfg.spotsOff || []), mine = SPOTS.find(s => s.id === me.spot && sm.get(s.id) && sm.get(s.id).uid === uid());
    const day = me.stay === "gunubirlik";
    const sel = SPOTS.find(s => s.id === planSel) || mine;
    const host = hostM(); if (planView === null) planView = innerWidth < 760 ? "focus" : "full";
    return head("Kat planı", "Evin şematik planı. Turuncu kesikli kutular boş yatak yerleri; birine dokunarak kendine ayır. Yerini istediğin zaman değiştirebilirsin.", stepBadge("yer")) +
      `<div class="cols"><div class="floorw"><div class="chips" style="margin:0 0 10px" data-chg="pview">${chip("pv", "focus", "Yatak alanları", "radio", planView === "focus")}${chip("pv", "full", "Tüm ev", "radio", planView === "full")}</div>${floorSVG({ spots: new Map([...sm].map(([k, v]) => [k, { ...v, color: (byId(v.uid) || {}).color || v.color }])), me: uid(), off, host: host ? host.name : CONFIG.host, interactive: true, view: planView })}
      <div class="legend"><span><i style="border:2px dashed var(--acc)"></i>Boş</span><span><i style="background:var(--ok)"></i>Senin yerin</span><span><i style="background:var(--sf3)"></i>Dolu</span><span><i style="background:var(--bg2);border:1px solid var(--line2)"></i>Kapalı alan</span></div></div>
      <div class="stack"><div class="card"><h3>Senin yerin</h3>
        ${me.host ? `<p class="mut small" style="margin-top:6px">Ev sahibi kendi odasında yatıyor.</p>` : day ? `<p class="mut small" style="margin-top:6px">Günübirlik kalıyorsun; yatak yeri gerekmiyor.</p><button class="btn gh sm" style="margin-top:12px" data-act="stay" data-v="gece">Gece kalacağım</button>`
        : mine ? `<p style="margin-top:6px;font-weight:700">${esc(mine.name)}</p><p class="mut small">${esc(mine.note)}</p><div class="row" style="margin-top:12px"><button class="btn gh sm" data-act="release">Yeri bırak</button></div>`
        : `<p class="mut small" style="margin-top:6px">Henüz yer seçmedin. Plandan boş bir kutuya dokun.</p><button class="btn gh sm" style="margin-top:12px" data-act="stay" data-v="gunubirlik">Günübirlik kalacağım</button>`}</div>
      ${sel && !me.host ? `<div class="card"><h3>${esc(sel.name)}</h3><p class="mut small" style="margin-top:4px">${esc(sel.note)}</p>${(() => { const t = sm.get(sel.id); if (t) return `<div class="row" style="margin-top:12px">${av(byId(t.uid) || t, "sm")}<b>${esc(t.name)}</b>${t.uid === uid() ? `<span class="badge ok">Sen</span>` : ""}</div>`; if (off.has(sel.id)) return `<p class="small" style="color:var(--warn);margin-top:10px">Bu yer ev sahibi tarafından kapatıldı.</p>`; return day ? "" : `<button class="btn" style="margin-top:12px" data-act="claim" data-id="${sel.id}">Bu yeri ayır</button>`; })()}</div>` : ""}
      <div class="card"><h3>Yerler</h3><div class="list" style="margin-top:12px">${SPOTS.map(s => { const t = sm.get(s.id); return `<button class="li" style="text-align:left;cursor:pointer" data-act="pick" data-id="${s.id}"><span class="badge${t ? "" : " acc"}">${s.id}</span><div class="grow"><b>${esc(s.name)}</b><small>${t ? esc(t.name) : off.has(s.id) ? "Kapalı" : "Boş"}</small></div>${t ? av(byId(t.uid) || t, "sm") : ""}</button>`; }).join("")}</div></div></div></div>
      <h3 style="margin:26px 0 12px">Evin bölümleri</h3><div class="zones">${ZONES.map(z => `<div><b>${esc(z.t)}</b><p>${esc(z.d)}</p></div>`).join("")}</div>`;
  },
  mount(main) {
    const svg = $(".floor", main); if (!svg) return;
    const go = el => { const g = el.closest("[data-spot]"); if (!g) return; const id = g.dataset.spot; planSel = id; const t = spotMap().get(id); if (!t && !S.me.host && S.me.stay !== "gunubirlik" && !(S.cfg.spotsOff || []).includes(id)) claimSpot(id); else renderView(); };
    svg.addEventListener("click", e => go(e.target));
    svg.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(e.target); } });
  }
};
async function claimSpot(id) {
  if (S.me.host) return;
  try { await api.claim({ coll: "spots", id, prev: S.me.spot, payload: { uid: uid(), name: S.me.name, color: S.me.color, at: Date.now() }, field: "spot" }); planSel = id; toast("Yerin ayrıldı: " + SPOTS.find(s => s.id === id).name); feed(`yatak yeri seçti: ${SPOTS.find(s => s.id === id).name}`, "spot"); }
  catch (e) { toast(errMsg(e)); }
}
ACT.claim = b => claimSpot(b.dataset.id);
CHG.pview = el => { planView = el.value; renderView(); };
ACT.pick = b => { planSel = b.dataset.id; const t = spotMap().get(planSel); if (!t && !S.me.host && S.me.stay !== "gunubirlik" && !(S.cfg.spotsOff || []).includes(planSel)) claimSpot(planSel); else renderView(); };
ACT.release = async () => { if (!S.me.spot) return; try { await api.release({ coll: "spots", id: S.me.spot, uid: uid(), field: "spot" }); toast("Yer bırakıldı."); } catch (e) { toast(errMsg(e)); } };
ACT.stay = async b => {
  const v = b.dataset.v;
  if (v === "gunubirlik") { if (S.me.spot) await api.release({ coll: "spots", id: S.me.spot, uid: uid(), field: "spot" }).catch(() => {}); if (S.me.bath) await api.release({ coll: "bath", id: S.me.bath, uid: uid(), field: "bath" }).catch(() => {}); }
  await patchMe({ stay: v }); toast(v === "gece" ? "Gece kalıyorsun; şimdi yer seç." : "Günübirlik olarak işaretlendi.");
};

/* Ulaşım */
VIEWS.ulasim = {
  t: "Ulaşım",
  html() {
    const me = S.me, c = S.cfg, okul = riders(), sonra = approved().filter(m => m.from === "sonra"), tt = taxiTotal(), pl = pledged();
    const dec = c.transport === "taksi" ? `<span class="badge ok">${ic("taxi")} Karar: taksi</span>` : c.transport === "toplu" ? `<span class="badge ok">${ic("bus")} Karar: toplu taşıma</span>` : `<span class="badge warn">Karar bekleniyor · varsayılan toplu taşıma</span>`;
    const pref = { toplu: 0, taksi: 0, fark: 0 }; approved().filter(m => m.from === "okul").forEach(m => { pref[m.tr in pref ? m.tr : "fark"]++; });
    return head("Ulaşım", `Son zilden sonra okulun önünde toplanıp grup halinde yola çıkıyoruz. Varsayılan toplu taşıma; fon dolarsa ya da ${esc(CONFIG.host)} onaylarsa taksi.`, stepBadge("ulasim")) +
      `<div class="cols"><div class="stack"><form class="card" data-chg="tr" onsubmit="return false">
        <h3>Senin planın</h3>
        <div class="field">Nasıl katılıyorsun?<div class="chips">${chip("from", "okul", "Okuldan birlikte çıkıyorum", "radio", me.from === "okul")}${chip("from", "sonra", "Sonradan geleceğim", "radio", me.from === "sonra")}</div></div>
        ${me.from === "sonra" ? `<label class="field">Kaçta gelirsin?<input type="time" name="late" value="${esc(me.late || "")}"></label>` : ""}
        ${me.from === "okul" || !me.from ? `<div class="field">Ulaşım tercihin<div class="chips">${chip("tr", "toplu", "Toplu taşıma", "radio", me.tr === "toplu")}${chip("tr", "taksi", "Taksi", "radio", me.tr === "taksi")}${chip("tr", "fark", "Fark etmez", "radio", me.tr === "fark")}</div></div>
        <label class="field">Taksi fonuna katkın (₺)<span class="h">Taksiye geçilirse ödeyebileceğin tutar.</span><input type="number" name="pledge" min="0" max="2000" inputmode="numeric" value="${+me.pledge || ""}" placeholder="0"></label>` : ""}
      </form>
      <div class="card"><div class="ch"><h3>Taksi fonu</h3>${dec}</div><div class="row" style="justify-content:space-between;align-items:flex-end"><div><b style="font-size:30px;font-weight:800">${TL(pl)}</b>${tt ? `<span class="mut"> / ${TL(tt)}</span>` : ""}</div><span class="mut small">${okul.length} kişi · ${taxis()} taksi</span></div>
        <div class="meter ok" style="margin-top:12px"><i style="width:${tt ? clamp(pl / tt * 100, 0, 100) : 0}%"></i></div>
        <p class="mut small" style="margin-top:10px">${tt ? (pl >= tt ? "Fon doldu; karar Kaan'da." : `Hedefe ${TL(tt - pl)} kaldı. Eşit bölünürse kişi başı ${TL(Math.ceil(tt / okul.length))}.`) : "Tahmini taksi ücreti henüz girilmedi."}</p>
        <p class="mut small" style="margin-top:6px">Tercihler: ${pref.toplu} toplu taşıma · ${pref.taksi} taksi · ${pref.fark} fark etmez</p></div></div>
      <div class="stack"><div class="card"><h3>Yol planı</h3><p class="mut small" style="margin-top:4px">Kalkış: ${esc(S.cfg.meet || "Okul")}</p><ol class="tl" style="margin-top:16px">
        <li><time>${hm(so())}</time><i></i><div><b>Son zil</b><span>Dersten çıkış, çantalar toplanır.</span></div></li>
        <li><time>${hm(so() + 10)}</time><i></i><div><b>Buluşma</b><span>${esc(c.meet)}. Yoklama alınır.</span></div></li>
        <li><time>${hm(so() + 20)}</time><i></i><div><b>Hareket</b><span>${c.transport === "taksi" ? `${taxis()} taksiyle` : "Toplu taşımayla"}, grup halinde.</span></div></li>
        <li class="now"><time>${hm(arrival())}</time><i></i><div><b>Varış</b><span>Tahmini; ${c.transport === "taksi" ? `taksiyle yaklaşık ${+c.taxiTravel || 20} dk` : `toplu taşımayla yaklaşık ${+c.travel || 40} dk`}. Adres onaylı misafirlere özelden.</span></div></li></ol>
        ${c.routeNote ? `<div class="li" style="margin-top:4px">${ic("bus")}<div class="grow"><b>Güzergah</b><small>${esc(c.routeNote)}</small></div></div>` : ""}</div>
      <div class="card"><h3>Okuldan birlikte (${okul.length})</h3><div class="chips" style="margin-top:12px">${okul.map(m => `<span class="badge">${esc(m.name)}</span>`).join("")}</div>
        ${sonra.length ? `<h3 style="margin-top:18px">Sonradan gelecekler</h3><div class="list" style="margin-top:10px">${sonra.map(m => `<div class="li">${av(m, "sm")}<div class="grow"><b>${esc(m.name)}</b></div><span class="tab">${esc(m.late || "?")}</span></div>`).join("")}</div>` : ""}</div></div></div>`;
  }
};
CHG.tr = async (el) => {
  if (el.name === "from") { await patchMe({ from: el.value }); renderView(); }
  else if (el.name === "tr") await patchMe({ tr: el.value });
  else if (el.name === "late") await patchMe({ late: el.value });
  else if (el.name === "pledge") await patchMe({ pledge: clamp(Math.round(+el.value || 0), 0, 2000) });
};

/* Banyo sırası */
VIEWS.banyo = {
  t: "Banyo sırası",
  html() {
    const c = S.cfg, from = tmin(c.bathFrom) ?? 525, to = tmin(c.bathTo) ?? 630, step = clamp(+c.bathStep || 15, 5, 60), me = S.me;
    const slots = []; for (let t = from; t <= to; t += step) slots.push(hm(t).replace(":", ""));
    const map = new Map(S.bath.map(b => [b.id, b]));
    return head("Banyo sırası", "Misafirler için tek ortak banyo var. Sabah sıkışma olmasın diye herkes kendine bir saat alır; her saat bir kişiliktir.", stepBadge("banyo")) +
      (me.stay === "gunubirlik" ? `<p class="empty">Günübirlik kaldığın için banyo saati gerekmiyor.</p>` :
      `<div class="card"><div class="ch"><h3>Cumartesi sabahı · ${step} dakikalık aralar</h3>${me.bath ? `<span class="badge ok">Senin saatin: ${hm(tmin(me.bath.slice(0, 2) + ":" + me.bath.slice(2)) || 0)}</span>` : `<span class="badge acc">Saat seçmedin</span>`}</div>
      <div class="slots">${slots.map(s => { const b = map.get(s), mine = b && b.uid === uid(); return `<button class="slot ${mine ? "mine" : b ? "taken" : "free"}" data-act="bath" data-id="${s}"${b && !mine ? " disabled" : ""}><time>${s.slice(0, 2)}:${s.slice(2)}</time><span>${mine ? "Senin · bırakmak için dokun" : b ? esc(b.name) : "Boş"}</span></button>`; }).join("")}</div>
      <p class="mut small" style="margin-top:14px">Duş için yaklaşık 10 dakika; havlunu getirmeyi unutma.</p></div>`);
  }
};
ACT.bath = async b => {
  const id = b.dataset.id, cur = S.bath.find(x => x.id === id);
  try {
    if (cur && cur.uid === uid()) { await api.release({ coll: "bath", id, uid: uid(), field: "bath" }); toast("Banyo saati bırakıldı."); }
    else { await api.claim({ coll: "bath", id, prev: S.me.bath, payload: { uid: uid(), name: S.me.name, at: Date.now() }, field: "bath" }); toast(`Banyo saatin: ${id.slice(0, 2)}:${id.slice(2)}`); }
  } catch (e) { toast(errMsg(e)); }
};

/* Kurallar */
VIEWS.kurallar = {
  t: "Kurallar",
  html() {
    const me = S.me, p = S.priv || {};
    return head("Kurallar", "Kısa ve net. Rezervasyon göndermeden önce okuyup onaylaman gerekiyor.", stepBadge("kurallar")) +
      `<div class="cols"><div class="card"><ol class="list" style="list-style:none;padding:0;margin:0">${RULES.map((r, i) => `<li class="li"><span class="badge">${i + 1}</span><div class="grow"><b>${esc(r[0])}</b><small>${esc(r[1])}</small></div></li>`).join("")}</ol></div>
      <div class="stack"><form class="card" data-chg="rules" onsubmit="return false"><h3>Onay</h3>
        <label class="check"><input type="checkbox" name="rulesOk"${me.rulesOk ? " checked" : ""}><span>Kuralları okudum, uyacağım.</span></label>
        <label class="check"><input type="checkbox" name="parentsOk"${me.parentsOk ? " checked" : ""}><span>Ailem bu gece burada kalacağımı biliyor.</span></label></form>
      <form class="card" data-sub="priv"><div class="row">${ic("cat")}<h3>Kedi ve alerji</h3></div><p class="mut small" style="margin-top:6px">Evde kedi var. Bu bilgiler sadece ${esc(CONFIG.host)}'a görünür.</p>
        <label class="field">Kedi alerjin var mı?<select name="catAllergy"><option value="">Seç</option>${[["yok", "Yok"], ["hafif", "Hafif"], ["var", "Var"]].map(([v, t]) => `<option value="${v}"${p.catAllergy === v ? " selected" : ""}>${t}</option>`).join("")}</select></label>
        <label class="field">Başka alerji ya da yemediğin şey<input name="allergy" maxlength="120" value="${esc(p.allergy || "")}" placeholder="Örn. fıstık"></label>
        <label class="field">Kaan'a not<textarea name="note" maxlength="300" placeholder="Sadece ev sahibi görür">${esc(p.note || "")}</textarea></label>
        <button class="btn gh" style="margin-top:12px" type="submit">Kaydet</button></form></div></div>
      <div class="card" style="margin-top:16px"><h3>Sık sorulanlar</h3><div class="list" style="margin-top:12px">${FAQ.map(q => `<details class="li" style="display:block"><summary style="cursor:pointer;font-weight:700">${esc(q[0])}</summary><p class="mut small" style="margin-top:8px">${esc(q[1])}</p></details>`).join("")}</div></div>`;
  }
};
CHG.rules = async el => { await patchMe({ [el.name]: el.checked }); };
SUB.priv = async (f, fd) => { try { await api.set("private/" + uid(), { catAllergy: String(fd.get("catAllergy") || ""), allergy: String(fd.get("allergy") || "").slice(0, 120), note: String(fd.get("note") || "").slice(0, 300), at: Date.now() }, true); toast("Kaydedildi; sadece ev sahibi görür."); } catch (e) { toast(errMsg(e)); } };

/* Sinema */
let marSel = null, genre = "";
VIEWS.sinema = {
  t: "Sinema",
  html() {
    const me = S.me, films = allFilms(), mine = me.films || [], f = showFilm(), max = Math.max(1, ...films.map(x => filmVotes(x.id)));
    const ranked = films.map(x => [x, filmVotes(x.id)]).filter(([, v]) => v > 0).sort((a, b) => b[1] - a[1]);
    const genres = [...new Set(films.map(x => x.g))];
    if (marSel === null) marSel = f && f.dk ? [f.id] : [];
    return head("Sinema", "En fazla 3 film seç. Oylar canlı sayılır; kesin kararı ev sahibi verir. Listede yoksa kendi önerini ekle.", stepBadge("film")) +
      `<div class="card" style="margin-bottom:16px;background:linear-gradient(120deg,color-mix(in srgb,${f ? GENRE_COLORS[f.g] || "#334155" : "#334155"} 40%,var(--sf)),var(--sf))"><div class="row" style="justify-content:space-between"><div><span class="badge ${S.cfg.filmFinal ? "ok" : "acc"}">${S.cfg.filmFinal ? "Gösterimde" : f ? "Oylamada önde" : "Oylama sürüyor"}</span><h2 style="margin-top:10px">${f ? esc(f.t) : "Henüz oy yok"}</h2><p class="mut" style="margin-top:4px">${f ? [f.y, f.g, f.dk ? f.dk + " dk" : ""].filter(Boolean).join(" · ") : "İlk oyu sen ver."}</p></div><div style="text-align:right"><p class="mut small">Başlangıç</p><b style="font-size:30px">21:00</b>${f && f.dk ? `<p class="mut small">Bitiş ${hm(21 * 60 + f.dk)}</p>` : ""}</div></div></div>
      <div class="row" style="justify-content:space-between;margin-bottom:12px"><div class="chips" data-chg="genre">${chip("g", "", "Tümü", "radio", genre === "")}${genres.map(g => chip("g", g, g, "radio", genre === g)).join("")}</div><span class="badge${mine.length ? " ok" : ""}">${mine.length} / 3 seçildi</span></div>
      <div class="films" data-chg="films">${films.filter(x => !genre || x.g === genre).map(x => { const v = filmVotes(x.id); return `<label class="film"><input type="checkbox" name="films" value="${esc(x.id)}"${mine.includes(x.id) ? " checked" : ""}><span class="sel">${ic("check")}</span>${f && f.id === x.id ? `<span class="badge top1">${S.cfg.filmFinal ? "Gösterimde" : "Önde"}</span>` : ""}<div class="pc" style="--fc:${GENRE_COLORS[x.g] || "#334155"}"><b>${esc(x.t)}</b><small>${[x.y, x.g, x.dk ? x.dk + " dk" : ""].filter(Boolean).map(esc).join(" · ")}</small></div><div class="fb"><p>${esc(x.w)}</p><div class="vr"><div class="meter"><i style="width:${v / max * 100}%"></i></div>${v} oy</div></div></label>`; }).join("")}</div>
      <div class="cols" style="margin-top:16px"><div class="card"><h3>Maraton planlayıcı</h3><p class="mut small" style="margin-top:4px">Film seç, başlangıcı ayarla; aralarda 10 dakika mola.</p>
        <div class="chips" style="margin-top:12px" data-chg="mar">${films.filter(x => x.dk).map(x => chip("m", x.id, x.t, "checkbox", marSel.includes(x.id))).join("")}</div>
        <label class="field" style="max-width:200px">Başlangıç<input type="time" id="mst" value="21:00" data-chg="mar"></label><div id="msc" style="margin-top:12px"></div></div>
      <div class="stack"><div class="card"><h3>Sıralama</h3>${ranked.length ? ranked.slice(0, 8).map(([x, v], i) => `<div class="rank"><span class="n">${i + 1}</span><div class="grow"><b>${esc(x.t)}</b><small>${esc(x.g)}</small></div><b>${v}</b></div>`).join("") : `<p class="mut small" style="margin-top:8px">Henüz oy yok.</p>`}</div>
        <form class="card" data-sub="film"><h3>Film öner</h3><div class="row" style="margin-top:10px;flex-wrap:nowrap"><input class="in" name="title" maxlength="60" placeholder="Film adı" required><button class="btn" type="submit" aria-label="Ekle">${ic("plus")}</button></div>
        ${S.films.filter(x => x.uid === uid()).map(x => `<div class="li" style="margin-top:8px"><div class="grow"><b>${esc(x.title)}</b><small>Senin önerin</small></div><button class="btn gh sm" type="button" data-act="delFilm" data-id="${esc(x.id)}" aria-label="Sil">${ic("trash")}</button></div>`).join("")}</form></div></div>`;
  },
  mount() { marCalc(); }
};
function marCalc() {
  const o = $("#msc"); if (!o) return; const list = (marSel || []).map(id => allFilms().find(f => f.id === id)).filter(f => f && f.dk);
  const st = tmin(($("#mst") || {}).value) ?? 1260; if (!list.length) { o.innerHTML = `<p class="mut small">Film seçilmedi.</p>`; return; }
  let t = st; o.innerHTML = `<div class="list">${list.map((f, i) => { const s = t; t += f.dk; const r = `<div class="li"><div class="grow"><b>${esc(f.t)}</b></div><span class="tab mut">${hm(s)} – ${hm(t)}</span></div>`; if (i < list.length - 1) t += 10; return r; }).join("")}<div class="li" style="background:var(--accs);border-color:transparent"><div class="grow"><b>Maraton biter</b></div><b class="tab">${hm(t)} · ${Math.floor((t - st) / 60)} sa ${(t - st) % 60} dk</b></div></div>`;
}
CHG.films = async (el) => {
  const prev = S.me.films || [];
  const next = el.checked ? [...new Set([...prev, el.value])] : prev.filter(id => id !== el.value);
  if (next.length > 3) { el.checked = false; toast("En fazla 3 film seçebilirsin."); return; }
  if (await patchMe({ films: next }) && el.checked && !prev.length) feed("film oylamasına katıldı", "film");
};
CHG.genre = el => { genre = el.value; renderView(); };
CHG.mar = el => { if (el.name === "m") { marSel = $$("input[name=m]:checked").map(i => i.value); } marCalc(); };
SUB.film = async (f, fd) => { const t = String(fd.get("title") || "").trim().slice(0, 60); if (!t) return; try { await api.add("films", { title: t, uid: uid(), name: S.me.name, at: Date.now() }); f.reset(); toast("Önerin eklendi."); feed(`film önerdi: ${t}`, "film"); } catch (e) { toast(errMsg(e)); } };
ACT.delFilm = async b => { try { await api.del("films/" + b.dataset.id); } catch (e) { toast(errMsg(e)); } };

/* Yemek */
VIEWS.yemek = {
  t: "Yemek",
  html() {
    const me = S.me, d = showDinner(), all = S.members, max = Math.max(1, ...DINNER.map(x => all.filter(m => m.dinner === x.id).length));
    const cnt = (k, v) => all.filter(m => m[k] === v).length;
    const notes = all.filter(m => m.dinnerNote);
    return head("Yemek", "Akşam yemeği 19:30'da oylamada kazanan sipariş edilir. Cumartesi kahvaltısı evde hazırlanır.", stepBadge("yemek")) +
      `<div class="cols"><form class="card" data-chg="food" onsubmit="return false"><h3>Akşam yemeği</h3><div class="chips" style="margin-top:12px">${DINNER.map(x => chip("dinner", x.id, x.t, "radio", me.dinner === x.id)).join("")}</div>
        <label class="field">Sipariş notu<span class="h">Örn. karışık pizza, acısız dürüm</span><input name="dinnerNote" maxlength="60" value="${esc(me.dinnerNote || "")}"></label>
        ${me.stay === "gunubirlik" ? "" : `<h3 style="margin-top:22px">Kahvaltı</h3><div class="chips" style="margin-top:12px">${BREAKFAST.map(x => chip("breakfast", x.id, x.t, "radio", me.breakfast === x.id)).join("")}</div>
        <div class="field">İçecek<div class="chips">${DRINK.map(x => chip("drink", x.id, x.t, "radio", me.drink === x.id)).join("")}</div></div>`}</form>
      <div class="stack"><div class="card"><div class="ch"><h3>Akşam oylaması</h3>${S.cfg.dinnerFinal ? `<span class="badge ok">Karar: ${esc(d.t)}</span>` : d ? `<span class="badge acc">Önde: ${esc(d.t)}</span>` : ""}</div>
        <div class="bars">${DINNER.map(x => { const v = all.filter(m => m.dinner === x.id).length; return `<div class="bar${d && d.id === x.id ? " win" : ""}"><span>${esc(x.t)}</span><div class="meter"><i style="width:${v / max * 100}%"></i></div><b>${v}</b></div>`; }).join("")}</div></div>
      <div class="card"><h3>Sipariş özeti</h3><dl class="kv" style="margin-top:12px">${BREAKFAST.filter(x => x.id !== "yok").map(x => `<dt>${esc(x.t)}</dt><dd>${cnt("breakfast", x.id)} kişi</dd>`).join("")}${DRINK.map(x => `<dt>${esc(x.t)}</dt><dd>${cnt("drink", x.id)} kişi</dd>`).join("")}</dl>
        ${notes.length ? `<h3 style="margin-top:16px">Notlar</h3><div class="list" style="margin-top:8px">${notes.map(m => `<div class="li">${av(m, "sm")}<div class="grow"><b>${esc(m.name)}</b><small>${esc(m.dinnerNote)}</small></div></div>`).join("")}</div>` : ""}</div></div></div>`;
  }
};
CHG.food = async el => { if (el.type === "radio") { await patchMe({ [el.name]: el.value }); } else await patchMe({ [el.name]: String(el.value).slice(0, 60) }); };

/* Minibar */
VIEWS.minibar = {
  t: "Minibar",
  html() {
    const me = S.me, mine = me.bring || [], all = S.members;
    return head("Minibar", "Herkes küçük bir şey getirince kimse bir şey almak zorunda kalmaz. Kimsenin üstlenmediği şeyler vurgulu görünür.", stepBadge("minibar")) +
      `<div class="cols"><div class="films" style="grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr))">${BRING.map(b => { const who = all.filter(m => (m.bring || []).includes(b.id)); return `<label class="card" style="cursor:pointer;display:grid;gap:8px;${who.length ? "" : "border-color:var(--acc)"}" data-chg="bring"><div class="row" style="justify-content:space-between"><b>${esc(b.t)}</b><input type="checkbox" name="bring" value="${b.id}"${mine.includes(b.id) ? " checked" : ""} style="width:20px;height:20px;accent-color:var(--acc)"></div><div class="avs">${who.map(m => av(m, "sm")).join("")}</div><small class="mut">${who.length ? esc(who.map(m => m.name).join(", ")) : "Henüz kimse almadı"}</small></label>`; }).join("")}</div>
      <form class="card" data-chg="bring" onsubmit="return false"><h3>Başka bir şey</h3><label class="field">Listede yoksa yaz<input name="bringOther" maxlength="60" value="${esc(me.bringOther || "")}" placeholder="Örn. mısır patlatma makinesi"></label>
        ${all.filter(m => m.bringOther).length ? `<div class="list" style="margin-top:14px">${all.filter(m => m.bringOther).map(m => `<div class="li">${av(m, "sm")}<div class="grow"><b>${esc(m.bringOther)}</b><small>${esc(m.name)}</small></div></div>`).join("")}</div>` : ""}</form></div>`;
  }
};
CHG.bring = async el => { if (el.name === "bring") { if (await patchMe({ bring: el.checked ? ops.union(el.value) : ops.remove(el.value) }) && el.checked) feed(`minibara katkı: ${(BRING.find(b => b.id === el.value) || {}).t}`, "bring"); } else if (el.name === "bringOther") await patchMe({ bringOther: String(el.value).slice(0, 60) }); };

/* Müzik */
VIEWS.muzik = {
  t: "Müzik",
  html() {
    const list = [...S.songs].sort((a, b) => (a.played - b.played) || ((b.votes || []).length - (a.votes || []).length) || a.at - b.at);
    return head("Müzik kuyruğu", "Gece çalacak şarkıları birlikte seçin. En çok oy alan üstte; ev sahibi çalınanları işaretler.", stepBadge("muzik")) +
      `<div class="cols"><div class="card"><div class="ch"><h3>Kuyruk</h3><span class="badge">${list.filter(s => !s.played).length} şarkı</span></div>${list.length ? `<div class="list">${list.map((s, i) => { const v = s.votes || [], mine = v.includes(uid()); return `<div class="li" style="${s.played ? "opacity:.5" : ""}"><span class="badge">${s.played ? "Çalındı" : i + 1}</span><div class="grow"><b>${esc(s.title)}</b><small>${esc(s.artist || "")} · ${esc(s.name)} önerdi</small></div>
        <button class="btn ${mine ? "" : "gh"} sm" data-act="vote" data-c="songs" data-id="${esc(s.id)}" aria-pressed="${mine}">${ic("up")} ${v.length}</button>${isAdmin() ? `<button class="btn gh sm" data-act="played" data-id="${esc(s.id)}">${s.played ? "Geri al" : "Çalındı"}</button>` : ""}${s.uid === uid() || isAdmin() ? `<button class="btn gh sm" data-act="delSong" data-id="${esc(s.id)}" aria-label="Sil">${ic("trash")}</button>` : ""}</div>`; }).join("")}</div>` : `<p class="empty">Kuyruk boş. İlk şarkıyı sen ekle.</p>`}</div>
      <form class="card" data-sub="song"><h3>Şarkı öner</h3><label class="field">Şarkı<input name="title" maxlength="80" required></label><label class="field">Sanatçı<input name="artist" maxlength="60"></label><button class="btn" style="margin-top:14px" type="submit">${ic("plus")} Kuyruğa ekle</button></form></div>`;
  }
};
SUB.song = async (f, fd) => { const t = String(fd.get("title") || "").trim().slice(0, 80); if (!t) return; try { await api.add("songs", { title: t, artist: String(fd.get("artist") || "").trim().slice(0, 60), uid: uid(), name: S.me.name, votes: [uid()], played: false, at: Date.now() }); f.reset(); await flag("muzik"); toast("Şarkı kuyruğa eklendi."); feed(`kuyruğa şarkı ekledi: ${t}`, "song"); } catch (e) { toast(errMsg(e)); } };
ACT.vote = async b => { const c = b.dataset.c, id = b.dataset.id, doc = S[c].find(x => x.id === id); if (!doc) return; const on = (doc.votes || []).includes(uid()); try { await api.patch(`${c}/${id}`, { votes: on ? ops.remove(uid()) : ops.union(uid()) }); if (c === "songs") await flag("muzik"); } catch (e) { toast(errMsg(e)); } };
ACT.played = async b => { const s = S.songs.find(x => x.id === b.dataset.id); if (s) await api.patch("songs/" + s.id, { played: !s.played }).catch(e => toast(errMsg(e))); };
ACT.delSong = async b => { await api.del("songs/" + b.dataset.id).catch(e => toast(errMsg(e))); };

/* Oyunlar */
let gameSel = "refleks", gameStop = null;
VIEWS.oyunlar = {
  t: "Oyunlar",
  html() {
    return head("Oyunlar", "Üç kısa oyun, her biri için ayrı liderlik tablosu. Sadece en iyi skorun kaydedilir.", stepBadge("oyun")) +
      `<div class="games">${GAMES.map(g => `<button class="card gtab${g.id === gameSel ? " on" : ""}" data-act="game" data-id="${g.id}"><div class="row" style="justify-content:space-between"><h3>${esc(g.t)}</h3><span class="badge">${myBest(g)}</span></div><p class="mut small" style="margin-top:6px">${esc(g.d)}</p></button>`).join("")}</div>
      <div class="cols" style="margin-top:16px"><div class="card"><h3 id="gt">${esc(GAMES.find(g => g.id === gameSel).t)}</h3><div id="garea" style="margin-top:14px"></div></div><div class="card"><h3>Liderlik tablosu</h3><div id="lb" style="margin-top:8px"></div></div></div>
      <div class="card" style="margin-top:16px"><h3>Genel sıralama</h3><p class="mut small" style="margin-top:4px">Her oyunda 1.'ye 3, 2.'ye 2, 3.'ye 1 puan.</p><div id="lbo" style="margin-top:8px"></div></div>`;
  },
  mount(main) { startGame(); lbRender(); return () => { if (gameStop) gameStop(); gameStop = null; }; },
  live() { lbRender(); $$(".gtab").forEach(b => { const g = GAMES.find(x => x.id === b.dataset.id); const s = b.querySelector(".badge"); if (s) s.textContent = myBest(g); }); }
};
const myBest = g => { const s = S.scores.find(x => x.id === uid() + "_" + g.id); return s ? fmtScore(g, s.score) : "Skor yok"; };
function startGame() { if (gameStop) gameStop(); const g = GAMES.find(x => x.id === gameSel), el = $("#garea"); if (!el) return; gameStop = g.mount(el, v => saveScore(g, v)); }
function ranking(g) { return S.scores.filter(s => s.game === g.id).sort((a, b) => g.better === "low" ? a.score - b.score : b.score - a.score); }
function lbRender() {
  const g = GAMES.find(x => x.id === gameSel), el = $("#lb"); if (el) { const r = ranking(g); el.innerHTML = r.length ? r.slice(0, 10).map((s, i) => `<div class="rank"><span class="n">${i + 1}</span>${av(byId(s.uid) || s, "sm")}<div class="grow"><b>${esc(s.name)}</b><small>${ago(s.at)}</small></div><b class="tab">${fmtScore(g, s.score)}</b></div>`).join("") : `<p class="mut small">Henüz skor yok.</p>`; }
  const o = $("#lbo"); if (o) { const pts = new Map(); GAMES.forEach(g2 => ranking(g2).slice(0, 3).forEach((s, i) => { const k = s.uid; pts.set(k, (pts.get(k) || 0) + (3 - i)); })); const L = [...pts].sort((a, b) => b[1] - a[1]); o.innerHTML = L.length ? L.slice(0, 8).map(([u, p], i) => { const m = byId(u) || { name: "?" }; return `<div class="rank"><span class="n">${i + 1}</span>${av(m, "sm")}<div class="grow"><b>${esc(m.name)}</b></div><b>${p} puan</b></div>`; }).join("") : `<p class="mut small">Henüz puan yok.</p>`; }
}
async function saveScore(g, v) {
  const id = uid() + "_" + g.id, cur = S.scores.find(s => s.id === id);
  const better = !cur || (g.better === "low" ? v < cur.score : v > cur.score);
  try {
    if (better) { await api.set("scores/" + id, { uid: uid(), name: S.me.name, color: S.me.color, game: g.id, score: v, at: Date.now() }); toast(cur ? `Yeni rekorun: ${fmtScore(g, v)}` : `Skorun kaydedildi: ${fmtScore(g, v)}`); const r = ranking(g); if (!r.length || (g.better === "low" ? v < r[0].score : v > r[0].score)) feed(`${g.t} oyununda liderliği aldı: ${fmtScore(g, v)}`, "game"); }
    else toast(`Skor: ${fmtScore(g, v)} · en iyin ${fmtScore(g, cur.score)}`);
    await flag("oyun");
  } catch (e) { toast(errMsg(e)); }
}
ACT.game = b => { gameSel = b.dataset.id; $$(".gtab").forEach(x => x.classList.toggle("on", x.dataset.id === gameSel)); $("#gt").textContent = GAMES.find(g => g.id === gameSel).t; startGame(); lbRender(); };

/* Lobi */
VIEWS.lobi = {
  t: "Lobi",
  html() {
    const onl = S.members.filter(online);
    return head("Lobi", "Herkesin ortak sohbeti. Mesajlar anında herkese düşer.", stepBadge("lobi")) +
      `<div class="cols"><div class="chat"><div class="msgs" id="msgs"></div><form class="compose" data-sub="chat"><input class="in" name="text" maxlength="300" placeholder="Mesaj yaz…" autocomplete="off" aria-label="Mesaj"><button class="btn" type="submit" aria-label="Gönder">${ic("send")}</button></form></div>
      <div class="stack"><div class="card"><div class="ch"><h3>Çevrimiçi</h3><span class="badge ok" id="onc">${onl.length}</span></div><div class="list" id="onl"></div></div>
      <div class="card"><h3>Lobi kuralları</h3><p class="mut small" style="margin-top:6px">Kimseyi hedef alan mesaj yok. Ev sahibi uygunsuz mesajları silebilir.</p></div></div></div>`;
  },
  mount() { msgsRender(true); },
  live() { msgsRender(false); store.set("ok-lobi-seen", Date.now()); }
};
function msgsRender(first) {
  const box = $("#msgs"); if (!box) return;
  const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 120;
  const L = [...S.chat].sort((a, b) => a.at - b.at).slice(-200);
  box.innerHTML = L.length ? L.map(c => `<div class="msg${c.uid === uid() ? " me" : ""}">${c.uid === uid() ? "" : av(byId(c.uid) || c, "sm")}<div class="bub"><small>${c.uid === uid() ? "Sen" : esc(c.name)} · ${new Date(c.at).toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" })}</small><p>${esc(c.text)}</p></div>${c.uid === uid() || isAdmin() ? `<button class="del" data-act="delMsg" data-id="${esc(c.id)}" aria-label="Mesajı sil">${ic("x")}</button>` : ""}</div>`).join("") : `<p class="empty">Henüz mesaj yok. İlk mesajı sen yaz.</p>`;
  if (first || nearBottom) box.scrollTop = box.scrollHeight;
  const onl = S.members.filter(online), o = $("#onl"), oc = $("#onc"); if (oc) oc.textContent = onl.length;
  if (o) o.innerHTML = onl.length ? onl.map(m => `<div class="row">${av(m, "sm", true)}<span style="font-weight:600">${esc(m.name)}</span></div>`).join("") : `<p class="mut small">Kimse yok.</p>`;
}
let lastSend = 0;
SUB.chat = async (f, fd) => {
  const t = String(fd.get("text") || "").trim().slice(0, 300); if (!t) return;
  if (Date.now() - lastSend < 1200) { toast("Biraz yavaş."); return; } lastSend = Date.now();
  f.reset(); f.querySelector("input").focus();
  try { await api.add("chat", { uid: uid(), name: S.me.name, color: S.me.color, text: t, at: Date.now() }); await flag("lobi"); } catch (e) { toast(errMsg(e)); }
};
ACT.delMsg = async b => { await api.del("chat/" + b.dataset.id).catch(e => toast(errMsg(e))); };

/* Anketler ve fikirler */
VIEWS.anketler = {
  t: "Anketler",
  html() {
    const polls = [...S.polls].sort((a, b) => b.at - a.at), ideas = [...S.ideas].sort((a, b) => (b.votes || []).length - (a.votes || []).length || b.at - a.at);
    return head("Anketler ve fikirler", "Ev sahibinin açtığı anketlere oy ver; gece ne yapılacağına dair fikir ekle ve beğen.") +
      `<div class="cols"><div class="stack">${polls.length ? polls.map(p => { const mine = (S.me.pv || {})[p.id] || []; const tot = S.members.filter(m => ((m.pv || {})[p.id] || []).length).length; return `<div class="card"><div class="ch"><h3>${esc(p.q)}</h3>${p.closed ? `<span class="badge">Kapandı</span>` : `<span class="badge acc">${tot} oy</span>`}</div><div class="bars">${(p.options || []).map((o, i) => { const v = S.members.filter(m => ((m.pv || {})[p.id] || []).includes(i)).length; return `<button class="li" style="cursor:${p.closed ? "default" : "pointer"};display:grid;gap:8px;text-align:left${mine.includes(i) ? ";border-color:var(--acc)" : ""}" data-act="pvote" data-id="${esc(p.id)}" data-i="${i}"${p.closed ? " disabled" : ""}><div class="row" style="justify-content:space-between"><b>${esc(o)}</b><span class="mut small">${v}</span></div><div class="meter"><i style="width:${tot ? v / tot * 100 : 0}%"></i></div></button>`; }).join("")}</div></div>`; }).join("") : `<div class="card"><h3>Anket yok</h3><p class="mut small" style="margin-top:6px">Ev sahibi anket açtığında burada görünür.</p></div>`}</div>
      <div class="stack"><form class="card" data-sub="idea"><h3>Gece ne yapalım?</h3><div class="row" style="margin-top:10px;flex-wrap:nowrap"><input class="in" name="text" maxlength="140" placeholder="Fikrini yaz" required><button class="btn" type="submit" aria-label="Ekle">${ic("plus")}</button></div></form>
      <div class="card">${ideas.length ? `<div class="list">${ideas.map(x => { const v = x.votes || [], on = v.includes(uid()); return `<div class="li"><div class="grow"><b>${esc(x.text)}</b><small>${esc(x.name)} · ${ago(x.at)}</small></div><button class="btn ${on ? "" : "gh"} sm" data-act="vote" data-c="ideas" data-id="${esc(x.id)}">${ic("up")} ${v.length}</button>${x.uid === uid() || isAdmin() ? `<button class="btn gh sm" data-act="delIdea" data-id="${esc(x.id)}" aria-label="Sil">${ic("trash")}</button>` : ""}</div>`; }).join("")}</div>` : `<p class="mut small">Henüz fikir yok.</p>`}</div></div></div>`;
  }
};
ACT.pvote = async b => { const p = S.polls.find(x => x.id === b.dataset.id); if (!p || p.closed) return; const i = +b.dataset.i, cur = (S.me.pv || {})[p.id] || []; const next = p.multi ? (cur.includes(i) ? cur.filter(x => x !== i) : [...cur, i]) : (cur.includes(i) ? [] : [i]); await patchMe({ ["pv." + p.id]: next }); };
SUB.idea = async (f, fd) => { const t = String(fd.get("text") || "").trim().slice(0, 140); if (!t) return; try { await api.add("ideas", { text: t, uid: uid(), name: S.me.name, votes: [uid()], at: Date.now() }); f.reset(); feed(`fikir ekledi: ${t}`, "idea"); } catch (e) { toast(errMsg(e)); } };
ACT.delIdea = async b => { await api.del("ideas/" + b.dataset.id).catch(e => toast(errMsg(e))); };

/* Masraf defteri */
VIEWS.masraf = {
  t: "Masraf defteri",
  html() {
    const ppl = [hostM(), ...approved()].filter(Boolean), ex = [...S.expenses].sort((a, b) => b.at - a.at), bal = balances(ppl), tr = settle(bal), total = ex.reduce((s, e) => s + e.amount, 0);
    return head("Masraf defteri", "Kim ne ödediyse buraya yazar; site herkesin payını ve en az transferle kim kime ne ödeyeceğini hesaplar.", `<span class="badge">Toplam ${TL(total)}</span>`) +
      `<div class="cols"><div class="stack"><form class="card" data-sub="exp"><h3>Harcama ekle</h3><div class="grid2"><label class="field">Ne için?<input name="desc" maxlength="60" required placeholder="Örn. pizza"></label><label class="field">Tutar (₺)<input name="amount" type="number" min="1" max="99999" inputmode="decimal" required></label></div>
        <label class="field">Kim ödedi?<select name="payer">${ppl.map(m => `<option value="${esc(m.id)}"${m.id === uid() ? " selected" : ""}>${esc(m.name)}</option>`).join("")}</select></label>
        <div class="field">Kimler arasında bölünecek?<div class="chips">${ppl.map(m => chip("among", m.id, m.name, "checkbox", true)).join("")}</div></div>
        <button class="btn" style="margin-top:14px" type="submit">${ic("plus")} Ekle</button></form>
      <div class="card"><h3>Harcamalar</h3>${ex.length ? `<table class="ledger" style="margin-top:8px"><thead><tr><th>Açıklama</th><th>Ödeyen</th><th class="r">Tutar</th><th></th></tr></thead><tbody>${ex.map(e => `<tr><td>${esc(e.desc)}<br><small class="mut">${(e.among || []).length} kişiye</small></td><td>${esc((byId(e.payer) || {}).name || e.payerName)}</td><td class="r">${TL(e.amount)}</td><td class="r">${e.uid === uid() || isAdmin() ? `<button class="btn gh sm" data-act="delExp" data-id="${esc(e.id)}" aria-label="Sil">${ic("trash")}</button>` : ""}</td></tr>`).join("")}</tbody></table>` : `<p class="empty" style="margin-top:10px">Henüz harcama yok.</p>`}</div></div>
      <div class="stack"><div class="card"><h3>Kim kime ödeyecek</h3>${tr.length ? `<div class="list" style="margin-top:12px">${tr.map(t => `<div class="transfer">${av(byId(t.from) || {}, "sm")}<span>${esc((byId(t.from) || {}).name || "?")}</span>${ic("arrow")}<span>${esc((byId(t.to) || {}).name || "?")}</span><b>${TL(t.amt)}</b></div>`).join("")}</div>` : `<p class="mut small" style="margin-top:8px">Herkes eşit; transfer yok.</p>`}</div>
      <div class="card"><h3>Bakiye</h3><table class="ledger" style="margin-top:8px"><tbody>${ppl.map(m => { const b = bal.get(m.id) || 0; return `<tr><td>${esc(m.name)}</td><td class="r ${b > 0.5 ? "pos" : b < -0.5 ? "neg" : ""}">${b > 0.5 ? "+" : ""}${TL(b)}</td></tr>`; }).join("")}</tbody></table></div></div></div>`;
  }
};
function balances(ppl) { const b = new Map(ppl.map(m => [m.id, 0])); S.expenses.forEach(e => { const am = (e.among || []).filter(id => b.has(id)); if (!am.length || !b.has(e.payer)) return; b.set(e.payer, b.get(e.payer) + e.amount); const sh = e.amount / am.length; am.forEach(id => b.set(id, b.get(id) - sh)); }); return b; }
function settle(bal) { const cr = [], db = []; bal.forEach((v, k) => { if (v > 0.5) cr.push([k, v]); else if (v < -0.5) db.push([k, -v]); }); cr.sort((a, b) => b[1] - a[1]); db.sort((a, b) => b[1] - a[1]); const out = []; let i = 0, j = 0; while (i < db.length && j < cr.length) { const a = Math.min(db[i][1], cr[j][1]); out.push({ from: db[i][0], to: cr[j][0], amt: a }); db[i][1] -= a; cr[j][1] -= a; if (db[i][1] < 0.5) i++; if (cr[j][1] < 0.5) j++; } return out; }
SUB.exp = async (f, fd) => { const amount = Math.round(+fd.get("amount") * 100) / 100, among = fd.getAll("among"), payer = String(fd.get("payer")), desc = String(fd.get("desc") || "").trim().slice(0, 60); if (!desc || !(amount > 0) || !among.length) { toast("Açıklama, tutar ve en az bir kişi gerekli."); return; } try { await api.add("expenses", { desc, amount, payer, payerName: (byId(payer) || {}).name || "", among, uid: uid(), at: Date.now() }); f.reset(); toast("Harcama eklendi."); feed(`masraf ekledi: ${desc} ${TL(amount)}`, "exp"); } catch (e) { toast(errMsg(e)); } };
ACT.delExp = async b => { await api.del("expenses/" + b.dataset.id).catch(e => toast(errMsg(e))); };

/* Görevler ve bavul */
VIEWS.gorevler = {
  t: "Görevler ve bavul",
  html() {
    const tasks = [...S.tasks].sort((a, b) => a.at - b.at), pk = store.get("ok-pack", []);
    return head("Görevler ve bavul", "Sabah toparlanırken herkes bir görev üstlenir. Bavul listesi sadece senin cihazında tutulur.") +
      `<div class="cols"><div class="card"><div class="ch"><h3>Görevler</h3><span class="badge">${tasks.filter(t => t.done).length} / ${tasks.length} bitti</span></div>${tasks.length ? `<div class="list">${tasks.map(t => { const own = t.uid === uid(); return `<div class="li"${t.done ? ' style="opacity:.6"' : ""}><div class="grow"><b style="${t.done ? "text-decoration:line-through" : ""}">${esc(t.title)}</b><small>${t.uid ? esc(t.name) : "Sahipsiz"}</small></div>${!t.uid ? `<button class="btn sm" data-act="task" data-id="${esc(t.id)}" data-op="take">Üstlen</button>` : own ? `<button class="btn ${t.done ? "gh" : "ok"} sm" data-act="task" data-id="${esc(t.id)}" data-op="done">${t.done ? "Geri al" : "Bitti"}</button><button class="btn gh sm" data-act="task" data-id="${esc(t.id)}" data-op="drop">Bırak</button>` : av(byId(t.uid) || t, "sm")}</div>`; }).join("")}</div>` : `<p class="empty">Görev listesi henüz açılmadı.</p>`}</div>
      <div class="card"><h3>Bavul listesi</h3><div class="list" style="margin-top:12px" data-chg="pack">${PACK.map((p, i) => `<label class="check" style="margin:0"><input type="checkbox" data-i="${i}"${pk.includes(i) ? " checked" : ""}><span>${esc(p)}</span></label>`).join("")}</div></div></div>`;
  }
};
ACT.task = async b => { const t = S.tasks.find(x => x.id === b.dataset.id); if (!t) return; const op = b.dataset.op; const d = op === "take" ? { uid: uid(), name: S.me.name } : op === "drop" ? { uid: "", name: "", done: false } : { done: !t.done }; try { await api.patch("tasks/" + t.id, d); if (op === "take") feed(`görev üstlendi: ${t.title}`, "task"); } catch (e) { toast(errMsg(e)); } };
CHG.pack = () => store.set("ok-pack", $$("[data-chg=pack] input:checked").map(i => +i.dataset.i));

/* Profil */
VIEWS.profil = {
  t: "Profil",
  html() {
    const me = S.me;
    return head("Profil", "Adın ve rengin her yerde böyle görünür.", stepBadge("profil")) +
      `<div class="cols"><form class="card" data-sub="profile"><div class="row">${av(me, "lg")}<div><h3>${esc(me.name)}</h3><p class="mut small">${esc(statusLabel(me))}</p></div></div>
        <div class="grid2"><label class="field">Ad soyad<input name="name" maxlength="32" value="${esc(me.name)}" required></label><label class="field">Sınıf / şube<input name="cls" maxlength="10" value="${esc(me.cls || "")}" required></label></div>
        <div class="field">Renk<div class="chips">${COLORS.map(c => `<label class="chip"><input type="radio" name="color" value="${c}"${me.color === c ? " checked" : ""}><span style="padding:8px"><i style="display:block;width:22px;height:22px;border-radius:50%;background:${c}"></i></span></label>`).join("")}</div></div>
        <button class="btn" style="margin-top:16px" type="submit">Kaydet</button></form>
      <div class="stack"><div class="card"><h3>Görünüm</h3><button class="btn gh" style="margin-top:12px" data-act="theme">${ic(document.documentElement.dataset.theme === "light" ? "moon" : "sun")} ${document.documentElement.dataset.theme === "light" ? "Koyu tema" : "Açık tema"}</button></div>
      <div class="card"><h3>Oturum</h3><p class="mut small" style="margin-top:6px">${me.host ? "Yönetici hesabıyla giriş yaptın." : "Kaydın bu cihazda tutuluyor. Tarayıcı verilerini silersen ya da başka cihazdan girersen yeni kayıt açman gerekir."}</p>${me.host ? `<button class="btn gh" style="margin-top:12px" data-act="logout">${ic("logout")} Çıkış yap</button>` : ""}</div></div></div>`;
  }
};
SUB.profile = async (f, fd) => { const name = String(fd.get("name") || "").trim().slice(0, 32), cls = String(fd.get("cls") || "").trim().slice(0, 10), color = String(fd.get("color") || S.me.color); if (!name) { toast("Ad boş olamaz."); return; } if (await patchMe({ name, cls, color: COLORS.includes(color) ? color : S.me.color })) toast("Profil kaydedildi."); };
ACT.logout = async () => { await api.logout(); location.hash = "#/"; };

/* ───────────── Yönetim ───────────── */
let atab = "onay", privCache = new Map();
VIEWS.admin = {
  t: "Yönetim",
  html() {
    const tabs = [["onay", "Rezervasyonlar"], ["ayar", "Ayarlar"], ["davet", "Davet kodları"], ["anket", "Anketler"], ["gorev", "Görevler"], ["mod", "Moderasyon"], ["veri", "Veri"]];
    const pend = guests().filter(m => m.status === "pending").length;
    return head("Yönetim", "Sadece sen görüyorsun. Onay, ret, ayarlar ve içerik yönetimi.", DEMO ? `<span class="badge warn">Demo modu</span>` : "") +
      `<div class="atabs">${tabs.map(([k, t]) => `<button type="button" class="${atab === k ? "on" : ""}" data-act="atab" data-k="${k}">${t}${k === "onay" && pend ? ` (${pend})` : ""}</button>`).join("")}</div>` + (ADM[atab] || ADM.onay)();
  },
  mount() { loadPriv(); }
};
ACT.atab = b => { atab = b.dataset.k; renderView(); };
const privAt = new Map();
async function loadPriv() {
  if (atab !== "onay") return; let changed = false;
  for (const m of guests()) {
    if (privAt.has(m.id) && Date.now() - privAt.get(m.id) < 60000) continue;
    privAt.set(m.id, Date.now());
    let p = {}; try { p = (await api.get("private/" + m.id)) || {}; } catch (e) {}
    const before = JSON.stringify(privCache.get(m.id) || {}); privCache.set(m.id, p); if (JSON.stringify(p) !== before) changed = true;
  }
  if (changed && atab === "onay" && routeOf() === "admin" && !typing()) { const y = scrollY; $("#main").innerHTML = (S.cfg.notice ? `<div class="notice">${ic("bolt")}<span>${esc(S.cfg.notice)}</span></div>` : "") + VIEWS.admin.html(); scrollTo(0, y); }
}
const ADM = {};
ADM.onay = () => {
  const order = { pending: 0, draft: 1, approved: 2 };
  const list = guests().sort((a, b) => (order[a.status] ?? 3) - (order[b.status] ?? 3) || (a.createdAt || 0) - (b.createdAt || 0));
  const card = m => {
    const p = privCache.get(m.id) || {}, sp = SPOTS.find(s => s.id === m.spot);
    return `<div class="guest"><div class="row"><div class="row">${av(m, "", true)}<div><b>${esc(m.name)}</b> <span class="mut small">${esc(m.cls || "")}</span><br><small class="mut">Kod ${esc(m.code)} · ${ago(m.createdAt)} kaydoldu · %${prog(m)}</small></div></div><span class="badge ${m.status === "approved" ? "ok" : m.status === "pending" ? "warn" : ""}">${statusLabel(m)}</span></div>
      <div class="mini">${required().map(s => `<span class="${s.ok(m) ? "ok" : ""}">${esc(s.t)}</span>`).join("")}</div>
      <dl class="kv"><dt>Yatak</dt><dd>${m.stay === "gunubirlik" ? "Günübirlik" : sp ? esc(sp.name) : "—"}</dd><dt>Katılım</dt><dd>${m.from === "sonra" ? "Sonradan " + esc(m.late) : m.from === "okul" ? "Okuldan" : "—"}</dd><dt>Aile haberdar</dt><dd>${m.parentsOk ? "Evet" : "Hayır"}</dd>${p.catAllergy ? `<dt>Kedi alerjisi</dt><dd>${esc(p.catAllergy)}</dd>` : ""}${p.allergy ? `<dt>Alerji</dt><dd>${esc(p.allergy)}</dd>` : ""}${p.note ? `<dt>Not</dt><dd>${esc(p.note)}</dd>` : ""}</dl>
      <div class="row">${m.status !== "approved" ? `<button class="btn ok sm" data-act="approve" data-id="${esc(m.id)}">Onayla</button>` : `<button class="btn gh sm" data-act="unapprove" data-id="${esc(m.id)}">Onayı geri al</button>`}<button class="btn bad sm" data-act="reject" data-id="${esc(m.id)}">Reddet ve sil</button><button class="btn gh sm" data-act="ban" data-id="${esc(m.id)}">Engelle</button></div></div>`;
  };
  return list.length ? `<div class="grid2">${list.map(card).join("")}</div>` : `<p class="empty">Henüz kayıt yok. Davet kodu oluşturup arkadaşlarına gönder.</p>`;
};
const confirmTwice = (b, t) => { if (b.dataset.sure === "1") return true; b.dataset.sure = "1"; const o = b.innerHTML; b.textContent = t; setTimeout(() => { if (b.isConnected) { b.dataset.sure = ""; b.innerHTML = o; } }, 3500); return false; };
async function removeMember(id, ban) {
  const m = byId(id); if (!m) return;
  const tasks = [];
  if (m.spot) tasks.push(api.del("spots/" + m.spot).catch(() => {}));
  if (m.bath) tasks.push(api.del("bath/" + m.bath).catch(() => {}));
  tasks.push(api.del("private/" + id).catch(() => {}));
  await Promise.all(tasks);
  if (ban) await api.set("banned/" + id, { name: m.name, at: Date.now() });
  await api.del("members/" + id);
}
ACT.approve = async b => { const m = byId(b.dataset.id); if (!m) return; if (approved().length >= S.cfg.cap && !confirmTwice(b, "Kontenjan dolu, yine de?")) return; try { await api.patch("members/" + m.id, { status: "approved", approvedAt: Date.now() }); toast(`${m.name} onaylandı.`); feed(`${m.name} adlı misafirin rezervasyonunu onayladı`, "approve"); } catch (e) { toast(errMsg(e)); } };
ACT.unapprove = async b => { const m = byId(b.dataset.id); if (m) await api.patch("members/" + m.id, { status: "pending" }).catch(e => toast(errMsg(e))); };
ACT.reject = async b => { if (!confirmTwice(b, "Emin misin? Sil")) return; try { await removeMember(b.dataset.id, false); toast("Rezervasyon silindi."); } catch (e) { toast(errMsg(e)); } };
ACT.ban = async b => { if (!confirmTwice(b, "Emin misin? Engelle")) return; try { await removeMember(b.dataset.id, true); toast("Kişi engellendi ve silindi."); } catch (e) { toast(errMsg(e)); } };

ADM.ayar = () => {
  const c = S.cfg, off = new Set(c.spotsOff || []);
  const sel = (n, opts, v) => `<select name="${n}">${opts.map(([k, t]) => `<option value="${esc(k)}"${String(v) === String(k) ? " selected" : ""}>${esc(t)}</option>`).join("")}</select>`;
  return `<form class="card" data-sub="cfg"><h3>Genel</h3><div class="sg">
    <label class="field">Son zil saati<input type="time" name="schoolOut" value="${esc(c.schoolOut)}"></label>
    <label class="field">Buluşma noktası<input name="meet" maxlength="60" value="${esc(c.meet)}"></label>
    <label class="field">Toplu taşımayla yol (dk)<input type="number" name="travel" min="5" max="240" value="${+c.travel}"></label>
    <label class="field">Taksiyle yol (dk)<input type="number" name="taxiTravel" min="5" max="240" value="${+c.taxiTravel || 20}"></label>
    <label class="field">Misafir kontenjanı<input type="number" name="cap" min="1" max="20" value="${+c.cap}"></label>
    <label class="field">Taksi başı ücret (₺)<input type="number" name="taxiFare" min="0" max="20000" value="${+c.taxiFare}"></label>
    <label class="field">Ulaşım kararı${sel("transport", [["karar", "Karar bekleniyor"], ["toplu", "Toplu taşıma"], ["taksi", "Taksi"]], c.transport)}</label>
    <label class="field">Film kararı${sel("filmFinal", [["", "Oylamaya bırak"], ...allFilms().map(f => [f.id, f.t])], c.filmFinal)}</label>
    <label class="field">Akşam yemeği kararı${sel("dinnerFinal", [["", "Oylamaya bırak"], ...DINNER.map(d => [d.id, d.t])], c.dinnerFinal)}</label>
    <label class="field">Banyo sırası başlangıç<input type="time" name="bathFrom" value="${esc(c.bathFrom)}"></label>
    <label class="field">Banyo sırası bitiş<input type="time" name="bathTo" value="${esc(c.bathTo)}"></label>
    <label class="field">Rezervasyonlar${sel("resOpen", [["1", "Açık"], ["0", "Kapalı"]], c.resOpen === false ? "0" : "1")}</label></div>
    <label class="field">Güzergah notu<span class="h">Sadece davetli misafirler görür (Ulaşım sayfası)</span><input name="routeNote" maxlength="200" value="${esc(c.routeNote || "")}"></label>
    <label class="field">Duyuru bandı<input name="notice" maxlength="140" value="${esc(c.notice)}" placeholder="Herkesin en üstte göreceği kısa duyuru"></label>
    <h3 style="margin-top:22px">Zorunlu pasaport adımları</h3><div class="chips" style="margin-top:10px">${STEPS.map(s => chip("required", s.id, s.t, "checkbox", (c.required || []).includes(s.id))).join("")}</div>
    <h3 style="margin-top:22px">Kapalı yatak yerleri</h3><div class="chips" style="margin-top:10px">${SPOTS.map(s => chip("spotsOff", s.id, `${s.id} · ${s.name}`, "checkbox", off.has(s.id))).join("")}</div>
    <button class="btn" style="margin-top:20px" type="submit">Ayarları kaydet</button></form>`;
};
SUB.cfg = async (f, fd) => {
  const g = k => String(fd.get(k) || "");
  const tr = ["karar", "toplu", "taksi"].includes(g("transport")) ? g("transport") : "karar";
  const c = { schoolOut: tmin(g("schoolOut")) != null ? g("schoolOut") : DEFAULT_CFG.schoolOut, meet: g("meet").slice(0, 60) || DEFAULT_CFG.meet, travel: clamp(+g("travel") || 40, 5, 240), taxiTravel: clamp(+g("taxiTravel") || 20, 5, 240), routeNote: g("routeNote").slice(0, 200), cap: clamp(+g("cap") || 6, 1, 20), taxiFare: clamp(+g("taxiFare") || 0, 0, 20000), transport: tr, filmFinal: g("filmFinal"), dinnerFinal: g("dinnerFinal"), bathFrom: tmin(g("bathFrom")) != null ? g("bathFrom") : DEFAULT_CFG.bathFrom, bathTo: tmin(g("bathTo")) != null ? g("bathTo") : DEFAULT_CFG.bathTo, bathStep: S.cfg.bathStep || 15, resOpen: g("resOpen") !== "0", notice: g("notice").slice(0, 140), required: fd.getAll("required"), spotsOff: fd.getAll("spotsOff") };
  try { await api.set("config/main", c, true); toast("Ayarlar kaydedildi."); if (c.notice && c.notice !== S.cfg.notice) feed(`duyuru yaptı: ${c.notice}`, "notice"); } catch (e) { toast(errMsg(e)); }
};

ADM.davet = () => `<div class="cols"><form class="card" data-sub="invite"><h3>Yeni davet kodu</h3><p class="mut small" style="margin-top:6px">Kodu WhatsApp grubuna at. Kodu bilen herkes kayıt açabilir ama sen onaylamadan rezervasyon kesinleşmez. Bir kodu silersen o kodla yeni kayıt açılamaz.</p>
  <div class="row" style="margin-top:12px;flex-wrap:nowrap"><input class="in" name="code" maxlength="24" placeholder="Örn. KAAN-2512" style="text-transform:uppercase"><button class="btn" type="submit">Oluştur</button></div><button class="btn gh sm" type="button" style="margin-top:10px" data-act="genInvite">Rastgele kod üret</button></form>
  <div class="card"><h3>Aktif kodlar</h3>${S.invites.length ? `<div class="list" style="margin-top:12px">${S.invites.map(i => `<div class="li"><div class="grow"><b class="tab">${esc(i.id)}</b><small>${guests().filter(m => m.code === i.id).length} kayıt · ${ago(i.at)}</small></div><button class="btn gh sm" data-act="copyInvite" data-id="${esc(i.id)}">Kopyala</button><button class="btn gh sm" data-act="delInvite" data-id="${esc(i.id)}" aria-label="Sil">${ic("trash")}</button></div>`).join("")}</div>` : `<p class="empty" style="margin-top:10px">Aktif kod yok.</p>`}</div></div>`;
SUB.invite = async (f, fd) => { const code = String(fd.get("code") || "").trim().toUpperCase().replace(/\s+/g, ""); if (!/^[A-Z0-9-]{3,24}$/.test(code)) { toast("Kod 3-24 karakter; harf, rakam ve tire."); return; } try { await api.set("invites/" + code, { at: Date.now() }); f.reset(); toast("Kod oluşturuldu: " + code); } catch (e) { toast(errMsg(e)); } };
ACT.genInvite = async () => { const c = "KAAN-" + Array.from({ length: 4 }, () => "ABCDEFGHJKMNPQRSTUVWXYZ23456789"[Math.floor(Math.random() * 31)]).join(""); try { await api.set("invites/" + c, { at: Date.now() }); toast("Kod oluşturuldu: " + c); } catch (e) { toast(errMsg(e)); } };
ACT.delInvite = async b => { if (!confirmTwice(b, "Sil?")) return; await api.del("invites/" + b.dataset.id).catch(e => toast(errMsg(e))); };
ACT.copyInvite = async b => { const t = `${CONFIG.brand} davetin: ${location.origin}${location.pathname}\nDavet kodu: ${b.dataset.id}`; try { await navigator.clipboard.writeText(t); toast("Davet mesajı kopyalandı."); } catch (e) { toast("Kopyalanamadı; kodu elle yaz."); } };

ADM.anket = () => `<div class="cols"><form class="card" data-sub="poll"><h3>Yeni anket</h3><label class="field">Soru<input name="q" maxlength="100" required></label><label class="field">Seçenekler<span class="h">Her satıra bir seçenek</span><textarea name="opts" required></textarea></label><label class="check"><input type="checkbox" name="multi"><span>Birden fazla seçim yapılabilsin</span></label><button class="btn" style="margin-top:14px" type="submit">Anketi aç</button></form>
  <div class="card"><h3>Anketler</h3>${S.polls.length ? `<div class="list" style="margin-top:12px">${S.polls.map(p => `<div class="li"><div class="grow"><b>${esc(p.q)}</b><small>${(p.options || []).length} seçenek · ${S.members.filter(m => ((m.pv || {})[p.id] || []).length).length} oy</small></div><button class="btn gh sm" data-act="pollClose" data-id="${esc(p.id)}">${p.closed ? "Aç" : "Kapat"}</button><button class="btn gh sm" data-act="pollDel" data-id="${esc(p.id)}" aria-label="Sil">${ic("trash")}</button></div>`).join("")}</div>` : `<p class="empty" style="margin-top:10px">Anket yok.</p>`}</div></div>`;
SUB.poll = async (f, fd) => { const q = String(fd.get("q") || "").trim().slice(0, 100), options = String(fd.get("opts") || "").split("\n").map(s => s.trim()).filter(Boolean).slice(0, 8); if (!q || options.length < 2) { toast("Soru ve en az 2 seçenek gerekli."); return; } try { await api.add("polls", { q, options, multi: fd.get("multi") === "on", closed: false, at: Date.now() }); f.reset(); toast("Anket açıldı."); feed(`yeni anket açtı: ${q}`, "poll"); } catch (e) { toast(errMsg(e)); } };
ACT.pollClose = async b => { const p = S.polls.find(x => x.id === b.dataset.id); if (p) await api.patch("polls/" + p.id, { closed: !p.closed }).catch(e => toast(errMsg(e))); };
ACT.pollDel = async b => { if (!confirmTwice(b, "Sil?")) return; await api.del("polls/" + b.dataset.id).catch(e => toast(errMsg(e))); };

ADM.gorev = () => `<div class="cols"><form class="card" data-sub="task"><h3>Görev ekle</h3><div class="row" style="margin-top:12px;flex-wrap:nowrap"><input class="in" name="title" maxlength="60" required placeholder="Örn. Bulaşık"><button class="btn" type="submit">${ic("plus")}</button></div>${S.tasks.length ? "" : `<button class="btn gh sm" type="button" style="margin-top:12px" data-act="seedTasks">Varsayılan görevleri ekle</button>`}<button class="btn gh sm" type="button" style="margin-top:12px" data-act="drawTasks">Sahipsiz görevleri kurayla dağıt</button></form>
  <div class="card"><h3>Görevler</h3>${S.tasks.length ? `<div class="list" style="margin-top:12px">${[...S.tasks].sort((a, b) => a.at - b.at).map(t => `<div class="li"><div class="grow"><b>${esc(t.title)}</b><small>${t.uid ? esc(t.name) : "Sahipsiz"}${t.done ? " · bitti" : ""}</small></div><button class="btn gh sm" data-act="taskDel" data-id="${esc(t.id)}" aria-label="Sil">${ic("trash")}</button></div>`).join("")}</div>` : `<p class="empty" style="margin-top:10px">Görev yok.</p>`}</div></div>`;
SUB.task = async (f, fd) => { const t = String(fd.get("title") || "").trim().slice(0, 60); if (!t) return; await api.add("tasks", { title: t, uid: "", name: "", done: false, at: Date.now() }).catch(e => toast(errMsg(e))); f.reset(); };
ACT.seedTasks = async () => { let i = 0; for (const t of DEFAULT_TASKS) await api.add("tasks", { title: t, uid: "", name: "", done: false, at: Date.now() + i++ }); toast("Varsayılan görevler eklendi."); };
ACT.drawTasks = async () => { const pool = [hostM(), ...approved()].filter(Boolean); const free = S.tasks.filter(t => !t.uid); if (!pool.length || !free.length) { toast("Dağıtılacak görev ya da kişi yok."); return; } const sh = [...pool].sort(() => Math.random() - .5); for (let i = 0; i < free.length; i++) { const m = sh[i % sh.length]; await api.patch("tasks/" + free[i].id, { uid: m.id, name: m.name }); } toast("Görevler kurayla dağıtıldı."); feed("görevleri kurayla dağıttı", "task"); };
ACT.taskDel = async b => { await api.del("tasks/" + b.dataset.id).catch(e => toast(errMsg(e))); };

ADM.mod = () => { const L = [...S.chat].sort((a, b) => b.at - a.at).slice(0, 40); return `<div class="cols"><div class="card"><h3>Son mesajlar</h3>${L.length ? `<div class="list" style="margin-top:12px">${L.map(c => `<div class="li">${av(c, "sm")}<div class="grow"><b>${esc(c.name)}</b><small>${esc(c.text)}</small></div><button class="btn gh sm" data-act="delMsg" data-id="${esc(c.id)}" aria-label="Sil">${ic("trash")}</button></div>`).join("")}</div>` : `<p class="empty" style="margin-top:10px">Mesaj yok.</p>`}</div>
  <div class="card"><h3>Öneriler</h3><div class="list" style="margin-top:12px">${[...S.films.map(f => ["films", f.id, f.title, f.name]), ...S.ideas.map(f => ["ideas", f.id, f.text, f.name])].map(([c, id, t, n]) => `<div class="li"><div class="grow"><b>${esc(t)}</b><small>${c === "films" ? "Film" : "Fikir"} · ${esc(n)}</small></div><button class="btn gh sm" data-act="modDel" data-c="${c}" data-id="${esc(id)}" aria-label="Sil">${ic("trash")}</button></div>`).join("") || `<p class="mut small">Öneri yok.</p>`}</div></div></div>`; };
ACT.modDel = async b => { await api.del(`${b.dataset.c}/${b.dataset.id}`).catch(e => toast(errMsg(e))); };

ADM.veri = () => `<div class="cols"><div class="card"><h3>Dışa aktar</h3><p class="mut small" style="margin-top:6px">Tüm misafir ve tercih verisini JSON olarak kopyala.</p><button class="btn gh" style="margin-top:12px" data-act="export">Kopyala</button></div>
  <div class="card"><h3>Sıfırla</h3><p class="mut small" style="margin-top:6px">Yatak yerlerini ya da banyo saatlerini boşalt.</p><div class="row" style="margin-top:12px"><button class="btn gh sm" data-act="resetSpots">Yatakları boşalt</button><button class="btn gh sm" data-act="resetBath">Banyo saatlerini boşalt</button></div>
  ${DEMO ? `<h3 style="margin-top:20px">Demo</h3><p class="mut small" style="margin-top:6px">Görünümü denemek için örnek misafirler ekle ya da demo verisini tamamen sil.</p><div class="row" style="margin-top:12px"><button class="btn gh sm" data-act="demoSeed">Örnek misafirler ekle</button><button class="btn bad sm" data-act="demoReset">Demo verisini sil</button></div>` : ""}</div></div>`;
ACT.export = async () => { const d = { at: new Date().toISOString(), cfg: S.cfg, members: S.members, spots: S.spots, bath: S.bath, expenses: S.expenses, tasks: S.tasks, songs: S.songs, polls: S.polls }; try { await navigator.clipboard.writeText(JSON.stringify(d, null, 2)); toast("Veri panoya kopyalandı."); } catch (e) { toast("Kopyalanamadı."); } };
ACT.resetSpots = async b => { if (!confirmTwice(b, "Emin misin?")) return; for (const s of S.spots) { await api.del("spots/" + s.id).catch(() => {}); if (byId(s.uid)) await api.patch("members/" + s.uid, { spot: "" }).catch(() => {}); } toast("Yatak yerleri boşaltıldı."); };
ACT.resetBath = async b => { if (!confirmTwice(b, "Emin misin?")) return; for (const s of S.bath) { await api.del("bath/" + s.id).catch(() => {}); if (byId(s.uid)) await api.patch("members/" + s.uid, { bath: "" }).catch(() => {}); } toast("Banyo saatleri boşaltıldı."); };
ACT.demoReset = async b => { if (!confirmTwice(b, "Emin misin?")) return; api.resetDemo && api.resetDemo(); await api.logout(); location.hash = "#/"; };
ACT.demoSeed = async () => {
  const names = [["Emre Yılmaz", "11-B"], ["Ahmet Emre", "11-B"], ["Deniz Kaya", "11-A"], ["Mert Demir", "11-C"]];
  const spots = ["K1", "Y1", "Y2", ""]; const t0 = Date.now();
  for (let i = 0; i < names.length; i++) {
    const id = "demo" + i, m = { ...blankMember(names[i][0], names[i][1], CONFIG.demoInvite), color: COLORS[(i + 1) % COLORS.length], status: i < 2 ? "approved" : i === 2 ? "pending" : "draft", from: i === 3 ? "sonra" : "okul", late: i === 3 ? "19:30" : "", tr: ["taksi", "fark", "toplu", "fark"][i], pledge: [150, 100, 0, 0][i], films: [["gora", "interstellar"], ["gora", "knivesout"], ["hababam"], []][i], dinner: ["pizza", "pizza", "doner", ""][i], breakfast: i < 3 ? "menemen" : "", drink: "cay", bring: [["cips"], ["icecek", "oyun"], ["tatli"], []][i], flags: i < 3 ? { muzik: true, oyun: true, lobi: true } : {}, rulesOk: i < 3, parentsOk: i < 3, lastSeen: t0 - i * 60000, spot: spots[i] };
    await api.set("members/" + id, m);
    if (spots[i]) await api.set("spots/" + spots[i], { uid: id, name: m.name, color: m.color, at: t0 });
    if (i < 3) await api.set("scores/" + id + "_refleks", { uid: id, name: m.name, color: m.color, game: "refleks", score: 240 + i * 35, at: t0 });
  }
  await api.add("chat", { uid: "demo0", name: "Emre Yılmaz", color: COLORS[1], text: "Pizza mı döner mi, karar verelim.", at: t0 - 50000 });
  await api.add("songs", { title: "Bir şarkı önerisi", artist: "Sanatçı", uid: "demo1", name: "Ahmet Emre", votes: ["demo1", "demo0"], played: false, at: t0 });
  toast("Örnek misafirler eklendi.");
};
