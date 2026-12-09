// Otel Kaan · basılı pasaport ve oda anahtarı kartı
// A4 yatay, çift taraflı (kısa kenardan çevir). Her misafir için 2 sayfa:
//   1. sayfa (dış): sol yarı arka kapak, sağ yarı ön kapak
//   2. sayfa (iç):  sol yarı kimlik sayfası, sağ yarı vize ve damgalar
// Ortadan katlanıp sırtından zımbalanınca A5 bir kitapçık olur.
// En sonda oda anahtarı kartları (kredi kartı boyutu) kesilmek üzere basılır.
import { qrSVG } from "./qr.js";

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const up = s => String(s || "").toLocaleUpperCase("tr");
const dmy = iso => { const [y, m, d] = String(iso).split("-"); return `${d}.${m}.${y}`; };
const dmyT = t => { const d = new Date(t); return `${String(d.getDate()).padStart(2, "0")}.${String(d.getMonth() + 1).padStart(2, "0")}.${d.getFullYear()}`; };
const yymmdd = iso => String(iso).slice(2).replace(/-/g, "");

// Kimliğe bağlı, her basışta aynı kalan pasaport numarası.
export function passNo(id) {
  let h = 2166136261;
  for (const c of String(id)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return "K" + String((h >>> 0) % 10000000).padStart(7, "0");
}
export function splitName(n) {
  const p = String(n || "").trim().split(/\s+/).filter(Boolean);
  return p.length < 2 ? { sur: p[0] || "", given: "" } : { sur: p[p.length - 1], given: p.slice(0, -1).join(" ") };
}
const latin = s => up(s).replace(/Ç/g, "C").replace(/Ğ/g, "G").replace(/İ/g, "I").replace(/Ö/g, "O").replace(/Ş/g, "S").replace(/Ü/g, "U")
  .normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Z0-9 ]/g, " ").trim().replace(/\s+/g, "<");
const check = s => { const w = [7, 3, 1]; let t = 0; [...s].forEach((c, i) => { const v = c === "<" ? 0 : /\d/.test(c) ? +c : c.charCodeAt(0) - 55; t += v * w[i % 3]; }); return String(t % 10); };

// Pasaportların altındaki makinece okunur satırlar (gerçek biçimde, kontrol haneleriyle).
export function mrz(m, cfg) {
  const { sur, given } = splitName(m.name);
  const l1 = ("P<OKN" + latin(sur) + "<<" + latin(given)).padEnd(44, "<").slice(0, 44);
  const no = passNo(m.id).padEnd(9, "<").slice(0, 9), a = yymmdd(cfg.checkIn), b = yymmdd(cfg.checkOut);
  const pers = latin(m.cls || "").padEnd(14, "<").slice(0, 14);
  const p1 = no + check(no), p2 = a + check(a), p3 = b + check(b), p4 = pers + check(pers);
  const l2 = p1 + "OKN" + p2 + "X" + p3 + p4;
  return [l1, l2 + check(p1 + p2 + p3 + p4)];
}

