const WRITING_BANK = `
#questions
Где работает твоя сестра?|do|Where/does/your sister/work?
Вчера вы были дома?|Was|Were/you/at home/yesterday?
Во сколько отправился поезд? (leave)|left|What time/did/the train/leave?
Кто отправил это письмо вчера? (send)|did sent|Who/sent/this email/yesterday?
Как часто ты готовишь?|does|How often/do/you/cook?
Он сейчас ждёт на улице?|Does|Is/he/waiting/outside now?
Куда они ездили в прошлые выходные?|were|Where/did/they/go/last weekend?
Сколько стоят эти туфли?|does|How much/do/these shoes/cost?
#time
Встреча начинается в 9:30.|on|The call/starts/at/9:30.
Я приехал в понедельник утром.|in|I/arrived/on/Monday morning.
Я переехал сюда в 2022 году.|at|I/moved here/in/2022.
Мы гуляем по вечерам.|on|We/walk/in/the evening.
Магазин закрывается в полночь.|in|The shop/closes/at/midnight.
Её день рождения — 3 мая.|in|Her birthday/is/on/3 May.
Я никогда не работаю по ночам.|on|I/never/work/at night.
Мы познакомились в июле.|on|We/met/in/July.
#compare
Эта сумка тяжелее моей. (heavy)|more heavy|This bag/is/heavier/than mine.
Это самая маленькая комната в отеле. (small)|smallest|This/is/the smallest room/in the hotel.
Метро дешевле такси. (cheap)|cheapest|The metro/is/cheaper/than a taxi.
Этот стул удобнее того.|most|This chair/is/more comfortable/than that one.
Сегодня мне лучше, чем вчера. (well)|gooder|Today I/feel/better/than yesterday.
Поезд такой же быстрый, как автобус. (fast)|faster|The train/is/as fast/as the bus.
Это был худший фильм года. (bad)|the baddest|That/was/the worst film/of the year.
Это самый дорогой отель в городе.|the more|It's/the most/expensive hotel/in town.
#dailyLife
Обычно я работаю из дома. (work)|am work|I usually/work/from/home.
Малыш сейчас спит. (sleep)|sleep|Please be quiet./The baby/is sleeping/right now.
Брат каждый день ездит на автобусе. (take)|take|My brother/takes/the bus/every day.
Смотри, на улице идёт снег! (snow)|is snow|Look!/It/is snowing/outside.
Теперь я знаю ответ. (know)|am knowing|I/know/the answer/now.
По пятницам у нас обычно нет встреч. (not have)|doesn't have|We normally/don't have/meetings/on Fridays.
Я жду тебя на улице. (wait)|waiting|Where are you?/I/am waiting/for you/outside.
Она свободно говорит по-английски и по-испански. (speak)|speak|She/speaks/English and Spanish/fluently.
#replies
Да, пожалуйста.|pleased|Yes,/please.
Двенадцать евро.|Its|It's/twelve/euros.
Конечно. Примерочные вон там.|is|Of course./The fitting rooms/are/over there.
Идите прямо и поверните налево.|turns|Go straight/and/turn/left.
Ничего страшного.|worrys|No/worries.
Мне подходит.|work|That/works/for me.
Конечно. Наличными или картой? (карта в ед. числе)|cards|Of course./Cash/or/card?
Отлично, спасибо. А твои как?|your|Great, thanks./How/was/yours?
#irregular
Вчера я потерял ключи. (lose)|losed|I/lost/my keys/yesterday.
Ты видел фильм? (see)|saw|Did/you/see/the film?
Она уже позавтракала. (eat)|ate|She/has already/eaten/breakfast.
В прошлом году они купили квартиру. (buy)|buyed|They/bought/a flat/last year.
Я не получил твоё сообщение. (get)|got|I/didn't/get/your message.
Ты когда-нибудь ездил верхом? (ride)|rode|Have/you/ever ridden/a horse?
Вчера в полдень мы сели на поезд. (take)|taken|We/took/the train/at noon yesterday.
Он уже написал мне три письма. (write)|wrote|He/has written/me/three emails/so far.
#perfectPast
Я посетил Мадрид в 2021 году. (visit)|have visited|I/visited/Madrid/in 2021.
Мы живём здесь с марта. (live)|live|We/have lived/here/since March/and still love it.
Ты когда-нибудь бывал в Ирландии?|Did|Have/you/ever been/to Ireland?
Когда ты переехал в Испанию?|have|When/did/you/move/to Spain?
С начала года он прочитал три книги. (read)|has readed|He/has read/three books/so far this year.
Я встретил её два дня назад. (meet)|have met|I/met/her/two days ago.
Она знает его десять лет. (know)|knows|She/has known/him/for ten years/and they still talk daily.
Мы подписали контракт в прошлую пятницу. (sign)|have signed|We/signed/the contract/last Friday.
#conditionals
Если завтра пойдёт дождь, останемся дома. (rain)|will rain|If it/rains/tomorrow,/we'll stay/home.
Было бы больше времени, изучал бы испанский. (study)|will study|If I/had/more time,/I would/study Spanish.
Без билета ты не войдёшь. (have)|will have|You/won't get in/unless/you have/a ticket.
На твоём месте я бы попросил помощи. (be)|am|If I/were/you,/I'd ask/for help.
Когда нагреваешь лёд, он тает. (melt)|melt|If you/heat ice/above zero,/it/melts.
Я напишу, если поезд опоздает. (be)|will be|I'll/text you/if/the train/is late.
Жили бы ближе, встречались бы чаще. (meet)|will meet|If we/lived closer,/we would/meet/more often.
Что бы ты сделал, если бы потерял телефон? (lose)|will lose|What/would/you do/if you/lost/your phone?
#passive
Мост построили в 1999 году. (build)|was build|The bridge/was/built/in 1999.
Комнаты убирают каждое утро. (clean)|is cleaned|The rooms/are/cleaned/every morning.
Вчера мой телефон украли. (steal)|was stole|My phone/was/stolen/yesterday.
Результаты отправят по почте. (send)|be send|The results/will/be/sent/by email.
Во многих странах говорят на английском. (speak)|is spoke|English/is/spoken/in many countries.
Билеты уже продали. (sell)|been sell|The tickets/have already/been/sold.
Эти туфли сделали в Италии в прошлом году. (make)|was made|These shoes/were/made/in Italy/last year.
Форму надо заполнить сегодня. (complete)|be complete|The form/must/be/completed/today.
#relative
Женщина, которая тебе звонила, — мой начальник.|which|The woman/who/called you/is my boss.
Это кафе, где мы познакомились.|which|This is/the café/where/we met.
Я знаю мужчину, чья дочь живёт в Бильбао.|who|I know/a man/whose/daughter/lives in Bilbao.
Мой телефон, который я купил в мае, сломан.|who|My phone,/which/I bought/in May,/is broken.
Это отель, у которого есть бассейн на крыше.|where|That's/the hotel/which/has/a rooftop pool.
Инженер, который это починил, работает здесь.|which|The engineer/who/fixed it/works here.
Это улица, где я вырос.|who|This is/the street/where/I grew up.
Это художник, чьими работами я восхищаюсь.|who|That's/the artist/whose work/I admire.
#usedTo
Раньше я жил в Лондоне, теперь в Бильбао.|use to|I/used to/live/in London,/but now I live/in Bilbao.
Я привык рано вставать. (get up)|get up|I'm/used to/getting up/early.
Ты раньше играл в теннис в школе?|used to|Did/you/use to/play tennis/at school?
Не могу привыкнуть ездить слева. (drive)|drive|I can't/get used to/driving/on the left.
Раньше машины у нас не было.|used to|We/didn't/use to/have a car.
Она привыкла работать ночью. (work)|work|She/is used to/working/at night.
Здесь раньше был кинотеатр.|use to|There/used to/be/a cinema here,/but it closed.
Я понемногу привыкаю жить один. (live)|live|I'm slowly/getting used to/living/alone.
#linkers
Мы остались дома, потому что шёл дождь.|because of|We/stayed inside/because/it was raining.
Шёл дождь, поэтому мы остались дома.|because of|It was raining,/so/we/stayed inside.
Несмотря на дождь, мы вышли. (одно слово)|Although|Despite/the rain,/we/went out.
Хотя было холодно, мы пошли плавать.|Despite|Although/it was cold,/we/went swimming.
Он пошёл на работу, несмотря на плохое самочувствие. (feel)|feel|He/went to work/despite/feeling ill.
Поезд опоздал. Однако мы приехали вовремя.|Although|The train/was late./However,/we/arrived on time.
Пришлось отменить из-за бури. (storm с артиклем)|it rained|We/had to/cancel/because of/the storm.
Она шептала, чтобы нас никто не услышал. (два слова)|despite|She/whispered/so that/nobody/would hear us.
`;

