/* ════════════════════════════════════════════════════════════
   TEFLQUEST – Spiel-Orchestrierung (Map, Missionen, Prüfung)
═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const CQ = window.CQ;

  /* ---------- transiente UI (Actionbar + Feedback) ---------- */
  function clearTransient() {
    ['cq-action', 'cq-feedback'].forEach(id => { const n = document.getElementById(id); if (n) n.remove(); });
  }
  const _mount = CQ.mount;
  CQ.mount = function (html) { clearTransient(); _mount(html); };

  function actionBar(label, enabled, onClick) {
    clearTransient();
    const bar = document.createElement('div');
    bar.id = 'cq-action';
    bar.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:35;padding:12px 16px calc(12px + env(safe-area-inset-bottom,0px));background:linear-gradient(transparent,var(--bg) 30%)';
    const inner = document.createElement('div'); inner.style.cssText = 'max-width:760px;margin:0 auto';
    const b = document.createElement('button');
    b.className = 'btn primary full'; b.textContent = label; b.disabled = !enabled;
    b.onclick = onClick; inner.appendChild(b); bar.appendChild(inner);
    document.body.appendChild(bar);
    return b;
  }

  function showFeedback(correct, explain, onNext) {
    clearTransient();
    const fb = document.createElement('div');
    fb.id = 'cq-feedback';
    fb.className = 'feedback ' + (correct ? 'ok' : 'no');
    const isMission = CQ.flow && CQ.flow.mode === 'mission';
    fb.innerHTML = `<div class="fh">${correct ? '✓ Richtig!' : '✕ Nicht ganz'}</div>
      ${explain ? `<div class="fx">${explain}</div>` : ''}
      <button class="btn ${correct ? 'green' : 'ghost'} full" id="cq-fb-next">Weiter</button>
      ${isMission ? `<button class="btn ghost full" id="cq-fb-home" style="margin-top:8px;opacity:.75">Zur Startseite</button>` : ''}`;
    document.body.appendChild(fb);
    requestAnimationFrame(() => fb.classList.add('show'));
    fb.querySelector('#cq-fb-next').onclick = () => { clearTransient(); onNext(); };
    if (isMission) {
      fb.querySelector('#cq-fb-home').onclick = () => { clearTransient(); CQ.home(); };
    }
    CQ.app().classList.add('fb-pad');
  }

  /* ════════════════════ HOME / KARRIERE-MAP ════════════════════ */
  CQ.home = function () {
    const r = CQ.rankFor(CQ.state.totalXp);
    const done = CQ.doneCount(), total = CQ.chapters.length;
    const missions = CQ.chapters.map((c, idx) => {
      const cs = CQ.chapterState(c.id);
      const unlocked = CQ.isUnlocked(idx);
      const rv = CQ.state.resume;
      const hasResume = !cs.done && rv && rv.chId === c.id && rv.stepIdx > 0;
      const pct = cs.done ? 100 : hasResume ? Math.round((rv.stepIdx / (c.steps || []).length) * 100) : 0;
      const steps = (c.steps || []).length;
      return `<button class="mission ${cs.done ? 'done' : ''} ${unlocked ? '' : 'locked'}"
          style="--mc:${c.color}" ${unlocked ? `onclick="CQ.startMission(${idx})"` : ''}>
        <div class="ic" style="${unlocked ? '' : 'position:relative'}">${unlocked ? c.icon : c.icon}</div>
        <div class="body">
          <div class="no">MISSION ${String(idx + 1).padStart(2, '0')} · ${steps} Stationen</div>
          <div class="ttl">${CQ.esc(c.title)}</div>
          <div class="dsc">${CQ.esc(c.tagline || '')}</div>
        </div>
        <div class="right">
          ${cs.done
            ? `<div class="stars" style="color:var(--amber)">${CQ.stars(cs.stars)}</div>
               <div class="tiny">${cs.bestPct}%</div>`
            : `<div class="ring">${CQ.ring(pct, c.color)}<div class="pc">${unlocked ? '▶' : '🔒'}</div></div>`}
        </div>
      </button>`;
    }).join('');

    const examReady = done >= 1;
    CQ.mount(`
      <div class="hud">
        <div class="logo"><span class="mk">📖</span><span>Tefl<b>Quest</b></span></div>
        <div class="sp"></div>
        <div class="stat xp"><span class="ic">⭐</span>${CQ.totalStars()}</div>
        <div class="stat streak"><span class="ic">🔥</span>${CQ.state.streak}</div>
      </div>

      <div class="hero">
        <h1>Werde <b>TEFL-Profi</b></h1>
        <p>Der komplette Stoff aus ISLA 2 / TEFL Theory – spielerisch, Mission für Mission, bis zur Klausur.</p>
      </div>

      <div class="rankbar">
        <div class="badge">${r.icon}</div>
        <div class="info">
          <div class="r">${r.name} · ${CQ.state.totalXp} XP</div>
          <div class="sub">${r.next ? `Noch ${r.toNext} XP bis ${r.next.name}` : 'Höchster Rang erreicht! 👑'}</div>
          <div class="progress"><i style="width:${r.pct}%"></i></div>
        </div>
      </div>

      <div class="section-title">Missionen <span class="ln"></span> ${done}/${total}</div>
      <div class="missions">${missions}</div>

      <div class="section-title">Finale <span class="ln"></span></div>
      <button class="mission" style="--mc:var(--amber)" ${examReady ? 'onclick="CQ.startExam()"' : 'disabled'}>
        <div class="ic">🎓</div>
        <div class="body">
          <div class="no">ABSCHLUSSPRÜFUNG</div>
          <div class="ttl">Die große Prüfung</div>
          <div class="dsc">${examReady ? '20 zufällige Fragen aus allen Kapiteln · ab 80% bestanden' : 'Schließe zuerst eine Mission ab'}</div>
        </div>
        <div class="right">${CQ.state.examPassed ? '<div class="stars" style="color:var(--green)">🎓</div><div class="tiny">' + CQ.state.examBest + '%</div>' : '<div class="ring">' + CQ.ring(CQ.state.examBest, 'var(--amber)') + '<div class="pc">▶</div></div>'}</div>
      </button>

      <div class="section-title">Lernen <span class="ln"></span></div>
      <button class="mission" style="--mc:var(--purple)" onclick="CQ.showBookmarks()">
        <div class="ic">🔖</div>
        <div class="body">
          <div class="no">ORDNER</div>
          <div class="ttl">Gespeicherte Fragen</div>
          <div class="dsc">${CQ.bookmarkCount() ? CQ.bookmarkCount() + ' Fragen zum Wiederholen' : 'Speichere Fragen für später und übe sie hier'}</div>
        </div>
        <div class="right"><div class="tiny">▶</div></div>
      </button>

      <div class="section-title">Erfolge <span class="ln"></span> ${CQ.state.ach.length}/${CQ.ACHIEVEMENTS.length}</div>
      <div class="ach-grid">
        ${CQ.ACHIEVEMENTS.map(a => `<div class="ach ${CQ.state.ach.includes(a.id) ? '' : 'locked'}">
          <div class="e">${a.e}</div><div class="n">${a.n}</div></div>`).join('')}
      </div>

      <div class="spacer"></div>
      <button class="btn ghost full" onclick="CQ.confirmReset()">Fortschritt zurücksetzen</button>
      <div class="spacer"></div>
      <div class="tiny center">Inhalte: Seminarunterlagen ISLA 2 / TEFL Theory (Dr. Heike Mlakar, Universität Hildesheim, Sommersemester 2026) · eigenständige Lern-App.</div>
      <div class="spacer"></div>
    `);
  };

  CQ.confirmReset = function () {
    if (confirm('Wirklich den gesamten Lernfortschritt zurücksetzen?')) { CQ.reset(); CQ.home(); CQ.toast('Fortschritt zurückgesetzt'); }
  };

  /* ════════════════════ MISSIONS-FLOW ════════════════════ */
  CQ.startMission = function (idx) {
    const c = CQ.chapters[idx];
    if (!c || !CQ.isUnlocked(idx)) return;
    const rv = CQ.state.resume;
    const hasResume = rv && rv.chId === c.id && rv.stepIdx > 0 && rv.stepIdx < c.steps.length;
    const answered = new Set();
    if (hasResume) for (let i = 0; i < rv.stepIdx; i++) answered.add(i);
    CQ.flow = {
      mode: 'mission', chId: c.id, idx, title: c.title, color: c.color,
      steps: c.steps.slice(),
      i:       hasResume ? rv.stepIdx : 0,
      correct: hasResume ? rv.correct : 0,
      scorable: c.steps.filter(s => s.t !== 'lern').length,
      asked:   hasResume ? rv.asked   : 0,
      answered,
    };
    try { CQ.sound('blip'); } catch (e) {}
    renderStep();
  };

  CQ.startExam = function () {
    const pool = [];
    CQ.chapters.forEach(c => (c.steps || []).forEach((s, i) => {
      if (s.t === 'quiz' || s.t === 'tf') pool.push(Object.assign({}, s, { _chId: c.id, _stepIdx: i }));
    }));
    const N = Math.min(20, pool.length);
    CQ.flow = {
      mode: 'exam', steps: CQ.sample(pool, N), i: 0,
      correct: 0, scorable: N, asked: 0, color: 'var(--amber)', title: 'Abschlussprüfung',
      answered: new Set(),
    };
    renderStep();
  };

  CQ.stepBack = function () {
    const f = CQ.flow;
    if (!f || f.i <= 0) return;
    f.i--;
    renderStep();
  };

  CQ.toggleStepBookmark = function () {
    const f = CQ.flow;
    if (!f) return;
    const origin = stepOrigin(f, f.i);
    if (!origin) return;
    const on = CQ.toggleBookmark(origin.chId, origin.stepIdx);
    const btn = document.getElementById('cq-bm-btn');
    if (btn) { btn.classList.toggle('on', on); btn.textContent = on ? '🔖' : '🏷️'; }
    CQ.toast(on ? 'Frage für später gespeichert' : 'Aus Gespeichert entfernt');
  };

  function stepOrigin(f, i) {
    const s = f.steps[i];
    if (s._chId != null && s._stepIdx != null) return { chId: s._chId, stepIdx: s._stepIdx };
    if (f.chId) return { chId: f.chId, stepIdx: i };
    return null;
  }

  function renderStep() {
    const f = CQ.flow, step = f.steps[f.i];
    const prog = Math.round((f.i / f.steps.length) * 100);
    const heartsHtml = f.mode === 'exam'
      ? `<div class="hearts" style="color:var(--amber)">Frage ${f.i + 1}/${f.steps.length}</div>`
      : '';
    const origin = step.t !== 'lern' ? stepOrigin(f, f.i) : null;
    const bookmarked = origin && CQ.isBookmarked(origin.chId, origin.stepIdx);
    const bookmarkHtml = origin
      ? `<button class="x bm ${bookmarked ? 'on' : ''}" id="cq-bm-btn" onclick="CQ.toggleStepBookmark()" title="Für später speichern">${bookmarked ? '🔖' : '🏷️'}</button>`
      : '';

    CQ.mount(`
      <div class="playbar">
        <button class="x" onclick="CQ.quitConfirm()">✕</button>
        ${f.i > 0 ? `<button class="x" onclick="CQ.stepBack()" style="margin-left:4px">←</button>` : ''}
        <div class="pgwrap"><div class="progress"><i style="width:${prog}%"></i></div></div>
        ${heartsHtml}
        ${bookmarkHtml}
      </div>
      <div id="host" class="play"></div>
    `);

    const host = document.getElementById('host');
    const factory = CQ.challenges[step.t];
    if (!factory) { host.innerHTML = `<div class="mini">Unbekannter Typ: ${CQ.esc(step.t)}</div>`; advance(); return; }
    const ch = factory(step);
    host.appendChild(ch.el);

    if (ch.isLern) {
      actionBar('Verstanden', true, () => {
        const firstTime = !f.answered.has(f.i);
        if (firstTime) {
          f.answered.add(f.i);
          CQ.addXp(CQ.XP_LERN);
          if (f.mode === 'mission') CQ.saveResume(f.chId, f.i + 1, f.correct, f.asked);
        }
        advance();
      });
      return;
    }

    const btn = actionBar('Prüfen', ch.ready(), () => {
      const res = ch.check();
      const firstTime = !f.answered.has(f.i);
      if (firstTime) {
        f.answered.add(f.i);
        f.asked++;
        if (res.correct) { f.correct++; CQ.addXp(CQ.XP_STEP); CQ.sound('ok'); CQ.haptic(14); }
        else { CQ.sound('no'); CQ.haptic(30); }
        if (f.mode === 'mission') CQ.saveResume(f.chId, f.i + 1, f.correct, f.asked);
      }
      btn.disabled = true;
      setTimeout(() => { advance(); }, 1200);
    });
    ch.onChange = () => { btn.disabled = !ch.ready(); };
  }

  function advance() {
    const f = CQ.flow; f.i++;
    if (f.i >= f.steps.length) {
      if (f.mode === 'exam') finishExam();
      else if (f.mode === 'review') finishReview();
      else finishMission();
    }
    else renderStep();
  }

  CQ.quitConfirm = function () {
    const f = CQ.flow;
    const isReview = f && f.mode === 'review';
    const msg = isReview
      ? 'Übung verlassen? Dein Fortschritt in dieser Übung geht verloren.'
      : 'Mission verlassen? Dein Fortschritt wird gespeichert und du kannst hier weitermachen.';
    if (confirm(msg)) {
      if (f && f.mode === 'mission') CQ.saveResume(f.chId, f.i, f.correct, f.asked);
      isReview ? CQ.showBookmarks() : CQ.home();
    }
  };

  function finishMission() {
    const f = CQ.flow;
    CQ.clearResume();
    const pct = f.scorable ? Math.round((f.correct / f.scorable) * 100) : 100;
    const { stars, fresh } = CQ.finishChapter(f.chId, pct);
    const bonus = pct >= 100 ? CQ.XP_PERFECT : 0;
    if (bonus) CQ.addXp(bonus);
    CQ.confetti(); CQ.sound('win');
    const r = CQ.rankFor(CQ.state.totalXp);
    const nextIdx = f.idx + 1;
    const hasNext = nextIdx < CQ.chapters.length;
    CQ.mount(`<div class="result">
      <div class="big">${stars === 3 ? '🏆' : stars === 2 ? '🎉' : '✅'}</div>
      <h2>Mission geschafft!</h2>
      <div class="stars" style="color:var(--amber)">${CQ.stars(stars)}</div>
      <div class="rew">
        <div class="r"><b>${pct}%</b><span>Treffer</span></div>
        <div class="r"><b>+${f.correct * CQ.XP_STEP + bonus}</b><span>XP</span></div>
      </div>
      ${bonus ? '<div class="lc-callout key" style="max-width:420px;margin:0 auto 8px">💯 Perfekt! +' + bonus + ' Bonus-XP</div>' : ''}
      <div class="tiny">${r.name} · ${CQ.state.totalXp} XP${r.next ? ` · noch ${r.toNext} bis ${r.next.name}` : ''}</div>
      <div class="spacer"></div>
      <div class="btn-row" style="max-width:420px;margin:0 auto">
        ${hasNext && CQ.isUnlocked(nextIdx)
          ? `<button class="btn primary full" onclick="CQ.startMission(${nextIdx})">Nächste Mission</button>`
          : `<button class="btn primary full" onclick="CQ.home()">Weiter</button>`}
        <button class="btn ghost full" onclick="CQ.home()">Karte</button>
      </div>
    </div>`);
  }

  function finishExam() {
    const f = CQ.flow;
    const pct = Math.round((f.correct / f.scorable) * 100);
    const passed = pct >= 80;
    CQ.state.examBest = Math.max(CQ.state.examBest, pct);
    if (passed && !CQ.state.examPassed) { CQ.state.examPassed = true; CQ.unlock('exam'); }
    CQ.save();
    if (passed) { CQ.confetti(); CQ.sound('win'); }
    CQ.mount(`<div class="result">
      <div class="big">${passed ? '🎓' : '📚'}</div>
      <h2>${passed ? 'Bestanden!' : 'Noch nicht bestanden'}</h2>
      <div class="rew">
        <div class="r"><b>${pct}%</b><span>Ergebnis</span></div>
        <div class="r"><b>${f.correct}/${f.scorable}</b><span>Richtig</span></div>
      </div>
      ${passed
        ? `<div class="panel" style="max-width:440px;margin:14px auto;text-align:center;border-color:rgba(52,211,153,.4)">
             <div style="font-size:13px;letter-spacing:.18em;color:var(--green);font-weight:800">ZERTIFIKAT</div>
             <div style="font-size:20px;font-weight:900;margin:6px 0">TEFL Champion 🎓</div>
             <div class="tiny">Du beherrschst den Stoff aus allen Kapiteln. Stark!</div>
           </div>`
        : `<p style="color:var(--ink2);max-width:400px;margin:8px auto 0">Ab 80% bestehst du. Wiederhole die Kapitel, in denen du unsicher warst, und versuch es erneut.</p>`}
      <div class="spacer"></div>
      <div class="btn-row" style="max-width:420px;margin:0 auto">
        <button class="btn primary full" onclick="CQ.startExam()">Nochmal prüfen</button>
        <button class="btn ghost full" onclick="CQ.home()">Karte</button>
      </div>
    </div>`);
  }

  /* ════════════════════ GESPEICHERTE FRAGEN (BOOKMARKS) ════════════════════ */
  CQ.startBookmarkReview = function (chId) {
    const groups = CQ.bookmarksByChapter();
    let items = [];
    if (chId) {
      const g = groups.find(g => g.chapter.id === chId);
      if (g) items = g.items.map(it => ({ step: it.step, chId, stepIdx: it.stepIdx }));
    } else {
      groups.forEach(g => g.items.forEach(it => items.push({ step: it.step, chId: g.chapter.id, stepIdx: it.stepIdx })));
    }
    if (!items.length) return;
    const steps = items.map(it => Object.assign({}, it.step, { _chId: it.chId, _stepIdx: it.stepIdx }));
    CQ.flow = {
      mode: 'review', steps, i: 0, correct: 0,
      scorable: steps.filter(s => s.t !== 'lern').length,
      asked: 0, color: 'var(--purple)', title: 'Gespeicherte Fragen',
      answered: new Set(),
    };
    try { CQ.sound('blip'); } catch (e) {}
    renderStep();
  };

  function finishReview() {
    const f = CQ.flow;
    const pct = f.scorable ? Math.round((f.correct / f.scorable) * 100) : 100;
    CQ.confetti(); CQ.sound('win');
    CQ.mount(`<div class="result">
      <div class="big">🔖</div>
      <h2>Übung beendet</h2>
      <div class="rew">
        <div class="r"><b>${pct}%</b><span>Treffer</span></div>
        <div class="r"><b>+${f.correct * CQ.XP_STEP}</b><span>XP</span></div>
      </div>
      <div class="spacer"></div>
      <div class="btn-row" style="max-width:420px;margin:0 auto">
        <button class="btn primary full" onclick="CQ.showBookmarks()">Zurück zum Ordner</button>
        <button class="btn ghost full" onclick="CQ.home()">Karte</button>
      </div>
    </div>`);
  }

  CQ.showBookmarks = function () {
    const groups = CQ.bookmarksByChapter();
    const total = CQ.bookmarkCount();

    const groupsHtml = groups.length ? groups.map(g => `
      <div class="panel" style="margin-bottom:14px">
        <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px">
          <div class="ic" style="width:38px;height:38px;border-radius:11px;display:grid;place-items:center;
              font-size:19px;background:var(--bg2);border:1px solid var(--line);flex:0 0 auto">${g.chapter.icon}</div>
          <div style="flex:1;min-width:0">
            <div style="font-weight:800">${CQ.esc(g.chapter.title)}</div>
            <div class="tiny">${g.items.length} gespeicherte ${g.items.length === 1 ? 'Frage' : 'Fragen'}</div>
          </div>
          <button class="btn primary" style="padding:8px 14px;font-size:13px" onclick="CQ.startBookmarkReview('${g.chapter.id}')">Üben</button>
        </div>
        <div class="bm-list">
          ${g.items.map(it => `
            <div class="bm-item">
              <div class="bm-txt">${CQ.esc(CQ.stepText(it.step))}</div>
              <button class="x sm" title="Entfernen" onclick="CQ.removeBookmarkAndRefresh('${g.chapter.id}',${it.stepIdx})">✕</button>
            </div>`).join('')}
        </div>
      </div>`).join('')
      : `<div class="panel" style="text-align:center;color:var(--ink2)">
           <div style="font-size:34px;margin-bottom:8px">🔖</div>
           Noch keine Fragen gespeichert.<br>Tippe während einer Frage auf das Tag-Symbol oben rechts, um sie hier abzulegen.
         </div>`;

    CQ.mount(`
      <div class="hud">
        <button class="x" onclick="CQ.home()">←</button>
        <div class="logo" style="margin-left:8px"><span>Gespeicherte Fragen</span></div>
        <div class="sp"></div>
      </div>
      <div class="section-title">Ordner <span class="ln"></span> ${total}</div>
      ${total ? `<button class="btn primary full" style="margin-bottom:14px" onclick="CQ.startBookmarkReview()">Alle üben (${total})</button>` : ''}
      ${groupsHtml}
      <div class="spacer"></div>
    `);
  };

  CQ.removeBookmarkAndRefresh = function (chId, stepIdx) {
    CQ.removeBookmark(chId, stepIdx);
    CQ.showBookmarks();
  };

  /* ════════════════════ BOOTSTRAP ════════════════════ */
  CQ.init = function () {
    if (!CQ.chapters || !CQ.chapters.length) {
      CQ.app().innerHTML = '<div class="hero"><h1>TeflQuest</h1><p>Keine Inhalte geladen.</p></div>';
      return;
    }
    CQ.chapters.sort((a, b) => (a.no || 0) - (b.no || 0));
    CQ.home();
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', CQ.init);
  else CQ.init();
})();
