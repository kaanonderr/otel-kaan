// Mini oyunlar: her biri mount(el, onScore) ile çalışır, temizleme fonksiyonu döndürür.

export const GAMES = [
  { id: "refleks", t: "Refleks", d: "Ekran turuncuya dönünce dokun. 5 tur, ortalama tepki süren skorun.", unit: "ms", better: "low", mount: refleks },
  { id: "hedef", t: "Hedef avı", d: "Beliren 15 hedefi en hızlı şekilde vur. Iska 0,4 sn ceza.", unit: "sn", better: "low", mount: hedef },
  { id: "hafiza", t: "Hafıza", d: "Yanan kutuların sırasını tekrarla. Her turda bir adım uzar.", unit: "tur", better: "high", mount: hafiza }
];

export const fmtScore = (g, v) => g.id === "hedef" ? (v / 1000).toFixed(2) + " sn" : g.id === "refleks" ? Math.round(v) + " ms" : v + " tur";

function refleks(el, onScore) {
  let round = 0, times = [], state = "idle", t0 = 0, timer = null;
  el.innerHTML = `<button class="g-pad" type="button"><b>Başla</b><span>5 tur · ekran turuncu olunca dokun</span></button><p class="g-log" aria-live="polite"></p>`;
  const pad = el.querySelector(".g-pad"), log = el.querySelector(".g-log");
  const set = (cls, b, s) => { pad.className = "g-pad " + cls; pad.innerHTML = `<b>${b}</b><span>${s}</span>`; };
  const arm = () => { state = "wait"; set("wait", "Bekle…", `Tur ${round + 1} / 5`); timer = setTimeout(() => { state = "go"; t0 = performance.now(); set("go", "Şimdi!", "Dokun"); }, 1200 + Math.random() * 2300); };
  const hit = () => {
    if (state === "idle" || state === "done") { round = 0; times = []; log.textContent = ""; arm(); return; }
    if (state === "wait") { clearTimeout(timer); state = "idle"; set("early", "Erken!", "Tekrar başlamak için dokun"); return; }
    if (state === "go") {
      const ms = performance.now() - t0; times.push(ms); round++;
      log.textContent = times.map((t, i) => `${i + 1}. ${Math.round(t)} ms`).join(" · ");
      if (round >= 5) { const avg = times.reduce((a, b) => a + b, 0) / times.length; state = "done"; set("done", `${Math.round(avg)} ms`, "Ortalama · tekrar için dokun"); onScore(Math.round(avg)); }
      else arm();
    }
  };
  pad.addEventListener("pointerdown", e => { e.preventDefault(); hit(); });
  pad.addEventListener("keydown", e => { if (e.key === " " || e.key === "Enter") { e.preventDefault(); hit(); } });
  return () => clearTimeout(timer);
}

function hedef(el, onScore) {
  const N = 15;
  el.innerHTML = `<div class="g-arena"><button class="g-start" type="button">Başla</button></div><p class="g-log" aria-live="polite">15 hedef · ıska başına 0,4 sn ceza</p>`;
  const ar = el.querySelector(".g-arena"), log = el.querySelector(".g-log");
  let hits = 0, miss = 0, t0 = 0, raf = 0, running = false;
  const spawn = () => {
    ar.querySelectorAll(".g-dot").forEach(d => d.remove());
    const d = document.createElement("button"); d.type = "button"; d.className = "g-dot"; d.setAttribute("aria-label", "Hedef");
    const W = ar.clientWidth, H = ar.clientHeight, s = 46;
    d.style.left = Math.random() * (W - s) + "px"; d.style.top = Math.random() * (H - s) + "px";
    ar.appendChild(d);
  };
  const tick = () => { if (!running) return; log.textContent = `${hits} / ${N} · ${((performance.now() - t0) / 1000).toFixed(1)} sn · ${miss} ıska`; raf = requestAnimationFrame(tick); };
  const start = () => { hits = 0; miss = 0; running = true; ar.innerHTML = ""; t0 = performance.now(); spawn(); tick(); };
  ar.addEventListener("pointerdown", e => {
    if (e.target.closest(".g-start")) { e.preventDefault(); start(); return; }
    if (!running) return;
    e.preventDefault();
    if (e.target.closest(".g-dot")) {
      hits++;
      if (hits >= N) {
        running = false; cancelAnimationFrame(raf);
        const ms = Math.round(performance.now() - t0 + miss * 400);
        ar.innerHTML = `<div class="g-res"><b>${(ms / 1000).toFixed(2)} sn</b><span>${miss} ıska dahil</span><button class="g-start" type="button">Tekrar</button></div>`;
        log.textContent = "Bitti."; onScore(ms);
      } else spawn();
    } else miss++;
  });
  return () => { running = false; cancelAnimationFrame(raf); };
}

function hafiza(el, onScore) {
  const C = ["#ff6a3d", "#60a5fa", "#34d399", "#fbbf24"];
  el.innerHTML = `<div class="g-simon">${C.map((c, i) => `<button type="button" class="g-q" data-i="${i}" style="--q:${c}" aria-label="Kutu ${i + 1}"></button>`).join("")}</div><div class="g-row"><button class="btn sm" type="button" data-s>Başla</button><p class="g-log" aria-live="polite">Sırayı izle, sonra aynısına dokun.</p></div>`;
  const qs = [...el.querySelectorAll(".g-q")], log = el.querySelector(".g-log"), btn = el.querySelector("[data-s]");
  let seq = [], idx = 0, lock = true, alive = true;
  const sleep = ms => new Promise(r => setTimeout(r, ms));
  const flash = async (i, ms = 420) => { qs[i].classList.add("on"); await sleep(ms); qs[i].classList.remove("on"); await sleep(140); };
  const play = async () => { lock = true; log.textContent = `Tur ${seq.length} · izle`; await sleep(450); for (const i of seq) { if (!alive) return; await flash(i, Math.max(220, 460 - seq.length * 18)); } idx = 0; lock = false; log.textContent = `Tur ${seq.length} · senin sıran`; };
  const next = () => { seq.push(Math.floor(Math.random() * 4)); play(); };
  btn.addEventListener("click", () => { seq = []; btn.disabled = true; next(); });
  qs.forEach(q => q.addEventListener("pointerdown", async e => {
    e.preventDefault(); if (lock) return;
    const i = +q.dataset.i; flash(i, 160);
    if (i !== seq[idx]) { lock = true; const score = seq.length - 1; log.textContent = `Yanlış! Skor: ${score} tur`; btn.disabled = false; btn.textContent = "Tekrar"; if (score > 0) onScore(score); return; }
    idx++;
    if (idx >= seq.length) { lock = true; await sleep(380); next(); }
  }));
  return () => { alive = false; };
}
