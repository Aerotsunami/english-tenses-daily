function place(id, group, text, answer, explanation) {
  return { id, group, text, answer, explanation };
}

const NEAR_OR_CLOSE = "near / close to";

const PLACE_PREPOSITION_ITEMS = [
  // Inside a space or object
  place("inside-room", "inside", "Your keys are ___ the living room.", "in", "Комната воспринимается как пространство с границами: in the living room."),
  place("inside-kitchen", "inside", "Marta is cooking ___ the kitchen.", "in", "Человек физически находится внутри кухни: in the kitchen."),
  place("inside-box", "inside", "The charger is ___ the box.", "in", "Предмет находится внутри контейнера: in the box."),
  place("inside-bag", "inside", "I left my headphones ___ my bag.", "in", "Сумка — контейнер; наушники лежат внутри неё."),
  place("inside-car", "inside", "The children are buckled up ___ the car.", "in", "Они пристёгнуты внутри машины. Для автомобиля и такси обычно используем in: in the car, in a taxi."),
  place("inside-building", "inside", "There are three cafés ___ this building.", "in", "Кафе расположены внутри здания."),
  place("inside-restaurant", "inside", "It's warm ___ the restaurant, but cold outside.", "in", "Контраст с outside подчёркивает физическое нахождение внутри ресторана."),
  place("inside-desk", "inside", "The documents are locked ___ my desk.", "in", "Здесь речь о внутреннем ящике стола. At my desk означало бы «за рабочим столом»."),
  place("inside-photo", "inside", "Who is the woman ___ this photo?", "in", "Люди и предметы, изображённые на фотографии: in a photo."),
  place("inside-bed", "inside", "He stayed ___ bed all morning because he was ill.", "in", "Устойчивое выражение in bed означает «в постели»; артикль обычно не нужен."),

  // Cities, countries and larger areas
  place("area-bilbao", "area", "I live ___ Bilbao.", "in", "С городами используем in: in Bilbao."),
  place("area-spain", "area", "They work ___ Spain for part of the year.", "in", "Со странами и крупными территориями используем in."),
  place("area-europe", "area", "This model is popular ___ Europe.", "in", "Континент воспринимается как большая территория: in Europe."),
  place("area-centre", "area", "We rented a flat ___ the city centre.", "in", "Речь о районе внутри города, а не о точке встречи."),
  place("area-north", "area", "The village is ___ the north of Portugal.", "in", "Объект находится внутри северной части страны: in the north of."),
  place("area-countryside", "area", "Her parents live ___ the countryside.", "in", "Устойчивое сочетание: in the countryside."),
  place("area-neighbourhood", "area", "There are several bakeries ___ my neighbourhood.", "in", "Район — территория, внутри которой находятся пекарни."),
  place("area-world", "area", "Tokyo is one of the largest cities ___ the world.", "in", "Устойчивое выражение: in the world."),
  place("area-park", "area", "We walked for an hour ___ the park.", "in", "Парк рассматривается как территория, по которой мы гуляли."),
  place("area-sky", "area", "There wasn't a cloud ___ the sky.", "in", "Устойчивое сочетание для объектов в небе: in the sky."),

  // A precise point or position
  place("point-entrance", "point", "I'll meet you ___ the entrance.", "at", "Вход — конкретная точка встречи: at the entrance."),
  place("point-desk", "point", "Leo is ___ his desk, answering emails.", "at", "At his desk означает, что Лео находится за своим рабочим местом."),
  place("point-door", "point", "Someone is waiting ___ the door.", "at", "Дверь задаёт конкретную позицию: at the door."),
  place("point-bus-stop", "point", "There are six people ___ the bus stop.", "at", "Остановка — точка ожидания транспорта: at the bus stop."),
  place("point-reception", "point", "Please leave your key ___ reception.", "at", "Reception — конкретное место обслуживания в здании."),
  place("point-address", "point", "The company is ___ 25 Gran Vía.", "at", "Перед точным адресом с номером используем at."),
  place("point-top", "point", "There is a small café ___ the top of the hill.", "at", "At the top обозначает конкретную крайнюю точку."),
  place("point-crossing", "point", "Turn left ___ the next crossing.", "at", "Пешеходный переход служит ориентиром, где нужно повернуть."),
  place("point-station", "point", "Text me when you arrive ___ the station.", "at", "Станция — конкретный пункт назначения: arrive at the station. С городом или страной обычно arrive in."),
  place("point-airport", "point", "Our flight arrived ___ the airport early.", "at", "Аэропорт выступает как пункт прибытия: arrive at the airport."),

  // Activity, event or institution
  place("activity-home", "activity", "I'm working ___ home today.", "at", "Устойчивое выражение at home; артикль не ставится."),
  place("activity-work", "activity", "Nina is still ___ work.", "at", "At work означает, что Нина на работе, а не описывает внутренность здания."),
  place("activity-school", "activity", "I'll pick up my daughter ___ school after her last class.", "at", "At school обозначает школу как место, где встречают ребёнка после уроков."),
  place("activity-wedding", "activity", "We first met ___ a wedding in Madrid. We were both guests.", "at", "At a wedding означает, что мы были на свадьбе как на событии."),
  place("activity-party", "activity", "We met ___ a friend's birthday party.", "at", "С событиями используем at: at a party, at a concert, at a conference."),
  place("activity-conference", "activity", "She gave a talk ___ an international conference.", "at", "Конференция — событие, поэтому at a conference."),
  place("activity-festival", "activity", "We saw three bands ___ the music festival.", "at", "Фестиваль — событие, на котором мы побывали: at the music festival."),
  place("activity-restaurant", "activity", "Call me when you arrive ___ the restaurant; I'll meet you outside.", "at", "Ресторан здесь — пункт назначения. In the restaurant означало бы физически внутри."),
  place("activity-market", "activity", "We bought handmade mugs ___ the weekend craft fair.", "at", "Ярмарка — событие, на котором мы сделали покупку: at the craft fair."),
  place("activity-concert", "activity", "I heard this band live ___ a concert last year.", "at", "Концерт — событие: at a concert."),

  // Nearby locations separated by a short distance
  place("near-station", "nearby", "The hotel is ___ the station. It's a five-minute walk.", NEAR_OR_CLOSE, "Пять минут пешком — небольшое расстояние. Подходят near the station и close to the station."),
  place("near-office", "nearby", "My flat is ___ the office, two streets away.", NEAR_OR_CLOSE, "Между квартирой и офисом две улицы. Оба выражения передают «недалеко от офиса»."),
  place("near-bilbao", "nearby", "The village is ___ Bilbao. It's about 12 kilometres away.", NEAR_OR_CLOSE, "Деревня находится в окрестностях Бильбао. Near и close to подходят для небольшой дистанции в этом контексте."),
  place("near-beach", "nearby", "The campsite is ___ the beach. There's a short path to get there.", NEAR_OR_CLOSE, "До пляжа нужно пройти по короткой тропинке. Near и close to передают эту близость."),
  place("near-supermarket", "nearby", "We live ___ a supermarket, three blocks away.", NEAR_OR_CLOSE, "Магазин в трёх кварталах. Можно сказать near a supermarket или close to a supermarket."),
  place("near-library", "nearby", "The café is ___ the library. Walk past two shops and a bank.", NEAR_OR_CLOSE, "Между кафе и библиотекой несколько зданий. Здесь подходят near и close to."),
  place("near-park", "nearby", "Our school is ___ the park. It takes seven minutes to walk there.", NEAR_OR_CLOSE, "Семь минут пешком — небольшое расстояние. Подходят near и close to."),
  place("near-airport", "nearby", "I booked a room ___ the airport. The shuttle takes ten minutes.", NEAR_OR_CLOSE, "До аэропорта десять минут на шаттле. Оба варианта обозначают небольшое расстояние."),
  place("near-metropolis", "nearby", "My hometown is ___ Shanghai, about half an hour away by train.", NEAR_OR_CLOSE, "Город расположен недалеко от Шанхая. Можно сказать near Shanghai или close to Shanghai."),
  place("near-dublin", "nearby", "My village is ___ Dublin, a short drive away.", NEAR_OR_CLOSE, "До Дублина недолго ехать. В этой фразе подходят оба варианта."),

  // Directly beside a person or place
  place("beside-bakery", "beside", "The pharmacy is ___ the bakery. The two storefronts share a wall.", "next to", "Аптека и пекарня находятся вплотную. Next to точно передаёт соседство."),
  place("beside-seat", "beside", "Sit ___ me. The seat immediately to my left is free.", "next to", "Речь о соседнем сиденье. Next to me означает «прямо рядом со мной»."),
  place("beside-sink", "beside", "Put the soap ___ the sink, right beside it.", "next to", "Right beside it означает «прямо рядом с ним». Здесь точнее всего next to."),
  place("beside-fridge", "beside", "The fridge is ___ the oven, with nothing between them.", "next to", "Между холодильником и духовкой ничего нет. Next to передаёт непосредственное соседство."),
  place("beside-office", "beside", "My flat is ___ the office. Their front doors are side by side.", "next to", "Входные двери расположены бок о бок. Выбираем точное next to."),
  place("beside-book", "beside", "On the shelf, the dictionary is ___ the atlas. Their covers are touching.", "next to", "Книги стоят вплотную друг к другу. Next to передаёт именно это."),
  place("beside-checkout", "beside", "The sweets are on a rack ___ the checkout, right against the counter.", "next to", "Стойка со сладостями стоит вплотную к кассе. Next to уточняет это положение."),
  place("beside-platform", "beside", "We stood ___ each other, shoulder to shoulder.", "next to", "Shoulder to shoulder означает «плечом к плечу». Next to each other передаёт, что люди стоят бок о бок."),
  place("beside-cinema", "beside", "The cinema is ___ the museum. The buildings share a wall.", "next to", "У зданий общая стена. Next to описывает их как соседние здания."),
  place("beside-lamp", "beside", "The lamp is ___ my bed, just beside the headboard.", "next to", "Лампа стоит прямо рядом с кроватью, у изголовья. На это указывает next to."),
];

