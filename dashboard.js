// [Title, description, rules action, practice action, question count, stats key]
const TOPIC_GROUPS = [
  ["Времена", [
    ["Конструктор грамматики", "Формы V, V2, V3, вопросы и отрицания", "open-guide"],
    ["Определи время", "Распознавание времени в готовом предложении", null, "start-identify", "10 заданий"],
    ["Времена в рассказе", "Past Simple, Continuous и Perfect в одной истории", "open-narrative", "start-narrative", "12 заданий", "narrativeTenses"],
    ["Косвенная речь", "Сдвиг времени, местоимения и контекст", "open-reported", "start-reported", "12 заданий", "reportedSpeech"],
  ]],
  ["Глаголы", [
    ["Связки глаголов", "Предлог + -ing и пары со сменой смысла", "open-verb-links", "start-verb-links", "12 заданий", "verbLinks"],
    ["Формы глагола и -ed/-ing", "Герундий, инфинитив и прилагательные чувств", "open-gerund-guide", "start-gerund", "16 заданий", "gerundInfinitive"],
    ["Помощники и модальные", "Do, have, be, must, should, can и managed to", "open-auxiliaries", "start-auxiliaries", "16 заданий", "auxiliaries"],
  ]],
  ["Существительные и место", [
    ["Артикли", "A, an, the и случаи без артикля", "open-articles", "start-articles", "12 заданий", "articles"],
    ["Количество", "Much, many, few, little, enough, any и no", "open-quantity", "start-quantity", "12 заданий", "quantity"],
    ["Предлоги места", "In, at, near, close to и next to", "open-place-prepositions", "start-place-prepositions", "12 заданий", "placePrepositions"],
  ]],
  ["Лексика", [
    ["Фразовые глаголы", "Словарь с поиском и тренировка значений", "open-phrasal", "start-phrasal", "12 заданий", "phrasalVerbs", "Словарь"],
    ["Речевые обороты", "Выбор оборота и распознавание времени", "open-phrases", "start-phrases", "14 заданий", "speechPatterns", "Библиотека"],
  ]],
];

const DASHBOARD_TABS = [
  ["today", "home", "Сегодня"],
  ["topics", "topics", "Темы"],
  ["verbs", "open-phrasal", "Phrasal verbs"],
  ["progress", "progress", "Прогресс"],
];
let dashboardView = "today";

function renderDashboard(view = dashboardView) {
  dashboardView = view;
  session = null;
  const nav = document.querySelector("#main-nav");
  nav.innerHTML = DASHBOARD_TABS.map(([key, action, label]) => `
    <button class="nav-button" type="button" data-action="${action}" ${key === view ? 'aria-current="page"' : ""}>${label}</button>`).join("");
  const pages = { today: renderToday, topics: renderTopics, verbs: phrasalPage, progress: renderProgress };
  dashboard.innerHTML = pages[view]();
  if (view === "verbs") bindVerbFilters();
  if (view === "topics") document.querySelector("#practice-format").addEventListener("change", event => {
    state.practiceFormat = event.target.value;
    saveState();
  });
  if (view === "topics") document.querySelector("#topic-search").addEventListener("input", event => {
    topicSearch = event.target.value;
    document.querySelector("#topic-results").innerHTML = topicResults();
  });
  showOnly(dashboard);
}

function navigateDashboard(view) {
  renderDashboard(view);
  dashboard.querySelector?.("h1")?.focus({ preventScroll: true });
}

