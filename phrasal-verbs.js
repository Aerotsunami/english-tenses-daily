// Each line is a separate meaning, with its own example.
const PHRASAL_VERBS = {
  "Быт": [
    ["wake up", "просыпаться", "I usually wake up before my alarm."],
    ["get up", "вставать с кровати", "I get up at seven on weekdays."],
    ["lie down", "прилечь", "I need to lie down for a few minutes."],
    ["sit down", "сесть", "Please sit down while I make tea."],
    ["stand up", "встать на ноги", "She stood up to let him pass."],
    ["put on", "надеть", "Put on a jumper if you're cold."],
    ["take off", "снять одежду", "He took off his wet shoes."],
    ["try on", "примерить", "Can I try on these trousers?"],
    ["do up", "застегнуть", "Do up your coat before you go outside."],
    ["take out", "вынести", "Could you take out the rubbish?"],
    ["put away", "убрать на место", "Please put away the dishes."],
    ["tidy up", "навести порядок", "We tidied up before our guests arrived."],
    ["throw away", "выбросить", "Don't throw away that receipt."],
    ["wash up", "помыть посуду", "I'll wash up after dinner."],
    ["wipe down", "протереть поверхность", "Wipe down the counter when you're done."],
    ["heat up", "разогреть", "I'll heat up the soup for lunch."],
    ["cool down", "остыть", "Let the cake cool down before you cut it."],
    ["run out of", "исчерпать запас", "We've run out of milk."],
    ["stock up on", "запастись", "We stocked up on firewood before winter."],
    ["eat out", "поесть вне дома", "We usually eat out on Fridays."],
    ["cut down on", "сократить потребление", "I'm trying to cut down on sugar."],
    ["turn on", "включить", "Could you turn on the light?"],
    ["turn off", "выключить", "Turn off the oven before you leave."],
    ["clear out", "освободить от вещей", "We cleared out the spare room."],
    ["sort out", "разобрать и привести в порядок", "I need to sort out these old papers."],
    ["put up", "повесить или установить", "We put up some shelves in the kitchen."],
  ],
  "Поездки": [
    ["set off", "отправиться в путь", "We set off just before sunrise."],
    ["pick up", "забрать человека на машине", "I'll pick you up at the airport."],
    ["drop off", "подвезти и высадить", "Can you drop me off near the station?"],
    ["get in", "сесть в автомобиль", "Get in the car and fasten your seat belt."],
    ["get out of", "выйти из автомобиля", "We got out of the taxi by the museum."],
    ["get on", "сесть в общественный транспорт", "We got on the bus outside the hotel."],
    ["get off", "выйти из общественного транспорта", "Get off at the next stop."],
    ["take off", "взлететь", "Our plane took off an hour late."],
    ["touch down", "приземлиться", "The plane touched down just after midnight."],
    ["check in", "зарегистрироваться при прибытии", "We checked in at the hotel after lunch."],
    ["check out", "выехать из гостиницы", "We have to check out by eleven."],
    ["pull over", "съехать к обочине и остановиться", "The driver pulled over so we could check the map."],
    ["slow down", "сбавить скорость", "Slow down before the bend."],
    ["speed up", "ускориться", "The train sped up as it left the city."],
    ["break down", "сломаться в дороге", "The van broke down on the motorway."],
    ["turn back", "повернуть обратно", "We turned back when the fog got thicker."],
    ["head back", "направиться обратно", "Let's head back to the hotel."],
    ["stop over", "сделать остановку по пути", "We stopped over in Lisbon on our way to Brazil."],
    ["see off", "проводить отъезжающего", "We went to the station to see her off."],
    ["look around", "осмотреться или осмотреть место", "We looked around the old town before lunch."],
    ["hold up", "задержать в пути", "Roadworks held us up for forty minutes."],
    ["move in", "въехать в жильё", "We moved in at the start of June."],
    ["move out", "съехать из жилья", "Our neighbours moved out last week."],
    ["get away", "уехать отдохнуть", "We managed to get away for the weekend."],
    ["come back", "вернуться", "What time did you come back last night?"],
    ["walk away", "уйти пешком или покинуть место", "He walked away without saying a word."],
  ],
  "Работа и учёба": [
    ["set up", "организовать или настроить", "I'll set up a meeting for Thursday."],
    ["carry out", "провести или выполнить", "We carried out a survey last month."],
    ["go over", "просмотреть и обсудить", "Let's go over the agenda before the call."],
    ["look into", "изучить проблему", "We'll look into the cause of the delay."],
    ["figure out", "разобраться или найти решение", "I finally figured out why the printer wouldn't work."],
    ["find out", "узнать информацию", "I found out what time the class starts."],
    ["point out", "указать на что-либо", "She pointed out a mistake in the report."],
    ["bring up", "поднять тему", "He brought up the budget during lunch."],
    ["come up with", "придумать", "We came up with a simpler design."],
    ["write down", "записать", "Write down the address before you forget it."],
    ["hand in", "сдать работу", "Please hand in your essays by Friday."],
    ["hand out", "раздать", "The teacher handed out the worksheets."],
    ["fill in", "заполнить бланк", "Could you fill in this form?"],
    ["take on", "взять на себя работу", "I can't take on another project this month."],
    ["take over", "перенять руководство или обязанности", "Ana took over the team in April."],
    ["follow up on", "вернуться к вопросу и уточнить статус", "I'll follow up on the invoice tomorrow."],
    ["put off", "отложить", "They put off the interview until Monday."],
    ["call off", "отменить", "We called off the outdoor event because of the storm."],
    ["pick up", "освоить по ходу дела", "I picked up some Spanish while living in Bilbao."],
    ["keep up with", "успевать за темпом", "It's hard to keep up with all the changes."],
    ["catch up on", "наверстать пропущенное", "I spent Monday catching up on emails."],
    ["brush up on", "освежить знания", "I need to brush up on my Spanish before the trip."],
    ["sum up", "подвести итог", "Could you sum up the main points?"],
    ["rule out", "исключить вариант", "We can't rule out a fault in the wiring."],
    ["back up", "создать резервную копию", "Back up your files before the update."],
    ["log in", "войти в систему", "Log in with your work email."],
  ],
  "Общение и жизнь": [
    ["hang out", "проводить время вместе", "We hung out at Marta's place after work."],
    ["get along with", "ладить с кем-либо", "I get along with my new flatmates."],
    ["fall out with", "поссориться с кем-либо", "He fell out with a friend over money."],
    ["make up", "помириться", "They argued on Tuesday and made up on Friday."],
    ["make up", "выдумать", "She made up an excuse for being late."],
    ["break up", "расстаться", "They broke up after two years together."],
    ["meet up", "встретиться по договорённости", "Let's meet up for coffee next week."],
    ["run into", "случайно встретить", "I ran into my old teacher at the market."],
    ["drop by", "зайти ненадолго", "Feel free to drop by after six."],
    ["show up", "появиться или прийти", "Only three people showed up for the class."],
    ["call back", "перезвонить", "I'm busy right now. Can I call you back?"],
    ["speak up", "говорить громче", "Could you speak up? I can't hear you."],
    ["turn down", "отклонить предложение", "She turned down the job offer."],
    ["turn down", "уменьшить громкость", "Please turn down the music."],
    ["cheer up", "развеселить или взбодрить", "I brought some cake to cheer her up."],
    ["calm down", "успокоиться", "He took a walk to calm down."],
    ["open up", "начать говорить о личном", "It took him a while to open up about his worries."],
    ["let down", "подвести или разочаровать", "I promised to help, and I don't want to let her down."],
    ["look after", "присматривать или заботиться", "Could you look after my cat this weekend?"],
    ["put up with", "терпеть", "I can't put up with that noise any longer."],
    ["look forward to", "ждать с удовольствием", "I'm looking forward to seeing you."],
    ["grow up", "вырасти или провести детство", "He grew up near the coast."],
    ["give up", "бросить занятие или отказаться от попыток", "I gave up trying to fix the old radio."],
    ["carry on", "продолжить", "She carried on talking despite the noise."],
    ["get over", "оправиться от болезни или переживания", "It took her a week to get over the flu."],
    ["bring up", "воспитать ребёнка", "His grandparents brought him up."],
  ],
};

