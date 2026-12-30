// Отрисовка и проверка всех типов заданий.
// Каждый рендерер возвращает { el, ready(), check() -> Promise<{ ok: true|false|null, correct?: string, extra?: string }> }
// ok === null означает «не оценивается автоматически» (говорение, эссе) — засчитывается как выполненное.

function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'html') el.innerHTML = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'class') el.className = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid instanceof Node ? kid : document.createTextNode(kid));
  return el;
}
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function norm(s) {
  return String(s).toLowerCase().replace(/[’‘`]/g, "'").replace(/[−–—]/g, '-').replace(/ё/g, 'е').replace(/\s+/g, ' ').trim().replace(/[.!]+$/, '');
}
function normLoose(s) { return norm(s).replace(/[’‘]/g, "'").replace(/[^\p{L}\p{N}\s']/gu, '').replace(/\s+/g, ' ').trim(); }
function matchInput(val, answers) {
  const v = norm(val), vc = v.replace(/,/g, '.'), vs = v.replace(/\s/g, '');
  return answers.some((a) => { const n = norm(a); return n === v || n.replace(/,/g, '.') === vc || n.replace(/\s/g, '') === vs; });
}
function wordsSimilarity(a, b) {
  const A = normLoose(a).split(' ').filter(Boolean), B = normLoose(b).split(' ').filter(Boolean);
  if (!B.length) return 0;
  const pool = A.slice(); let hit = 0;
  for (const w of B) { const i = pool.indexOf(w); if (i >= 0) { hit++; pool.splice(i, 1); } }
  return hit / Math.max(B.length, A.length);
}
function countWords(s) { return (s.trim().match(/[\p{L}\p{N}'’-]+/gu) || []).length; }

// ---------- голос ----------
function speak(text, rate = 0.95) {
  if (!('speechSynthesis' in window)) { alert('В этом браузере нет синтеза речи. Открой сайт в Chrome или Safari.'); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text.replace(/^\s*[A-Z][a-z]+:\s*/gm, ''));
  const voices = speechSynthesis.getVoices();
  const v = voices.find((x) => /en-GB/i.test(x.lang)) || voices.find((x) => /^en/i.test(x.lang));
  if (v) u.voice = v;
  u.lang = v ? v.lang : 'en-GB';
  u.rate = rate;
  speechSynthesis.speak(u);
}
if ('speechSynthesis' in window) speechSynthesis.getVoices();
function playButtons(text) {
  return h('div', { class: 'row' },
    h('button', { class: 'btn', onclick: () => speak(text, 0.95) }, '🔊 Слушать'),
    h('button', { class: 'btn ghost', onclick: () => speak(text, 0.7) }, '🐢 Медленно'));
}

// ---------- рендереры ----------
const RENDER = {
  choice(ex, ctx) {
    let sel = -1;
    const btns = ex.options.map((o, i) => h('button', { class: 'opt', text: o, onclick: () => {
      sel = i; btns.forEach((b, j) => b.classList.toggle('sel', j === i)); ctx.onReady();
    } }));
    return {
      el: h('div', {}, ex.q ? h('div', { class: 'q', html: ex.q }) : null, h('div', { class: 'options' }, btns)),
      ready: () => sel >= 0,
      check: async () => ({ ok: sel === ex.answer, correct: ex.options[ex.answer] }),
    };
  },

  input(ex, ctx) {
    const inp = h('input', { type: 'text', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'Твой ответ',
      oninput: () => ctx.onReady(), onkeydown: (e) => { if (e.key === 'Enter') ctx.submit(); } });
    setTimeout(() => inp.focus(), 50);
    return {
      el: h('div', {}, h('div', { class: 'q', html: ex.q }), inp),
      ready: () => inp.value.trim() !== '',
      check: async () => ({ ok: matchInput(inp.value, ex.answer), correct: ex.answer[0] }),
    };
  },

  order(ex, ctx) {
    const answer = [], pool = shuffle(ex.words.map((w, i) => ({ w, i })));
    if (pool.every((p, k) => p.i === k) && pool.length > 1) pool.reverse();
    const ansEl = h('div', { class: 'chips answer' }), poolEl = h('div', { class: 'chips' });
    function draw() {
      ansEl.replaceChildren(...answer.map((p, k) => h('button', { class: 'chip', text: p.w, onclick: () => { answer.splice(k, 1); pool.push(p); draw(); } })));
      poolEl.replaceChildren(...pool.map((p, k) => h('button', { class: 'chip', text: p.w, onclick: () => { pool.splice(k, 1); answer.push(p); draw(); } })));
      ctx.onReady();
    }
    draw();
    return {
      el: h('div', {}, h('div', { class: 'q', html: ex.q || 'Расставь по порядку' }), ansEl, poolEl),
      ready: () => pool.length === 0,
      check: async () => ({ ok: answer.map((p) => p.w).join('\u0001') === ex.words.join('\u0001'), correct: ex.words.join(' → ') }),
    };
  },

  listen(ex, ctx) {
    const inner = RENDER.choice({ ...ex, q: null }, ctx);
    if (ctx.mode !== 'test') setTimeout(() => speak(ex.text), 300);
    return {
      el: h('div', {}, h('div', { class: 'q', html: ex.q || 'Послушай и ответь' }), playButtons(ex.text), h('p'), inner.el),
      ready: inner.ready, check: async () => ({ ...(await inner.check()), extra: `<p class="small"><b>Текст:</b> ${ex.text.replace(/\n/g, '<br>')}</p>` }),
    };
  },

  dictation(ex, ctx) {
    const ta = h('textarea', { placeholder: 'Напиши, что услышала', oninput: () => ctx.onReady(), style: 'min-height:80px' });
    setTimeout(() => speak(ex.text), 300);
    return {
      el: h('div', {}, h('div', { class: 'q', html: ex.q || 'Диктант: напиши, что слышишь' }), playButtons(ex.text), h('p'), ta),
      ready: () => ta.value.trim() !== '',
      check: async () => ({ ok: normLoose(ta.value) === normLoose(ex.text) || wordsSimilarity(ta.value, ex.text) >= 0.9, correct: ex.text }),
    };
  },

  speak(ex, ctx) {
    const box = h('div', {});
    box.append(h('div', { class: 'q', html: ex.prompt }));
    let done = false, heard = '';
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (ex.target) {
      const out = h('p', { class: 'muted' });
      box.append(h('div', { class: 'speak-target', text: ex.target }), h('p'), playButtons(ex.target), h('p'));
      if (SR) {
        box.append(h('button', { class: 'btn ok', onclick: () => {
          const r = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 3;
          out.textContent = '🎙 Говори...';
          r.onresult = (e) => {
            const alts = Array.from(e.results[0]).map((a) => a.transcript);
            heard = alts.sort((a, b) => wordsSimilarity(b, ex.target) - wordsSimilarity(a, ex.target))[0];
            out.textContent = `Я услышала: «${heard}»`; done = true; ctx.onReady();
          };
          r.onerror = () => { out.textContent = 'Не расслышала. Проверь доступ к микрофону и попробуй ещё раз.'; };
          r.start();
        } }, '🎙 Сказать'), out);
      } else {
        box.append(h('p', { class: 'muted small', text: 'Распознавание речи работает в Chrome. Здесь — повтори вслух и запишись, чтобы послушать себя.' }));
        box.append(recorder(() => { done = true; ctx.onReady(); }));
      }
    } else {
      box.append(timerEl(ex.seconds || 60, () => { done = true; ctx.onReady(); }), recorder(() => { done = true; ctx.onReady(); }));
      if (ex.tips && ex.tips.length) box.append(h('details', {}, h('summary', {}, 'Подсказки'), h('ul', {}, ex.tips.map((t) => h('li', { html: t })))));
      box.append(h('button', { class: 'btn ghost small', onclick: () => { done = true; ctx.onReady(); } }, 'Я ответила вслух'));
    }
    return {
      el: box, ready: () => done,
      check: async () => {
        if (ex.target && heard) {
          const s = wordsSimilarity(heard, ex.target);
          return { ok: s >= 0.7, correct: ex.target, extra: `Совпадение: ${Math.round(s * 100)}%` };
        }
        return { ok: null, extra: ex.tips ? '<b>Проверь себя:</b><ul>' + ex.tips.map((t) => `<li>${t}</li>`).join('') + '</ul>' : '' };
      },
    };
  },

  essay(ex, ctx) {
    const key = 'draft:' + (ctx.id || '');
    const ta = h('textarea', { style: 'min-height:260px', placeholder: 'Пиши здесь...', oninput: () => { cnt(); try { localStorage.setItem(key, ta.value); } catch {} ctx.onReady(); } });
    try { ta.value = localStorage.getItem(key) || ''; } catch {}
    const wc = h('span', { class: 'tag' });
    const cnt = () => { const n = countWords(ta.value); wc.textContent = `${n} / ${ex.minWords || 150} слов`; wc.className = 'tag ' + (n >= (ex.minWords || 150) ? 'ok' : ''); };
    cnt();
    const copyBtn = h('button', { class: 'btn ghost small', onclick: () => {
      const text = `Я ученица 8 класса, готовлюсь к IELTS. Проверь моё эссе как экзаменатор IELTS.\n\nЗадание:\n${htmlToText(ex.prompt)}\n\nМоё эссе:\n${ta.value}\n\nОцени по 4 критериям (Task Response, Coherence and Cohesion, Lexical Resource, Grammatical Range and Accuracy) с примерным band 0–9. Покажи мои ошибки и объясни по-русски, как исправить. Не переписывай эссе целиком — дай 3 главных совета.`;
      navigator.clipboard.writeText(text).then(() => { copyBtn.textContent = '✅ Скопировано — вставь в чат с Claude'; });
    } }, '📋 Скопировать для проверки ИИ');
    return {
      el: h('div', {}, h('div', { class: 'q', html: ex.prompt }),
        ex.tips ? h('details', {}, h('summary', {}, 'Критерии и подсказки'), h('ul', {}, ex.tips.map((t) => h('li', { html: t })))) : null,
        h('p'), ta, h('div', { class: 'row', style: 'margin-top:8px' }, wc, copyBtn)),
      ready: () => countWords(ta.value) >= Math.min(40, ex.minWords || 40),
      check: async () => {
        const n = countWords(ta.value);
        ctx.saveEssay && ctx.saveEssay({ prompt: ex.prompt, text: ta.value, words: n });
        try { localStorage.removeItem(key); } catch {}
        let extra = n < (ex.minWords || 150) ? `<p>⚠️ Слов: ${n}, а нужно минимум ${ex.minWords}. На экзамене за короткий ответ снижают балл.</p>` : `<p>Слов: ${n} — объём в порядке 👍</p>`;
        if (ex.tips) extra += '<b>Проверь себя по критериям:</b><ul>' + ex.tips.map((t) => `<li>${t}</li>`).join('') + '</ul>';
        if (ex.sample) extra += `<details><summary>Пример сильного ответа</summary>${ex.sample}</details>`;
        extra += '<p class="small">Твой текст сохранён в профиле. Кнопка «Скопировать для проверки ИИ» даст подробный разбор.</p>';
        return { ok: null, extra };
      },
    };
  },

  jscode(ex, ctx) {
    const ta = codeArea(ex.starter || '', ctx);
    const out = h('div', { class: 'tests' });
    async function run() {
      const res = await runJsTests(ta.value, ex.tests);
      out.replaceChildren(...res.map((r) => h('div', { class: r.pass ? 'pass' : 'fail',
        text: `${r.pass ? '✓' : '✗'} ${r.call} → ${r.error ? 'ошибка: ' + r.error : JSON.stringify(r.got)}${r.pass ? '' : ' (ждём ' + JSON.stringify(r.expect) + ')'}` })));
      return res;
    }
    return {
      el: h('div', {}, h('div', { class: 'q', html: ex.q }), ta, h('div', { class: 'row', style: 'margin:8px 0' }, h('button', { class: 'btn ghost small', onclick: run }, '▶ Запустить тесты')), out),
      ready: () => ta.value.trim() !== '',
      check: async () => {
        const res = await run();
        const ok = res.every((r) => r.pass);
        return { ok, correct: ok ? '' : 'Не все тесты прошли — смотри список выше', extra: ok ? '' : solutionHtml(ex) };
      },
    };
  },

  htmlcode(ex, ctx) {
    const ta = codeArea(ex.starter || '', ctx);
    const frame = h('iframe', { class: 'preview', sandbox: 'allow-same-origin' });
    const out = h('div', { class: 'tests' });
    let t;
    const refresh = () => { clearTimeout(t); t = setTimeout(() => { frame.srcdoc = ta.value; }, 300); };
    ta.addEventListener('input', refresh); setTimeout(refresh, 0);
    function runChecks() {
      return new Promise((resolve) => {
        frame.onload = () => {
          const doc = frame.contentDocument;
          const res = ex.checks.map((c) => {
            let els = [];
            try { els = Array.from(doc.querySelectorAll(c.selector)); } catch {}
            let pass = c.count != null ? els.length === c.count : els.length > 0;
            if (pass && c.text) pass = els.some((e) => norm(e.textContent).includes(norm(c.text)));
            return { pass, c };
          });
          out.replaceChildren(...res.map((r) => h('div', { class: r.pass ? 'pass' : 'fail', text: `${r.pass ? '✓' : '✗'} ${r.c.hint || r.c.selector}` })));
          resolve(res);
        };
        frame.srcdoc = ta.value;
      });
    }
    return {
      el: h('div', {}, h('div', { class: 'q', html: ex.q }), ta, h('p', { class: 'small muted' }, 'Результат:'), frame, out),
      ready: () => ta.value.trim() !== '',
      check: async () => {
        const res = await runChecks();
        const ok = res.every((r) => r.pass);
        return { ok, correct: 'Не все проверки прошли — смотри список выше', extra: ok ? '' : solutionHtml(ex) };
      },
    };
  },
};

function escapeHtml(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function solutionHtml(ex) {
  return ex.solution ? `<details><summary>Подсмотреть решение (сначала попробуй исправить сама!)</summary><pre><code>${escapeHtml(ex.solution)}</code></pre></details>` : '';
}
function htmlToText(html) { const d = document.createElement('div'); d.innerHTML = html; return d.textContent.trim(); }

function codeArea(starter, ctx) {
  const ta = h('textarea', { class: 'code', spellcheck: 'false', autocapitalize: 'off', oninput: () => ctx.onReady() });
  ta.value = starter;
  ta.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') { e.preventDefault(); const s = ta.selectionStart; ta.setRangeText('  ', s, ta.selectionEnd, 'end'); }
  });
  return ta;
}

function timerEl(seconds, onEnd) {
  const t = h('div', { class: 'timer', text: fmt(seconds) });
  let left = seconds, id = null;
  const btn = h('button', { class: 'btn small', onclick: () => {
    if (id) return;
    btn.textContent = 'Говори!';
    id = setInterval(() => { left--; t.textContent = fmt(left); if (left <= 0) { clearInterval(id); btn.textContent = 'Время вышло'; onEnd(); } }, 1000);
  } }, '⏱ Старт таймера');
  function fmt(s) { return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
  return h('div', { class: 'row', style: 'margin:10px 0' }, t, btn);
}

function recorder(onDone) {
  const wrap = h('div', { class: 'row', style: 'margin:10px 0' });
  if (!navigator.mediaDevices || !window.MediaRecorder) return wrap;
  let rec = null, chunks = [];
  const audio = h('audio', { controls: true, style: 'display:none;max-width:100%' });
  const btn = h('button', { class: 'btn ghost small', onclick: async () => {
    if (rec && rec.state === 'recording') { rec.stop(); return; }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      rec = new MediaRecorder(stream); chunks = [];
      rec.ondataavailable = (e) => chunks.push(e.data);
      rec.onstop = () => { stream.getTracks().forEach((t) => t.stop()); audio.src = URL.createObjectURL(new Blob(chunks)); audio.style.display = ''; btn.textContent = '⏺ Записать заново'; onDone(); };
      rec.start(); btn.textContent = '⏹ Стоп';
    } catch { btn.textContent = 'Нет доступа к микрофону'; }
  } }, '⏺ Записать себя');
  wrap.append(btn, audio);
  return wrap;
}

// Код ученицы выполняется в отдельном Worker, чтобы бесконечный цикл не завесил страницу.
function runJsTests(code, tests) {
  const src = `onmessage = (m) => {
    const logs = []; const console = { log: (...a) => logs.push(a.join(' ')) };
    let fn;
    try { fn = new Function('console', m.data.code + '\\n;return (__c) => eval(__c);'); }
    catch (e) { postMessage(m.data.tests.map(t => ({ call: t.call, error: 'синтаксис: ' + e.message }))); return; }
    let ev; try { ev = fn(console); } catch (e) { postMessage(m.data.tests.map(t => ({ call: t.call, error: e.message }))); return; }
    postMessage(m.data.tests.map(t => { try { return { call: t.call, got: ev(t.call) }; } catch (e) { return { call: t.call, error: e.message }; } }));
  };`;
  return new Promise((resolve) => {
    const w = new Worker(URL.createObjectURL(new Blob([src], { type: 'text/javascript' })));
    const timer = setTimeout(() => { w.terminate(); resolve(tests.map((t) => ({ ...t, pass: false, error: 'код работает слишком долго (бесконечный цикл?)' }))); }, 2500);
    w.onmessage = (m) => {
      clearTimeout(timer); w.terminate();
      resolve(m.data.map((r, i) => ({ ...r, expect: tests[i].expect, pass: !r.error && JSON.stringify(r.got) === JSON.stringify(tests[i].expect) })));
    };
    w.postMessage({ code, tests: tests.map((t) => ({ call: t.call })) });
  });
}