/* ───────── süslemeler ───────── */
function guilloche(w, h, color) {
  let d = "";
  for (let k = 0; k < 16; k++) {
    const base = 8 + k * (h - 16) / 15, A = 3 + (k % 4), f = 0.045 + (k % 3) * 0.012, ph = k * 0.9;
    d += `M0 ${(base + A * Math.sin(ph)).toFixed(2)}`;
    for (let x = 2; x <= w; x += 2) d += `L${x} ${(base + A * Math.sin(x * f + ph)).toFixed(2)}`;
  }
  let r = "";
  for (let k = 0; k < 9; k++) r += `<ellipse cx="${w / 2}" cy="${h * 0.45}" rx="${18 + k * 6}" ry="${12 + k * 4.5}" fill="none"/>`;
  return `<svg class="g" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="${color}" stroke-width=".18"><path d="${d}"/>${r}</g></svg>`;
}
const crest = c => `<svg class="crest" viewBox="0 0 120 120" aria-hidden="true"><defs><path id="ok-arc" d="M19 60a41 41 0 1 1 82 0"/><path id="ok-arc2" d="M24 66a36 36 0 0 0 72 0"/></defs>
  <circle cx="60" cy="60" r="57" fill="none" stroke="${c}" stroke-width="1.4"/><circle cx="60" cy="60" r="51" fill="none" stroke="${c}" stroke-width=".6"/>
  <text font-size="8.2" letter-spacing="2.4" fill="${c}" font-weight="700"><textPath href="#ok-arc" startOffset="50%" text-anchor="middle">OTEL KAAN</textPath></text>
  <text font-size="6.4" letter-spacing="2" fill="${c}" font-weight="600"><textPath href="#ok-arc2" startOffset="50%" text-anchor="middle">25 · XII · MMXXVI</textPath></text>
  <text x="60" y="76" text-anchor="middle" font-size="44" font-weight="700" fill="${c}" font-family="Georgia,'Times New Roman',serif">K</text>
  ${[-36, -18, 0, 18, 36].map(a => { const r = a * Math.PI / 180, x = 60 + Math.sin(r) * 30, y = 60 - Math.cos(r) * 30; return `<path transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(.38)" d="M0-6 1.8-1.9 6.2-1.9 2.6.8 3.9 5.2 0 2.6-3.9 5.2-2.6.8-6.2-1.9-1.8-1.9z" fill="${c}"/>`; }).join("")}</svg>`;
const chip = c => `<svg class="pchip" viewBox="0 0 40 26" aria-hidden="true"><rect x="1" y="1" width="38" height="24" rx="3" fill="none" stroke="${c}" stroke-width="1.5"/><path d="M1 13h12M27 13h12" stroke="${c}" stroke-width="1.5"/><circle cx="20" cy="13" r="6" fill="none" stroke="${c}" stroke-width="1.5"/></svg>`;
function barcode(no, c) {
  let x = 0, d = "";
  for (const ch of (no + no.split("").reverse().join("") + "OKN")) { const v = ch.charCodeAt(0); for (let i = 0; i < 3; i++) { const w = 0.6 + ((v >> i) & 1) * 0.9; d += `M${x.toFixed(2)} 0h${w}v14h-${w}z`; x += w + 0.7 + ((v >> (i + 2)) & 1) * 0.6; } }
  return `<svg class="bc" viewBox="0 0 ${x.toFixed(1)} 14" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="${c}"/></svg>`;
}

/* ───────── sayfalar ───────── */
const GOLD = "#d2ad5b";
const cover = (o) => `<div class="pg cover">${guilloche(148.5, 210, "rgba(210,173,91,.16)")}
  <div class="cv-top">${esc(up(o.brand))}</div>${crest(GOLD)}
  <div class="cv-t">PASAPORT</div><div class="cv-s">PASSPORT</div>
  ${chip(GOLD)}<div class="cv-b">${esc(o.dates)}</div></div>`;

const back = (m, o) => `<div class="pg back">${guilloche(148.5, 210, "rgba(210,173,91,.12)")}
  <div class="bk-in"><p>Bu pasaport ${esc(o.brand)} misafiri<br><b>${esc(m.name)}</b><br>adına düzenlenmiştir.</p>
  <p class="bk-s">Bulan kişinin ${esc(o.host)}'a teslim etmesi rica olunur.</p>
  ${barcode(passNo(m.id), GOLD)}<p class="bk-no">${passNo(m.id)}</p></div></div>`;

