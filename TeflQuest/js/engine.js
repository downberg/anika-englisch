/* ════════════════════════════════════════════════════════════
   TEFLQUEST – Engine: State, Persistenz, Ränge, XP, Helfer
═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const CQ = (window.CQ = window.CQ || {});
  CQ.chapters = CQ.chapters || [];

  /* ---------- Konstanten ---------- */
  CQ.XP_STEP = 12;               // XP pro korrekter Challenge
  CQ.XP_LERN = 4;                // XP pro durchgelesener Lernkarte
  CQ.XP_PERFECT = 60;            // Bonus für fehlerfreie Mission
  CQ.STORE = 'teflquest.v1';

  CQ.RANKS = [
    { name: 'Language Novice',      icon: '🐣', min: 0 },
    { name: 'Teaching Assistant',   icon: '📚', min: 320 },
    { name: 'EFL Teacher',          icon: '🍎', min: 820 },
    { name: 'Senior Teacher',       icon: '🎓', min: 1600 },
    { name: 'Teacher Trainer',      icon: '🧑‍🏫', min: 2700 },
    { name: 'TEFL Professor',       icon: '👑', min: 4200 },
  ];

  CQ.ACHIEVEMENTS = [
    { id: 'first',    e: '🎬', n: 'Erste Mission' },
    { id: 'perfect',  e: '💯', n: 'Makellos' },
    { id: 'streak3',  e: '🔥', n: '3-Tage-Streak' },
    { id: 'theory',   e: '🧠', n: 'Theorie-Meister' },
    { id: 'half',     e: '🌗', n: 'Halbzeit' },
    { id: 'alldone',  e: '🏆', n: 'Alle Missionen' },
    { id: 'exam',     e: '🎓', n: 'Prüfung bestanden' },
    { id: 'speed',    e: '⚡', n: 'Schnelldenker' },
  ];

  /* ---------- State ---------- */
  CQ.defaultState = () => ({
    v: 1, totalXp: 0, plays: 0,
    chapters: {},          // id -> {done, stars, bestPct}
    ach: [],               // freigeschaltete Achievement-IDs
    streak: 0, lastDay: null,
    examBest: 0, examPassed: false,
    resume: null,          // {chId, stepIdx, correct, asked}
    bookmarks: [],         // ["chId:stepIdx", ...] für später gespeicherte Fragen
  });

  CQ.load = function () {
    try {
      const raw = localStorage.getItem(CQ.STORE);
      CQ.state = raw ? Object.assign(CQ.defaultState(), JSON.parse(raw)) : CQ.defaultState();
    } catch (e) { CQ.state = CQ.defaultState(); }
    return CQ.state;
  };
  CQ.save = function () {
    try { localStorage.setItem(CQ.STORE, JSON.stringify(CQ.state)); } catch (e) {}
  };
  CQ.reset = function () { CQ.state = CQ.defaultState(); CQ.save(); };

  /* ---------- Ränge ---------- */
  CQ.rankFor = function (xp) {
    let idx = 0;
    for (let i = 0; i < CQ.RANKS.length; i++) if (xp >= CQ.RANKS[i].min) idx = i;
    const cur = CQ.RANKS[idx], next = CQ.RANKS[idx + 1] || null;
    const span = next ? next.min - cur.min : 1;
    const into = next ? xp - cur.min : 1;
    return { ...cur, idx, next, pct: next ? Math.min(100, Math.round((into / span) * 100)) : 100,
             toNext: next ? next.min - xp : 0 };
  };

  /* ---------- XP / Fortschritt ---------- */
  CQ.addXp = function (n) { CQ.state.totalXp += n; CQ.save(); };

  CQ.chapterState = function (id) {
    return CQ.state.chapters[id] || { done: false, stars: 0, bestPct: 0 };
  };
  CQ.isUnlocked = function (idx) {
    return true;
  };
  CQ.doneCount = function () {
    return CQ.chapters.filter(c => CQ.chapterState(c.id).done).length;
  };
  CQ.totalStars = function () {
    return CQ.chapters.reduce((s, c) => s + (CQ.chapterState(c.id).stars || 0), 0);
  };

  /* Zwischenstand einer laufenden Mission speichern / löschen */
  CQ.saveResume = function (chId, stepIdx, correct, asked) {
    CQ.state.resume = { chId, stepIdx, correct, asked };
    CQ.save();
  };
  CQ.clearResume = function () {
    if (CQ.state.resume) { CQ.state.resume = null; CQ.save(); }
  };

  /* ---------- Gespeicherte Fragen (Bookmarks) ---------- */
  CQ.bookmarkKey = (chId, stepIdx) => `${chId}:${stepIdx}`;

  CQ.isBookmarked = function (chId, stepIdx) {
    return CQ.state.bookmarks.indexOf(CQ.bookmarkKey(chId, stepIdx)) !== -1;
  };

  CQ.toggleBookmark = function (chId, stepIdx) {
    const key = CQ.bookmarkKey(chId, stepIdx);
    const i = CQ.state.bookmarks.indexOf(key);
    if (i !== -1) { CQ.state.bookmarks.splice(i, 1); CQ.save(); return false; }
    CQ.state.bookmarks.push(key); CQ.save(); return true;
  };

  CQ.removeBookmark = function (chId, stepIdx) {
    const key = CQ.bookmarkKey(chId, stepIdx);
    const i = CQ.state.bookmarks.indexOf(key);
    if (i !== -1) { CQ.state.bookmarks.splice(i, 1); CQ.save(); }
  };

  CQ.bookmarkCount = function () {
    return CQ.state.bookmarks.length;
  };

  /* Kurzer Anzeigetext einer Frage/Aufgabe, unabhängig vom Typ */
  CQ.stepText = function (step) {
    return step.q || step.task || step.text || step.title || '';
  };

  /* Alle gespeicherten Fragen, nach Kapitel (Oberthema) gruppiert */
  CQ.bookmarksByChapter = function () {
    const groups = [];
    CQ.chapters.forEach(c => {
      const items = [];
      (c.steps || []).forEach((step, stepIdx) => {
        if (CQ.isBookmarked(c.id, stepIdx)) items.push({ stepIdx, step });
      });
      if (items.length) groups.push({ chapter: c, items });
    });
    return groups;
  };

  /* Mission-Ergebnis verbuchen */
  CQ.finishChapter = function (id, pct) {
    const cs = CQ.chapterState(id);
    const stars = pct >= 95 ? 3 : pct >= 75 ? 2 : 1;
    const fresh = !cs.done;
    CQ.state.chapters[id] = {
      done: true,
      stars: Math.max(cs.stars || 0, stars),
      bestPct: Math.max(cs.bestPct || 0, pct),
    };
    CQ.state.plays++;
    CQ.bumpStreak();
    // Achievements
    CQ.unlock('first');
    if (pct >= 100) CQ.unlock('perfect');
    const idx = CQ.chapters.findIndex(c => c.id === id);
    const theoryIds = ['ch01', 'ch02'];
    if (theoryIds.every(cid => CQ.chapterState(cid).done)) CQ.unlock('theory');
    if (CQ.doneCount() >= Math.ceil(CQ.chapters.length / 2)) CQ.unlock('half');
    if (CQ.doneCount() >= CQ.chapters.length) CQ.unlock('alldone');
    CQ.save();
    return { stars, fresh };
  };

  CQ.bumpStreak = function () {
    const today = CQ.todayKey();
    if (CQ.state.lastDay === today) return;
    const y = new Date(); y.setDate(y.getDate() - 1);
    const yk = CQ.dayKey(y);
    CQ.state.streak = (CQ.state.lastDay === yk) ? (CQ.state.streak + 1) : 1;
    CQ.state.lastDay = today;
    if (CQ.state.streak >= 3) CQ.unlock('streak3');
    CQ.save();
  };
  CQ.dayKey = d => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  CQ.todayKey = () => CQ.dayKey(new Date());

  CQ.unlock = function (id) {
    if (CQ.state.ach.includes(id)) return false;
    CQ.state.ach.push(id); CQ.save();
    const a = CQ.ACHIEVEMENTS.find(x => x.id === id);
    if (a) CQ.toast(`${a.e}  Achievement: ${a.n}`);
    return true;
  };

  /* ---------- DOM-Helfer ---------- */
  CQ.$ = s => document.querySelector(s);
  CQ.app = () => document.getElementById('app');
  CQ.esc = s => String(s).replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  CQ.mount = function (html) {
    const a = CQ.app();
    a.classList.remove('fb-pad');
    a.innerHTML = html;
    a.scrollTop = 0; window.scrollTo(0, 0);
  };

  CQ.shuffle = function (arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  CQ.sample = function (arr, n) { return CQ.shuffle(arr).slice(0, n); };

  /* ---------- Feedback: Toast / Konfetti / Sound / Haptik ---------- */
  CQ.toast = function (msg) {
    const w = document.getElementById('toastWrap');
    if (!w) return;
    const t = document.createElement('div');
    t.className = 'toast'; t.textContent = msg;
    w.appendChild(t);
    setTimeout(() => { t.style.transition = 'opacity .4s,transform .4s'; t.style.opacity = '0'; t.style.transform = 'translateY(12px)'; }, 2200);
    setTimeout(() => t.remove(), 2700);
  };

  CQ.confetti = function () {
    const c = document.createElement('div'); c.className = 'confetti';
    const cols = ['#22d3ee', '#a78bfa', '#34d399', '#fbbf24', '#f472b6'];
    for (let i = 0; i < 90; i++) {
      const p = document.createElement('i');
      p.style.left = Math.random() * 100 + 'vw';
      p.style.background = cols[i % cols.length];
      p.style.animationDuration = (1.6 + Math.random() * 1.6) + 's';
      p.style.animationDelay = (Math.random() * 0.4) + 's';
      p.style.transform = `rotate(${Math.random() * 360}deg)`;
      c.appendChild(p);
    }
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3600);
  };

  let actx = null;
  CQ.sound = function (type) {
    if (!CQ.settings || CQ.settings.sound === false) {/* allow */}
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      const seq = type === 'ok' ? [[660, 0], [880, .08]]
                : type === 'no' ? [[200, 0], [150, .1]]
                : type === 'win' ? [[523, 0], [659, .1], [784, .2], [1046, .32]]
                : [[440, 0]];
      seq.forEach(([f, t]) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = type === 'no' ? 'sawtooth' : 'triangle';
        o.frequency.value = f;
        o.connect(g); g.connect(actx.destination);
        const s = actx.currentTime + t;
        g.gain.setValueAtTime(.0001, s);
        g.gain.exponentialRampToValueAtTime(.18, s + .02);
        g.gain.exponentialRampToValueAtTime(.0001, s + .22);
        o.start(s); o.stop(s + .24);
      });
    } catch (e) {}
  };

  CQ.haptic = function (ms) { try { if (navigator.vibrate) navigator.vibrate(ms || 12); } catch (e) {} };

  /* ---------- Ring-SVG (Fortschrittskreis) ---------- */
  CQ.ring = function (pct, color) {
    const r = 16, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
    return `<svg width="40" height="40" viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="${r}" fill="none" stroke="var(--line)" stroke-width="4"/>
      <circle cx="20" cy="20" r="${r}" fill="none" stroke="${color || 'var(--cyan)'}" stroke-width="4"
        stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${off}"/>
    </svg>`;
  };

  CQ.stars = function (n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(0, 3 - n); };

  CQ.load();
})();
