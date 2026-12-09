// Veri katmanı: Firebase (canlı) ya da demo (yerel tarayıcı) — aynı arayüz.
import { CONFIG } from "./config.js";

// Adres sonuna ?demo eklenirse gerçek veriye dokunmadan denenir (veriler sadece o tarayıcıda).
export const DEMO = /[?&]demo\b/.test(location.search) || !(CONFIG.firebase && CONFIG.firebase.apiKey && CONFIG.firebase.projectId);

// Özel güncelleme işaretleri (Firestore'daki arrayUnion/arrayRemove/deleteField karşılığı)
export const ops = {
  union: v => ({ __op: "union", v }),
  remove: v => ({ __op: "remove", v }),
  del: () => ({ __op: "delete" })
};

export async function connect() {
  return DEMO ? makeLocal() : await makeFirebase();
}

/* ───────────────────────── Firebase ───────────────────────── */
async function makeFirebase() {
  const base = `https://www.gstatic.com/firebasejs/${CONFIG.sdkVersion}/`;
  const [A, AU, F] = await Promise.all([
    import(base + "firebase-app.js"),
    import(base + "firebase-auth.js"),
    import(base + "firebase-firestore.js")
  ]);
  const app = A.initializeApp(CONFIG.firebase);
  const auth = AU.getAuth(app);
  const db = F.getFirestore(app);
  const isColl = p => p.split("/").length % 2 === 1;
  const conv = o => {
    const r = {};
    for (const [k, v] of Object.entries(o || {})) {
      if (v && v.__op === "union") r[k] = F.arrayUnion(v.v);
      else if (v && v.__op === "remove") r[k] = F.arrayRemove(v.v);
      else if (v && v.__op === "delete") r[k] = F.deleteField();
      else r[k] = v;
    }
    return r;
  };
  // Yönetici e-postası koda düz yazılmasın diye SHA-256 özetiyle karşılaştırılır.
  // (Asıl yetki kontrolü firestore.rules içinde; bu sadece arayüzü açar.)
  const adminPlain = (CONFIG.adminEmail || "").trim().toLowerCase();
  const adminHash = (CONFIG.adminEmailHash || "").trim().toLowerCase();
  const sha256 = async s => Array.from(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))).map(b => b.toString(16).padStart(2, "0")).join("");
  const checkAdmin = async email => {
    if (!email) return false;
    const e = email.trim().toLowerCase();
    if (adminPlain && e === adminPlain) return true;
    if (adminHash) { try { return (await sha256(e)) === adminHash; } catch (x) { return false; } }
    return false;
  };
  const toUser = async u => u ? { uid: u.uid, email: u.email || "", anon: !!u.isAnonymous, isAdmin: await checkAdmin(u.email) } : null;
  return {
    demo: false,
    onAuth(cb) { return AU.onAuthStateChanged(auth, async u => cb(await toUser(u))); },
    async guest() { const c = await AU.signInAnonymously(auth); return toUser(c.user); },
    // Yönetici girişi Google hesabıyla (şifre tutulmaz)
    async adminLogin() {
      const p = new AU.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" });
      try { const c = await AU.signInWithPopup(auth, p); return toUser(c.user); }
      catch (e) { if (e && /popup-blocked|operation-not-supported/.test(e.code || "")) { await AU.signInWithRedirect(auth, p); return null; } throw e; }
    },
    logout() { return AU.signOut(auth); },
    async get(p) { const s = await F.getDoc(F.doc(db, p)); return s.exists() ? { id: s.id, ...s.data() } : null; },
    watch(p, cb, onErr) {
      const err = e => { console.warn("watch", p, e); onErr && onErr(e); };
      if (isColl(p)) return F.onSnapshot(F.collection(db, p), q => cb(q.docs.map(d => ({ id: d.id, ...d.data() }))), err);
      return F.onSnapshot(F.doc(db, p), s => cb(s.exists() ? { id: s.id, ...s.data() } : null), err);
    },
    set(p, d, merge) { return F.setDoc(F.doc(db, p), conv(d), merge ? { merge: true } : {}); },
    patch(p, d) { return F.updateDoc(F.doc(db, p), conv(d)); },
    async add(c, d) { const r = await F.addDoc(F.collection(db, c), conv(d)); return r.id; },
    del(p) { return F.deleteDoc(F.doc(db, p)); },
    // Bir yeri (yatak, banyo saati) atomik olarak kap: dolu ise hata verir, eski yerini bırakır.
    claim({ coll, id, prev, payload, field }) {
      return F.runTransaction(db, async t => {
        const r = F.doc(db, `${coll}/${id}`);
        const s = await t.get(r);
        if (s.exists() && s.data().uid !== payload.uid) throw new Error("taken");
        let pr = null;
        if (prev && prev !== id) {
          pr = F.doc(db, `${coll}/${prev}`);
          const ps = await t.get(pr);
          if (!(ps.exists() && ps.data().uid === payload.uid)) pr = null;
        }
        if (pr) t.delete(pr);
        t.set(r, payload);
        t.update(F.doc(db, `members/${payload.uid}`), { [field]: id });
      });
    },
    release({ coll, id, uid, field }) {
      return F.runTransaction(db, async t => {
        const r = F.doc(db, `${coll}/${id}`);
        const s = await t.get(r);
        if (s.exists() && s.data().uid === uid) t.delete(r);
        t.update(F.doc(db, `members/${uid}`), { [field]: "" });
      });
    }
  };
}

