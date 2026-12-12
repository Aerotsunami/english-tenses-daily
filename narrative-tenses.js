const NARRATIVE_TENSES = [
  { name: "Past Simple", role: "Событие или состояние в прошлом", form: "V2 / -ed · was / were" },
  { name: "Past Continuous", role: "Фон или действие в процессе", form: "was / were + V-ing" },
  { name: "Past Perfect", role: "Что было раньше другого момента в прошлом", form: "had + V3" },
];

// Each story contains one target per tense, in the order used above.
const NARRATIVE_STORIES = [
  {
    text: "Rain was falling when Nora reached the station. The last train had already left.",
    targets: [
      ["reached", "Приезд Норы — событие, от которого отсчитываем остальное. Reached — форма на -ed."],
      ["was falling", "Дождь уже шёл, когда Нора добралась до станции. Was + falling описывает фон."],
      ["had already left", "Поезд ушёл до того, как Нора добралась до станции. Had + left — Past Perfect, already не меняет форму."],
    ],
  },
  {
    text: "I was cycling home when I heard a strange rattle. A screw had come loose.",
    targets: [
      ["heard", "Звук — новое событие на фоне поездки. Hear → heard — неправильный глагол."],
      ["was cycling", "Поездка уже была в процессе, когда раздался звук. Was + cycling."],
      ["had come loose", "Винт разболтался до того, как я услышал звук. Had + come, где come — V3."],
    ],
  },
  {
    text: "The gallery had moved to another street. We were still looking for it when Ana spotted a sign with the new address.",
    targets: [
      ["spotted", "Ана заметила вывеску. Это отдельное событие, которое продвигает рассказ."],
      ["were still looking", "Поиск шёл в тот момент, когда Ана заметила вывеску. Were + looking, а still означает «всё ещё»."],
      ["had moved", "Галерея переехала ещё до того, как мы увидели вывеску. Had + moved."],
    ],
  },
  {
    text: "I was carrying a tray when the lamp went out. Someone had unplugged it.",
    targets: [
      ["went out", "Свет погас. Went — V2 глагола go, а went out — событие на фоне другого действия."],
      ["was carrying", "Я уже нёс поднос, когда погас свет. Was + carrying описывает процесс в тот момент."],
      ["had unplugged", "Кто-то выдернул вилку из розетки до того, как погас свет. Had + unplugged."],
    ],
  },
  {
    text: "The printer was making a clicking noise. Luis opened the paper tray and found that two sheets had stuck together.",
    targets: [
      ["opened", "Луис открыл лоток, а затем выяснил причину. Opened — одно из последовательных событий."],
      ["was making", "Принтер щёлкал, пока Луис разбирался в проблеме. Was + making задаёт фон."],
      ["had stuck", "Листы слиплись до того, как Луис открыл лоток. Had + stuck, где stuck — V3."],
    ],
  },
  {
    text: "We were staying with friends that week. One evening I tried the front door, but it wouldn't open. Someone had left a key in the lock.",
    targets: [
      ["tried", "Я попытался открыть дверь. Tried — отдельное событие в тот вечер."],
      ["were staying", "Мы временно жили у друзей в ту неделю. Were + staying задаёт фон рассказа."],
      ["had left", "Had + left показывает, что ключ оставили в замке до попытки открыть дверь."],
    ],
  },
  {
    text: "Zoe was rehearsing at home when her phone rang. The theatre had changed the start time.",
    targets: [
      ["rang", "Звонок — новое событие. Ring → rang в Past Simple."],
      ["was rehearsing", "Зои репетировала в момент звонка. Was + rehearsing показывают действие в процессе."],
      ["had changed", "Театр поменял время начала ещё до звонка. Had + changed."],
    ],
  },
  {
    text: "People were queuing outside when the doors opened. The organisers had added an extra session.",
    targets: [
      ["opened", "Двери открылись. Это событие, которое произошло на фоне очереди."],
      ["were queuing", "Люди уже стояли в очереди в момент открытия. Were + queuing описывает фон."],
      ["had added", "Организаторы добавили сеанс ещё до открытия дверей. Had + added."],
    ],
  },
  {
    text: "I was sorting old photos when I recognised a familiar square. My grandparents had lived nearby before they moved abroad.",
    targets: [
      ["recognised", "Я узнал площадь. Recognised — отдельное событие в ходе просмотра фотографий."],
      ["was sorting", "Разбор фотографий уже шёл, когда я узнал площадь. Was + sorting."],
      ["had lived", "Бабушка и дедушка жили рядом ещё до переезда за границу. Had + lived ставит этот период раньше переезда."],
    ],
  },
  {
    text: "Marta visited the office on Friday. She was working from home that week and hadn't noticed that her desk had been moved.",
    targets: [
      ["visited", "Визит в офис — отдельное событие на фоне временной работы из дома."],
      ["was working", "Was + working описывает временную ситуацию на той неделе."],
      ["had been moved", "Стол передвинули до визита Марты. Had been + moved — Past Perfect в пассиве."],
    ],
  },
  {
    text: "The room was almost empty because the cinema had not advertised the screening. Only a handful of us were waiting for the film to start.",
    targets: [
      ["was almost empty", "Was — прошедшая форма be. Past Simple здесь описывает состояние зала в момент рассказа."],
      ["were waiting", "Зрители ждали начала фильма. Were + waiting описывает процесс в тот момент."],
      ["had not advertised", "Кинотеатр не дал рекламу до сеанса. Had not + advertised — отрицательная форма Past Perfect."],
    ],
  },
  {
    text: "Leo was cooking dinner when a guest knocked. Leo had forgotten that he had invited someone over.",
    targets: [
      ["knocked", "Стук в дверь — новое событие. Knocked — форма на -ed."],
      ["was cooking", "Лео уже готовил, когда гость постучал. Was + cooking."],
      ["had forgotten", "Лео забыл о приглашении до прихода гостя. Forget → forgot → forgotten, после had нужна V3."],
    ],
  },
];

