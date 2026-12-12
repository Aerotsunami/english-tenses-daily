const PHRASAL_ENTRIES = VERB_BANK.split("\n").map(row => {
  const [level, category, verb, meaning, gap, secondGap] = row.split("|");
  const particle = verb.slice(verb.indexOf(" ") + 1);
  const example = gap.replace("___", particle);
  return { id: "pv:" + verb + ":" + meaning, category, level, verb, meaning, gap, secondGap, particle, example };
});
const VERB_COUNT = new Set(PHRASAL_ENTRIES.map(item => item.verb)).size;
const pvFilters = { search: "", category: "", level: "", status: "", mode: "mixed", limit: 15 };
const pvOptions = {
  category: ["Все ситуации", ...new Set(PHRASAL_ENTRIES.map(item => item.category))],
  level: ["Оба уровня", "A2", "B1"],
  status: ["Все карточки", "Новые", "С ошибками", "К повторению", "Закреплены"],
  mode: ["Вперемешку", "Значение", "Выбрать частицу", "Вписать частицу"],
};
function filterPhrasalEntries(query, category, level, status) {
  const search = query.trim().toLowerCase().replace(/\s+/g, " ");
  return PHRASAL_ENTRIES.filter(entry =>
    (!category || entry.category === category) && (!level || entry.level === level) &&
    (!status || cardStatus(entry.id) === status) &&
    [entry.verb, entry.meaning].some(value => value.toLowerCase().includes(search))
  );
}

function filteredVerbs() {
  const {search, category, level, status} = pvFilters;
  return filterPhrasalEntries(search, category, level, status);
}

function renderPhrasalMatches() {
  const entries = filteredVerbs().sort((a,b) => a.verb.localeCompare(b.verb, "en"));
  document.querySelector("#phrasal-count").textContent = `Найдено: ${entries.length} из ${PHRASAL_ENTRIES.length}`;
  document.querySelector("#phrasal-matches").innerHTML = entries.length
    ? entries.slice(0, pvFilters.limit).map(({ id, level, verb, meaning, gap, secondGap, particle }) => `
      <li><div><strong lang="en">${verb}</strong><small>${level} · ${cardStatus(id)}</small></div>
      <p>${meaning}</p><p lang="en">${gap.replace("___", "<b>" + particle + "</b>")}</p><p lang="en">${secondGap.replace("___", "<b>" + particle + "</b>")}</p></li>`).join("")
    : "<li>Нет совпадений. Измени запрос или сбрось фильтры.</li>";
  const start = document.querySelector("#practice-phrasal-filtered");
  start.disabled = !entries.length;
  start.textContent = entries.length ? "Начать · " + Math.min(entries.length, 12) : "Нет заданий";
  document.querySelector("#more-verbs").hidden = entries.length <= pvFilters.limit;
}

function verbSelect(key, title) {
  return `<label>${title}<select id="phrasal-${key}">${pvOptions[key].map((label, index) => {
    const value = key === "mode" ? ["mixed","meaning","choice","type"][index] : index ? label : "";
    return `<option value="${value}" ${pvFilters[key] === value ? "selected" : ""}>${label}</option>`;
  }).join("")}</select></label>`;
}

function phrasalPage() {
  return `<header class="page-intro"><p class="eyebrow">Phrasal verbs</p><h1 tabindex="-1">Фразовые глаголы</h1>
    <p>${VERB_COUNT} выражений · ${PHRASAL_ENTRIES.length} значений · ${PHRASAL_ENTRIES.length * 2} примеров</p></header>
    <div class="filter-panel">
      <div class="library-filters verb-filters">
        <label class="wide">Поиск<input id="phrasal-search" type="search" value="${rsEscape(pvFilters.search)}" placeholder="Например, pick up или забрать"></label>
        ${verbSelect("category", "Ситуация")}${verbSelect("level", "Уровень")}
        ${verbSelect("status", "Прогресс")}${verbSelect("mode", "Задание")}
      </div>
      <div class="library-toolbar"><p id="phrasal-count" role="status"></p>
        <button class="text-button" data-action="clear-verbs">Сбросить фильтры</button>
        <button id="practice-phrasal-filtered" class="primary-button" data-action="practice-phrasal-filtered">Начать</button>
      </div>
    </div>
    <details class="quick-note"><summary>Как запоминать и куда ставить местоимение?</summary>
      <p>Учи выражение в контексте: <b>pick up a coin</b> — поднять монету, <b>pick up Spanish</b> — освоить язык без учебника.</p>
      <p>В разделяемых сочетаниях короткое местоимение ставь внутрь: <b>turn it off</b>. В неразделяемых — после: <b>look after it</b>.</p>
      <p>Меняется глагол, а частицы остаются: <b>run out of → ran out of → have run out of</b>. Если пропуск один, в нём может быть и два слова.</p>
    </details>
    <ul class="library-list" id="phrasal-matches"></ul>
    <button id="more-verbs" class="secondary-button" data-action="more-verbs">Показать ещё</button>`;
}

function bindVerbFilters() {
  for (const key of ["search", ...Object.keys(pvOptions)]) {
    document.querySelector("#phrasal-" + key).addEventListener(key === "search" ? "input" : "change", event => {
      pvFilters[key] = event.target.value;
      pvFilters.limit = 15;
      renderPhrasalMatches();
    });
  }
  renderPhrasalMatches();
}

function renderPhrasalGuide() { navigateDashboard("verbs"); }

function verbQuestion(entry, mode) {
  const variant = state.cards[entry.id]?.variant === 1 ? 0 : 1;
  const gap = variant ? entry.secondGap : entry.gap;
  const example = gap.replace("___", entry.particle);
  const meaning = mode === "meaning";
  const right = meaning ? entry.meaning : entry.particle;
  const alternatives = meaning
    ? [...PHRASAL_ENTRIES.filter(other => other.verb === entry.verb),
      ...shuffle(PHRASAL_ENTRIES.filter(other => other.category !== entry.category &&
        other.verb !== entry.verb && other.meaning.split(" ")[0] !== right.split(" ")[0]))].map(other => other.meaning)
    : ["on","out","in","up","off","down","back","over","away","through","around","into","after","to","for","with"];
  const wrong = [...new Set(alternatives)].filter(value => value !== right);
  const answers = mode === "type" ? [right] : shuffle([right, ...(meaning ? wrong : shuffle(wrong)).slice(0,3)]);
  const task = meaning ? `Что здесь означает «${entry.verb}»?` :
    (mode === "type" ? "Впиши" : "Выбери") + " пропущенную часть выражения: " + entry.meaning;
  return {
    id: entry.id, variant, mode, type: "phrasal-verbs", topicKey: "phrasalVerbs",
    presentation: { task, label: entry.level + " · Phrasal verbs", className: "phrase-mode" },
    text: `<span lang="en">${meaning ? example : gap}</span>`,
    answers, correct: answers.indexOf(right), example: meaning ? "" : example,
    explanation: `<b lang="en">${entry.verb}</b> — ${entry.meaning}.`,
  };
}

function startPhrasalSession(entries = PHRASAL_ENTRIES, mode = "meaning") {
  if (!entries.length) return;
  const modes = shuffle(["meaning", "choice", "type"]);
  const questions = prioritize(entries).slice(0,12).map((entry,i) =>
    verbQuestion(entry, mode === "mixed" ? modes[i % modes.length] : mode));
  startSession("phrasal-verbs", "Фразовые глаголы", questions);
}

function startFilteredPhrasalSession() {
  startPhrasalSession(filteredVerbs(), pvFilters.mode);
}