function renderToday() {
  const count = state.day.date === localDateKey() ? state.day.count : 0;
  const review = reviewCards().length;
  const level = state.studyLevel;
  const courses = COURSES.filter(c => c.level === level);
  const next = courses.slice().sort((a,b) => state.grammarStats[a.key].total - state.grammarStats[b.key].total)[0];
  const focus = getFocusTense();
  const known = PHRASAL_ENTRIES.filter(c => c.level === level && state.cards[c.id]).length;
  const total = PHRASAL_ENTRIES.filter(c => c.level === level).length;
  return `
    <header class="page-intro heading-row">
      <h1 tabindex="-1">Сегодня</h1>
      <div class="switcher" role="group" aria-label="Уровень занятия">
        ${["A2","B1"].map(l => `<button data-action="study-level" data-key="${l}" aria-pressed="${level===l}">${l}</button>`).join("")}
      </div>
    </header>
    <div class="day-layout">
      <section class="daily-panel">
        <p class="eyebrow">${level} · 10 вопросов</p>
        <h2>${count >= 10 ? "Цель на сегодня выполнена" : "Практика дня"}</h2>
        <p>4 задания по темам ${level}, 4 фразовых глагола и 2 вопроса на распознавание времён.</p>
        <button class="primary-button" data-action="start-mix">${count >= 10 ? "Ещё 10 вопросов" : "Начать занятие"}</button>
      </section>
      <section class="goal">
        <h2>Дневная цель</h2>
        <div class="goal-number">${count} <small>/ 10 ответов</small></div>
        <progress value="${Math.min(count,10)}" max="10" aria-label="Ответы за сегодня"></progress>
        <p>Серия в днях: <b>${state.streak}</b></p>
        <button class="secondary-button" data-action="${review ? "review" : "progress"}">${review ? "Повторить карточки · " + review : "Мой прогресс"}</button>
      </section>
    </div>
    <div class="section-heading heading-row"><h2>Отдельные занятия</h2>
      <button class="text-button" data-action="topics">Все темы</button></div>
    <div class="launch-grid">
      <button data-action="quick-verbs"><small>Лексика · ${level}</small><strong>Фразовые глаголы</strong>
        <span>Начато ${known} из ${total} карточек</span><b>12 заданий</b></button>
      <button data-action="start-course" data-key="${next.key}"><small>Следующая тема · ${level}</small><strong>${next.title}</strong>
        <span>${next.cards[0].text}</span><b>8 заданий</b></button>
      <button data-action="start-daily"><small>Все уровни</small><strong>${state.diagnosed ? "Повторить времена" : "Диагностика времён"}</strong>
        <span>${state.diagnosed ? "В фокусе: " + focus.name : "Проверь себя по всем 12 временам"}</span><b>${state.diagnosed ? 8 : 12} заданий</b></button>
    </div>`;
}

const topicFilters = ["Все","A2","B1","Времена","Глаголы","Существительные и место","Лексика"];
let topicFilter = "Все";
let topicSearch = "";

function setTopicFilter(key) {
  topicFilter = key;
  topicSearch = "";
  renderDashboard("topics");
}

function renderTopics() {
  return `<header class="page-intro"><h1 tabindex="-1">Тренажёры</h1></header>
    <div class="library-filters search-bar"><input id="topic-search" type="search" aria-label="Поиск по темам" value="${rsEscape(topicSearch)}" placeholder="Найти тему: вопросы, if, артикли…"></div>
    <div class="switcher wrap" role="group" aria-label="Группы тем">
      ${topicFilters.map(name => `<button data-action="topic-filter" data-key="${name}" aria-pressed="${topicFilter===name}">${name}</button>`).join("")}
    </div>
    <label class="format-picker">Задания для A2 и B1
      <select id="practice-format">${Object.entries(PRACTICE_FORMATS).map(([key,title]) =>
        `<option value="${key}" ${key === state.practiceFormat ? "selected" : ""}>${title}</option>`).join("")}</select></label>
    <div id="topic-results">${topicResults()}</div>`;
}

