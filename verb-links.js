// [Sentence with a gap, correct form, alternative, explanation]
const VERB_LINK_GROUPS = [
  [
    ["I'm thinking about ___ an evening course.", "taking", "to take", "После предлога about используется -ing: think about taking."],
    ["She succeeded in ___ a cheaper flat.", "finding", "to find", "После in используется -ing: succeed in finding."],
    ["They believe in ___ people a second chance.", "giving", "to give", "Believe in + -ing означает «верить в пользу такого действия»."],
    ["I'm concentrating on ___ this report.", "finishing", "to finish", "После on в concentrate on нужен -ing."],
    ["He dreams about ___ for the national team.", "playing", "to play", "После about в dream about используется -ing."],
    ["She apologised for ___ the meeting.", "missing", "to miss", "Apologise for + -ing называет причину извинения."],
    ["I struggle with ___ focused at night.", "staying", "to stay", "После with в struggle with нужен -ing."],
    ["They care about ___ local wildlife.", "protecting", "to protect", "Care about + -ing показывает, какое действие для них важно."],
  ],
  [
    ["We carried on ___ after the break.", "driving", "to drive", "Carry on doing означает «продолжать то же действие»."],
    ["I look forward to ___ your new book.", "reading", "read", "В look forward to слово to — предлог. После него можно поставить существительное или -ing."],
    ["She gave up ___ coffee after lunch.", "drinking", "to drink", "Give up doing означает «перестать что-то делать»."],
    ["We put off ___ a decision until Friday.", "making", "to make", "Put off doing означает «отложить действие»."],
    ["We hope ___ Spanish this year.", "to learn", "learning", "После hope обычно ставим to + начальную форму глагола."],
    ["They agreed ___ the venue together.", "to book", "booking", "Agree to do означает «согласиться что-то сделать»."],
    ["I'm used to ___ before my children wake up.", "getting up", "get up", "Be used to + -ing означает «быть привычным к чему-то». Здесь to — предлог."],
    ["Maya ended up ___ from home.", "working", "to work", "End up doing описывает то, что в итоге получилось."],
  ],
  [
    ["She went on ___ the budget. She stayed on the same topic for another hour.", "discussing", "to discuss", "Go on doing означает «продолжать то же действие»."],
    ["After explaining the budget, she went on ___ the timetable.", "to discuss", "discussing", "Go on to do показывает переход к следующему действию или теме."],
    ["He grew up ___ his father play football every weekend.", "watching", "to watch", "Grew up doing описывает то, чем человек занимался в детстве."],
    ["He grew up ___ a professional footballer.", "to be", "being", "Grew up to be описывает, кем человек стал, когда вырос."],
    ["I was jogging. I stopped ___ to a friend, then carried on down the road.", "to talk", "talking", "Stop to do означает «прервать одно действие, чтобы сделать другое»."],
    ["At midnight the neighbours finally stopped ___. The music went quiet.", "playing", "to play", "Stop doing означает «прекратить именно это действие»."],
    ["Please remember ___ the alarm before you go to bed.", "to set", "setting", "Remember to do означает «не забыть выполнить действие»."],
    ["I remember ___ with those toys when I was six.", "playing", "to play", "Remember doing означает «помнить, как это происходило»."],
  ],
];

const VERB_LINK_PAIRS = [
  ["Go on", "She went on talking.", "Она продолжила говорить.", "She went on to answer questions.", "Потом она перешла к ответам на вопросы."],
  ["Grow up", "He grew up playing football.", "Он играл в футбол в детстве.", "He grew up to be a footballer.", "Он вырос и стал футболистом."],
  ["Stop", "I stopped listening.", "Я перестал слушать.", "I stopped to listen.", "Я остановился, чтобы послушать."],
  ["Remember", "I remember locking the door.", "Я помню, как запер дверь.", "Remember to lock the door.", "Не забудь запереть дверь."],
];

function renderVerbLinks() {
  guide.innerHTML = `
    <button class="back-button" type="button" data-action="topics">← К темам</button>
    <article class="lesson-card guide-page">
      <h1>Связки глаголов</h1>
      <p class="subtitle">Форма второго глагола зависит от конструкции и от того, что ты хочешь сказать.</p>
      <div class="lesson-actions"><button class="primary-button" type="button" data-action="start-verb-links">12 заданий</button></div>
      <div class="place-contrast">
        <section><strong>Предлог + -ing</strong><span lang="en">think about taking · succeed in finding · believe in telling · concentrate on finishing · dream about playing · apologise for missing · struggle with staying · care about protecting</span></section>
        <section><strong>Обороты с -ing</strong><span lang="en">carry on driving · give up studying · put off deciding · end up working</span></section>
        <section><strong>Два разных to</strong><span>В <b>hope to learn</b> to вводит инфинитив. В <b>look forward to reading</b> to — предлог: можно сказать и <b>look forward to the weekend</b>. После <b>like</b> возможны обе формы: <b>like playing</b> и <b>like to play</b>.</span></section>
      </div>
      <h2 class="guide-heading">Как форма меняет смысл</h2>
      ${VERB_LINK_PAIRS.map(([name, ing, ingMeaning, infinitive, infinitiveMeaning]) => `
        <h3>${name}</h3>
        <div class="place-contrast"><section>
          <strong lang="en">${ing}</strong><span>${ingMeaning}</span>
          <strong lang="en">${infinitive}</strong><span>${infinitiveMeaning}</span>
        </section></div>`).join("")}
    </article>`;
  showOnly(guide);
}

function startVerbLinks() {
  const questions = VERB_LINK_GROUPS.flatMap(group => shuffle(group).slice(0, 4))
    .map(([text, answer, alternative, explanation]) => {
      const answers = shuffle([answer, alternative]);
      return {
        type: "verb-links",
        presentation: { task: "Выбери форму второго глагола", label: "Verb patterns", className: "grammar-mode" },
        topicKey: "verbLinks",
        text,
        answers,
        correct: answers.indexOf(answer),
        example: text.replace("___", answer),
        explanation,
      };
    });
  startSession("verb-links", "Связки глаголов", shuffle(questions));
}
