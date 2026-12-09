// Şematik kat planı (fotoğraflardan ve satış planından çıkarıldı; ölçekli değildir).
// Koordinatlar 1000 x 960 birimlik bir tuval üzerindedir.

export const ROOMS = [
  { id: "balkon", name: "Cam balkon", x: 25, y: 60, w: 345, h: 225, kind: "chill" },
  { id: "mutfak", name: "Mutfak", x: 75, y: 290, w: 300, h: 235, kind: "open" },
  { id: "salon", name: "Salon", x: 378, y: 160, w: 277, h: 720, kind: "open" },
  { id: "hol", name: "Giriş holü", x: 145, y: 528, w: 230, h: 172, kind: "open", tile: true },
  { id: "kaan", name: "Kaan'ın odası", x: 145, y: 703, w: 250, h: 212, kind: "open" },
  { id: "gecit", name: "", x: 658, y: 543, w: 115, h: 180, kind: "open", tile: true },
  { id: "banyo", name: "Banyo", x: 776, y: 553, w: 129, h: 167, kind: "bath", tile: true },
  { id: "ebeveyn", name: "Ebeveyn odası", x: 658, y: 160, w: 247, h: 380, kind: "closed" },
  { id: "kardes", name: "Kardeş odası", x: 658, y: 726, w: 307, h: 189, kind: "closed" }
];

// Yatak yerleri — misafirlerin seçebildiği 6 yer
export const SPOTS = [
  { id: "K1", name: "Köşe koltuk · uzun taraf", room: "salon", x: 606, y: 196, w: 42, h: 236, kind: "koltuk", note: "TV'nin tam karşısı; battaniye ve yastık var." },
  { id: "K2", name: "Köşe koltuk · kısa taraf", room: "salon", x: 470, y: 398, w: 130, h: 40, kind: "koltuk", note: "Köşe koltuğun dönen kısmı." },
  { id: "Y1", name: "Halı · yer yatağı 1", room: "salon", x: 404, y: 236, w: 44, h: 140, kind: "yer", note: "TV karşısında; orta sehpa gece kenara alınır." },
  { id: "Y2", name: "Halı · yer yatağı 2", room: "salon", x: 458, y: 236, w: 44, h: 140, kind: "yer", note: "Halının ortası, TV karşısında." },
  { id: "Y3", name: "Halı · yer yatağı 3", room: "salon", x: 512, y: 236, w: 44, h: 140, kind: "yer", note: "Koltuğun dibinde, TV karşısında." },
  { id: "O1", name: "Kaan'ın odası · yer yatağı", room: "kaan", x: 272, y: 728, w: 46, h: 140, kind: "yer", note: "Ev sahibinin odasında tek kişilik yer." }
];

// Bilgi kartları (kat planı sayfasında)
export const ZONES = [
  { id: "salon", t: "Salon", d: "Ana yatak alanı: köşe koltuğun iki tarafı ve halının üstünde 3 yer yatağı. Gece orta sehpa kenara alınır. Yılbaşı ağacının kablolarına dikkat." },
  { id: "balkon", t: "Cam balkon", d: "Akşam sohbet köşesi, hasır koltuklar ve manzara. Gece uyunmaz, soğuk olur. Çıkınca kapıyı kapat, kedi dışarı çıkmasın." },
  { id: "mutfak", t: "Mutfak", d: "Kahvaltı masası ve çay ocağı. Kullandığın bardak ve tabak lavaboya." },
  { id: "banyo", t: "Banyo", d: "Misafirler için tek ortak banyo. Sabah için Banyo sırası bölümünden saat al. Kedinin kum kabı burada; kullanmadığında kapıyı aralık bırak." },
  { id: "hol", t: "Giriş holü", d: "Ayakkabılar kapıda kalır, montlar giriş dolabına." },
  { id: "kaan", t: "Kaan'ın odası", d: "Ev sahibinin odası; yatağın yanında 1 kişilik yer yatağı." },
  { id: "closed", t: "Kapalı alanlar", d: "Ebeveyn odası (banyosuyla birlikte) ve kardeş odası kapalıdır; girilmez." }
];

const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const ini = n => esc(String(n || "?").trim().charAt(0).toLocaleUpperCase("tr") || "?");