function topicResults() {
  const match = (name, text) => (topicFilter === "Все" || topicFilter === name) &&
    text.toLowerCase().includes(topicSearch.trim().toLowerCase());
  const courses = COURSES.filter(c => match(c.level, [c.level,c.title,c.rule,...c.cards.map(card=>card.text)].join(" ")));
  const groups = TOPIC_GROUPS.map(([name,topics]) =>
    [name, topics.filter(([title,desc]) => match(name, name+" "+title+" "+desc))]).filter(([,topics])=>topics.length);
  if (!groups.length && !courses.length) return '<p class="quick-note">Тем не найдено. <button class="text-button" data-action="topic-filter" data-key="Все">Сбросить поиск</button></p>';
  return `${[state.studyLevel, state.studyLevel === "A2" ? "B1" : "A2"].map(level => {
    const list = courses.filter(c => c.level === level);
    return list.length ? `<section class="topic-group"><h2>${level} · ${level === "A2" ? "На каждый день" : "Связная речь"}</h2>
      <div class="course-list">${list.map(c => {
        const stat = state.grammarStats[c.key];
        return `<article><div><h3>${c.title}</h3>
          <small class="topic-rating">${scoreCaption(topicRating(c.key,stat))} · 8 из ${c.cards.length} за подход</small>
          <details><summary>Правило и пример</summary><p>${c.rule}</p>
          <p lang="en">${c.cards[0].text.includes("___") ? c.cards[0].text.replace("___",c.cards[0].correct) : c.cards[0].text + " — " + c.cards[0].correct}</p></details></div>
          <button class="secondary-button" data-action="start-course" data-key="${c.key}" aria-label="Начать: ${c.title}">${stat.total ? "Ещё раз" : "Начать"}</button></article>`;
      }).join("")}</div></section>` : "";
  }).join("")}
  ${groups.map(([name, topics], index) => `
      <section class="topic-group" id="topic-group-${index}">
        <h2>${name}</h2>
        <div class="topic-grid">
          ${topics.map(([title, description, rules, practice, count, , rulesLabel = "Правила"], topicIndex) => `
            <article class="topic-card">
              <div><h3 id="topic-${index}-${topicIndex}">${title}</h3><p>${description}</p></div>
              <div class="topic-actions">
                ${rules ? `<button class="secondary-button" type="button" aria-describedby="topic-${index}-${topicIndex}" data-action="${rules}">${rulesLabel}</button>` : ""}
                ${practice ? `<button class="primary-button" type="button" aria-describedby="topic-${index}-${topicIndex}" data-action="${practice}">${count}</button>` : ""}
              </div>
            </article>`).join("")}
        </div>
      </section>`).join("")}`;
}

function renderProgress() {
  const accuracyText = state.totalAnswered ? `${overallAccuracy()}%` : "—";
  return `
    <header class="page-intro"><h1 tabindex="-1">Прогресс</h1></header>
    <section class="stat-row" aria-label="Общий прогресс">
      <article class="stat-card"><span class="stat-number">${state.streak}</span><span class="stat-label">серия в днях</span></article>
      <article class="stat-card"><span class="stat-number">${accuracyText}</span><span class="stat-label">точность ответов</span></article>
      <article class="stat-card"><span class="stat-number">${learnedCount()}/12</span><span class="stat-label">времён закреплено</span></article>
    </section>
    ${progressReport()}
    <section class="quick-note">
      <h3>Повторение · A2 и B1</h3>
      <p>Фразовые глаголы: начато ${PHRASAL_ENTRIES.filter(c => state.cards[c.id]).length} из ${PHRASAL_ENTRIES.length}. Закреплено после трёх верных ответов подряд: ${PHRASAL_ENTRIES.filter(c => state.cards[c.id]?.run >= 3).length}.</p>
      <p>После ошибки карточка возвращается сразу. После правильного ответа — через 1, 3, 7 и затем 14 дней.</p>
      ${reviewCards().length ? `<button class="secondary-button" data-action="review">Повторить · ${reviewCards().length}</button>` : "Пока нет карточек на повторение."}
    </section>
    <div class="section-heading"><h2>Карта времён</h2><p class="section-note">Уровень 2 — можно повторять реже</p></div>
    <div class="tense-grid">
      ${TENSES.map(tense => {
        const stat = state.tenseStats[tense.key];
        const description = stat.total ? `${accuracy(stat)}% · ${stat.correct} из ${stat.total}` : "Ещё не проверяли";
        return `<button class="tense-card" type="button" data-action="open-tense" data-key="${tense.key}">
          <span class="tense-card-top"><small>${tense.group}</small>${levelDot(stat)}</span>
          <strong>${tense.name}</strong><small>${description}</small>
        </button>`;
      }).join("")}
    </div>
    <div class="progress-settings"><p>Результаты хранятся в этом браузере.</p><button class="text-button" type="button" data-action="reset">Сбросить прогресс</button></div>`;
}
