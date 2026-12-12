// Extra practice, installed once after the core banks are defined.
function expandPractice() {
  const blocks = source => source.trim().slice(1).split("\n#").map(b => b.trim().split("\n"));
  for (const [key, ...rows] of blocks(`
#present-simple
The café ~ at six every morning.|opens|open|opening|opened|open
Her train ~ here on Fridays.|stops|stop|stopping|have stopped|stop
We usually ~ lunch together.|eat|eats|are eat|ate|eat
My sister ~ a small bakery.|owns|own|is owning|have owned|own
I never ~ coffee after dinner.|drink|drinks|drinking|am drink|drink
Every winter he ~ his grandparents.|visits|visit|visiting|has visit|visit
Who teaches this class?
I don't drive to work.
Our bus leaves at noon.
These batteries last six hours.
He rarely cooks at home.
Does this key fit the lock?
#present-continuous
Listen! Someone ~ at the door.|is knocking|knock|knocking|knocked|knock
Right now the kids ~ a tent.|are building|builds|built|is building|build
I ~ for a taxi at the moment.|am waiting|waits|waiting|waited|wait
Look! It ~ again.|is raining|rain|has rain|rained|rain
We ~ dinner right now.|are making|is making|made|makes|make
Be quiet! The guide ~.|is speaking|speak|spoke|speaking|speak
I'm trying a different route today.
Are you using this chair?
The neighbours are moving out.
Our team isn't playing well.
She's looking for a new job.
Prices are falling this month.
#present-perfect
She ~ three orders so far today.|has packed|have packed|packs|is pack|pack
We ~ this car since 2020.|have owned|owned|own|has owned|own
I ~ my keys again. Can you let me in?|have lost|has lost|am losing|lose|lose
He ~ the whole book already.|has read|have read|is read|reading|read
They ~ each other since childhood.|have known|knew|know|has known|know
So far our team ~ every game.|has won|wins|win|is winning|win
Has your parcel arrived yet?
I've never tried surfing.
He hasn't heard the news.
They've been friends for ages.
We have sold all the tickets.
She's just left the office.
#present-perfect-continuous
I ~ for a flat for weeks and I'm still looking.|have been searching|has been searching|am searching|searched|search
She ~ since dawn and is still on the road.|has been driving|have been driving|drives|is drive|drive
We ~ this bug all morning and still need help.|have been investigating|investigate|has been investigating|are investigate|investigate
The dog ~ for an hour and won't stop.|has been barking|barks|have been barking|is bark|bark
My eyes hurt because I ~ all day without a break.|have been reading|has been reading|am read|readed|read
They ~ outside since the gates opened.|have been waiting|are waiting|waits|has been waiting|wait
Have you been sleeping well?
It has been snowing since lunch.
I've been learning to sew.
The neighbours have been arguing again.
How long has he been teaching?
We haven't been eating out lately.
#past-simple
We ~ the keys at reception last night.|left|leave|have left|leaves|leave
I ~ the news an hour ago.|heard|hear|have heard|heared|hear
They ~ a new office in 2019.|opened|have opened|open|opens|open
She ~ her arm last winter.|broke|broken|has broken|breaks|break
The shop ~ early yesterday.|closed|has closed|close|closing|close
He ~ my name twice on Monday.|forgot|forgotten|has forgotten|forgets|forget
Did you enjoy the concert?
I didn't see the sign.
The lights went out at midnight.
Our flight landed early.
She wrote the first chapter in May.
My friends were in Lisbon last week.
#past-continuous
When the alarm rang, I ~ a shower.|was taking|were taking|am taking|have taken|take
At this time yesterday we ~ along the coast.|were cycling|was cycling|are cycling|cycle|cycle
She ~ the bill when her phone rang.|was paying|were paying|is paying|pays|pay
While I ~ lunch, my brother set the table.|was cooking|were cooking|am cooking|cook|cook
At six yesterday the children ~ outside.|were playing|was playing|play|are playing|play
The sun ~ when we reached the village.|was setting|were setting|is setting|sets|set
Was it getting dark?
We were having breakfast at eight.
He wasn't listening to me.
They were staying near the harbour.
The crowd was cheering.
What were you doing at noon?
#past-perfect
By the time I called, she ~.|had left|has left|leaves|was leave|leave
He knew the ending because he ~ the book before.|had read|has read|reads|is reading|read
I couldn't get in because I ~ the key.|had lost|have lost|lose|had lose|lose
When we arrived, the shop ~ already.|had closed|has closed|closes|is close|close
By midnight they ~ all the orders.|had shipped|have shipped|ship|had ship|ship
The room was empty. Everybody ~ home.|had gone|has gone|had went|goes|go
The meeting had already started.
Had you met her before then?
We hadn't booked a room.
He had never flown before that trip.
They'd forgotten the address.
I had finished by half past four.
#past-perfect-continuous
Her shoes were wet because she ~ in the rain for hours.|had been walking|has been walking|is walking|had walking|walk
We ~ for an hour when the boat finally appeared.|had been waiting|have been waiting|are waiting|had waiting|wait
He was tired because he ~ all night.|had been driving|has been driving|drives|had driving|drive
By then I ~ in sales for ten years.|had been working|have been working|work|had working|work
The engine was hot because it ~ for hours.|had been running|has been running|is running|had running|run
Before the break they ~ for three hours straight.|had been rehearsing|have been rehearsing|rehearse|had rehearsing|rehearse
How long had it been raining?
She'd been studying since dawn.
We hadn't been getting enough sleep.
He had been following the wrong signs.
Had you been looking for me?
They had been travelling for weeks.
#future-simple
I'm cold. I think I ~ the window.|will close|will closed|will closing|closes|close
Don't worry, we ~ your secret.|will keep|will kept|keeps|will keeping|keep
I promise I ~ you tomorrow.|will call|called|will called|calls|call
I expect the train ~ late tomorrow.|will be|will is|was|will been|be
Leave the bags here. I ~ them upstairs.|will carry|will carried|carried|carries|carry
I'm sure you ~ the trip next week.|will enjoy|enjoyed|will enjoying|enjoys|enjoy
Will the rain stop soon?
We won't forget your advice.
I'll take the blue one.
Will she join us later?
The price will rise again.
They'll tell you the news.
#future-continuous
This time tomorrow I ~ in Lisbon.|will be working|will working|will be work|was working|work
At six tomorrow she ~ the new staff.|will be training|will training|trained|will be train|train
At noon tomorrow we ~ over France.|will be flying|will flying|will be fly|flew|fly
Don't call at eight tonight. I ~ dinner then.|will be serving|will serving|served|will be serve|serve
At this time on Sunday they ~ a marathon.|will be running|will running|ran|will be run|run
At nine tomorrow he ~ a patient.|will be seeing|will seeing|will be see|saw|see
I'll be waiting by the lift.
Will you be joining the call?
She won't be driving tonight.
We'll be sharing a room.
He will be speaking after lunch.
They'll be filming all afternoon.
#future-perfect
By Friday she ~ the edits.|will have finished|will has finished|will have finish|finished|finish
By next July we ~ our loan.|will have repaid|will have repay|will has repaid|repaid|repay
By sunset the ship ~ the port.|will have reached|will reaching|will have reach|reached|reach
By the time you wake up, I ~.|will have left|will have leave|will left|left|leave
By tomorrow they ~ the parcel.|will have received|will received|will have receive|received|receive
By next summer he ~ his exams.|will have taken|will have took|will taken|took|take
Will the shop have closed by then?
I'll have saved enough by May.
They won't have arrived by midnight.
We will have sold the house by June.
She'll have read all three volumes by then.
He will have sent the invitations by Friday.
#future-perfect-continuous
By March I ~ here for five years.|will have been living|will have living|will been living|am living|live
By ten we ~ for six hours.|will have been hiking|will been hiking|will have hiking|were hiking|hike
Next Friday she ~ for a month.|will have been training|will been training|will have training|trained|train
By the time you arrive he ~ for an hour.|will have been waiting|will been waiting|will have waiting|waited|wait
By July they ~ together for a decade.|will have been playing|will have playing|will been playing|played|play
By noon the oven ~ for three hours.|will have been running|will been running|will have running|ran|run
By then I'll have been teaching for a year.
How long will you have been working here by June?
He will have been travelling for days by then.
By May we'll have been renting for a year.
She'll have been swimming for an hour by noon.
They will have been driving for hours by sunset.
`)) {
    const tense = TENSES.find(t => t.key === key);
    const rule = tense.name + ": " + PHRASE_TENSE_CLUES[key] + ".";
    for (const line of rows) {
      if (!line.includes("|")) {
        IDENTIFY_ITEMS[key].push([line, rule]);
        continue;
      }
      const [text, correct, a, b, c, clue] = line.split("|");
      const answers = shuffle([correct,a,b,c]);
      tense.questions.push(q(text.replace("~","___"), answers, answers.indexOf(correct), clue + " → " + correct + ". " + rule));
      TENSE_CLUES[key].push(clue);
    }
  }

  const phrases = PHRASE_ITEMS.slice();
  for (const row of `
Быт|wake up|past-simple|Yesterday I [woke up] with a headache.
Быт|get up|past-simple|We [got up] before sunrise on Saturday.
Быт|turn on|present-perfect|She has already [turned on] the printer.
Быт|turn off|present-simple|I always [turn off] notifications during calls.
Быт|clean up|past-simple|The volunteers [cleaned up] the beach last weekend.
Быт|run out of|present-perfect|We've just [run out of] paper.
Быт|pick up|past-simple|My neighbour [picked up] my son after school.
Быт|drop off|past-simple|The courier [dropped off] a package yesterday.
Быт|look after|present-continuous|My parents are [looking after] the twins this week.
Быт|find out|past-simple|I [found out] about the strike yesterday.
Быт|give up|present-perfect|He has [given up] coffee.
Быт|calm down|past-simple|The audience [calmed down] after the announcement.
Быт|put on|present-continuous|I'm [putting on] my running shoes now.
Быт|take off|present-simple|We always [take off] our shoes indoors.
Быт|try on|past-simple|They [tried on] matching coats yesterday.
Быт|throw away|present-simple|I never [throw away] old photographs.
Путешествия|set off|past-simple|The hikers [set off] before breakfast yesterday.
Путешествия|check in|present-perfect|We've already [checked in] for the return flight.
Путешествия|check out|future-simple|I'll [check out] before breakfast tomorrow.
Путешествия|get in|past-simple|We [got in] the first taxi in the queue.
Путешествия|get on|present-simple|Passengers usually [get on] at the front.
Путешествия|get off|past-simple|My friends [got off] three stops too early.
Путешествия|board|past-simple|We [boarded] the ferry at dawn yesterday.
Путешествия|take off|present-continuous|The helicopter is [taking off] now.
Путешествия|land|present-perfect|Our flight has just [landed] in Porto.
Путешествия|reach|past-simple|The climbers [reached] the summit at five.
Путешествия|arrive at|present-simple|We usually [arrive at] the airport two hours early.
Путешествия|head for|present-continuous|The tourists are [heading for] the old bridge.
Путешествия|stop over|future-simple|We'll [stop over] in Munich next month.
Путешествия|see someone off|past-simple|We [saw Eva off] at the pier yesterday.
Путешествия|break down|present-perfect|My old scooter has [broken down] again.
Путешествия|miss|past-simple|They [missed] the last tram on Friday.
Работа|carry out|present-continuous|Our team is [carrying out] a customer survey.
Работа|come up with|present-perfect|We have [come up with] three alternatives.
Работа|figure out|past-simple|She [figured out] the cause of the noise yesterday.
Работа|follow up on|future-simple|I'll [follow up on] your application on Monday.
Работа|look into|present-continuous|The engineers are [looking into] a payment error.
Работа|point out|past-simple|Our client [pointed out] a missing page.
Работа|set up|present-perfect|I've [set up] a call for Tuesday.
Работа|take over|future-simple|Kim will [take over] the project next week.
Работа|hand in|present-simple|Students usually [hand in] their reports online.
Работа|go over|past-simple|We [went over] the terms after lunch yesterday.
Работа|deal with|present-continuous|My colleague is [dealing with] a complaint right now.
Работа|work out|present-perfect|I've [worked out] the total cost.
Работа|put off|past-simple|They [put off] the launch last Tuesday.
Работа|bring up|future-simple|I'll [bring up] the delivery issue tomorrow.
Работа|wrap up|past-simple|We [wrapped up] the session at noon.
Работа|fall behind|present-perfect|The team has [fallen behind] schedule.
Общение|get back to|future-simple|I'll [get back to] the customer before lunch.
Общение|reach out to|past-simple|She [reached out to] two suppliers last week.
Общение|speak up|present-simple|He always [speaks up] in large rooms.
Общение|cut off|past-simple|The host [cut off] the caller mid-sentence.
Общение|go on|past-simple|The debate [went on] until midnight.
Общение|get a point across|past-simple|I finally [got my point across] with a diagram.
Общение|fill someone in|future-simple|I'll [fill you in] after the workshop.
Общение|talk over|past-simple|We [talked over] the offer yesterday.
Общение|call back|present-perfect|The clinic has already [called back].
Общение|hear from|present-perfect|I haven't [heard from] my old coach lately.
Общение|keep in touch|present-simple|They still [keep in touch] by email.
Общение|catch up with|present-continuous|I'm [catching up with] an old friend tonight.
Общение|hang up|past-simple|He [hung up] without a word.
Общение|get through to|present-perfect|I've finally [got through to] technical support.
Общение|put someone through|past-simple|The receptionist [put me through] to the director.
Общение|sum up|future-simple|I'll [sum up] the main risks.
Планы и время|plan ahead|present-simple|We always [plan ahead] for school holidays.
Планы и время|set aside|present-perfect|She has [set aside] enough money for the deposit.
Планы и время|make time for|present-simple|I [make time for] exercise every morning.
Планы и время|run late|present-continuous|I'm [running late] again.
Планы и время|be about to|present-simple|The film [is about to] start.
Планы и время|be supposed to|past-simple|We [were supposed to] meet at ten yesterday.
Планы и время|end up|past-simple|They [ended up] sleeping at the station.
Планы и время|get around to|present-perfect|I've finally [got around to] fixing the shelf.
Планы и время|keep up with|present-simple|She [keeps up with] the news on the radio.
Планы и время|catch up on|future-simple|I'll [catch up on] the missed lessons this week.
Планы и время|look forward to|present-continuous|We're [looking forward to] the long weekend.
Планы и время|put together|present-perfect|I've [put together] a list of questions.
Планы и время|sort out|past-simple|He [sorted out] the booking problem yesterday.
Планы и время|stick to|present-simple|They always [stick to] the agreed budget.
Планы и время|go ahead|future-simple|The festival will [go ahead] as planned.
Планы и время|come up|present-perfect|Something urgent has [come up].
Люди и эмоции|get along with|present-simple|I [get along with] all my colleagues.
Люди и эмоции|fall out with|past-simple|She [fell out with] her roommate on Sunday.
Люди и эмоции|make up|present-perfect|The brothers have [made up] at last.
Люди и эмоции|count on|present-simple|We always [count on] Marta for advice.
Люди и эмоции|care about|present-simple|He really [cares about] animal welfare.
Люди и эмоции|cheer someone up|past-simple|That little note [cheered me up] yesterday.
Люди и эмоции|let someone down|future-simple|I won't [let you down].
Люди и эмоции|stand by|past-simple|His friends [stood by] him throughout the trial.
Люди и эмоции|look up to|present-simple|She [looks up to] her older cousin.
Люди и эмоции|put up with|present-perfect|I've [put up with] this mess for months.
Люди и эмоции|open up|past-simple|He [opened up] about his childhood yesterday.
Люди и эмоции|grow apart|present-perfect|We've [grown apart] over the years.
Люди и эмоции|settle down|past-simple|The couple [settled down] in a seaside town.
Люди и эмоции|turn down|past-simple|I [turned down] the promotion last week.
Люди и эмоции|get over|present-perfect|She's finally [got over] her cold.
Люди и эмоции|take after|present-simple|My daughter [takes after] her grandmother.
Деньги и покупки|pay someone back|future-simple|I'll [pay you back] tomorrow.
Деньги и покупки|save up|present-continuous|We're [saving up] for a family holiday.
Деньги и покупки|cut back on|present-perfect|The company has [cut back on] business trips.
Деньги и покупки|shop around|present-simple|I usually [shop around] before buying a phone.
Деньги и покупки|sell out|past-simple|All the tickets [sold out] in minutes.
Деньги и покупки|cost a fortune|past-simple|Our kitchen repairs [cost a fortune] last year.
Деньги и покупки|be worth|present-simple|This painting [is worth] more than my car.
Деньги и покупки|take back|past-simple|He [took back] the faulty headphones yesterday.
Деньги и покупки|ask for|future-simple|I'll [ask for] a receipt next time.
Деньги и покупки|pick out|present-perfect|She's [picked out] a present for her dad.
Деньги и покупки|go with|present-simple|These shoes [go with] my blue suit.
Деньги и покупки|come to|past-simple|The bill [came to] thirty euros yesterday.
Деньги и покупки|pay for|present-perfect|I've already [paid for] the hotel.
Деньги и покупки|waste money on|present-simple|He never [wastes money on] lottery tickets.
Деньги и покупки|live on|present-simple|They [live on] one salary.
Деньги и покупки|get by|past-simple|We [got by] on very little last summer.
`.trim().split("\n")) {
    const [category,base,tenseKey,line] = row.split("|");
    const source = phrases.find(item => item.base === base && item.category === category);
    const [match, form] = line.match(/\[(.+?)\]/);
    PHRASE_ITEMS.push({...source, tenseKey, form, text:line.replace(match,"___")});
  }

  const gap = text => text.replace("~","___");
  for (const [head, examples] of blocks(`
#job|a|Профессия в единственном числе, первый звук согласный.
Nora works as ~ nurse.|His father is ~ pilot.|I trained as ~ chef.|She became ~ lawyer.
#job|an|Перед названием профессии с гласным звуком ставь an.
He works as ~ architect.|My neighbour is ~ electrician.|She's ~ artist.|I work as ~ accountant.
#sound|a|Первый звук согласный, даже если первая буква гласная.
I need ~ USB cable.|That's ~ useful tip.|They bought ~ used car.|They adopted ~ one-eyed kitten.
#sound|an|Первый звук гласный, немая h не считается.
It took ~ hour.|Please give me ~ honest answer.|He has ~ MBA.|I need ~ umbrella.
#frequency|a|Частота: сколько раз за единицу времени.
I swim three times ~ week.|We pay rent once ~ month.|Take this twice ~ day.|We travel abroad once ~ year.
#mentioned|the|Говорящий уже назвал предмет.
I saw a cat. Later ~ cat was wet.|We rented a car. Unfortunately ~ car was tiny.|He wrote a book. I read ~ book twice.|She found a key. Luckily ~ key opened my door.
#specific|the|Уточнение выделяет конкретный предмет.
Where is ~ only copy of my contract?|Pass me ~ red mug you borrowed yesterday.|Please close ~ door behind you.|I've lost ~ ticket you gave me.
#superlative|the|Выделяем один объект превосходной степенью.
She's ~ fastest swimmer here.|That's ~ oldest house in town.|He chose ~ cheapest option.|May was ~ busiest month.
#geography|the|Названия рек, океанов, горных цепей и групп островов обычно требуют the.
We crossed ~ Atlantic.|Paris lies on ~ Seine.|We skied in ~ Alps.|My cousins live in ~ Canary Islands.
#instrument|the|Обычная конструкция play the + музыкальный инструмент.
Can you play ~ violin?|She plays ~ cello.|I learnt to play ~ flute.|He plays ~ drums in a band.
#general|Без артикля|Говорим о вещах вообще, не о конкретной группе.
I love ~ cats.|We all need ~ water to survive.|She collects ~ stamps.|He hates ~ loud music.
#institution|Без артикля|Имеется в виду привычная деятельность, а не конкретное здание.
The children go to ~ school by bus.|I'm at ~ work right now.|We went to ~ bed early.|Mum is at ~ home today.
#meal|Без артикля|Обычный приём пищи без уточнения.
What did you have for ~ lunch?|Join us for ~ dinner.|We skipped ~ breakfast.|Let's meet after ~ lunch.
#languageSportSubject|Без артикля|Названия языков, спорта и учебных предметов.
They speak ~ Italian.|I studied ~ physics.|Let's play ~ tennis.|He teaches ~ geography.
#transport|Без артикля|Способ передвижения: by + транспорт.
We travelled by ~ train.|She goes by ~ bike.|Can we get there by ~ bus?|He came by ~ taxi.
`)) {
    const [ruleKey, answer, explanation] = head.split("|");
    for (const text of examples.split("|")) ARTICLE_ITEMS.push({ruleKey,answer,explanation,text:gap(text)});
  }

  for (const [head, examples] of blocks(`
#inside|in|Объект находится внутри ограниченного пространства.
The receipt is ~ my wallet.|There is a fly ~ my soup.|Your socks are ~ the drawer.|The bread is ~ the oven.|There are coins ~ this jar.|My glasses are ~ their case.|I left the tickets ~ my backpack.|She found a toy ~ the box.|The fish swim ~ a tank.|Keep the milk ~ the fridge.
#area|in|Страна, город или район — территория.
We spent August ~ Scotland.|My boss lives ~ Porto.|They met ~ Canada.|I studied ~ London.|My bike was made ~ Italy.|She rents a room ~ Valencia.|They got married ~ Peru.|Our company is based ~ Berlin.|He grew up ~ a small village.|There are many parks ~ this district.
#point|at|Указываем точку встречи или ориентир.
I'll wait ~ the crossroads.|We met ~ the main gate.|Stop ~ the next traffic light.|Someone is ~ the door.|Turn left ~ the second junction.|He is standing ~ the bus stop.|Let's meet ~ the ticket counter.|She waved ~ the finish line.|We queued ~ the checkout.|The taxi is waiting ~ the entrance.
#activity|at|Говорим об участии в событии или обычном месте занятия.
She sang ~ a wedding.|They met ~ a birthday party.|I saw him ~ a concert.|He spoke ~ a conference.|Dad is still ~ work.|We stayed ~ home all Sunday.|She danced ~ the festival.|I met Jo ~ a trade fair.|We were ~ a football match.|They played ~ a charity event.
#nearby|near / close to|Расстояние небольшое, но между точками есть другие объекты.
I live ~ the station, five streets away.|The gym is ~ campus, a short walk away.|The farm is ~ Leeds, about six miles away.|We stayed ~ the beach, three blocks inland.|The hotel is ~ the airport, ten minutes by taxi.|Our town is ~ Bilbao, 12 km away.|His cabin is ~ a lake, two fields away.|The bus stop is ~ school, across two streets.|The bakery is ~ my office, four blocks away.|The campsite is ~ the village, a mile away.
#beside|next to|Речь о непосредственном соседстве без промежутка.
I sat right ~ Mum on the plane.|Our houses are ~ each other and share a wall.|The lamp is right ~ the bed.|Put these two chairs directly ~ each other.|He parked right ~ my car.|My locker is immediately ~ yours.|Room 8 is directly ~ room 9.|They stood right ~ each other in line.|The two desks are ~ each other, touching.|The bakery is immediately ~ our shop.
`)) {
    const [group,answer,rule] = head.split("|");
    examples.split("|").forEach((text,i) => PLACE_PREPOSITION_ITEMS.push(place(group+"-extra-"+i,group,gap(text),answer,rule)));
  }

  for (const [group, ...rows] of blocks(`
#large
many/much/a lot/little|How ~ guests are coming?|How ~ eggs do we need?|Множественное число: how many.
much/many/lots of/a lot|How ~ flour is left?|How ~ luggage can we take?|Неисчисляемое: how much.
a lot/a lot of/lots of/many|She travels ~ for work.|I learned ~ on that course.|Нет существительного после a lot.
lots of/lots/a lot/much|There are ~ empty seats.|We saw ~ dolphins.|Перед существительным: lots of.
plenty of/plenty/many/a lot|There's ~ room for everyone.|We've got ~ food for the whole week.|Plenty of — более чем достаточно.
#small
a few/a little/less/much|We need just ~ minutes.|I bought ~ postcards for my friends.|Несколько штук: a few.
a little/a few/fewer/many|Could I have ~ honey?|Add ~ olive oil.|Немного неисчисляемого: a little.
few/little/less/much|Very ~ trains stop here.|Very ~ customers complained.|Very few — очень мало, можно посчитать.
fewer/few/less/little|We had ~ visitors than yesterday.|There are ~ chairs than people.|Сравнение с than: fewer + множественное.
less/fewer/few/many|We use ~ paper than before.|This route takes ~ time than the other one.|Сравнение неисчисляемого: less.
#need
too much/too many/many too/much too|There's ~ salt in the sauce.|We spent ~ money on taxis.|Избыток неисчисляемого: too much.
too many/too much/much too/many too|There are ~ tabs open.|I packed ~ shirts for two days.|Избыток отдельных предметов: too many.
warm enough/enough warm/warm too/warm many|Is the water ~ to swim in?|This coat isn't ~ for winter.|Enough после прилагательного.
enough/enough of/many/too|We don't have ~ space.|Is there ~ rice for two?|Перед существительным ставь enough.
too/too many/many/enough|It's ~ dark to read.|He spoke ~ quickly for me to understand.|Слишком: too + прилагательное или наречие.
#zero
any/no/none/never|We didn't see ~ whales.|There aren't ~ towels left.|В отрицании с not ставь any.
no/any/none/not|There are ~ lockers here.|We have ~ clean plates left.|No перед существительным уже отрицает.
any/no/none/not|I haven't got ~ cash.|She couldn't find ~ evidence.|После отрицания any подходит и к неисчисляемым словам.
no/any/not/none|There's ~ petrol in the tank.|There was ~ signal underground.|Без отрицания в глаголе используй no.
any/no/never/none|He doesn't have ~ pets.|We didn't buy ~ souvenirs.|Для нулевого количества в отрицании — any.
`)) {
    for (const row of rows) {
      const [options,a,b,rule] = row.split("|");
      const [answer,...wrong] = options.split("/");
      for (const text of [a,b]) QUANTITY_ITEMS.push(qty(group+"-"+text,group,gap(text),answer,wrong,rule));
    }
  }

  for (const [options, trigger, a,b,c] of `
taking/to take/take/took|После mind, avoid и suggest — герундий|Would you mind ~ a photo?|We avoid ~ taxis at night.|I suggest ~ a short break.
reading/to read/read/reads|После finish, enjoy и keep — герундий|Have you finished ~ the article?|She enjoys ~ biographies.|Keep ~ until the end.
waiting/to wait/wait/waits|После предлога нужен герундий|I'm tired of ~ in traffic.|Thanks for ~ outside.|He left without ~ for the bill.
cooking/to cook/cook/cooks|После miss, practise и dislike — герундий|I miss ~ with Dad.|We practised ~ rice.|He dislikes ~ for large groups.
to buy/buying/buy/buys|После decide, plan и hope — инфинитив с to|We decided ~ a tent.|She plans ~ a camera.|They hope ~ a house soon.
to stay/staying/stay/stays|После agree, want и offer — инфинитив с to|I agreed ~ until six.|Do you want ~ for lunch?|He offered ~ and clean up.
to help/helping/help/helps|После promise, refuse и would like — to + V|They promised ~ with the move.|He refused ~ me.|I'd like ~ the team.
leave/to leave/leaving/leaves|После модального глагола ставь V без to|You must ~ before dark.|She can ~ now.|We should ~ a tip.
use/to use/using/uses|После let или make + лицо ставь глагол без to|Let me ~ your phone.|They made us ~ the stairs.|Dad lets me ~ his bike.
to catch/catching/catch/catches|Цель действия выражаем инфинитивом с to|I ran ~ the bus.|She left early ~ the ferry.|We got up at dawn ~ the first train.
`.trim().split("\n").map(line=>line.split("|"))) {
    const answers = options.split("/");
    for (const text of [a,b,c]) GERUND_INFINITIVE_ITEMS.push(gi(gap(text), answers, 0, text.replace("~",answers[0]),trigger+"."));
  }

  for (const line of `
bore|We were ~ during the lecture.|The lecture was incredibly ~.
tire|I'm ~ after six meetings.|Commuting can be ~.
excite|The kids felt ~ about the trip.|The final race was ~.
surprise|He looked ~ by my answer.|The final score was ~.
confuse|I felt ~ by the instructions.|The map was ~.
interest|Are you ~ in art?|The museum had an ~ collection.
relax|I feel ~ after a bath.|The music was ~.
annoy|She got ~ with the delay.|The constant noise was ~.
frustrate|We felt ~ after three failed attempts.|The slow connection was ~.
embarrass|I felt ~ about my mistake.|It was an ~ moment.
frighten|The child was ~ of thunder.|The storm was ~.
disappoint|Our fans were ~ with the result.|The service was ~.
amaze|We were ~ by the view.|The view from the tower was ~.
shock|I was ~ by the price.|The news was ~.
amuse|The audience looked ~ by the joke.|Her story was very ~.
exhaust|He felt ~ after the marathon.|The uphill climb was ~.
satisfy|Are you ~ with your purchase?|Finishing the puzzle was ~.
puzzle|I was ~ by that message.|The sudden change was ~.
`.trim().split("\n")) {
    const [verb,...examples] = line.split("|");
    const stem = verb.replace(/e$/, "");
    const answers = [stem+"ed",stem+"ing",verb,verb+"s"];
    examples.forEach((text,i) => ADJECTIVE_ENDING_ITEMS.push({text:gap(text),answers,correct:answers[i],
      explanation:i ? "Источник эмоции: прилагательное с -ing." : "Чувство человека: прилагательное с -ed."}));
  }

  blocks(`
#Предлог требует -ing
We talked about ~ abroad.|moving|to move
I succeeded in ~ the deadline.|meeting|to meet
She apologised for ~ my birthday.|forgetting|to forget
Do you believe in ~ people a second chance?|giving|to give
Concentrate on ~ clearly.|speaking|to speak
He dreams of ~ a restaurant.|opening|to open
They insisted on ~ the bill.|paying|to pay
I worry about ~ the train.|missing|to miss
#Запомни сочетание
She gave up ~ coffee at night.|drinking|to drink|give up + -ing
I look forward to ~ your family.|meeting|meet|to — предлог, нужен герундий
We put off ~ the flights.|booking|to book|put off + -ing
He carried on ~ despite the rain.|running|to run|carry on + -ing
I'm used to ~ alone.|travelling|travel|be used to + -ing
Nobody feels like ~ tonight.|cooking|to cook|feel like + -ing
They hope ~ the final.|to reach|reaching|hope + to + V
Did you manage ~ the leak?|to fix|fixing|manage + to + V
#Смысл зависит от формы
We stopped ~ some water, then continued our hike.|to buy|buying|Остановились, чтобы купить.
I stopped ~ bottled water after buying a filter.|buying|to buy|Перестал покупать.
Remember ~ the oven before you leave.|to check|checking|Не забудь выполнить действие.
I remember ~ this song as a child.|hearing|to hear|Воспоминание о прошлом.
She went on ~ the same tune without a pause.|playing|to play|Продолжила то же действие.
After the budget, he went on ~ a new topic.|to discuss|discussing|Перешёл к другому вопросу.
She grew up ~ her mother bake bread every day.|watching|to watch|Занятие в детстве.
The little boy grew up ~ a famous chef.|to be|being|Кем стал во взрослой жизни.
`).forEach(([rule,...rows], i) => {
    for (const row of rows) {
      const [text,correct,wrong,why] = row.split("|");
      VERB_LINK_GROUPS[i].push([gap(text),correct,wrong,why || rule+"."]);
    }
  });

  function addHelpers(bank,source) {
    for (const row of source.trim().split("\n")) {
      const [options,explanation,...prompts] = row.split("|");
      const answers = options.split("/");
      for (const prompt of prompts) bank.push({[bank === AUXILIARY_ITEMS ? "text" : "prompt"]:gap(prompt), answers,correct:answers[0],explanation});
    }
  }
  addHelpers(AUXILIARY_ITEMS, `
have/has/having/are|С we и they в настоящем времени ставь have.|We ~ a meeting every Tuesday.|They ~ two young children.|We ~ a spare key.|They ~ plenty of space.|We ~ no plans for tonight.|They ~ a dog.
has/have/having/is|He, she, it → has в настоящем времени.|She ~ a driving licence.|My phone ~ two cameras.|He ~ a cold.|The café ~ a garden.|My bike ~ a basket.|Our building ~ six floors.
had/has/have/having|Для завершённого прошлого нужна форма had.|They ~ lunch at noon yesterday.|She ~ a flat in Paris in 2005.|I ~ a headache last night.|We ~ a dog as children.|He ~ a busy day yesterday.|We ~ dinner together last Sunday.
Do/Does/Are/Has|Present Simple: do + I, you, we, they + V.|~ you know the way?|~ they sell coffee here?|~ we need tickets?|~ I look tired?|~ these trains stop here?|~ you like jazz?
Does/Do/Is/Has|Present Simple: does + he, she, it + V.|~ he drive to work?|~ she play chess?|~ this lift work?|~ your cat like milk?|~ the price include tax?|~ it snow here?
Did/Do/Does/Were|Past Simple: did + подлежащее + V.|~ you sleep well last night?|~ they arrive yesterday?|~ he call last week?|~ she enjoy the concert last night?|~ you vote in 2020?|~ we meet last year?
Was/Were/Did/Does|Прошедшая форма be с he, she, it — was.|~ it cold yesterday?|~ the hotel clean last week?|~ she at the party last night?|~ he late yesterday?|~ the concert good last night?|~ your room quiet last night?
Were/Was/Did/Has|В прошлом с you, we, they используем were.|~ you busy yesterday?|~ they on time last night?|~ we too loud last night?|~ the shops open yesterday?|~ you at home last Friday?|~ the seats comfortable yesterday?
Is/Are/Does/Has|Сейчас в процессе: is + V-ing для третьего лица единственного числа.|~ she sleeping now?|~ he listening?|~ the water boiling?|~ your phone ringing?|~ the bus coming?|~ it still raining?
Have/Has/Do/Are|Present Perfect: have + I, you, we, they + V3.|~ you ever seen a whale?|~ they already gone home?|~ we met before?|~ you finished yet?|~ the guests arrived yet?|~ you ever tried yoga?
`);

  addHelpers(MODAL_ITEMS,`
mustn't/don't have to/mustn't to/doesn't have to|Прямой запрет — mustn't + V.|It's forbidden. You ~ smoke here.|The rules forbid it. You ~ feed the animals.|The sign says no entry. We ~ go in.|It's against the law. Drivers ~ text while driving.|It's prohibited. Visitors ~ touch the paintings.|The rules ban phones. You ~ use yours.
don't have to/mustn't/haven't to/doesn't have to|Отсутствие обязанности: don't have to, а не запрет.|It's optional. You ~ come early.|It's free. We ~ pay.|Your ticket includes lunch. You ~ bring food.|They can choose. They ~ join us.|It's a day off. We ~ work.|The hotel provides towels. You ~ pack one.
should/should to/shoulds/does should|Совет: should + глагол без to.|You ~ take a break.|He ~ talk to his manager.|We ~ leave before rush hour.|She ~ try the local soup.|They ~ check the opening hours.|I think he ~ apologise.
has to/have to/has/musts|В настоящем с одним лицом: has to + V.|He ~ wear a uniform every day.|She ~ be there by six.|My brother ~ take two buses to work.|Every applicant ~ show ID.|Our manager ~ approve each refund.|The driver ~ check every ticket.
didn't have to/hadn't to/didn't had to/don't had to|В прошлом не пришлось: didn't have to + V.|I ~ wait because the doctor was free.|We ~ walk because Sam drove us.|She ~ pay because it was a gift.|They ~ rush because the train was late.|He ~ work last Sunday.|I ~ print it because they accepted a PDF.
Does/Is/Has/Do|Does + he, she, it + have to + V.|~ she have to travel often?|~ he have to reply today?|~ the shop have to close early?|~ your son have to wear a tie?|~ Anna have to be present?|~ the dog have to stay outside?
`);
  addHelpers(ABILITY_ITEMS,`
can/cans/can to/is can|Умение сейчас: can + V без to.|My sister ~ play the violin now.|I ~ ride a bike now.|He ~ speak Basque fluently.|We ~ swim well now.|My son ~ count to a hundred now.|She ~ read music now.
can't/couldn't/can't to/doesn't can|Невозможность сейчас — can't + V.|Speak louder. I ~ hear you right now.|I forgot my glasses. I ~ read this now.|The lift is broken. We ~ use it today.|She's busy now. She ~ answer the phone.|My hands are full. I ~ open the door right now.|The shop is closed. We ~ go in now.
could/can/could to/coulds|Общая способность в прошлом: could + V.|At five she ~ already read.|As a child he ~ swim for hours.|At sixteen I ~ run ten kilometres easily.|Years ago we ~ ski very well.|When I was young I ~ sleep anywhere.|By age four he ~ tie his shoes.
couldn't/can't/couldn't to/didn't could|Не получилось в прошлом: couldn't.|We ~ hear the announcement yesterday.|I ~ find the gate last night.|She ~ log in yesterday.|They ~ open the door last Monday.|He ~ start the engine yesterday.|I ~ see the screen during yesterday's talk.
be able to/can/could/been able to|После will ставь be able to.|Will you ~ attend next week?|I will ~ walk again soon.|They won't ~ come tomorrow.|Will she ~ drive after the course?|We'll ~ travel in May.|He'll ~ read the report tonight.
been able to/able to/be able to/could|После have или has нужна форма been able to.|Have you ~ reach her yet?|He hasn't ~ work since May.|We've never ~ afford a car.|Has she ~ contact you?|They haven't ~ agree so far.|I've finally ~ repair the bike.
`);

  addHelpers(MANAGED_TO_ITEMS,`
managed to/managed/manage to/managed to have|Разовое достижение в прошлом после усилий — managed to + V.|After five tries I ~ unlock it yesterday.|Despite the rain she ~ finish the race last week.|He finally ~ book a ticket last night.|Last Friday we ~ meet the deadline against all odds.|After an hour they ~ free the trapped cat yesterday.|I finally ~ solve the puzzle last night.
manage to/managed to/manage/managed|После did нужна начальная форма manage to.|Did you ~ see the doctor?|How did he ~ get home?|Did they ~ change the date?|How did she ~ fix it?|Did we ~ get a discount?|When did you ~ finish?
didn't manage to/didn't managed to/didn't manage/not managed to|В прошлом не удалось: didn't manage to.|We tried but ~ catch the train.|I ~ reach her yesterday despite three calls.|He ~ pass the test last year.|She ~ get a seat last night.|They ~ win the match yesterday.|I ~ finish the book before the exam.
managed to/manage to/managing to/managed|После have или has ставь managed to.|Have you ~ get a refund?|We've ~ cut costs by half.|Has he ~ find a room?|They've ~ sell the house.|She's ~ get a new job.|I've ~ recover the file.
`);

  addHelpers(ABILITY_NUANCE_ITEMS,`
Could/Could to/Will can/Do can|Could you — вежливая просьба, не прошлое время.|~ you hold the door, please?|~ you send a copy, please?|~ you say that again, please?|~ you lend me a pen, please?|~ you move your bag, please?
could/can/coulds/could to|В воображаемой ситуации could означает «мог бы».|If I were free, I ~ help.|If we had bikes, we ~ cycle there.|If she lived here, she ~ join us.|If he knew the address, he ~ visit.|If you had time, you ~ learn Italian.
was able to/was able/can/able to|Один успешный результат в прошлом: was able to + V.|After three calls I finally ~ speak to a manager yesterday.|Despite the queue she ~ get a ticket last night.|With help he ~ climb the stairs yesterday.|After weeks of work she finally ~ present the design on Friday.|I finally ~ get online yesterday.
were able to/was able to/were able/can|Для we, you, they при разовом успехе в прошлом — were able to.|After an hour we finally ~ open the safe yesterday.|Despite the delay they ~ board last night.|We finally ~ replace the engine last week.|Thanks to your map we ~ find the house yesterday.|After two attempts they ~ cross the river last Tuesday.
`);
  addHelpers(ABILITY_FORM_ITEMS,`
being able to/been able to/can/be able to|Здесь нужна форма на -ing: being able to.|I enjoy ~ choose my hours.|She misses ~ dance.|He hates not ~ travel.|Imagine ~ work anywhere.|We talked about ~ retire early.
be able to/being able to/can/able to|После инфинитивного to: be able to.|I hope to ~ visit you soon.|She wants to ~ climb again.|We need to ~ work offline.|They expect to ~ return soon.|I'd like to ~ cook well.
able to/be able to/been able to/could|Форма be уже есть: добавь able to.|Was he ~ help you?|Are they ~ attend today?|I'm not ~ take calls now.|Were you ~ sleep last night?|Is she ~ join us?
be able to/can/been able to/able to|После модального глагола нужен инфинитив be able to.|He might ~ help us.|You should ~ finish today.|She may ~ lend us a car.|We might ~ get a refund.|They should ~ see us now.
`);

  for (const line of `
The sun {was rising} when the runners [started] the race. Volunteers <had marked> the route the night before.
People {were dancing} when the music [stopped]. Someone <had unplugged> the speakers.
While I {was packing}, I [noticed] an empty pocket. I <had left> my passport at work.
Marta {was buying} fruit when her phone [rang]. Her sister <had found> their missing dog.
The fans {were singing} when the referee [arrived]. The teams <had already warmed up>.
We {were crossing} the square when Leo [spotted] an old friend. They <had studied> together years earlier.
It {was snowing} when the bus [came]. The driver <had taken> a different route.
My laptop [froze] while I {was presenting} the figures. Luckily I <had saved> a copy online.
As the guests {were leaving}, the waiter [brought] a cake. My friends <had ordered> it in secret.
The train {was slowing down} when I [realised] my bag was missing. I <had put> it under another seat.
The children {were playing} outside when a ball [broke] a window. Their dad <had just repaired> it.
While we {were eating}, the neighbours [knocked] on our door. Their cat <had climbed> onto our balcony.
`.trim().split("\n")) {
    const targets = [/\[(.+?)\]/,/\{(.+?)\}/,/<(.+?)>/].map((pattern,i) => {
      const phrase = line.match(pattern)[1];
      return [phrase,phrase+" — "+["событие, которое продвигает рассказ: Past Simple.","уже идущий в тот момент процесс: was/were + V-ing.","более раннее событие: had + V3."][i]];
    });
    NARRATIVE_STORIES.push({text:line.replace(/[\[\]{}<>]/g,""),targets});
  }
  const instructions = {
    "structure-told":"Используй told и укажи адресата me.",
    "structure-said":"Используй said без адресата.",
    "structure-said-to":"Используй said и укажи адресата me.",
    "structure-that":"Используй said без that.",
    "structure-says":"Она говорит это сейчас. Используй says.",
    "structure-still-true":"Факт всё ещё верен. Оставь настоящее время.",
    "structure-general-truth":"Сохрани настоящее время для общего факта.",
    "structure-same-context":"Мы на том же месте в тот же день. Сохрани настоящее, here и today.",
  };
  const contexts = {
    "reference-we":"Ты не входишь в её группу.",
    "reference-you":"Она обращалась к тебе. Перескажи от своего лица.",
    "modal-must-guess":"Она делает вывод по тёмным окнам, а не говорит об обязанности.",
    "modal-must-duty":"Речь об обязательном требовании.",
    "modal-could":"Она вспоминает умение в возрасте шести лет.",
    "structure-told":"Она говорила лично с тобой.",
    "structure-said-to":"Она говорила лично с тобой.",
  };
  for (const row of `
tense-work|I run ~|she ran ~|a local café/a travel blog/a reading club
tense-be|I am ~|she was ~|afraid of heights/ready for the exam/late for rehearsal
tense-negative|I don't like ~|she didn't like ~|noisy cafés/early flights/long meetings
tense-continuous|I am learning ~|she was learning ~|to drive/to cook Thai food/to play the violin
tense-past|I bought ~|she had bought ~|some headphones/a camping stove/a winter coat
tense-perfect|I have lost ~|she had lost ~|a receipt/a gold ring/a library card
tense-past-process|I was reading ~|she had been reading ~|a recipe/a travel guide/the instructions
tense-past-perfect|I had already booked ~|she had already booked ~|a return ticket/a table for four/a double room
modal-will|I will ~|she would ~|reserve the room/pay for lunch/check the figures
modal-can|I can ~|she could ~|read Japanese/fix a bicycle/play chess
modal-may|I may ~|she might ~|change jobs/take a taxi/arrive after dinner
modal-must-duty|I must ~|she had to ~|wear a badge/sign the register/renew the permit
modal-could|I could ~ at age six|she could ~ at age six|swim well/read music/speak two languages
modal-should|I should ~|she should ~|sleep more/ask for feedback/call a doctor
modal-might|I might ~|she might ~|miss the ferry/work late/sell the car
modal-must-guess|The ~ must be closed|the ~ must be closed|pool/bakery/library
reference-owner|I left my ~|she had left her ~|coat at work/wallet on the bus/phone in a taxi
reference-you|I found your ~|she had found my ~|notebook/earrings/travel card
reference-we|We love our ~|they loved their ~|new flat/local market/Friday walks
reference-tomorrow|I will ~ tomorrow|she would ~ the next day|return the books/fly to London/finish the course
reference-yesterday|I ~ yesterday|she had ~ the day before|missed a flight/visited the doctor/finished a marathon
reference-now|I am ~ now|she was ~ then|cooking dinner/packing for work/feeding the cat
reference-here|I work here ~|she worked there ~|on Saturdays/every morning/at night
reference-today|I am ~ today|she was ~ that day|working from home/meeting a client/travelling alone
structure-told|I need ~|she needed ~|a better map/an extra chair/a warm jacket
structure-said|I prefer ~|she preferred ~|red apples/morning classes/direct flights
structure-said-to|I know ~|she knew ~|a faster route/a reliable plumber/the new manager
structure-that|I have ~|she had ~|two dogs/a piano/an early appointment
structure-says|I teach ~|she teaches ~|biology/French/young children
structure-still-true|I live ~|she lives ~|near a canal/above a shop/on an island
structure-general-truth|The sun ~|the sun ~|rises in the east/gives us light/sets in the west
structure-same-context|I am here today for ~|she is here today for ~|a workshop/an interview/a concert
`.trim().split("\n")) {
    const [key,direct,indirect,examples] = row.split("|");
    const base = REPORTED_ITEMS.find(item=>item.id === key);
    examples.split("/").forEach((detail,i) => {
      const name = ["Lea","Sofia","Grace"][i];
      const original = direct.replace("~",detail);
      const reported = indirect.replace("~",detail);
      const prefix = ({
        "structure-told":"told me that", "structure-said-to":"said to me that",
        "structure-that":"said", "structure-says":"says that",
      })[key] || "said that";
      const right = name+" "+prefix+" "+reported+".";
      const wrong = reported.startsWith("she ") ? reported.replace(/^she /,"he ") :
        reported.startsWith("they ") ? reported.replace("they loved their","we loved our") : "she "+reported;
      // Contrast backshift with the original verb form and the wrong speaker.
      const unchanged = original.replace(/^I /,"she ").replace(/^We /,"they ").replace(/^The /,"the ");
      const error = {
        "tense-past-perfect":"she had been already booked "+detail,
        "modal-could":"she could to "+detail+" at age six",
        "modal-should":"she should to "+detail,
        "modal-might":"she might to "+detail,
        "modal-must-guess":"the "+detail+" must to be closed",
      }[key] || unchanged;
      const answers = [right, name+" said me that "+reported+".", name+" "+prefix+" "+wrong+".",
        base.group === "structure" ? name+" told that "+reported+"." : name+" "+prefix+" "+error+"."];
      const context = contexts[key] || (base.group === "reference" ? "Ты пересказываешь это позже, в другой день и в другом месте." : "Передай слова "+name+".");
      REPORTED_ITEMS.push(rsVariant(key,key+"-extra-"+i,context,name+": ‘"+original+".’",answers,
        [original+" → "+reported, "Вводная часть: "+name+" "+prefix+"."],
        instructions[key] || "Используй said и согласование времён. Учитывай смену ситуации."));
    });
  }
}