function narrativeQuestionFor(story, tenseIndex, identifyRole) {
  const tense = NARRATIVE_TENSES[tenseIndex];
  const [phrase, explanation] = story.targets[tenseIndex];
  const field = identifyRole ? "role" : "name";
  const answers = shuffle(NARRATIVE_TENSES.map(entry => entry[field]));
  return {
    type: "narrative",
    topicKey: "narrativeTenses",
    task: identifyRole ? "Какую роль выделенный фрагмент играет в истории?" : "Определи время выделенного фрагмента",
    text: `<span lang="en">${story.text.replace(phrase, `<mark>${phrase}</mark>`)}</span>`,
    answers,
    correct: answers.indexOf(tense[field]),
    explanation: `<b>${tense.name}.</b> ${explanation}`,
  };
}

function startNarrativeSession() {
  const questions = shuffle(NARRATIVE_STORIES).slice(0,12).map((story, index) =>
    narrativeQuestionFor(story, index % NARRATIVE_TENSES.length, Math.floor(index / NARRATIVE_TENSES.length) % 2 === 1)
  );
  startSession("narrative-tenses", "Времена в рассказе", shuffle(questions));
}

function renderNarrativeGuide() {
  guide.innerHTML = `
    <button class="back-button" type="button" data-action="topics">← К каталогу</button>
    <article class="lesson-card guide-page">
      <h1>Времена в рассказе</h1>
      <p class="subtitle">Найди момент, о котором рассказывают. Затем посмотри, что в этот момент происходило, что случилось и что было раньше.</p>
      <div class="place-contrast">
        ${NARRATIVE_TENSES.map(({ name, role, form }) => `<section><strong>${name} · ${form}</strong><span>${role}</span></section>`).join("")}
      </div>
      <h2 class="guide-heading">Разберём одну историю</h2>
      <div class="reported-example">
        <span lang="en">Nora <b>was walking</b> to the station when her phone <b>rang</b>. Her friend told her that the last train <b>had already left</b>.</span>
        <ol class="reported-steps">
          <li><b>Was walking.</b> Past Continuous. Нора уже шла к станции. Это фон звонка.</li>
          <li><b>Rang.</b> Past Simple. Телефон зазвонил. Это событие в рассказе.</li>
          <li><b>Had already left.</b> Past Perfect. Поезд ушёл ещё до звонка, хотя в рассказе мы узнаём об этом позже.</li>
        </ol>
        <p><b>Порядок событий</b> · Поезд ушёл → телефон зазвонил, пока Нора шла к станции.</p>
      </div>
      <p>Past Continuous также описывает временную ситуацию. <span lang="en"><b>At the time, we were staying with friends.</b></span> Past Simple может описывать состояние. <span lang="en"><b>The station was empty.</b></span></p>
      <aside class="mistake-box"><p>Ищи помощник и форму глагола. <b>When</b> связывает события, а <b>already</b> уточняет порядок. Время видно по связкам <b>was walking</b> и <b>had left</b>. Если порядок уже ясен из контекста, в обычной речи часто хватает Past Simple.</p></aside>
      <div class="lesson-actions"><button class="primary-button" type="button" data-action="start-narrative">Начать 12 заданий</button><button class="secondary-button" type="button" data-action="topics">К каталогу</button></div>
    </article>`;
  showOnly(guide);
}
