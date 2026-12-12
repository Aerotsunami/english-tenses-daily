// Store only stable card IDs and performance, never user-entered HTML.
const STUDY_CARDS = [...COURSES.flatMap(course => course.cards), ...PHRASAL_ENTRIES];

function cardStatus(id) {
  const stat = state.cards[id];
  if (!stat) return "Новые";
  if (!stat.run) return "С ошибками";
  if (stat.due <= Date.now()) return "К повторению";
  return stat.run >= 3 ? "Закреплены" : "В работе";
}

function prioritize(cards) {
  const rank = card => {
    const stat = state.cards[card.id];
    if (!stat) return 2;
    if (!stat.run) return 0;
    if (stat.due <= Date.now()) return 1;
    return 3;
  };
  return shuffle(cards).sort((a,b) => rank(a) - rank(b));
}

function trackCard(question, correct) {
  const today = localDateKey();
  if (state.day.date !== today) state.day = {date: today, count: 0};
  state.day.count++;
  if (!question.id || !["phrasal-verbs", "course"].includes(question.type)) return;
  const previous = state.cards[question.id];
  const run = correct ? Math.min((previous?.run || 0) + 1, 4) : 0;
  state.cards[question.id] = {run, due: Date.now() + [0,1,3,7,14][run] * DAY};
}

function reviewCards() {
  return STUDY_CARDS.filter(c => ["С ошибками","К повторению"].includes(cardStatus(c.id)));
}

function reviewStudyCards() {
  const cards = prioritize(reviewCards()).slice(0,12);
  if (!cards.length) return;
  startSession("review", "Повторение", cards.map(c => c.verb ? verbQuestion(c, "choice") : courseQuestion(c)));
}

function startLevelMix() {
  const level = state.studyLevel;
  const verbs = prioritize(PHRASAL_ENTRIES.filter(e => e.level === level)).slice(0,4);
  const modes = ["meaning","choice","type","meaning"];
  const courses = COURSES.filter(c => c.level === level);
  const cards = prioritize(courses.map(c => prioritize(c.cards)[0])).slice(0,4);
  const keys = level === "A2" ? ["present-simple","past-simple","present-continuous","future-simple"]
    : ["present-perfect","past-simple","past-continuous","past-perfect","present-perfect-continuous"];
  const tenses = shuffle(TENSES.filter(t => keys.includes(t.key)))
    .sort((a,b) => focusScore(state.tenseStats[b.key]) - focusScore(state.tenseStats[a.key])).slice(0,2);
  startSession("mix", "Практика · " + level, shuffle([
    ...cards.map(courseQuestion), ...verbs.map((entry,i) => verbQuestion(entry, modes[i])),
    ...tenses.map(tense => identifyQuestionFor(tense)),
  ]));
}

function retryMistakes() {
  if (!session?.completed || !session.mistakes.length) return;
  const questions = shuffle(session.mistakes).map(q => {
    const answers = shuffle(q.answers);
    return {...q, answers, correct: answers.indexOf(q.answers[q.correct])};
  });
  startSession("retry", "Разбор ошибок", questions);
}

function checkParticle(event) {
  event.preventDefault();
  if (!session || session.answered) return;
  const question = session.questions[session.index];
  if (question.mode !== "type") return;
  const value = document.querySelector("#particle").value.trim().toLowerCase().replace(/\s+/g," ");
  const correct = value === question.answers[question.correct];
  if (!correct) session.typedError = value;
  answerQuestion(correct ? question.correct : -1);
}