function idPage(m, o) {
  const { sur, given } = splitName(m.name), photo = o.photos.get(m.id), [l1, l2] = mrz(m, o.cfg);
  const f = (tr, en, v, cls = "") => `<div class="f ${cls}"><span>${tr} <i>/ ${en}</i></span><b>${esc(v)}</b></div>`;
  return `<div class="pg idp">${guilloche(148.5, 210, "rgba(120,104,62,.22)")}
  <div class="hd"><b>${esc(up(o.brand))} · MİSAFİR PASAPORTU</b><span>GUEST PASSPORT</span></div>
  <div class="idrow">
    <div class="ph${photo ? " has" : ""}">${photo ? `<img src="${esc(photo)}" alt="">` : `<span>Vesikalık<br>fotoğraf</span>`}</div>
    <div class="flds">
      <div class="r3">${f("Tip", "Type", "P")}${f("Kod", "Code", "OKN")}${f("Pasaport no", "Passport no", passNo(m.id), "no")}</div>
      ${f("Soyadı", "Surname", up(sur))}
      ${f("Adı", "Given names", up(given || "—"))}
      <div class="r2">${f("Sınıfı", "Class", m.cls || "—")}${f("Uyruğu", "Nationality", "Misafir")}</div>
      ${f("Yatak yeri", "Bed", o.bed(m))}
      <div class="r2">${f("Giriş", "Check-in", dmy(o.cfg.checkIn))}${f("Çıkış", "Check-out", dmy(o.cfg.checkOut))}</div>
      ${f("Veren makam", "Authority", o.brand + " Resepsiyonu")}
    </div>
  </div>
  <div class="sgrow"><div class="psg"><span>Hamilin imzası <i>/ Signature of bearer</i></span></div>
    <div class="qrb">${qrSVG(o.url(m), { level: "M" })}<small>Resepsiyonda okutulur</small></div></div>
  <div class="mrz"><div>${esc(l1)}</div><div>${esc(l2)}</div></div><span class="pn">2</span></div>`;
}

function stampPage(m, o) {
  const box = (tr, en) => `<div class="pst"><span>${tr}<i>${en}</i></span></div>`;
  return `<div class="pg stp">${guilloche(148.5, 210, "rgba(120,104,62,.18)")}
  <div class="hd"><b>VİZELER VE DAMGALAR</b><span>VISAS &amp; STAMPS</span></div>
  <div class="visa"><div class="pvh"><b>${esc(up(o.brand))} VİZESİ</b><span>VISA · No ${passNo(m.id)}V</span></div>
    <div class="vb"><div class="vg">
      <div><span>Hamili</span><b>${esc(m.name)}</b></div>
      <div><span>Vize türü</span><b>Tek gece</b></div>
      <div><span>Geçerlilik</span><b>${dmy(o.cfg.checkIn)} – ${dmy(o.cfg.checkOut)}</b></div>
      <div><span>Kalış süresi</span><b>1 gece</b></div>
      <div><span>Yatak yeri</span><b>${esc(o.bed(m))}</b></div>
      <div><span>Onay tarihi</span><b>${m.approvedAt ? dmyT(m.approvedAt) : dmyT(Date.now())}</b></div>
    </div><div class="vk">K</div></div></div>
  <div class="psts">${box("GİRİŞ", "CHECK-IN")}${box("SİNEMA", "CINEMA")}${box("KAHVALTI", "BREAKFAST")}${box("ÇIKIŞ", "CHECK-OUT")}</div>
  <span class="pn">3</span></div>`;
}

function keyCard(m, o) {
  const s = o.spot(m);
  return `<div class="kc"><div class="kc-t"><span class="kc-l">K</span><div><b>${esc(up(o.brand))}</b><small>ODA ANAHTARI · ROOM KEY</small></div></div>
  <div class="kc-m"><b>${esc(s.code)}</b><span>${esc(s.name)}</span></div>
  <div class="kc-b"><b>${esc(m.name)}</b><span>${esc(o.dates)}</span></div><i class="kc-s"></i></div>`;
}

// list: misafir kayıtları; o: { brand, host, cfg:{checkIn,checkOut}, photos: Map, bed(m), spot(m), url(m) }
export function printHTML(list, o) {
  o = { ...o, dates: `${dmy(o.cfg.checkIn).slice(0, 5)}–${dmy(o.cfg.checkOut)}` };
  const sheets = list.map(m => `<section class="ps">${back(m, o)}${cover(o)}</section><section class="ps">${idPage(m, o)}${stampPage(m, o)}</section>`).join("");
  const cards = [];
  for (let i = 0; i < list.length; i += 9) cards.push(`<section class="ps cards"><div class="kcs">${list.slice(i, i + 9).map(m => `<div class="kcw">${keyCard(m, o)}</div>`).join("")}</div><p class="cut">Kesik çizgilerden kes.</p></section>`);
  return sheets + cards.join("");
}
