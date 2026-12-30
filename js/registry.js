// Файлы из content/ вызывают registerSubject({...}). Порядок предметов задаётся здесь.
window.SUBJECT_ORDER = ['english', 'math', 'chemistry', 'programming', 'javascript', 'html', 'ai', 'arduino', 'logic', 'general'];
window.SUBJECTS = {};
window.LESSONS = {}; // lessonId -> { lesson, unit, subject }
function registerSubject(s) {
  SUBJECTS[s.id] = s;
  for (const u of s.units) for (const l of u.lessons) LESSONS[l.id] = { lesson: l, unit: u, subject: s };
}

// Дополнительный раздел к уже зарегистрированному предмету (например, «Сокращения» в английском).
// Такой раздел открыт при любом уровне из теста (always), вставляется после раздела `after`.
function extendSubject(id, unit) {
  const s = SUBJECTS[id];
  if (!s) return;
  unit.always = true;
  const i = s.units.findIndex((u) => u.id === unit.after);
  s.units.splice(i >= 0 ? i + 1 : s.units.length, 0, unit);
  for (const l of unit.lessons) LESSONS[l.id] = { lesson: l, unit, subject: s };
}
