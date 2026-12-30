// Учебный календарь Бишкека (Кыргызстан) 2026–2027 и план занятий на каждый день.
// Источник дат: Минпросвещения КР (economist.kg, 24.kg). Учебный год: 15.09.2026 – 25.05.2027.
const HOLIDAYS = [
  { from: '2026-11-11', to: '2026-11-15', name: 'Осенние каникулы' },
  { from: '2026-12-22', to: '2027-01-10', name: 'Зимние каникулы' }, // 22–31 дек. — досрочные из-за ОРВИ
  { from: '2027-03-03', to: '2027-03-08', name: 'Весенние каникулы' },
  { from: '2027-05-01', to: '2027-05-09', name: 'Майские праздники' },
  { from: '2027-05-26', to: '2027-08-31', name: 'Летние каникулы' },
];

const pad = (n) => String(n).padStart(2, '0');
function ymd(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function parseYmd(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function addDays(s, n) { const d = parseYmd(s); d.setDate(d.getDate() + n); return ymd(d); }
function today() { return ymd(new Date()); }
function holidayOf(s) { return HOLIDAYS.find((h) => s >= h.from && s <= h.to); }
function dayType(s) {
  if (holidayOf(s)) return 'holiday';
  if (parseYmd(s).getDay() === 0) return 'sunday';
  return 'school';
}

// Чем заниматься в «третьем» блоке по дням недели (0 = воскресенье)
const OTHER_ROT = { 1: 'chemistry', 2: 'javascript', 3: 'html', 4: 'ai', 5: 'arduino', 6: 'programming', 0: 'general' };
// Какой навык английского в обычный школьный день
const ENG_ROT = { 1: 'reading', 2: 'listening', 3: 'speaking', 4: 'writing', 5: 'grammar', 6: 'listening', 0: 'grammar' };
const SKILL_NAMES = { reading: 'Reading', listening: 'Listening', speaking: 'Speaking', writing: 'Writing', grammar: 'Grammar & Vocabulary' };

function planFor(s, settings = {}) {
  const t = dayType(s);
  const wd = parseYmd(s).getDay();
  if (t === 'holiday') {
    const blocks = ['reading', 'listening', 'speaking', 'writing'].map((sk) => ({ subject: 'english', skill: sk, minutes: 30 }));
    if (settings.holidayExtra !== false) {
      blocks.push({ subject: wd % 2 ? 'math' : (wd === 0 ? 'logic' : OTHER_ROT[wd]), minutes: 30, extra: true });
    }
    return { type: t, holiday: holidayOf(s), blocks };
  }
  if (t === 'sunday') {
    // Воскресенья по очереди: общее развитие и логика
    const week = Math.floor(parseYmd(s).getTime() / (7 * 864e5));
    return { type: t, blocks: [
      { subject: 'review', minutes: 15 },
      { subject: 'english', skill: 'grammar', minutes: 20 },
      { subject: week % 2 ? 'logic' : 'general', minutes: 25 },
    ] };
  }
  return { type: t, blocks: [
    { subject: 'english', skill: ENG_ROT[wd], minutes: 20 },
    { subject: 'math', minutes: 20 },
    { subject: OTHER_ROT[wd], minutes: 20 },
  ] };
}

function blockKey(b) { return b.skill ? `${b.subject}:${b.skill}` : b.subject; }
function planMinutes(plan) { return plan.blocks.filter((b) => !b.extra).reduce((a, b) => a + b.minutes, 0); }
