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
  ["progress", "progress", "Прогресс"],
];
let dashboardView = "today";

function renderDashboard(view = dashboardView) {
  dashboardView = view;
  session = null;
  const nav = document.querySelector("#main-nav");
  nav.innerHTML = DASHBOARD_TABS.map(([key, action, label]) => `
    <button class="nav-button" type="button" data-action="${action}" ${key === view ? 'aria-current="page"' : ""}>${label}</button>`).join("");
  const pages = { today: renderToday, topics: renderTopics, progress: renderProgress };
  dashboard.innerHTML = pages[view]();
  showOnly(dashboard);
}

function navigateDashboard(view) {
  renderDashboard(view);
  dashboard.querySelector("h1")?.focus({ preventScroll: true });
}

function renderToday() {
  const focus = getFocusTense();
  const firstRun = !state.diagnosed;
  const title = firstRun ? "Быстрая диагностика" : "Ежедневная практика";
  const description = firstRun
    ? "По одному вопросу на каждое из 12 времён. Ответы помогут подобрать повторение."
    : `8 вопросов на форму и распознавание времени. Сегодня в фокусе ${focus.name}.`;
  return `
    <div class="page-intro"><h1 tabindex="-1">Сегодня</h1></div>
    <section class="daily-panel">
      <h2>${title}</h2><p>${description}</p>
      <button class="primary-button" type="button" data-action="start-daily">${firstRun ? "Пройти диагностику" : "Начать практику"}</button>
    </section>
    <section class="today-grid">
      <article class="focus-card">
        <h2>Повтори ${focus.name}</h2>
        <p>${focus.use}</p>
        <button class="secondary-button" type="button" data-action="focus-tense" data-key="${focus.key}">Потренировать время</button>
      </article>
      <article class="focus-card">
        <h2>Выбери тему</h2>
        <p>Открой правила или начни короткую тренировку по грамматике и лексике.</p>
        <button class="secondary-button" type="button" data-action="topics">Все темы</button>
      </article>
    </section>`;
}

function renderTopics() {
  return `
    <header class="page-intro"><h1 tabindex="-1">Темы</h1></header>
    <div class="topic-jumps" aria-label="Группы тем">
      ${TOPIC_GROUPS.map(([name], index) => `<a href="#topic-group-${index}">${name}</a>`).join("")}
    </div>
    ${TOPIC_GROUPS.map(([name, topics], index) => `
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
    <div class="section-heading"><h2>По темам</h2></div>
    <ul class="topic-stats">
      ${TOPIC_GROUPS.flatMap(([, topics]) => topics).filter(([, , , , , stats]) => stats).map(([title, , , , , key]) => {
        const stat = state.grammarStats[key];
        const description = stat.total ? `${accuracy(stat)}% · ${stat.correct} из ${stat.total}` : "Ещё не тренировались";
        return `<li><strong>${title}</strong><span>${description}</span></li>`;
      }).join("")}
    </ul>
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