// Mobilya (görsel referans)
function furniture() {
  const f = [];
  const r = (x, y, w, h, cls = "fu", rx = 6) => f.push(`<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}"/>`);
  // Balkon: hasır kanepe, berjer, cam masa
  r(55, 205, 170, 44, "fu wick", 10); r(250, 170, 54, 54, "fu wick", 10); r(70, 110, 170, 56, "fu glass", 6);
  // Mutfak: tezgâh, buzdolabı, masa ve sandalyeler
  r(80, 300, 34, 215, "fu", 3); r(330, 300, 38, 70, "fu", 3); r(180, 340, 110, 72, "fu wood", 6);
  for (const [x, y] of [[190, 320], [240, 320], [190, 416], [240, 416]]) r(x, y, 34, 18, "fu chair", 5);
  // Salon üst: berjerler ve yuvarlak masa, köşe koltuk, halı
  r(392, 170, 48, 44, "fu mustard", 10); r(492, 170, 48, 44, "fu mustard", 10);
  f.push(`<circle class="fu" cx="466" cy="192" r="16"/>`);
  f.push(`<rect class="rug" x="396" y="226" width="174" height="160" rx="4"/>`);
  r(602, 190, 50, 248, "fu sofa", 10); r(466, 394, 186, 48, "fu sofa", 10);
  // TV: koltuğun tam karşısında, salonun mutfak tarafındaki duvarında
  r(381, 250, 12, 124, "fu tv", 3);
  // Yılbaşı ağacı
  f.push(`<circle class="tree" cx="404" cy="486" r="22"/>`);
  // Salon alt: yemek masası, büfe, piyano, dolap
  r(462, 640, 84, 172, "fu wood", 6);
  for (const y of [655, 705, 755]) { r(436, y, 20, 34, "fu chair", 5); r(552, y, 20, 34, "fu chair", 5); }
  r(383, 630, 20, 160, "fu", 3); r(395, 834, 80, 34, "fu piano", 4); r(618, 590, 34, 120, "fu", 3);
  // Kaan'ın odası: yatak, masa, oyun koltuğu
  r(155, 716, 104, 150, "fu bed", 8); r(300, 872, 90, 34, "fu", 4); f.push(`<circle class="fu" cx="342" cy="850" r="14"/>`);
  // Banyo: lavabo, klozet, küvet
  r(782, 560, 116, 26, "fu", 4); f.push(`<ellipse class="fu" cx="880" cy="650" rx="14" ry="18"/>`); r(784, 664, 70, 50, "fu tub", 10);
  // Hol: giriş dolabı
  r(150, 535, 24, 60, "fu", 3);
  return f.join("");
}

// Pencereler ve kapılar (basit çizgiler)
function details() {
  const w = (x1, y1, x2, y2) => `<line class="win" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  return [
    w(380, 160, 650, 160), w(30, 60, 365, 60), w(400, 880, 640, 880), w(150, 915, 390, 915), w(80, 290, 370, 290),
    `<path class="door" d="M145 600 v50"/>`
  ].join("");
}

/**
 * opts: { spots: Map(id -> {uid,name,color}), me: uid, off: Set(ids), host: name, interactive }
 */
export function floorSVG(opts = {}) {
  const taken = opts.spots || new Map();
  const off = opts.off || new Set();
  const rooms = ROOMS.map(r => {
    const cls = `room ${r.kind}${r.tile ? " tile" : ""}`;
    const hatch = r.kind === "closed" ? `<path class="hatch" d="M${r.x} ${r.y}h${r.w}v${r.h}h-${r.w}z"/>` : "";
    return `<rect class="${cls}" x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}"/>${hatch}`;
  }).join("");
  const LP = { mutfak: [130, 470], hol: [190, 580], kaan: [160, 900], salon: [570, 500], balkon: [40, 90], banyo: [790, 640] };
  const labels = ROOMS.filter(r => r.name).map(r => {
    const [x, y] = LP[r.id] || [r.x + 14, r.y + 30];
    const lock = r.kind === "closed" ? `<text class="lbl sm closed" x="${x}" y="${y + 24}">Kapalı alan</text>` : "";
    return `<text class="lbl${r.kind === "closed" ? " closed" : ""}" x="${x}" y="${y}">${esc(r.name)}</text>${lock}`;
  }).join("") + `<text class="lbl sm" x="152" y="652">Giriş</text><text class="lbl sm" x="398" y="318" transform="rotate(90 398 318)" text-anchor="middle">TV</text>`;
  const spots = SPOTS.map(s => {
    const t = taken.get(s.id);
    const mine = t && t.uid === opts.me;
    const isOff = off.has(s.id) && !t;
    const state = mine ? "mine" : t ? "taken" : isOff ? "off" : "free";
    const cx = s.x + s.w / 2, cy = s.y + s.h / 2;
    const color = t && /^#[0-9a-f]{6}$/i.test(t.color || "") ? t.color : "";
    const body = t
      ? `<circle class="sp-av" cx="${cx}" cy="${cy}" r="17" style="${color ? `fill:${color}` : ""}"/><text class="sp-ini" x="${cx}" y="${cy + 6}">${ini(t.name)}</text>`
      : `<text class="sp-code" x="${cx}" y="${cy + 6}">${s.id}</text>`;
    const label = `${s.name}: ${t ? esc(t.name) : isOff ? "kapalı" : "boş"}`;
    return `<g class="spot ${state}" data-spot="${s.id}" tabindex="${opts.interactive ? 0 : -1}" role="button" aria-label="${label}"><rect x="${s.x}" y="${s.y}" width="${s.w}" height="${s.h}" rx="10"/>${body}</g>`;
  }).join("");
  const host = `<g class="spot host"><rect x="159" y="720" width="96" height="142" rx="10"/><text class="sp-code" x="207" y="797">${esc(opts.host || "Ev sahibi")}</text></g>`;
  const vb = opts.view === "focus" ? "135 150 530 775" : "0 0 1000 960";
  return `<svg class="floor ${opts.view === "focus" ? "focus" : ""}" viewBox="${vb}" role="img" aria-label="Evin şematik kat planı ve yatak yerleri">
<defs><pattern id="hatch" width="14" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><line x1="0" y1="0" x2="0" y2="14" class="hl"/></pattern>
<pattern id="tile" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" class="tl"/></pattern></defs>
${rooms}${furniture()}${details()}${host}${spots}<g class="labels">${labels}</g></svg>`;
}
