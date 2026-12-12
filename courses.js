// Header: level | stable key | title | short rule. Rows: prompt | answer | two distractors | reason.
const COURSES = `
#A2|questions|Как задать вопрос|Do / does / did + кто + начальная форма. С be меняй местами глагол и подлежащее. Если спрашиваешь, кто сделал действие, do обычно не нужен.
Where ___ your sister work?|does|do|is|Sister = she. Окончание -s уходит в does.
___ you at home yesterday?|Were|Did|Was|С you прошедшая форма be — were.
What time did the train ___?|leave|left|leaves|Прошедшее уже показано в did.
Who ___ this email yesterday?|sent|did sent|send|Who — подлежащее. Сразу ставь send в Past Simple.
How often ___ you cook?|do|does|are|Привычка с you: do + you + cook.
___ he waiting outside now?|Is|Does|Do|Waiting требует be. С he это is.
Where ___ they go last weekend?|did|do|were|Last weekend указывает на прошлое, go — смысловой глагол.
How much ___ these shoes cost?|do|does|are|Shoes — множественное число. Перед cost нужен do.
#A2|time|Время: in, on, at|At — точка на часах, on — день или дата, in — месяц, год или часть дня. Перед next, last и every предлог обычно не нужен.
The call starts ___ 9:30.|at|in|on|Точное время на часах → at.
I arrived ___ Monday morning.|on|at|in|Назван конкретный день, даже если уточнили утро.
I moved here ___ 2022.|in|on|at|Год — период, а не день.
We walk ___ the evening.|in|at|on|Для части дня: in the evening.
The shop closes ___ midnight.|at|in|on|Полночь — конкретный момент.
Her birthday is ___ 3 May.|on|in|at|Перед датой с числом ставь on.
I never work ___ night.|at|in|on|Устойчивое сочетание at night — по ночам.
We met ___ July.|in|at|on|Месяц без конкретного числа → in.
#A2|compare|Сравнения|Короткие прилагательные: -er / the -est. Длинные: more / the most. Для равенства ставь as + обычная форма + as.
This bag is ___ than mine.|heavier|more heavy|heaviest|Перед -er буква y меняется на i.
This is ___ room in the hotel.|the smallest|smaller|the smaller than|Выделяем одну комнату из всех.
The metro is ___ than a taxi.|cheaper|cheapest|more cheap|Than вводит сравнение двух вариантов.
This chair is ___ comfortable than that one.|more|most|as|Многосложное comfortable требует more при сравнении.
Today I feel ___ than yesterday.|better|gooder|best|Good и well дают особую форму better.
The train is as ___ as the bus.|fast|faster|fastest|Между as и as нужна обычная форма.
That was ___ film of the year.|the worst|worse|the baddest|Bad → worse → the worst.
It's ___ expensive hotel in town.|the most|more|the more|Среди всех отелей выбираем один, нужен the most.
#A2|dailyLife|Каждый день или сейчас?|Present Simple — привычки и факты. Present Continuous — действие в процессе или временная ситуация. Know и understand в обычном значении не требуют -ing.
I usually ___ from home.|work|am work|working|Usually указывает на привычку.
Please be quiet. The baby ___ right now.|is sleeping|sleeps|sleep|Действие идёт прямо сейчас: is + sleeping.
My brother ___ the bus every day.|takes|take|is take|В привычках с he добавь -s.
Look! It ___ outside.|is snowing|snow|is snow|Look обращает внимание на процесс.
I ___ the answer now.|know|am knowing|knowing|Know описывает состояние.
We normally ___ meetings on Fridays.|don't have|doesn't have|aren't have|С we отрицание в Simple строится через don't.
Where are you? I ___ for you outside.|am waiting|waits|waiting|Ожидание идёт сейчас: am + waiting.
She ___ English and Spanish fluently.|speaks|speak|is speak|Постоянный навык с she требует speaks.
#A2|replies|Разговорные ситуации|Сначала определи намерение собеседника: просьба, приглашение, покупка или вопрос о дороге. Подбери естественную ответную реплику.
Would you like some tea?|Yes, please.|Yes, I do tea.|Yes, I can tea.|На предложение напитка достаточно Yes, please.
How much is a return ticket?|It's twelve euros.|It's twelve minutes away.|At platform twelve.|How much спрашивает о цене.
Could I try this jacket on?|Of course. The fitting rooms are over there.|I wear a jacket.|It was raining.|Try on — примерить. В ответ направь человека в примерочную.
How do I get to the station?|Go straight and turn left.|It leaves at eight.|I go by train every day.|How do I get to…? — просьба объяснить дорогу.
Sorry I'm late.|No worries.|You're welcome to late.|Nice to meet you.|No worries — ничего страшного, ответ на извинение.
Shall we meet at six?|That works for me.|It's six euros.|It takes six hours.|That works for me — мне подходит это время.
Can I have the bill, please?|Of course. Cash or card?|It's on the menu tomorrow.|I booked a table.|Bill в ресторане — счёт.
How was your weekend?|Great, thanks. How was yours?|Every weekend.|On Monday morning.|How was…? — про впечатления, а не время.
#A2|irregular|Неправильные глаголы|В утвердительном Past Simple нужна вторая форма. После did — первая. После have или has в Perfect — третья.
I ___ my keys yesterday.|lost|lose|losed|Lose → lost → lost. Вчера — законченное прошлое.
Did you ___ the film?|see|saw|seen|После did ставь V1: see.
She has already ___ breakfast.|eaten|ate|eat|Eat → ate → eaten. После has нужна V3.
They ___ a flat last year.|bought|buyed|buy|Buy → bought → bought.
I didn't ___ your message.|get|got|getting|Время уже выражено в didn't.
Have you ever ___ a horse?|ridden|rode|ride|Ride → rode → ridden. Вопрос об опыте требует V3.
We ___ the train at noon yesterday.|took|taken|take|Take → took → taken. Здесь нужна V2.
He has ___ me three emails so far.|written|wrote|write|Write → wrote → written. После has нужна V3.
#B1|perfectPast|Past Simple или Present Perfect?|Завершённое время в прошлом — Past Simple. Опыт к настоящему моменту или период, который ещё идёт, — Present Perfect.
I ___ Madrid in 2021.|visited|have visited|visit|In 2021 задаёт закрытый период.
We ___ here since March and still love it.|have lived|lived|live|С марта и до сих пор → have + V3.
___ you ever been to Ireland?|Have|Did|Are|Ever и been указывают на вопрос об опыте.
When ___ you move to Spain?|did|have|were|Спрашиваем о конкретном моменте переезда.
He ___ three books so far this year.|has read|readed|reads|So far — итог к настоящему моменту.
I ___ her two days ago.|met|have met|meet|Ago относит событие к законченному прошлому.
She ___ him for ten years and they still talk daily.|has known|knows|has been knowing|Состояние с know продолжается, нужна форма has known.
We ___ the contract last Friday.|signed|have signed|sign|Last Friday закончилась.
#B1|conditionals|Условия: if и unless|Факт: if + Present, Present. Реальный план: if + Present, will + V. Воображаемая ситуация: if + Past, would + V. Unless означает «если не».
If it ___ tomorrow, we'll stay home.|rains|will rain|rained|В условии о реальном будущем ставь Present Simple.
If I had more time, I ___ Spanish.|would study|will study|study|Had задаёт воображаемую ситуацию.
You won't get in unless you ___ a ticket.|have|will have|had|Unless = if you don't. Второе отрицание не нужно.
If I ___ you, I'd ask for help.|were|am|will be|If I were you — на твоём месте.
If you heat ice above zero, it ___.|melts|would melt|melt|Общий факт: Present Simple в обеих частях.
I'll text you if the train ___ late.|is|will be|would be|После if не дублируем will.
If we lived closer, we ___ more often.|would meet|will meet|meet|Lived описывает гипотезу, дальше would.
What would you do if you ___ your phone?|lost|lose|will lose|Would в вопросе подсказывает второй тип условия.
#B1|passive|Пассивный залог|Когда важно, что сделали с предметом, ставь be в нужное время и V3. Исполнителя при необходимости добавь после by.
The bridge ___ in 1999.|was built|built|is built|Мост построили в прошлом. Build → built.
The rooms ___ every morning.|are cleaned|clean|is cleaned|Повторяющееся действие и множественное число → are + V3.
My phone ___ yesterday.|was stolen|stole|was stole|Телефон украли. Steal → stole → stolen.
The results will ___ by email.|be sent|send|be send|После will ставь be + V3.
English ___ in many countries.|is spoken|speaks|is spoke|Название языка в единственном числе. Speak → spoke → spoken.
The tickets have already ___.|been sold|been sell|sell|Present Perfect Passive: have been + V3.
These shoes ___ in Italy last year.|were made|was made|made|Shoes — множественное число, прошлое → were.
The form must ___ today.|be completed|completed|be completing|После must в пассиве: be + V3.
#B1|relative|Кто, который, где|Who — о людях, which — о предметах, whose — о принадлежности. Where заменяет указание места, а не само место как подлежащее.
The woman ___ called you is my boss.|who|which|where|Выполняет действие человек.
This is the café ___ we met.|where|which|who|We met there: пропущено место встречи.
I know a man ___ daughter lives in Bilbao.|whose|who|which|Чья дочь? Нужна форма принадлежности.
My phone, ___ I bought in May, is broken.|which|who|where|Дополнение относится к вещи.
That's the hotel ___ has a rooftop pool.|which|where|whose|Именно отель имеет бассейн. Нужен субъект, не место действия.
The engineer ___ fixed it works here.|who|which|whose|Действие выполнил человек.
This is the street ___ I grew up.|where|who|whose|I grew up there → where.
That's the artist ___ work I admire.|whose|who|where|Речь о работах художника — чьих?
#B1|usedTo|Used to или be used to?|Used to + V — раньше делал. Be used to + существительное или -ing — привык. Get used to — привыкать. После did возвращается use.
I ___ live in London, but now I live in Bilbao.|used to|am used to|use to|Прежнее место жительства → used to + live.
I'm used to ___ early.|getting up|get up|got up|После am used to ставим -ing.
Did you ___ play tennis at school?|use to|used to|are used to|После did исчезает -d.
I can't get used to ___ on the left.|driving|drive|drove|Привыкнуть к действию → get used to + -ing.
We didn't ___ have a car.|use to|used to|be used to|После didn't нужна начальная форма use.
She is used to ___ at night.|working|work|worked|Is used to означает, что ей уже привычно.
There ___ be a cinema here, but it closed.|used to|was used to|is used to|Раньше здесь был кинотеатр.
I'm slowly getting used to ___ alone.|living|live|lived|Процесс привыкания → getting used to + -ing.
#B1|linkers|Как связать мысли|Because + причина, so + результат. Although + предложение, despite + существительное или -ing. However начинает отдельную мысль с противопоставлением.
We stayed inside ___ it was raining.|because|so|despite|После пропуска назвали причину целым предложением.
It was raining, ___ we stayed inside.|so|because|despite|После пропуска идёт результат.
___ the rain, we went out.|Despite|Although|Even though|The rain — существительное, не предложение.
___ it was cold, we went swimming.|Although|Despite|In spite of|Есть подлежащее it и глагол was, нужен союз.
He went to work despite ___ ill.|feeling|feel|felt|После despite действие принимает форму -ing.
The train was late. ___, we arrived on time.|However|Although|Despite|Новое предложение с противопоставлением.
We had to cancel because of ___.|the storm|it rained|it was wet|После because of нужна именная группа.
She whispered ___ nobody would hear us.|so that|despite|because of|So that вводит цель действия.
`.trim().slice(1).split("\n#").map(block => {
  const [header, ...rows] = block.split("\n");
  const [level, key, title, rule] = header.split("|");
  const cards = rows.map(row => {
    const [text, correct, a, b, explanation] = row.split("|");
    return { id: key + ":" + text, level, key, title, text, correct, a, b, explanation };
  });
  return { level, key, title, rule, cards };
});

function courseQuestion(card) {
  const answers = shuffle([card.correct, card.a, card.b]);
  return {
    id: card.id, type: "course", topicKey: card.key, text: card.text,
    answers, correct: answers.indexOf(card.correct), explanation: card.explanation,
    example: card.text.includes("___") ? card.text.replace("___", card.correct) : card.correct,
    presentation: {
      task: card.key === "replies" ? "Как ответить собеседнику?" : "Выбери подходящий вариант",
      label: card.level + " · " + card.title, className: "grammar-mode",
    },
  };
}

function startCourse(key) {
  const course = COURSES.find(c => c.key === key);
  startSession("course", course.title, variedQuestions(prioritize(course.cards), state.practiceFormat));
}