const PHRASAL_ENTRIES = Object.entries(PHRASAL_VERBS).flatMap(([category, entries]) =>
  entries.map(([verb, meaning, example]) => ({ category, verb, meaning, example })));

function filterPhrasalEntries(query, category) {
  const search = query.trim().toLowerCase().replace(/\s+/g, " ");
  return PHRASAL_ENTRIES.filter(entry =>
    (!category || entry.category === category) &&
    [entry.verb, entry.meaning].some(value => value.toLowerCase().includes(search))
  );
}

function renderPhrasalMatches() {
  const query = document.querySelector("#phrasal-search").value;
  const category = document.querySelector("#phrasal-category").value;
  const entries = filterPhrasalEntries(query, category).sort((a, b) => a.verb.localeCompare(b.verb, "en"));
  const matches = document.querySelector("#phrasal-matches");
  document.querySelector("#phrasal-count").textContent = `${entries.length} из ${PHRASAL_ENTRIES.length} значений`;
  matches.innerHTML = entries.length
    ? entries.map(({ verb, meaning, example }) => `
      <li><div><strong lang="en">${verb}</strong><span>${meaning}</span></div><p lang="en">${example}</p></li>`).join("")
    : "<li>Ничего не найдено. Попробуй другую форму или выбери все категории.</li>";
  document.querySelector("#practice-phrasal-filtered").disabled = entries.length === 0;
}

