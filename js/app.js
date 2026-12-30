// Прокачка — главный файл: прогресс, экраны, тест, уроки, напоминания.
const KEY = 'prokachka-v1';
const LEVEL_NAMES = { 1: 'База', 2: 'Средний', 3: 'Продвинутый' };
const ENG_CEFR = { 1: 'A2–B1', 2: 'B1', 3: 'B1+–B2' };
const app = document.getElementById('app');

// ---------- состояние ----------
function defaultState() {
  return { name: '', placementDone: false, levels: {}, done: {}, xp: 0, streak: { count: 0, last: null },
    days: {}, mistakes: [], essays: [], settings: { remindTime: '15:00', holidayExtra: true, notify: false } };
}
let state;
try { state = Object.assign(defaultState(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch { state = defaultState(); }
function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch {} updateTop(); }

function subjects() { return SUBJECT_ORDER.filter((id) => SUBJECTS[id]).map((id) => SUBJECTS[id]); }
function level(sid) { return state.levels[sid] || 1; }
function day(d = today()) { return (state.days[d] ||= { min: {}, xp: 0, met: false }); }
function streakNow() { const s = state.streak; return s.last === today() || s.last === addDays(today(), -1) ? s.count : 0; }
function playerLevel() { return Math.floor(Math.sqrt(state.xp / 40)) + 1; }

function updateTop() {
  document.getElementById('st-streak').textContent = '🔥 ' + streakNow();
  document.getElementById('st-xp').textContent = '⭐ ' + state.xp;
}

// ---------- курс ----------
function lessonsOf(sid, skill) {
  const s = SUBJECTS[sid]; if (!s) return [];
  const out = [];
  for (const u of s.units) for (const l of u.lessons) if (!skill || l.skill === skill) out.push({ lesson: l, unit: u, subject: s });
  return out;
}
function nextLesson(sid, skill) {
  const all = lessonsOf(sid, skill); if (!all.length) return null;
  const lv = level(sid);
  return all.find((x) => (x.unit.always || x.unit.level >= lv) && !state.done[x.lesson.id])
    || all.find((x) => !state.done[x.lesson.id])
    || all.slice().sort((a, b) => state.done[a.lesson.id].score - state.done[b.lesson.id].score)[0];
}
function subjectProgress(sid) {
  const all = lessonsOf(sid); const d = all.filter((x) => state.done[x.lesson.id]).length;
  return { done: d, total: all.length };
}

// ---------- день, цель, серия ----------
function blockDone(b, d = today()) {
  const m = day(d).min;
  if (b.subject === 'review') return (m.review || 0) >= b.minutes || (d === today() && state.mistakes.length === 0);
  return (m[blockKey(b)] || 0) >= b.minutes;
}
function credit(sid, skill, minutes, xp) {
  const d = day();
  d.min[sid] = (d.min[sid] || 0) + minutes;
  if (skill) d.min[`${sid}:${skill}`] = (d.min[`${sid}:${skill}`] || 0) + minutes;
  d.xp += xp; state.xp += xp;
  const plan = planFor(today(), state.settings);
  if (!d.met && plan.blocks.filter((b) => !b.extra).every((b) => blockDone(b))) {
    d.met = true;
    const s = state.streak;
    s.count = s.last === addDays(today(), -1) ? s.count + 1 : (s.last === today() ? s.count : 1);
    s.last = today();
    return true;
  }
  return false;
}

// ---------- роутер ----------
const routes = [
  [/^#?\/?$/, screenToday], [/^#\/course$/, screenCourse], [/^#\/subject\/(\w+)$/, screenSubject],
  [/^#\/lesson\/([\w-]+)$/, (id) => startLesson(id)], [/^#\/review$/, screenReview], [/^#\/review\/go$/, startReview],
  [/^#\/calendar$/, screenCalendar], [/^#\/profile$/, screenProfile], [/^#\/test$/, startTest], [/^#\/welcome$/, screenWelcome],
  [/^#\/links$/, screenLinks],
];
function route() {
  if (window.speechSynthesis) speechSynthesis.cancel();
  const hash = location.hash || '#/';
  if (!state.placementDone && !/^#\/(test|welcome)/.test(hash)) { location.hash = '#/welcome'; return; }
  document.querySelectorAll('.nav a').forEach((a) => a.classList.toggle('active', hash.startsWith(a.getAttribute('href')) && (a.getAttribute('href') !== '#/' || hash === '#/' )));
  for (const [re, fn] of routes) { const m = hash.match(re); if (m) { app.replaceChildren(); window.scrollTo(0, 0); fn(...m.slice(1)); return; } }
  location.hash = '#/';
}
window.addEventListener('hashchange', route);
function setNav(show) { document.getElementById('nav').style.display = show ? '' : 'none'; }

// ---------- приветствие ----------
function screenWelcome() {
  setNav(false);
  const name = h('input', { type: 'text', placeholder: 'Как тебя зовут?', value: state.name || '' });
  const time = h('input', { type: 'time', value: state.settings.remindTime });
  const total = subjects().reduce((a, s) => a + s.placement.length, 0);
  app.append(
    h('div', { class: 'big-emoji' }, '🚀'),
    h('h1', { style: 'text-align:center' }, 'Привет! Это «Прокачка»'),
    h('div', { class: 'card' },
      h('p', {}, 'Здесь ты прокачаешь английский (по мотивам IELTS: чтение, аудирование, говорение, эссе), математику (по мотивам SAT), химию, программирование, JavaScript, HTML, искусственный интеллект, Arduino, логику и общий кругозор. В английском есть отдельный раздел про сокращения (I’m, don’t, e.g., ASAP).'),
      h('p', {}, '📅 Обычный день — ', h('b', {}, '1 час'), ' после школы. Каникулы — ', h('b', {}, 'минимум 2 часа английского'), ' (30 минут на каждый навык).'),
      h('p', {}, `Сначала — входной тест (${total} вопросов, ~30 минут). По нему я соберу курс под твой уровень. Если не знаешь ответ — смело жми «Не знаю», так тест точнее.`)),
    h('div', { class: 'card' },
      h('label', {}, h('b', {}, 'Имя'), name), h('p'),
      h('label', {}, h('b', {}, 'Во сколько напоминать заниматься?'), h('div', { class: 'small muted' }, 'Через час-два после окончания уроков'), time)),
    h('button', { class: 'btn wide', onclick: () => {
      state.name = name.value.trim(); state.settings.remindTime = time.value || '15:00'; save();
      location.hash = '#/test';
    } }, 'Начать тест →'));
}

// ---------- входной тест ----------
function startTest() {
  setNav(false);
  const list = subjects();
  const answers = {}; // sid -> {lvl: [correct, total]}
  let si = 0, qi = 0;
  function finishSubject(sid) {
    const a = answers[sid] || {};
    const r = (l) => (a[l] ? a[l][0] / a[l][1] : 0);
    let lv = 1;
    if (r(1) >= 0.5 && r(2) >= 0.75) lv = 2;
    if (lv === 2 && r(3) >= 0.5) lv = 3;
    state.levels[sid] = lv;
  }
  function next() {
    if (qi >= list[si].placement.length) { finishSubject(list[si].id); si++; qi = 0; }
    if (si >= list.length) { state.placementDone = true; state.testDate = today(); save(); return showResults(); }
    if (qi === 0) return intro();
    question();
  }
  function intro() {
    const s = list[si];
    app.replaceChildren(
      h('div', { class: 'lesson-top' }, h('div', { class: 'bar' }, h('i', { style: `width:${(si / list.length) * 100}%` })), h('span', { class: 'small muted' }, `${si + 1}/${list.length}`)),
      h('div', { class: 'big-emoji' }, s.icon), h('h1', { style: 'text-align:center' }, s.title),
      h('p', { class: 'muted', style: 'text-align:center' }, `${s.placement.length} вопросов: от простых к сложным.`),
      h('div', { class: 'row', style: 'justify-content:center' },
        h('button', { class: 'btn', onclick: question }, 'Поехали'),
        h('button', { class: 'btn ghost', onclick: () => { state.levels[s.id] = 1; si++; qi = 0; next(); } }, 'Пропустить предмет')));
  }
  function question() {
    const s = list[si], ex = s.placement[qi];
    const r = RENDER[ex.type](ex, { mode: 'test', onReady: () => { btn.disabled = !r.ready(); }, submit: () => !btn.disabled && answer() });
    const record = (ok) => { const a = (answers[s.id] ||= {}); const l = (a[ex.level] ||= [0, 0]); l[1]++; if (ok) l[0]++; qi++; next(); };
    const answer = async () => { const res = await r.check(); record(res.ok === true); };
    const btn = h('button', { class: 'btn', disabled: true, onclick: answer }, 'Ответить');
    app.replaceChildren(
      h('div', { class: 'lesson-top' }, h('div', { class: 'bar' }, h('i', { style: `width:${((si + qi / s.placement.length) / list.length) * 100}%` })), h('span', { class: 'small muted' }, `${s.icon} ${qi + 1}/${s.placement.length}`)),
      r.el,
      h('div', { class: 'checkbar' }, h('div', { class: 'in' }, h('button', { class: 'btn ghost', onclick: () => record(false) }, 'Не знаю'), btn)));
  }
  next();
}

function showResults() {
  setNav(false);
  app.replaceChildren(
    h('div', { class: 'big-emoji' }, '🎉'),
    h('h1', { style: 'text-align:center' }, 'Тест пройден! Твой курс готов'),
    h('div', { class: 'card' }, subjects().map((s) => h('div', { class: 'row', style: 'margin:8px 0' },
      h('span', { style: 'font-size:24px' }, s.icon), h('span', { class: 'grow' }, h('b', {}, s.title)),
      h('span', { class: 'tag gold' }, LEVEL_NAMES[level(s.id)] + (s.id === 'english' ? ` (${ENG_CEFR[level(s.id)]})` : ''))))),
    h('div', { class: 'card' },
      h('p', {}, 'Курс начинается с твоего уровня. Более простые уроки помечены «зачтено» — их можно пройти для повторения.'),
      h('p', {}, 'Каждый день «Сегодня» показывает план: в школьные дни — английский (навык дня), математика и ещё один предмет по 20 минут. В каникулы — 4 × 30 минут английского + бонус.')),
    h('button', { class: 'btn wide', onclick: () => { location.hash = '#/'; } }, 'К плану на сегодня →'));
}

// ---------- сегодня ----------
const BLOCK_ICON = { review: '🔁' };
function blockTitle(b) {
  if (b.subject === 'review') return 'Работа над ошибками';
  const s = SUBJECTS[b.subject];
  return (s ? s.title : b.subject) + (b.skill ? ' · ' + SKILL_NAMES[b.skill] : '');
}
function screenToday() {
  setNav(true);
  const d = today(), plan = planFor(d, state.settings), dd = day(d);
  const main = plan.blocks.filter((b) => !b.extra);
  const goal = planMinutes(plan);
  const doneMin = main.reduce((a, b) => a + Math.min(b.minutes, b.subject === 'review' ? (dd.min.review || 0) : (dd.min[blockKey(b)] || 0)), 0);
  const typeText = plan.type === 'holiday' ? `🏖 ${plan.holiday.name} (до ${fmtDate(plan.holiday.to)}) — 2 часа английского` : plan.type === 'sunday' ? '☀️ Воскресенье — лёгкий день и повторение' : '🎒 Школьный день — 1 час';
  app.append(
    h('div', { class: 'card hero' },
      h('div', { style: 'font-size:22px;font-weight:900' }, `Привет${state.name ? ', ' + state.name : ''}! 👋`),
      h('div', { class: 'muted' }, typeText),
      h('div', { class: 'row', style: 'margin-top:12px' }, h('div', { class: 'bar grow' }, h('i', { style: `width:${Math.min(100, (doneMin / goal) * 100)}%` })), h('b', {}, `${doneMin}/${goal} мин`)),
      dd.met ? h('div', { style: 'margin-top:8px;font-weight:800' }, `✅ Цель дня выполнена! Серия: ${streakNow()} 🔥`) : null),
    reminderBanner());
  for (const b of plan.blocks) app.append(blockCard(b));
  app.append(h('p', { class: 'small muted', style: 'text-align:center' }, 'Хочешь больше? Любой предмет — во вкладке «Курс».'));
}
function blockCard(b) {
  const done = blockDone(b);
  const have = b.subject === 'review' ? (day().min.review || 0) : (day().min[blockKey(b)] || 0);
  const s = SUBJECTS[b.subject];
  let action;
  if (b.subject === 'review') {
    action = state.mistakes.length ? h('a', { class: 'btn small', href: '#/review/go' }, `Повторить (${state.mistakes.length})`) : h('span', { class: 'tag ok' }, 'Ошибок нет 💪');
  } else {
    const nx = nextLesson(b.subject, b.skill);
    action = nx ? h('a', { class: 'btn small' + (done ? ' ghost' : ''), href: '#/lesson/' + nx.lesson.id }, done ? 'Ещё урок' : 'Начать') : h('span', { class: 'tag' }, 'нет уроков');
    var lessonName = nx ? nx.lesson.title : '';
  }
  return h('div', { class: 'card block' + (done ? ' done' : '') },
    h('div', { class: 'ico' }, done ? '✅' : (BLOCK_ICON[b.subject] || (s && s.icon) || '📘')),
    h('div', { class: 'grow' },
      h('div', { style: 'font-weight:800' }, blockTitle(b), b.extra ? h('span', { class: 'tag gold', style: 'margin-left:6px' }, 'бонус') : null),
      h('div', { class: 'small muted' }, `${Math.min(have, b.minutes)}/${b.minutes} мин` + (lessonName ? ' · ' + lessonName : ''))),
    action);
}
function fmtDate(s) { const d = parseYmd(s); return d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long' }); }

// ---------- курс и предметы ----------
function screenCourse() {
  setNav(true);
  app.append(h('h1', {}, 'Мой курс'),
    h('div', { class: 'subjects' }, subjects().map((s) => {
      const p = subjectProgress(s.id);
      return h('a', { class: 'card subj', href: '#/subject/' + s.id },
        h('div', { class: 'big' }, s.icon), h('div', { style: 'font-weight:800' }, s.title),
        h('div', { class: 'small muted' }, s.subtitle || ''), h('div', { class: 'bar', style: 'margin:8px 0 4px' }, h('i', { style: `width:${(p.done / p.total) * 100}%` })),
        h('div', { class: 'small muted' }, `${p.done}/${p.total} · ${LEVEL_NAMES[level(s.id)]}`));
    })),
    h('p', {}, h('a', { href: '#/links' }, '🔗 Полезные бесплатные ресурсы (учебники, тесты IELTS и SAT, симулятор Arduino)')));
}
function screenSubject(sid) {
  setNav(true);
  const s = SUBJECTS[sid]; if (!s) { location.hash = '#/course'; return; }
  const nx = nextLesson(sid);
  const skillSel = sid === 'english' ? h('select', { onchange: (e) => draw(e.target.value) },
    h('option', { value: '' }, 'Все навыки'), Object.entries(SKILL_NAMES).map(([k, v]) => h('option', { value: k }, v))) : null;
  const path = h('div', { class: 'path' });
  function draw(skill) {
    path.replaceChildren();
    for (const u of s.units) {
      const ls = u.lessons.filter((l) => !skill || l.skill === skill);
      if (!ls.length) continue;
      path.append(h('div', { class: 'unit-head', style: `background:${s.color || '#7c4dff'}` },
        `Раздел ${u.level}: ${u.title}`, h('div', { class: 'small', style: 'opacity:.85;font-weight:700' }, LEVEL_NAMES[u.level] + (u.always ? ' · для всех уровней' : u.level < level(sid) ? ' · зачтено по тесту' : ''))));
      for (const l of ls) {
        const d = state.done[l.id];
        const cls = d ? 'done' : (nx && nx.lesson.id === l.id ? 'next' : (u.level < level(sid) && !u.always ? 'skipped' : ''));
        path.append(h('a', { class: 'lesson-dot ' + cls, href: '#/lesson/' + l.id },
          h('div', { class: 'c' }, d ? (d.score >= 0.8 ? '👑' : '⭐') : (cls === 'next' ? '▶' : (l.skill ? skillIcon(l.skill) : '•'))),
          h('div', { class: 'grow' }, h('div', { style: 'font-weight:800' }, l.title),
            h('div', { class: 'small muted' }, `${l.minutes || 15} мин · ${l.exercises.length} заданий` + (d ? ` · лучший результат ${Math.round(d.score * 100)}%` : '')))));
      }
    }
  }
  app.append(h('div', { class: 'row' }, h('a', { href: '#/course' }, '← Курс')),
    h('h1', {}, `${s.icon} ${s.title}`), s.subtitle ? h('p', { class: 'muted' }, s.subtitle) : null,
    h('div', { class: 'row' }, h('span', { class: 'grow' }, 'Уровень: ', h('b', {}, LEVEL_NAMES[level(sid)])),
      h('select', { style: 'width:auto', onchange: (e) => { state.levels[sid] = +e.target.value; save(); route(); } },
        [1, 2, 3].map((v) => h('option', { value: v, selected: v === level(sid) }, 'Начать с: ' + LEVEL_NAMES[v])))),
    skillSel ? h('p', {}, skillSel) : null, path);
  draw('');
}
function skillIcon(s) { return { reading: '📖', listening: '🎧', speaking: '🗣', writing: '✍️', grammar: '🧩' }[s] || '•'; }

// ---------- урок ----------
function startLesson(id) {
  const x = LESSONS[id]; if (!x) { location.hash = '#/course'; return; }
  const { lesson, subject } = x;
  setNav(false);
  const intro = [h('div', { class: 'lesson-top' }, h('button', { class: 'x', onclick: () => history.back() }, '✕'), h('b', { class: 'grow' }, `${subject.icon} ${lesson.title}`))];
  if (lesson.theory) intro.push(h('div', { class: 'card', html: lesson.theory }));
  if (lesson.article) intro.push(h('h2', {}, '📖 Прочитай текст'), h('div', { class: 'article', html: lesson.article }));
  intro.push(h('div', { style: 'height:80px' }), h('div', { class: 'checkbar' }, h('div', { class: 'in' }, h('button', { class: 'btn', onclick: () => runExercises({
    title: lesson.title, items: lesson.exercises.map((e, i) => ({ e, ref: { l: id, i } })), article: lesson.article, theory: lesson.theory,
    onFinish: (r) => finishLesson(x, r),
  }) }, 'Начать задания →'))));
  app.replaceChildren(...intro);
}

function runExercises(cfg) {
  const queue = cfg.items.map((it) => ({ ...it, retry: false }));
  const total = queue.length;
  let pos = 0, graded = 0, correct = 0, doneCount = 0;
  const wrong = [], right = [];
  function step() {
    if (pos >= queue.length) return cfg.onFinish({ graded, correct, wrong, right });
    const it = queue[pos];
    const top = h('div', { class: 'lesson-top' }, h('button', { class: 'x', onclick: () => { if (confirm('Выйти из урока? Прогресс урока не сохранится.')) history.back(); } }, '✕'),
      h('div', { class: 'bar' }, h('i', { style: `width:${(doneCount / total) * 100}%` })));
    const extras = [];
    if (cfg.article) {
      const art = h('div', { class: 'article', html: cfg.article, style: 'display:none;margin-bottom:12px' });
      extras.push(h('button', { class: 'btn ghost small', style: 'margin-bottom:10px', onclick: () => { art.style.display = art.style.display ? '' : 'none'; } }, '📄 Текст'), art);
    }
    if (it.retry) extras.push(h('div', { class: 'tag gold', style: 'margin-bottom:8px' }, 'Повтор ошибки'));
    const btn = h('button', { class: 'btn', disabled: true }, 'Проверить');
    const r = RENDER[it.e.type](it.e, { mode: 'lesson', id: it.ref.l + ':' + it.ref.i, onReady: () => { btn.disabled = !r.ready(); }, submit: () => !btn.disabled && btn.click(),
      saveEssay: (e) => { state.essays.unshift({ ...e, date: today(), lesson: it.ref.l }); save(); } });
    const bar = h('div', { class: 'checkbar' }, h('div', { class: 'in' }, btn));
    btn.onclick = async () => {
      btn.disabled = true;
      const res = await r.check();
      if (!it.retry && res.ok !== null) { graded++; if (res.ok) correct++; }
      if (res.ok === false) { if (!it.retry) { wrong.push(it.ref); queue.push({ ...it, retry: true }); } }
      else { doneCount++; if (res.ok && (!it.retry || cfg.review)) right.push(it.ref); }
      const cls = res.ok === true ? 'ok' : res.ok === false ? 'bad' : 'info';
      const title = res.ok === true ? pick(['Отлично! 🎉', 'Верно! ✨', 'Супер! 💪', 'Так держать! 🚀']) : res.ok === false ? 'Не совсем 🙈' : 'Готово ✍️';
      const fb = h('div', { class: 'feedback ' + cls }, h('div', { class: 'in' }, h('h3', {}, title),
        h('div', { class: 'explain' },
          res.ok === false && res.correct ? h('p', {}, h('b', {}, 'Правильно: '), res.correct) : null,
          res.extra ? h('div', { html: res.extra }) : null,
          it.e.explain ? h('div', { html: it.e.explain }) : null,
          res.ok === false ? h('p', { class: 'small muted' }, 'Это задание вернётся в конце урока.') : null),
        h('button', { class: 'btn wide ' + (cls === 'bad' ? 'bad' : cls === 'ok' ? 'ok' : ''), onclick: () => { pos++; step(); } }, 'Дальше')));
      bar.replaceWith(fb);
      fb.querySelector('button').focus();
    };
    btn.disabled = !r.ready();
    app.replaceChildren(top, ...extras, r.el, h('div', { style: 'height:45vh' }), bar);
    window.scrollTo(0, 0);
  }
  step();
}
function pick(a) { return a[Math.floor(Math.random() * a.length)]; }

function addMistakes(refs) { for (const r of refs) if (!state.mistakes.some((m) => m.l === r.l && m.i === r.i)) state.mistakes.push(r); }
function removeMistakes(refs) { state.mistakes = state.mistakes.filter((m) => !refs.some((r) => r.l === m.l && r.i === m.i)); }

function finishLesson(x, r) {
  const { lesson, subject } = x;
  const score = r.graded ? r.correct / r.graded : 1;
  const prev = state.done[lesson.id];
  state.done[lesson.id] = { score: Math.max(score, prev ? prev.score : 0), date: today() };
  addMistakes(r.wrong); removeMistakes(r.right);
  const xp = 10 + r.correct * 2 + (score === 1 ? 5 : 0);
  const met = credit(subject.id, lesson.skill, lesson.minutes || 15, xp);
  save();
  doneScreen({ title: lesson.title, score, graded: r.graded, correct: r.correct, xp, met, again: '#/lesson/' + lesson.id });
}
function doneScreen(o) {
  setNav(false);
  const pct = Math.round(o.score * 100);
  app.replaceChildren(
    h('div', { class: 'big-emoji' }, o.met ? '🏆' : pct >= 80 ? '🌟' : pct >= 50 ? '👍' : '💪'),
    h('h1', { style: 'text-align:center' }, o.met ? 'Цель дня выполнена!' : 'Урок пройден!'),
    h('div', { class: 'card', style: 'text-align:center' },
      o.graded ? h('p', {}, `Правильно с первой попытки: ${o.correct} из ${o.graded} (${pct}%)`) : null,
      h('p', { style: 'font-size:22px;font-weight:900' }, `+${o.xp} ⭐`),
      o.met ? h('p', {}, `Серия: ${streakNow()} 🔥 дней подряд`) : null,
      pct < 60 && o.graded ? h('p', { class: 'muted' }, 'Ошибки сохранены во вкладке «Ошибки» — повтори их позже, так запоминается лучше всего.') : null),
    h('div', { class: 'row', style: 'justify-content:center' },
      h('a', { class: 'btn', href: '#/' }, 'К плану'), o.again ? h('a', { class: 'btn ghost', href: o.again, onclick: () => setTimeout(route, 0) }, 'Ещё раз') : null));
}

// ---------- ошибки ----------
function mistakeItems() { return state.mistakes.filter((m) => LESSONS[m.l] && LESSONS[m.l].lesson.exercises[m.i]); }
function screenReview() {
  setNav(true);
  const items = mistakeItems();
  app.append(h('h1', {}, '🔁 Работа над ошибками'),
    h('p', { class: 'muted' }, 'Сюда попадают задания, где ты ошиблась. Ответишь верно — задание уйдёт из списка. Повторение через время — лучший способ запомнить надолго.'));
  if (!items.length) { app.append(h('div', { class: 'card', style: 'text-align:center' }, h('div', { class: 'big-emoji' }, '✨'), 'Ошибок нет!')); return; }
  const by = {};
  for (const m of items) { const s = LESSONS[m.l].subject; by[s.id] = (by[s.id] || 0) + 1; }
  app.append(h('div', { class: 'card' }, Object.entries(by).map(([sid, n]) => h('div', {}, `${SUBJECTS[sid].icon} ${SUBJECTS[sid].title}: ${n}`))),
    h('a', { class: 'btn wide', href: '#/review/go' }, `Повторить (до 10 заданий)`));
}
function startReview() {
  const items = shuffle(mistakeItems()).slice(0, 10);
  if (!items.length) { location.hash = '#/review'; return; }
  setNav(false);
  runExercises({ review: true, items: items.map((m) => ({ e: LESSONS[m.l].lesson.exercises[m.i], ref: m })), onFinish: (r) => {
    removeMistakes(r.right);
    const xp = 5 + r.correct * 2;
    const met = credit('review', null, Math.max(5, items.length * 1.5 | 0), xp);
    save();
    doneScreen({ score: r.graded ? r.correct / r.graded : 1, graded: r.graded, correct: r.correct, xp, met, again: state.mistakes.length ? '#/review/go' : null });
  } });
}

// ---------- календарь и напоминания ----------
function screenCalendar() {
  setNav(true);
  app.append(h('h1', {}, '📅 План и каникулы'));
  const now = parseYmd(today());
  for (let k = 0; k < 2; k++) app.append(monthGrid(new Date(now.getFullYear(), now.getMonth() + k, 1)));
  app.append(h('p', { class: 'small muted' }, '🟥 каникулы (2+ часа английского) · 🟩 цель дня выполнена · рамка — сегодня'),
    h('div', { class: 'card' }, h('h3', {}, 'Каникулы 2026–2027 (Бишкек)'),
      HOLIDAYS.map((x) => h('div', {}, `${x.name}: ${fmtDate(x.from)} – ${fmtDate(x.to)}`)),
      h('p', { class: 'small muted' }, 'По данным Минпросвещения КР. Если даты изменят — напиши, обновлю.')),
    h('div', { class: 'card' }, h('h3', {}, 'Неделя в школьное время (1 час)'),
      h('div', { style: 'overflow-x:auto' }, h('table', { class: 'small' }, h('tr', {}, h('th', {}, 'День'), h('th', {}, 'Английский 20′'), h('th', {}, '20′'), h('th', {}, '20′')),
        [1, 2, 3, 4, 5, 6].map((wd) => h('tr', {}, h('td', {}, ['', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'][wd]), h('td', {}, SKILL_NAMES[ENG_ROT[wd]]), h('td', {}, 'Математика'), h('td', {}, SUBJECTS[OTHER_ROT[wd]] ? SUBJECTS[OTHER_ROT[wd]].title : OTHER_ROT[wd]))),
        h('tr', {}, h('td', {}, 'Вс'), h('td', {}, 'Grammar'), h('td', {}, 'Ошибки 15′'), h('td', {}, 'Логика / Общее развитие 25′ (по очереди)'))))),
    reminderCard());
}
function monthGrid(first) {
  const grid = h('div', { class: 'cal' }, ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((d) => h('div', { class: 'muted' }, d)));
  const offset = (first.getDay() + 6) % 7;
  for (let i = 0; i < offset; i++) grid.append(h('div'));
  const m = first.getMonth();
  for (let d = new Date(first); d.getMonth() === m; d.setDate(d.getDate() + 1)) {
    const s = ymd(d);
    const cls = [state.days[s] && state.days[s].met ? 'met' : dayType(s) === 'holiday' ? 'h' : '', s === today() ? 't' : ''].join(' ');
    grid.append(h('div', { class: cls, title: holidayOf(s) ? holidayOf(s).name : '' }, String(d.getDate())));
  }
  return h('div', { class: 'card' }, h('h3', { style: 'margin-top:0;text-transform:capitalize' }, first.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' }).replace(/\s*г\.?$/, '')), grid);
}
function reminderCard() {
  const time = h('input', { type: 'time', value: state.settings.remindTime, style: 'width:auto', onchange: (e) => { state.settings.remindTime = e.target.value; save(); scheduleReminder(); } });
  const extra = h('input', { type: 'checkbox', checked: state.settings.holidayExtra !== false, onchange: (e) => { state.settings.holidayExtra = e.target.checked; save(); } });
  return h('div', { class: 'card' }, h('h3', {}, '⏰ Напоминалки'),
    h('div', { class: 'row' }, h('span', { class: 'grow' }, 'Время занятий'), time),
    h('label', { class: 'row', style: 'margin:10px 0' }, extra, h('span', {}, 'В каникулы добавлять бонус-блок 30 минут (математика или другой предмет)')),
    h('p', {}, h('b', {}, 'Самый надёжный способ'), ' — добавить расписание в календарь телефона: он напомнит, даже если сайт закрыт. Каждое событие подписано: что учить в этот день.'),
    h('button', { class: 'btn wide', onclick: downloadIcs }, '📲 Скачать расписание в календарь (.ics)'),
    h('p', { class: 'small muted' }, 'iPhone: открой файл → «Добавить все». Android: открой файл в Google Календаре.'),
    h('p', {}, 'Уведомления в браузере работают, пока сайт открыт во вкладке.'),
    h('button', { class: 'btn ghost wide', onclick: enableNotify }, state.settings.notify ? '🔔 Уведомления включены' : '🔔 Включить уведомления браузера'));
}
function reminderBanner() {
  if (day().met) return null;
  const [hh, mm] = (state.settings.remindTime || '15:00').split(':').map(Number);
  const n = new Date();
  if (n.getHours() * 60 + n.getMinutes() < hh * 60 + mm) return null;
  return h('div', { class: 'banner' }, `⏰ Уже ${state.settings.remindTime} прошло — время прокачки! Начни с первого блока ниже.`);
}
async function enableNotify() {
  if (!('Notification' in window)) { alert('Этот браузер не поддерживает уведомления. Используй календарь (.ics).'); return; }
  const p = await Notification.requestPermission();
  state.settings.notify = p === 'granted'; save(); scheduleReminder(); route();
}
let remindTimer = null;
function scheduleReminder() {
  clearTimeout(remindTimer);
  if (!state.settings.notify || !('Notification' in window) || Notification.permission !== 'granted') return;
  const [hh, mm] = state.settings.remindTime.split(':').map(Number);
  const at = new Date(); at.setHours(hh, mm, 0, 0);
  const ms = at - new Date();
  if (ms < 0) return;
  remindTimer = setTimeout(async () => {
    if (day().met) return;
    const plan = planFor(today(), state.settings);
    const body = plan.blocks.filter((b) => !b.extra).map(blockTitle).join(', ');
    const reg = navigator.serviceWorker && await navigator.serviceWorker.getRegistration();
    const title = plan.type === 'holiday' ? '🏖 Каникулы: 2 часа английского!' : '📚 Время прокачки — 1 час';
    if (reg) reg.showNotification(title, { body, icon: 'icon.svg', tag: 'prokachka' }); else new Notification(title, { body });
  }, ms);
}
function downloadIcs() {
  const [hh, mm] = state.settings.remindTime.split(':').map(Number);
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Prokachka//RU', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:Прокачка'];
  const end = '2027-08-31';
  const stamp = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const esc = (s) => s.replace(/\\/g, '\\\\').replace(/[,;]/g, (c) => '\\' + c).replace(/\n/g, '\\n');
  for (let s = today(); s <= end; s = addDays(s, 1)) {
    const plan = planFor(s, state.settings);
    const mins = plan.blocks.reduce((a, b) => a + b.minutes, 0);
    const start = parseYmd(s); start.setHours(hh, mm);
    const fin = new Date(start.getTime() + mins * 60000);
    const f = (d) => `${ymd(d).replace(/-/g, '')}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const title = plan.type === 'holiday' ? '🏖 Прокачка: 2 ч английского' : plan.type === 'sunday' ? '☀️ Прокачка: повторение' : '📚 Прокачка: 1 час';
    const desc = plan.blocks.map((b) => `• ${blockTitle(b)} — ${b.minutes} мин${b.extra ? ' (бонус)' : ''}`).join('\n');
    lines.push('BEGIN:VEVENT', `UID:${s}@prokachka`, `DTSTAMP:${stamp}`, `DTSTART:${f(start)}`, `DTEND:${f(fin)}`,
      `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(desc)}`,
      'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(title)}`, 'TRIGGER:PT0M', 'END:VALARM', 'END:VEVENT');
  }
  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar' });
  const a = h('a', { href: URL.createObjectURL(blob), download: 'prokachka-raspisanie.ics' });
  document.body.append(a); a.click(); a.remove();
}

// ---------- профиль ----------
const BADGES = [
  ['🎯', 'Тест пройден', () => state.placementDone],
  ['🐣', 'Первый урок', () => Object.keys(state.done).length >= 1],
  ['📚', '25 уроков', () => Object.keys(state.done).length >= 25],
  ['🏛', '100 уроков', () => Object.keys(state.done).length >= 100],
  ['🔥', '3 дня подряд', () => state.streak.count >= 3],
  ['⚡', 'Неделя подряд', () => state.streak.count >= 7],
  ['🏆', '30 дней подряд', () => state.streak.count >= 30],
  ['⭐', '500 опыта', () => state.xp >= 500],
  ['💎', '3000 опыта', () => state.xp >= 3000],
  ['✍️', 'Первое эссе', () => state.essays.length >= 1],
  ['🌈', 'Все предметы', () => subjects().every((s) => lessonsOf(s.id).some((x) => state.done[x.lesson.id]))],
  ['👑', '10 уроков на 100%', () => Object.values(state.done).filter((d) => d.score === 1).length >= 10],
];
function screenProfile() {
  setNav(true);
  const totalMin = Object.values(state.days).reduce((a, d) => a + Object.entries(d.min).filter(([k]) => !k.includes(':')).reduce((x, [, v]) => x + v, 0), 0);
  app.append(h('h1', {}, `👤 ${state.name || 'Мой профиль'}`),
    h('div', { class: 'card hero' }, h('div', { style: 'font-size:22px;font-weight:900' }, `Уровень ${playerLevel()}`),
      h('div', {}, `⭐ ${state.xp} опыта · 🔥 серия ${streakNow()} · ⏱ ${Math.round(totalMin / 6) / 10} ч занятий`)),
    h('h2', {}, 'Значки'), h('div', { class: 'badges' }, BADGES.map(([b, t, f]) => h('div', { class: 'badge' + (f() ? '' : ' off') }, h('div', { class: 'b' }, b), t))),
    h('h2', {}, 'Уровни по предметам'),
    h('div', { class: 'card' }, subjects().map((s) => { const p = subjectProgress(s.id); return h('div', { class: 'row', style: 'margin:6px 0' }, h('span', {}, s.icon), h('span', { class: 'grow' }, s.title), h('span', { class: 'small muted' }, `${p.done}/${p.total}`), h('span', { class: 'tag' }, LEVEL_NAMES[level(s.id)])); }),
      h('p'), h('button', { class: 'btn ghost small', onclick: () => { if (confirm('Пройти входной тест заново? Пройденные уроки сохранятся.')) { state.placementDone = false; save(); location.hash = '#/test'; } } }, 'Пройти тест заново')),
    state.essays.length ? h('h2', {}, '✍️ Мои эссе') : null,
    ...state.essays.slice(0, 10).map((e) => h('details', { class: 'card' }, h('summary', {}, `${e.date} · ${e.words} слов · ${htmlToText(e.prompt).slice(0, 60)}…`), h('p', { style: 'white-space:pre-wrap' }, e.text))),
    reminderCard(),
    h('div', { class: 'card' }, h('h3', {}, '💾 Сохранить прогресс'), h('p', { class: 'small muted' }, 'Прогресс хранится в этом браузере. Чтобы перенести на другое устройство — скачай файл и загрузи его там.'),
      h('div', { class: 'row' }, h('button', { class: 'btn small', onclick: exportState }, 'Скачать прогресс'),
        h('label', { class: 'btn ghost small' }, 'Загрузить', h('input', { type: 'file', accept: '.json', style: 'display:none', onchange: importState })))));
}
function exportState() {
  const a = h('a', { href: URL.createObjectURL(new Blob([JSON.stringify(state)], { type: 'application/json' })), download: `prokachka-${today()}.json` });
  document.body.append(a); a.click(); a.remove();
}
function importState(e) {
  const f = e.target.files[0]; if (!f) return;
  f.text().then((t) => { try { state = Object.assign(defaultState(), JSON.parse(t)); save(); route(); alert('Прогресс загружен!'); } catch { alert('Не получилось прочитать файл.'); } });
}

// ---------- ресурсы ----------
function screenLinks() {
  setNav(true);
  const L = (title, url, note) => h('div', { style: 'margin:10px 0' }, h('a', { href: url, target: '_blank', rel: 'noopener' }, title), h('div', { class: 'small muted' }, note));
  app.append(h('a', { href: '#/course' }, '← Курс'), h('h1', {}, '🔗 Полезные ресурсы'), h('p', { class: 'muted' }, 'Всё бесплатно. Используй как дополнение к урокам.'),
    h('div', { class: 'card' }, h('h3', {}, '🇬🇧 Английский и IELTS'),
      L('IELTS — официальные примеры заданий', 'https://ielts.org/take-a-test/preparation-resources', 'Настоящий формат экзамена: Reading, Listening, Writing, Speaking'),
      L('British Council — LearnEnglish Teens', 'https://learnenglishteens.britishcouncil.org', 'Статьи, аудио и грамматика для подростков по уровням'),
      L('BBC Learning English', 'https://www.bbc.co.uk/learningenglish', 'Короткие видео и подкасты (6 Minute English — отлично для Listening)'),
      L('Oxford Learner’s Dictionaries', 'https://www.oxfordlearnersdictionaries.com', 'Словарь с произношением и списком Oxford 3000/5000 — главные слова'),
      h('p', { class: 'small' }, 'Если есть учебник Oxford (например, серии Solutions), проходи его параллельно: уровни курса здесь идут так же — A2 → B1 → B2.')),
    h('div', { class: 'card' }, h('h3', {}, '📐 Математика и SAT'),
      L('Bluebook — официальные пробные SAT', 'https://bluebook.collegeboard.org', 'Полные пробные тесты от College Board'),
      L('Khan Academy — SAT Math', 'https://www.khanacademy.org/test-prep/v2-sat-math', 'Видео и задачи по всем темам SAT')),
    h('div', { class: 'card' }, h('h3', {}, '💻 Программирование, ИИ, Arduino, химия'),
      L('MDN Web Docs (по-русски)', 'https://developer.mozilla.org/ru/', 'Справочник по HTML, CSS и JavaScript'),
      L('Wokwi — симулятор Arduino', 'https://wokwi.com', 'Собирай схемы и пиши код Arduino прямо в браузере, без железа'),
      L('Elements of AI', 'https://www.elementsofai.com', 'Бесплатный курс об искусственном интеллекте'),
      L('Ptable — интерактивная таблица Менделеева', 'https://ptable.com/?lang=ru', 'Свойства элементов, электронные оболочки')));
}

// ---------- старт ----------
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
updateTop();
scheduleReminder();
route();