/* ───────────────────────── Demo (yerel) ─────────────────────────
   Veriler localStorage'da; aynı tarayıcıdaki sekmeler BroadcastChannel
   ile canlı senkron. Her sekme ayrı bir misafir gibi davranır. */
function makeLocal() {
  const KEY = "ok-demo-db-v1", UKEY = "ok-demo-user";
  const clone = o => JSON.parse(JSON.stringify(o));
  const seed = () => ({ invites: { [CONFIG.demoInvite]: { at: Date.now() } } });
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || seed(); } catch (e) { return seed(); } };
  let db = read();
  const subs = new Set(), auths = new Set();
  const ch = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("ok-demo") : null;
  let pending = false;
  const notify = () => { if (pending) return; pending = true; queueMicrotask(() => { pending = false; subs.forEach(fire); }); };
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {} if (ch) ch.postMessage(1); notify(); };
  if (ch) ch.onmessage = () => { db = read(); notify(); };
  else addEventListener("storage", e => { if (e.key === KEY) { db = read(); notify(); } });
  const parts = p => p.split("/");
  const coll = c => db[c] || (db[c] = {});
  function fire(s) {
    const [c, id] = parts(s.path);
    if (id === undefined) s.cb(Object.entries(db[c] || {}).map(([k, v]) => ({ id: k, ...clone(v) })));
    else { const v = (db[c] || {})[id]; s.cb(v ? { id, ...clone(v) } : null); }
  }
  function apply(obj, patch) {
    for (const [key, v] of Object.entries(patch || {})) {
      const path = key.split(".");
      let o = obj;
      for (let i = 0; i < path.length - 1; i++) { if (typeof o[path[i]] !== "object" || !o[path[i]]) o[path[i]] = {}; o = o[path[i]]; }
      const k = path[path.length - 1];
      if (v && v.__op === "union") { const a = Array.isArray(o[k]) ? o[k] : []; if (!a.includes(v.v)) a.push(v.v); o[k] = a; }
      else if (v && v.__op === "remove") { o[k] = (Array.isArray(o[k]) ? o[k] : []).filter(x => x !== v.v); }
      else if (v && v.__op === "delete") delete o[k];
      else o[k] = clone(v === undefined ? null : v);
    }
    return obj;
  }
  let user = null;
  try { user = JSON.parse(sessionStorage.getItem(UKEY)); } catch (e) {}
  const setUser = u => { user = u; try { u ? sessionStorage.setItem(UKEY, JSON.stringify(u)) : sessionStorage.removeItem(UKEY); } catch (e) {} auths.forEach(cb => cb(user)); };
  const wait = () => new Promise(r => setTimeout(r, 60));
  return {
    demo: true,
    onAuth(cb) { auths.add(cb); setTimeout(() => cb(user), 0); return () => auths.delete(cb); },
    async guest() { await wait(); if (!user) setUser({ uid: "u" + Math.random().toString(36).slice(2, 10), email: "", anon: true, isAdmin: false }); return user; },
    async adminLogin(email, pw) { await wait(); if (pw !== CONFIG.demoAdminPassword) throw new Error("auth/wrong-password"); setUser({ uid: "admin-demo", email: email || "admin@demo", anon: false, isAdmin: true }); return user; },
    async logout() { setUser(null); },
    async get(p) { await wait(); db = read(); const [c, id] = parts(p); const v = (db[c] || {})[id]; return v ? { id, ...clone(v) } : null; },
    watch(p, cb) { const s = { path: p, cb }; subs.add(s); setTimeout(() => fire(s), 0); return () => subs.delete(s); },
    async set(p, d, merge) { db = read(); const [c, id] = parts(p); const cur = coll(c)[id]; coll(c)[id] = merge && cur ? apply(cur, d) : apply({}, d); write(); },
    async patch(p, d) { db = read(); const [c, id] = parts(p); if (!coll(c)[id]) throw new Error("not-found"); apply(coll(c)[id], d); write(); },
    async add(c, d) { db = read(); const id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); coll(c)[id] = apply({}, d); write(); return id; },
    async del(p) { db = read(); const [c, id] = parts(p); delete coll(c)[id]; write(); },
    async claim({ coll: c, id, prev, payload, field }) {
      await wait(); db = read();
      const cur = coll(c)[id];
      if (cur && cur.uid !== payload.uid) throw new Error("taken");
      if (prev && prev !== id && coll(c)[prev] && coll(c)[prev].uid === payload.uid) delete coll(c)[prev];
      coll(c)[id] = clone(payload);
      if (coll("members")[payload.uid]) coll("members")[payload.uid][field] = id;
      write();
    },
    async release({ coll: c, id, uid, field }) {
      db = read();
      if (coll(c)[id] && coll(c)[id].uid === uid) delete coll(c)[id];
      if (coll("members")[uid]) coll("members")[uid][field] = "";
      write();
    },
    resetDemo() { localStorage.removeItem(KEY); db = read(); write(); }
  };
}