// Match by the completed sentence, not by position in a shuffled session.
const PROMPTS = new Map(WRITING_BANK.trim().split("\n").filter(line => !line.startsWith("#")).map(line => {
  const [hint, wrong, chunks] = line.split("|");
  const parts = chunks.split("/");
  return [parts.join(" "), {hint, wrong, parts}];
}));

const REPLY_GAPS = ["please", "It's", "are", "turn", "worries", "works", "card", "yours"];
const ALTERNATIVES = {
  "We ___ here since March and still love it.": ["have been living"],
  "If I ___ you, I'd ask for help.": ["was"],
  "The woman ___ called you is my boss.": ["that"],
  "The engineer ___ fixed it works here.": ["that"],
  "That's the hotel ___ has a rooftop pool.": ["that"],
  "___ it was cold, we went swimming.": ["though", "even though"],
  "We stayed inside ___ it was raining.": ["as", "since"],
  "She whispered ___ nobody would hear us.": ["so"],
  "We had to cancel because of ___.": ["a storm"],
  "He went to work despite ___ ill.": ["being"],
};
const PRACTICE_FORMATS = {
  mix: "Вперемешку", gap: "Пропуски", fix: "Исправления", order: "Сборка фраз", test: "Тест",
};

function variedQuestions(cards, format = "mix") {
  const rotation = shuffle(["gap", "fix", "order", "test"]);
  return cards.map((card, i) => writingQuestion(card, format === "mix" ? rotation[i % rotation.length] : format));
}

