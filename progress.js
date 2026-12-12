// Keep totals from older versions intact. Only real new attempts populate the rolling window.
function recordAttempt(question, correct) {
  if (session.type === "retry") return;
  const key = question.topicKey || question.tense.key;
  const format = question.format || (question.mode === "type" ? "gap" : "test");
  const history = state.recent[key] ||= [];
  const today = localDateKey();
  history.push({correct, format, date:today});
  if (history.length > 20) history.shift();
}

function recentScore(attempts) {
  const correct = attempts.filter(a => a.correct).length;
  return {correct, total:attempts.length, rate:attempts.length ? Math.round(100*correct/attempts.length) : null};
}

function sessionBreakdown() {
  const rows = progressTopics();
  const misses = new Set(session.mistakes);
  const results = rows.flatMap(row => {
    const questions = session.questions.filter(q => (q.topicKey || q.tense?.key) === row.key);
    if (!questions.length) return [];
    const score = recentScore(questions.map(q => ({correct:!misses.has(q)})));
    return [{row, score}];
  }).sort((a,b) => a.score.rate - b.score.rate);
  return `<section class="session-report">
    <h3>В этом занятии</h3>
    ${results.map(({row,score}) => `<div><span>${row.title}</span><b>${score.correct} / ${score.total}</b></div>`).join("")}
    ${session.type !== "retry" && results.length === 1 ? `<small>По теме: ${scoreCaption(results[0].row)}</small>` : ""}
  </section>`;
}

function topicRating(key, stat) {
  const history = state.recent[key] || [];
  const sample = history.slice(-10);
  const recent = recentScore(sample);
  const prior = recentScore(history.slice(-20,-10));
  const delta = prior.total === 10 ? recent.rate - prior.rate : null;
  const useRecent = recent.total >= 5;
  const rate = useRecent ? recent.rate : accuracy(stat);
  const count = useRecent ? recent.total : stat.total;
  const status = !count ? "Не начато" : count < 5 ? "Мало данных" :
    rate < 60 ? "Подтянуть" : rate < 80 ? "Закрепить" : "Уверенно";
  return {key, stat, history, recent, delta, rate, status, useRecent};
}

function progressTopics() {
  const courses = COURSES.map(c => ({title:c.title, level:c.level, action:"start-course", key:c.key}));
  const legacy = TOPIC_GROUPS.flatMap(([,topics]) => topics)
    .filter(t => t[5]).map(([title,,,action,,key]) => ({title, action, key, level:"Другие темы"}));
  const tenses = TENSES.map(t => ({title:t.name, level:"Времена", action:"focus-tense", key:t.key}));
  return [...courses, ...legacy, ...tenses].map(topic => ({
    ...topic, ...topicRating(topic.key, state.grammarStats[topic.key] || state.tenseStats[topic.key])
  }));
}

function scoreCaption(row) {
  const {rate, status, delta, useRecent} = row;
  const trend = delta === null ? "" : delta === 0 ? " · без изменений" : " · " + (delta > 0 ? "+" : "") + delta + " п. п.";
  return rate === null ? status : `${status} · ${rate}%${useRecent ? " недавно" : " за всё время"}${trend}`;
}

function weakestTopics(rows) {
  return rows.filter(r => ["Подтянуть","Закрепить"].includes(r.status))
    .sort((a,b) => a.rate - b.rate || b.stat.total - a.stat.total);
}

function practiceLink(row, label) {
  return `<button class="secondary-button" data-action="${row.action === "start-phrasal" ? "practice-all-verbs" : row.action}"
    data-key="${row.key}" aria-label="${label}: ${row.title}">${label}</button>`;
}

function recommendations(rows) {
  const weak = weakestTopics(rows).slice(0,3);
  const suggestions = weak.length ? weak : rows.filter(r => r.level === state.studyLevel &&
    r.status === "Мало данных").slice(0,1);
  const next = suggestions.length ? suggestions : rows.filter(r => r.level === state.studyLevel && !r.stat.total).slice(0,1);
  if (!next.length) return "";
  return `<section class="next-topics"><h2>${weak.length ? "Что подтянуть" : "Что проверить дальше"}</h2>
    ${next.map(row => `<div><div><strong>${row.title}</strong>
      <small>${scoreCaption(row)}</small></div>${practiceLink(row, "Начать")}</div>`).join("")}</section>`;
}

function topicDetail(row) {
  const {title, stat, rate, recent, history} = row;
  const formats = Object.entries(PRACTICE_FORMATS).map(([format,label]) => {
    const sample = recentScore(history.filter(a => a.format === format));
    return sample.total ? `<span>${label}: ${sample.correct}/${sample.total}</span>` : "";
  }).join("");
  return `<article class="rating">
    <div><h3>${title}</h3>
      <span class="rating-label ${row.status === "Подтянуть" ? "low" : ""}">${scoreCaption(row)}</span>
      ${rate === null ? "" : `<progress value="${rate}" max="100" aria-label="Точность: ${title}"></progress>
        <small>Всего: ${stat.correct} из ${stat.total}${recent.total ? " · Последние: " + recent.correct + " из " + recent.total : ""}</small>`}
      ${history.length ? `<details><summary>По форматам · ${history.length} отв.</summary>
        <div class="format-scores">${formats}</div><small>Последнее занятие: ${history.at(-1).date.split("-").reverse().join(".")}</small></details>` : ""}
    </div>${practiceLink(row,stat.total ? "Повторить" : "Начать")}</article>`;
}

function progressReport() {
  const rows = progressTopics();
  return recommendations(rows) + `
    <div class="section-heading"><h2>По темам</h2></div>
    <details class="quick-note"><summary>Как считается уровень?</summary>
      <p>Это оценка практики в приложении, не экзамен CEFR. У A2 и B1 по шесть основных тем. Процент — доля правильных ответов.</p>
      <p>До 5 ответов данных мало. Затем: менее 60% — подтянуть, от 60 до 79% — закрепить, от 80% — уверенно.</p>
      <p>Сначала учитываем старые итоги. После 5 новых ответов берём до 10 последних. После 20 сравниваем две десятки в процентных пунктах. Разбор ошибок идёт только в общую статистику.</p>
    </details>
    ${["A2","B1","Времена","Другие темы"].map(level => {
      const group = rows.filter(r => r.level === level);
      const strong = group.filter(r => r.status === "Уверенно").length;
      return `<details class="rating-group" ${level === state.studyLevel ? "open" : ""}>
        <summary>${level}<small>Уверенно: ${strong} из ${group.length}</small></summary>
        ${group.map(topicDetail).join("")}</details>`;
    }).join("")}`;
}
