// Файлы из content/ вызывают registerSubject({...}). Порядок предметов задаётся здесь.
window.SUBJECT_ORDER = ['english', 'math', 'chemistry', 'programming', 'javascript', 'html', 'ai', 'arduino', 'general'];
window.SUBJECTS = {};
window.LESSONS = {}; // lessonId -> { lesson, unit, subject }
function registerSubject(s) {
  SUBJECTS[s.id] = s;
  for (const u of s.units) for (const l of u.lessons) LESSONS[l.id] = { lesson: l, unit: u, subject: s };
}