function writingQuestion(card, format) {
  const q = courseQuestion(card);
  if (format === "test") return q;
  const {hint, wrong, parts} = PROMPTS.get(q.example);
  const reply = card.key === "replies";
  const target = reply ? REPLY_GAPS.find(word => card.correct.split(/[ ,.?!]+/).includes(word)) : card.correct;
  const context = reply ? rsEscape(card.text) + "<br>" : "";
  const gap = reply ? card.correct.replace(target, "___") : card.text;
  const fix = format === "fix";
  const order = format === "order";
  const task = order ? "Собери фразу по смыслу. Нажми на фрагмент, чтобы вернуть его."
    : fix ? "Исправь выделенную ошибку. Впиши только замену." : "Впиши пропущенное слово или выражение.";
  return {
    ...q, format, mode: order ? "order" : "type",
    answers: [order ? q.example : target], correct: 0,
    parts: order ? parts : undefined,
    alternatives: order ? [] : ALTERNATIVES[card.text] || [],
    text: context + (order ? hint : gap.replace("___", fix ? "<mark>" + wrong + "</mark>" : "___")),
    presentation: {...q.presentation, task: order ? task : task + " " + hint},
  };
}

function normalizeAnswer(value) {
  return value.toLowerCase().trim().replace(/[‘’]/g,"'").replace(/[.!?]+$/, "")
    .replace(/\s+/g," ").replace(/\bdon't\b/g,"do not").replace(/\bdidn't\b/g,"did not")
    .replace(/\bwouldn't\b/g,"would not").replace(/\bhadn't\b/g,"had not")
    .replace(/\bit's\b/g,"it is").replace(/^'d /,"would ").replace(/^'ve /,"have ");
}

function orderControls(question) {
  if (!session.pool) {
    session.pool = shuffle(question.parts.map((_,i) => i));
    if (session.pool.every((value,i) => value === i)) session.pool.push(session.pool.shift());
    session.chosen = [];
  }
  const token = (index, action) =>
    `<button type="button" class="chunk" data-action="${action}" data-index="${index}">${rsEscape(question.parts[index])}</button>`;
  return `<div class="order-line" aria-label="Твой ответ" aria-live="polite">
      ${session.chosen.map(i => token(i, "unpick")).join("") || "Выбирай фрагменты по порядку"}
    </div>
    <div class="order-pool">${session.pool.filter(i => !session.chosen.includes(i)).map(i => token(i,"pick")).join("")}</div>
    <div class="topic-actions">
      <button class="primary-button" data-action="check-order" ${session.chosen.length !== question.parts.length ? "disabled" : ""}>Проверить</button>
      <button class="secondary-button" data-action="restart-order">Сначала</button>
      <button class="text-button" data-action="skip-particle">Не знаю</button>
    </div>`;
}

function orderAction(action, index) {
  if (!session || session.answered) return;
  const question = session.questions[session.index];
  if (question.mode !== "order") return;
  if (action === "check-order") {
    if (session.chosen.length !== question.parts.length) return;
    return checkText(session.chosen.map(i => question.parts[i]).join(" "));
  }
  if (action === "restart-order") session.chosen = [];
  if (action === "pick" && session.pool.includes(index) && !session.chosen.includes(index)) session.chosen.push(index);
  if (action === "unpick") session.chosen = session.chosen.filter(i => i !== index);
  document.querySelector("#order-controls").innerHTML = orderControls(question);
}

function checkText(value) {
  const question = session.questions[session.index];
  const options = [question.answers[question.correct], ...(question.alternatives || [])];
  const correct = options.some(answer => normalizeAnswer(answer) === normalizeAnswer(value));
  if (!correct) session.typedError = value;
  else if (normalizeAnswer(value) !== normalizeAnswer(options[0])) session.alsoCorrect = value;
  answerQuestion(correct ? question.correct : -1);
}

// Base form in the order of the three core and three extra questions for each tense.
const TENSE_CLUES = {
  "present-simple": ["drink","work","помощник","lead","open","eat"],
  "present-continuous": ["have","stay","look","come","work","meet"],
  "present-perfect": ["see","check","eat","run","ещё","know"],
  "present-perfect-continuous": ["wait","work","study","rain","work","repair"],
  "past-simple": ["miss","go","помощник","launch","see","помощник"],
  "past-continuous": ["cook","walk","do","talk","still drive","rain"],
  "past-perfect": ["start","not read","travel","end","forget","visit"],
  "past-perfect-continuous": ["wait","walk","wait","work","not wait","live"],
  "future-simple": ["помощник","help","помощник","answer","be","get"],
  "future-continuous": ["test","relax","use","fly","discuss","join"],
  "future-perfect": ["finish","find","finish","finish","arrive","complete"],
  "future-perfect-continuous": ["study","drive","work","work","study","work"],
};

function tenseWriteQuestion(tense, i) {
  const q = questionFor(tense,i);
  const target = q.answers[q.correct];
  const parts = target.split(" / ");
  const answer = parts.join(" ");
  const example = q.text.replace(/___/g, () => parts.shift());
  const hint = TENSE_CLUES[tense.key][i];
  return {...q, mode:"type", format:"gap", answers:[answer], correct:0, example,
    alternatives: answer.includes("travelled") ? [answer.replace("travelled","traveled")] : [],
    presentation: { label: tense.name, className:"grammar-mode",
      task: `Впиши форму (${hint}).` + (target.includes("/") ? " Для двух пропусков напиши слова подряд через пробел." : "") }};
}