function placeQuestionFor(item) {
  const isProximity = item.group === "nearby" || item.group === "beside";
  const answers = shuffle(isProximity ? [NEAR_OR_CLOSE, "next to"] : ["in", "at"]);
  const completed = preposition => item.text.replace("___", preposition);
  const example = item.answer === NEAR_OR_CLOSE
    ? completed("near") + "<br>" + completed("close to")
    : completed(item.answer);
  return {
    type: "place-preposition",
    task: isProximity ? "Выбери выражение, которое точнее передаёт положение" : "Выбери предлог места",
    topicKey: "placePrepositions",
    text: item.text,
    answers,
    correct: answers.indexOf(item.answer),
    example,
    explanation: `<span class="place-explanation"><b>${item.answer}</b>: ${item.explanation}</span>`,
  };
}

function startPlacePrepositionSession() {
  const questions = ["inside", "area", "point", "activity", "nearby", "beside"].flatMap(group =>
    shuffle(PLACE_PREPOSITION_ITEMS.filter(item => item.group === group)).slice(0, 2).map(placeQuestionFor)
  );
  startSession("place-prepositions", "Предлоги места", shuffle(questions));
}

function renderPlacePrepositionGuide() {
  guide.innerHTML = `
    <button class="back-button" type="button" data-action="topics">← К каталогу</button>
    <article class="lesson-card guide-page place-guide">
      <span class="lesson-tag">Prepositions of place</span>
      <h1>Как сказать, где что находится?</h1>
      <p class="subtitle">Выбирай предлог по смыслу: внутри, в конкретной точке, недалеко или прямо рядом.</p>
      <div class="article-decision"><strong>Быстрый алгоритм</strong><ol>
        <li><b>Физически внутри?</b> in the room, in the box, in the car.</li>
        <li><b>Город, страна или район?</b> in Bilbao, in Spain, in the city centre.</li>
        <li><b>Точная точка?</b> at the entrance, at the door, at his desk.</li>
        <li><b>Деятельность или событие?</b> at work, at school, at a party.</li>
        <li><b>Недалеко от ориентира?</b> near the station или close to the station.</li>
        <li><b>Прямо рядом?</b> next to the station. Для усиления — right next to.</li>
      </ol></div>
      <div class="place-rule-grid">
        <section class="place-rule-card"><span>IN</span><h2>Внутри границ</h2><p>Комната, здание, контейнер, автомобиль, город, страна или большая территория.</p><div><b>in the kitchen</b><b>in my bag</b><b>in Bilbao</b></div></section>
        <section class="place-rule-card"><span>AT</span><h2>В конкретной точке</h2><p>Точка встречи, рабочая позиция, адрес, учреждение как деятельность или событие.</p><div><b>at the entrance</b><b>at his desk</b><b>at work</b></div></section>
      </div>
      <h2 class="guide-heading">Оба возможны — меняется фокус</h2>
      <div class="place-contrast">
        <section><strong>They are at the restaurant.</strong><span>Ресторан — место встречи или назначения.</span><strong>They are in the restaurant.</strong><span>Они физически внутри, а не снаружи.</span></section>
        <section><strong>He is at his desk.</strong><span>Он за рабочим столом.</span><strong>The keys are in his desk.</strong><span>Ключи внутри ящика стола.</span></section>
        <section><strong>Meet me at the station.</strong><span>Станция — точка встречи.</span><strong>It's warm in the station.</strong><span>Говорим о внутреннем пространстве здания.</span></section>
      </div>
      <h2 class="guide-heading">Недалеко или прямо рядом?</h2>
      <p><b>Near</b> и <b>close to</b> часто взаимозаменяемы. <b>Next to</b> описывает непосредственное соседство. Перед ориентиром можно сказать <b>near the station</b> или <b>close to the station</b>.</p>
      <div class="place-contrast">
        <section><strong>My hometown is near Shanghai.</strong><span>Мой родной город находится недалеко от Шанхая.</span><strong>My village is close to Dublin.</strong><span>Моя деревня находится недалеко от Дублина.</span><strong>My flat is next to the office.</strong><span>Моя квартира находится прямо рядом с офисом.</span></section>
        <section><strong>The café is near the station. It's a five-minute walk.</strong><span>Кафе недалеко от станции, в пяти минутах ходьбы. Здесь подходит и close to.</span><strong>The café is right next to the station.</strong><span>Кафе прямо рядом со станцией.</span></section>
      </div>
      <aside class="mistake-box"><p class="eyebrow">Запомни как готовые блоки</p><p><strong>at home · at work · at school</strong>, но <strong>in bed · in a car · in a city</strong>.</p></aside>
      <div class="lesson-actions"><button class="primary-button" type="button" data-action="start-place-prepositions">Начать 12 заданий</button><button class="secondary-button" type="button" data-action="topics">К каталогу</button></div>
    </article>`;
  showOnly(guide);
}