function renderPhrasalGuide() {
  guide.innerHTML = `
    <button class="back-button" type="button" data-action="topics">← К темам</button>
    <article class="lesson-card guide-page">
      <h1>Фразовые глаголы</h1>
      <p class="subtitle">Ищи по английскому выражению или русскому значению. У одного глагола может быть несколько карточек.</p>
      <div class="place-contrast"><section>
        <strong lang="en">Turn it off.</strong><span>В разделяемых оборотах местоимение ставится между глаголом и частицей.</span>
        <strong lang="en">Look after it.</strong><span>В неразделяемых оборотах дополнение идёт после всей связки.</span>
      </section></div>
      <div class="library-filters">
        <label>Поиск<input id="phrasal-search" type="search" placeholder="Например, take off или взлететь"></label>
        <label>Категория<select id="phrasal-category"><option value="">Все категории</option>${Object.keys(PHRASAL_VERBS).map(category => `<option>${category}</option>`).join("")}</select></label>
      </div>
      <div class="library-toolbar">
        <p id="phrasal-count" role="status"></p>
        <button id="practice-phrasal-filtered" class="primary-button" type="button" data-action="practice-phrasal-filtered">Тренировать выборку</button>
      </div>
      <ul class="library-list" id="phrasal-matches"></ul>
    </article>`;
  document.querySelector("#phrasal-search").addEventListener("input", renderPhrasalMatches);
  document.querySelector("#phrasal-category").addEventListener("change", renderPhrasalMatches);
  renderPhrasalMatches();
  showOnly(guide);
}

function startPhrasalSession(entries = PHRASAL_ENTRIES) {
  if (!entries.length) return;
  const questions = shuffle(entries).slice(0, 12).map(entry => {
    const sameVerb = PHRASAL_ENTRIES.filter(other => other.verb === entry.verb && other !== entry);
    const otherMeanings = shuffle(PHRASAL_ENTRIES.filter(other => other.verb !== entry.verb && other.category === entry.category));
    const distractors = [...new Set([...sameVerb, ...otherMeanings].map(other => other.meaning))]
      .filter(meaning => meaning !== entry.meaning).slice(0, 3);
    const answers = shuffle([entry.meaning, ...distractors]);
    return {
      type: "phrasal-verbs",
      presentation: { task: `Что здесь означает «${entry.verb}»?`, label: "Phrasal verbs", className: "phrase-mode" },
      text: `<span lang="en">${entry.example}</span>`,
      topicKey: "phrasalVerbs",
      answers,
      correct: answers.indexOf(entry.meaning),
      explanation: `<b lang="en">${entry.verb}</b> — ${entry.meaning}.`,
    };
  });
  startSession("phrasal-verbs", "Фразовые глаголы", questions);
}

function startFilteredPhrasalSession() {
  startPhrasalSession(filterPhrasalEntries(
    document.querySelector("#phrasal-search").value,
    document.querySelector("#phrasal-category").value,
  ));
}
