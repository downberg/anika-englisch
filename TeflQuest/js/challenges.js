/* ════════════════════════════════════════════════════════════
   CYBERQUEST – Challenge-Typen
   Jeder Typ ist eine Factory:  fn(step) -> { el, ready(), check() }
     el       : DOM-Knoten zum Einhängen
     ready()  : true, wenn eine Antwort abgegeben werden kann
     check()  : wertet aus, enthüllt visuell, liefert {correct, explain}
     onChange : (vom Spiel gesetzt) -> Button-Status aktualisieren
   Lernkarten liefern zusätzlich isLern:true (kein Scoring).
═══════════════════════════════════════════════════════════ */
(function () {
  'use strict';
  const CQ = window.CQ;
  const C = (CQ.challenges = {});
  const elx = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
  const KEYS = 'ABCDEFGH';

  /* ---------- Lernkarte ---------- */
  C.lern = function (step) {
    const el = elx('div', 'lern card-anim');
    el.innerHTML = `<div class="kicker">${CQ.esc(step.kicker || 'Briefing')}</div>
      <h2>${CQ.esc(step.title || '')}</h2>
      <div class="lc">${step.html || ''}</div>`;
    return { el, isLern: true, ready: () => true, check: () => ({ correct: true, explain: null }) };
  };

  /* ---------- Auswahl-Helfer (für Quiz & Wahr/Falsch) ---------- */
  function buildSelect(question, options, correctIdx, explain, kicker) {
    const el = elx('div', 'card-anim');
    el.innerHTML = `<div class="kicker">${CQ.esc(kicker || 'Frage')}</div>
      <div class="qbig">${question}</div>`;
    const list = elx('div', 'opts'); el.appendChild(list);
    let sel = null, locked = false;
    const nodes = options.map((opt, i) => {
      const o = elx('button', 'opt');
      o.innerHTML = `<span class="key">${KEYS[i]}</span><span class="lbl">${opt}</span>`;
      o.onclick = () => {
        if (locked) return;
        sel = i; CQ.haptic(6);
        nodes.forEach(n => n.classList.remove('sel'));
        o.classList.add('sel');
        api.onChange && api.onChange();
      };
      list.appendChild(o); return o;
    });
    const api = {
      el,
      ready: () => sel !== null,
      check() {
        locked = true;
        const correct = sel === correctIdx;
        nodes.forEach((n, i) => {
          n.classList.remove('sel');
          if (i === correctIdx) n.classList.add('correct');
          else if (i === sel) n.classList.add('wrong');
          else n.classList.add('dim');
        });
        return { correct, explain };
      },
    };
    return api;
  }

  C.quiz = function (step) {
    const opts = step.opts.map(o => CQ.esc(o));
    return buildSelect(CQ.esc(step.q), opts, step.correct, step.explain, step.kicker || 'Frage');
  };

  C.tf = function (step) {
    return buildSelect(CQ.esc(step.q), ['True ✓', 'False ✕'], step.correct ? 0 : 1,
      step.explain, step.kicker || 'True or false?');
  };

  /* ---------- Zuordnen (Match) ---------- */
  C.match = function (step) {
    const el = elx('div', 'card-anim');
    el.innerHTML = `<div class="kicker">Zuordnen</div>
      <div class="qbig">${CQ.esc(step.task || 'Ordne die Paare zu')}</div>`;
    const grid = elx('div', 'match');
    const colL = elx('div', 'col'), colR = elx('div', 'col');
    grid.appendChild(colL); grid.appendChild(colR); el.appendChild(grid);

    const lefts = step.pairs.map((p, i) => ({ text: p[0], id: i }));
    const rights = CQ.shuffle(step.pairs.map((p, i) => ({ text: p[1], id: i })));
    let selL = null, matched = 0, mistakes = 0;
    const lnodes = {}, rnodes = {};

    lefts.forEach(l => {
      const c = elx('button', 'chip', CQ.esc(l.text)); lnodes[l.id] = c;
      c.onclick = () => {
        if (c.classList.contains('matched')) return;
        Object.values(lnodes).forEach(n => n.classList.remove('sel'));
        c.classList.add('sel'); selL = l.id; CQ.haptic(6);
      };
      colL.appendChild(c);
    });
    rights.forEach(r => {
      const c = elx('button', 'chip', CQ.esc(r.text)); rnodes[r.id] = c;
      c.onclick = () => {
        if (c.classList.contains('matched') || selL === null) return;
        if (selL === r.id) {
          lnodes[selL].classList.remove('sel');
          lnodes[selL].classList.add('matched'); c.classList.add('matched');
          matched++; selL = null; CQ.sound('ok'); CQ.haptic(10);
          api.onChange && api.onChange();
        } else {
          mistakes++; CQ.haptic(20);
          c.classList.add('bad'); lnodes[selL] && lnodes[selL].classList.add('bad');
          const bad1 = c, bad2 = lnodes[selL];
          setTimeout(() => { bad1.classList.remove('bad'); bad2 && bad2.classList.remove('bad'); }, 320);
        }
      };
      colR.appendChild(c);
    });

    const api = {
      el,
      ready: () => matched === step.pairs.length,
      check() {
        return { correct: mistakes === 0,
          explain: mistakes === 0 ? (step.explain || 'Alle Paare korrekt!')
            : `${mistakes} Fehlversuch(e). ${step.explain || ''}` };
      },
    };
    return api;
  };

  /* ---------- Reihenfolge (Order/Sort) ---------- */
  C.order = function (step) {
    const el = elx('div', 'card-anim');
    el.innerHTML = `<div class="kicker">Reihenfolge</div>
      <div class="qbig">${CQ.esc(step.task || 'Bringe in die richtige Reihenfolge')}</div>`;
    const list = elx('div', 'order'); el.appendChild(list);
    el.appendChild(elx('div', 'ord-hint', 'Mit ▲ ▼ verschieben'));

    // korrekte Reihenfolge = step.items; Start gemischt (nicht zufällig korrekt)
    let cur = CQ.shuffle(step.items);
    if (cur.join('|') === step.items.join('|') && cur.length > 1) cur = cur.slice().reverse();
    let locked = false;

    function paint() {
      list.innerHTML = '';
      cur.forEach((item, i) => {
        const row = elx('div', 'ord');
        row.innerHTML = `<span class="n">${i + 1}</span><span class="grip">${CQ.esc(item)}</span>`;
        const ctr = elx('div', '', '');
        ctr.style.cssText = 'display:flex;flex-direction:column;gap:2px;margin-left:auto';
        const up = elx('button', '', '▲'), dn = elx('button', '', '▼');
        [up, dn].forEach(b => b.style.cssText = 'font-size:14px;color:var(--ink2);padding:0 6px;line-height:1.1');
        up.onclick = () => { if (locked || i === 0) return; [cur[i - 1], cur[i]] = [cur[i], cur[i - 1]]; CQ.haptic(6); paint(); };
        dn.onclick = () => { if (locked || i === cur.length - 1) return; [cur[i + 1], cur[i]] = [cur[i], cur[i + 1]]; CQ.haptic(6); paint(); };
        ctr.appendChild(up); ctr.appendChild(dn);
        row.appendChild(ctr); list.appendChild(row);
      });
    }
    paint();

    return {
      el,
      ready: () => true,
      check() {
        locked = true;
        const rows = list.querySelectorAll('.ord');
        let correct = true;
        cur.forEach((item, i) => {
          const ok = item === step.items[i];
          rows[i].classList.add(ok ? 'ok' : 'err');
          if (!ok) correct = false;
        });
        const exp = (correct ? '' : `Richtig: ${step.items.map((x, i) => `${i + 1}. ${CQ.esc(x)}`).join(' · ')}. `) + (step.explain || '');
        return { correct, explain: exp };
      },
    };
  };

  /* ---------- Lückentext (Fill) ---------- */
  C.fill = function (step) {
    const el = elx('div', 'card-anim');
    el.innerHTML = `<div class="kicker">Lückentext</div>
      <div class="qbig" style="font-size:16px;color:var(--ink2)">${CQ.esc(step.task || 'Fülle die Lücken')}</div>`;
    const parts = step.text.split('___');
    const sentence = elx('div', 'fill'); el.appendChild(sentence);
    const bankEl = elx('div', 'fill-bank'); el.appendChild(bankEl);

    const blanks = [];      // {node, token|null}
    parts.forEach((p, i) => {
      sentence.appendChild(document.createTextNode(p));
      if (i < parts.length - 1) {
        const b = elx('span', 'blank', '&nbsp;'); b.dataset.idx = i;
        b.onclick = () => {
          if (locked) return;
          const rec = blanks[i];
          if (rec.token) { freeToken(rec.token); rec.token = null; b.innerHTML = '&nbsp;'; refresh(); }
        };
        sentence.appendChild(b); blanks.push({ node: b, token: null });
      }
    });

    let locked = false;
    const bankTokens = CQ.shuffle(step.answers.concat(step.extra || []));
    const tokNodes = bankTokens.map(t => {
      const b = elx('button', 'tok', CQ.esc(t)); b.dataset.tok = t;
      b.onclick = () => {
        if (locked || b.classList.contains('used')) return;
        const slot = blanks.find(x => !x.token);
        if (!slot) return;
        slot.token = t; slot.node.textContent = t; b.classList.add('used');
        CQ.haptic(6); refresh();
      };
      bankEl.appendChild(b); return b;
    });
    function freeToken(t) { const n = tokNodes.find(x => x.dataset.tok === t && x.classList.contains('used')); if (n) n.classList.remove('used'); }
    const api = { el };
    function refresh() { api.onChange && api.onChange(); }
    api.ready = () => blanks.every(b => b.token);
    api.check = function () {
      locked = true; let correct = true;
      blanks.forEach((b, i) => {
        const ok = norm(b.token) === norm(step.answers[i]);
        b.node.style.color = ok ? 'var(--green)' : 'var(--red)';
        b.node.style.borderColor = ok ? 'var(--green)' : 'var(--red)';
        if (!ok) correct = false;
      });
      const exp = (correct ? '' : `Richtig: ${step.answers.map(a => CQ.esc(a)).join(', ')}. `) + (step.explain || '');
      return { correct, explain: exp };
    };
    function norm(s) { return String(s || '').trim().toLowerCase(); }
    return api;
  };

  /* ---------- Mini-Spiel-Delegation ---------- */
  C.mini = function (step) {
    const mk = CQ.minigames && CQ.minigames[step.game];
    if (!mk) {
      const el = elx('div', 'mini', `Minispiel „${CQ.esc(step.game)}" fehlt.`);
      return { el, ready: () => true, check: () => ({ correct: true, explain: '' }) };
    }
    return mk(step);
  };
})();
