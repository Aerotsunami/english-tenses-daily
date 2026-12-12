// Level | situation | headword | meaning | sentence without the particle(s).
const VERB_BANK = `
A2|Быт|wake up|просыпаться|I usually wake ___ before my alarm.|Did the thunder wake you ___ last night?
A2|Быт|get up|вставать с кровати|I get ___ at seven on weekdays.|I got ___ to make breakfast for the kids.
A2|Быт|lie down|прилечь|I need to lie ___ for a few minutes.|She lay ___ on the sofa after her shift.
A2|Быт|sit down|сесть|Please sit ___ while I make tea.|Where can we sit ___ for a minute?
A2|Быт|stand up|встать на ноги|She stood ___ to let him pass.|Everyone stood ___ when the band arrived.
A2|Быт|put on|надеть|Put ___ a jumper if you're cold.|Has Ben put his boots ___ yet?
A2|Быт|take off|снять одежду|He took ___ his wet shoes.|Please take your hat ___ indoors.
A2|Быт|try on|примерить|Can I try ___ these trousers?|I tried ___ three jackets before choosing one.
B1|Быт|do up|застегнуть|Do ___ your coat before you go outside.|Could you do ___ this zip for me?
A2|Быт|take out|вынести|Could you take ___ the rubbish?|Whose turn is it to take the bins ___?
A2|Быт|put away|убрать на место|Please put ___ the dishes.|The children put their toys ___ before dinner.
A2|Быт|tidy up|навести порядок|We tidied ___ before our guests arrived.|Let's tidy ___ the garage this weekend.
A2|Быт|throw away|выбросить|Don't throw ___ that receipt.|Who threw ___ my notes?
A2|Быт|wash up|помыть посуду|I'll wash ___ after dinner.|We took turns washing ___ after lunch.
B1|Быт|wipe down|протереть поверхность|Wipe ___ the counter when you're done.|She wiped ___ every table before opening.
A2|Быт|heat up|разогреть|I'll heat ___ the soup for lunch.|Can you heat ___ yesterday's pasta?
A2|Быт|cool down|остыть|Let the cake cool ___ before you cut it.|The engine needs time to cool ___.
B1|Быт|run out of|исчерпать запас|We've run ___ milk.|The café ran ___ clean cups at noon.
B1|Быт|stock up on|запастись|We stocked ___ firewood before winter.|We should stock ___ batteries before the trip.
A2|Быт|eat out|поесть вне дома|We usually eat ___ on Fridays.|Did you eat ___ much in Rome?
B1|Быт|cut down on|сократить потребление|I'm trying to cut ___ sugar.|My dentist told me to cut ___ sweets.
A2|Быт|turn on|включить|Could you turn ___ the light?|I turned ___ the heating before anyone arrived.
A2|Быт|turn off|выключить|Turn ___ the oven before you leave.|Have you turned the iron ___?
B1|Быт|clear out|освободить от вещей|We cleared ___ the spare room.|We cleared ___ the attic to make room for a desk.
B1|Быт|sort out|разобрать и привести в порядок|I need to sort ___ these old papers.|Let's sort ___ the clothes we want to donate.
B1|Быт|put up|повесить или установить|We put ___ some shelves in the kitchen.|Can we put ___ a mirror here?
A2|Поездки|set off|отправиться в путь|We set ___ just before sunrise.|What time are you setting ___ tomorrow?
A2|Поездки|pick up|забрать человека на машине|I'll pick you ___ at the airport.|My sister picked me ___ after the concert.
A2|Поездки|drop off|подвезти и высадить|Can you drop me ___ near the station?|The taxi dropped us ___ outside the theatre.
A2|Поездки|get in|сесть в автомобиль|Get ___ the car and fasten your seat belt.|She got ___ the car beside me.
A2|Поездки|get out of|выйти из автомобиля|We got ___ the taxi by the museum.|I left my scarf behind when I got ___ the cab.
A2|Поездки|get on|сесть в общественный транспорт|We got ___ the bus outside the hotel.|We got ___ the tram at the museum.
A2|Поездки|get off|выйти из общественного транспорта|Get ___ at the next stop.|Where should I get ___ for the stadium?
A2|Поездки|take off|взлететь|Our plane took ___ an hour late.|The pilot waited for the fog to clear before taking ___.
B1|Поездки|touch down|приземлиться|The plane touched ___ just after midnight.|Our flight touched ___ in heavy rain.
A2|Поездки|check in|зарегистрироваться при прибытии|We checked ___ at the hotel after lunch.|Can we check ___ online before the flight?
A2|Поездки|check out|выехать из гостиницы|We have to check ___ by eleven.|They checked ___ of their room at dawn.
B1|Поездки|pull over|съехать к обочине и остановиться|The driver pulled ___ so we could check the map.|Could you pull ___ at the next safe spot?
A2|Поездки|slow down|сбавить скорость|Slow ___ before the bend.|The driver slowed ___ near the school.
B1|Поездки|speed up|ускориться|The train sped ___ as it left the city.|He sped ___ to catch the other cyclists.
B1|Поездки|break down|сломаться в дороге|The van broke ___ on the motorway.|What will we do if the car breaks ___?
B1|Поездки|turn back|повернуть обратно|We turned ___ when the fog got thicker.|We had to turn ___ halfway up the mountain.
A2|Поездки|head back|направиться обратно|Let's head ___ to the hotel.|It's getting dark. Shall we head ___?
B1|Поездки|stop over|сделать остановку по пути|We stopped ___ in Lisbon on our way to Brazil.|Can we stop ___ in Paris for two nights?
B1|Поездки|see off|проводить отъезжающего|We went to the station to see her ___.|The whole family came to see us ___.
A2|Поездки|look around|осмотреться или осмотреть место|We looked ___ the old town before lunch.|Would you like to look ___ the flat before signing?
B1|Поездки|hold up|задержать в пути|Roadworks held us ___ for forty minutes.|An accident held ___ the morning traffic.
A2|Поездки|move in|въехать в жильё|We moved ___ at the start of June.|When can the new tenants move ___?
A2|Поездки|move out|съехать из жилья|Our neighbours moved ___ last week.|Both students moved ___ at the end of term.
B1|Поездки|get away|уехать отдохнуть|We managed to get ___ for the weekend.|How often do you get ___ for a few days?
A2|Поездки|come back|вернуться|What time did you come ___ last night?|Please come ___ before the shop closes.
B1|Поездки|walk away|уйти пешком или покинуть место|He walked ___ without saying a word.|She walked ___ from the queue in frustration.
B1|Работа и учёба|set up|организовать или настроить|I'll set ___ a meeting for Thursday.|Could you set ___ a video call with the supplier?
B1|Работа и учёба|carry out|провести или выполнить|We carried ___ a survey last month.|The lab carried ___ a series of tests.
B1|Работа и учёба|go over|просмотреть и обсудить|Let's go ___ the agenda before the call.|We went ___ the figures twice before publishing them.
B1|Работа и учёба|look into|изучить проблему|We'll look ___ the cause of the delay.|Who is looking ___ the missing payments?
B1|Работа и учёба|figure out|разобраться или найти решение|I finally figured ___ why the printer wouldn't work.|Can you figure ___ how this lock works?
A2|Работа и учёба|find out|узнать информацию|I found ___ what time the class starts.|When did you find ___ about the vacancy?
B1|Работа и учёба|point out|указать на что-либо|She pointed ___ a mistake in the report.|Thanks for pointing ___ the broken link.
B1|Работа и учёба|bring up|поднять тему|He brought ___ the budget during lunch.|Should we bring ___ the refund policy at today's meeting?
B1|Работа и учёба|come up with|придумать|We came ___ a simpler design.|Our intern came ___ a brilliant name for the app.
A2|Работа и учёба|write down|записать|Write ___ the address before you forget it.|I wrote her number ___ on a napkin.
A2|Работа и учёба|hand in|сдать работу|Please hand ___ your essays by Friday.|Have you handed ___ your final project?
A2|Работа и учёба|hand out|раздать|The teacher handed ___ the worksheets.|I'll hand ___ the maps at the entrance.
A2|Работа и учёба|fill in|заполнить бланк|Could you fill ___ this form?|Please fill ___ the missing details on page two.
B1|Работа и учёба|take on|взять на себя работу|I can't take ___ another project this month.|Why did you take ___ so many extra shifts?
B1|Работа и учёба|take over|перенять руководство или обязанности|Ana took ___ the team in April.|Who will take ___ when the director retires?
B1|Работа и учёба|follow up on|вернуться к вопросу и уточнить статус|I'll follow ___ the invoice tomorrow.|Could someone follow ___ yesterday's request?
B1|Работа и учёба|put off|отложить|They put ___ the interview until Monday.|We can't put ___ the decision forever.
B1|Работа и учёба|call off|отменить|We called ___ the outdoor event because of the storm.|The match was called ___ because of snow.
B1|Работа и учёба|pick up|освоить по ходу дела|I picked ___ some Spanish while living in Bilbao.|I picked ___ a few useful phrases from podcasts.
B1|Работа и учёба|keep up with|успевать за темпом|It's hard to keep ___ all the changes.|She reads the news to keep ___ local events.
B1|Работа и учёба|catch up on|наверстать пропущенное|I spent Monday catching ___ emails.|The train ride gave me time to catch ___ my reading.
B1|Работа и учёба|brush up on|освежить знания|I need to brush ___ my Spanish before the trip.|Let's brush ___ our grammar before the exam.
B1|Работа и учёба|sum up|подвести итог|Could you sum ___ the main points?|How would you sum ___ the results in one sentence?
B1|Работа и учёба|rule out|исключить вариант|We can't rule ___ a fault in the wiring.|The mechanic ruled ___ a flat battery.
B1|Работа и учёба|back up|создать резервную копию|Back ___ your files before the update.|Have you backed ___ your photos recently?
A2|Работа и учёба|log in|войти в систему|Log ___ with your work email.|I can't log ___ from my tablet.
A2|Общение и жизнь|hang out|проводить время вместе|We hung ___ at Marta's place after work.|We used to hang ___ by the river after school.
B1|Общение и жизнь|get along with|ладить с кем-либо|I get ___ my new flatmates.|Does your son get ___ his new classmates?
B1|Общение и жизнь|fall out with|поссориться с кем-либо|He fell ___ a friend over money.|I fell ___ my cousin over a borrowed bike.
B1|Общение и жизнь|make up|помириться|They argued on Tuesday and made ___ on Friday.|Did the sisters make ___ after their fight?
B1|Общение и жизнь|make up|выдумать|She made ___ an excuse for being late.|Don't make ___ stories about your neighbours.
B1|Общение и жизнь|break up|расстаться|They broke ___ after two years together.|I was surprised when that couple broke ___.
A2|Общение и жизнь|meet up|встретиться по договорённости|Let's meet ___ for coffee next week.|Where shall we meet ___ before the game?
B1|Общение и жизнь|run into|случайно встретить|I ran ___ my old teacher at the market.|You'll never guess who I ran ___ at the gym.
B1|Общение и жизнь|drop by|зайти ненадолго|Feel free to drop ___ after six.|I dropped ___ to return your umbrella.
B1|Общение и жизнь|show up|появиться или прийти|Only three people showed ___ for the class.|Not a single guest showed ___ on time.
A2|Общение и жизнь|call back|перезвонить|I'm busy right now. Can I call you ___?|Could I call you ___ after lunch?
A2|Общение и жизнь|speak up|говорить громче|Could you speak ___? I can't hear you.|Please speak ___ a bit for the people at the back.
B1|Общение и жизнь|turn down|отклонить предложение|She turned ___ the job offer.|Why did you turn ___ the invitation?
A2|Общение и жизнь|turn down|уменьшить громкость|Please turn ___ the music.|I turned the TV ___ so the baby could sleep.
B1|Общение и жизнь|cheer up|развеселить или взбодрить|I brought some cake to cheer her ___.|A walk by the sea always cheers me ___.
A2|Общение и жизнь|calm down|успокоиться|He took a walk to calm ___.|The dog calmed ___ once the fireworks stopped.
B1|Общение и жизнь|open up|начать говорить о личном|It took him a while to open ___ about his worries.|She opened ___ about her fears during the walk.
B1|Общение и жизнь|let down|подвести или разочаровать|I promised to help, and I don't want to let her ___.|I was counting on him, but he let me ___.
A2|Общение и жизнь|look after|присматривать или заботиться|Could you look ___ my cat this weekend?|Who's looking ___ the plants while we're away?
B1|Общение и жизнь|put up with|терпеть|I can't put ___ that noise any longer.|How do you put ___ such long delays?
B1|Общение и жизнь|look forward to|ждать с удовольствием|I'm looking ___ seeing you.|We're looking ___ trying the local food.
A2|Общение и жизнь|grow up|вырасти или провести детство|He grew ___ near the coast.|What was it like growing ___ in a big city?
B1|Общение и жизнь|give up|бросить занятие или отказаться от попыток|I gave ___ trying to fix the old radio.|He finally gave ___ smoking last winter.
B1|Общение и жизнь|carry on|продолжить|She carried ___ talking despite the noise.|Can I carry ___ using the old version?
B1|Общение и жизнь|get over|оправиться от болезни или переживания|It took her a week to get ___ the flu.|She hasn't got ___ the shock yet.
B1|Общение и жизнь|bring up|воспитать ребёнка|His grandparents brought him ___.|My aunt brought ___ three children on her own.
A2|Быт|go out|выходить из дома развлечься|We go ___ for dinner every Friday.|Would you like to go ___ dancing tonight?
A2|Быт|come in|войти|Come ___ and close the door.|Someone knocked, so I asked them to come ___.
A2|Быт|go in|зайти внутрь|The shop is open. Let's go ___.|We waited for the doors to open before going ___.
A2|Быт|get out|выбраться наружу|The door was stuck and I couldn't get ___.|The lift doors opened and everyone got ___.
A2|Быт|put down|положить то, что держишь|Put ___ your phone and eat your soup.|She put the box ___ to answer her phone.
A2|Быт|put back|вернуть на место|Put the milk ___ in the fridge.|Did you put the scissors ___ in the drawer?
A2|Быт|put out|потушить|Please put ___ the candle before bed.|A sudden shower put ___ the campfire.
A2|Быт|clean up|убрать грязь|We cleaned ___ the kitchen after the party.|Who's going to clean ___ this mess?
A2|Быт|turn over|перевернуть|Turn the pancake ___ after a minute.|Turn the card ___ to see the answer.
A2|Быт|turn up|прибавить громкость|Turn ___ the radio so I can hear the news.|Can you turn the volume ___ a little?
A2|Быт|pick up|поднять с пола|He picked ___ a coin from the floor.|I picked ___ a dropped glove on the pavement.
A2|Быт|pick out|выбрать из нескольких|Help me pick ___ a dress for the wedding.|They picked ___ a puppy at the shelter.
A2|Быт|throw out|выкинуть ненужное|We threw ___ the broken chairs.|I wish I hadn't thrown ___ those old letters.
A2|Быт|bring back|привезти обратно|Please bring ___ my suitcase when you return.|Will you bring ___ my umbrella tomorrow?
B1|Быт|take back|отнести обратно в магазин|I'll take these jeans ___ to the shop.|We took the faulty kettle ___ for a refund.
B1|Быт|give back|отдать владельцу|Give me ___ my keys, please.|When will the library give me ___ my deposit?
A2|Быт|blow up|надуть|We blew ___ balloons for the party.|Can you blow ___ this beach ball?
B1|Быт|give out|раздать всем|The coach gave ___ water bottles to the runners.|Volunteers gave ___ blankets at the station.
B1|Быт|take down|снять со стены|We took ___ the old posters.|Let's take ___ the decorations on Sunday.
A2|Быт|run out|закончиться о запасе|Our milk ran ___ before breakfast.|Book soon before the tickets run ___.
A2|Быт|go off|зазвонить о будильнике|My alarm went ___ at six.|The alarm went ___ while I was in the shower.
B1|Быт|come off|оторваться|A button came ___ my shirt.|The handle came ___ in my hand.
A2|Быт|sit up|приподняться и сесть|I sat ___ in bed and looked at the clock.|She sat ___ in her tent and listened.
B1|Быт|sit back|откинуться на спинку|Sit ___ in your chair and relax.|I sat ___ and enjoyed the view from the train.
A2|Быт|get down|слезть вниз|Can you get ___ from that tree?|Help the kitten get ___ from the roof.
A2|Быт|line up|выстроиться в очередь|We lined ___ to buy tickets.|Fans lined ___ outside the stadium.
B1|Быт|hang up|повесить на крючок|Hang ___ your jacket by the door.|Did you hang your coat ___ in the hall?
A2|Быт|break off|отломить кусочек|I broke ___ a piece of chocolate.|He broke ___ a corner of the biscuit.
B1|Быт|set down|поставить на поверхность|She set ___ her cup on the table.|I set my backpack ___ beside the bench.
A2|Быт|fill up|наполнить доверху|I filled ___ my bottle at the fountain.|Please fill ___ the tank before returning the van.
B1|Быт|cut up|нарезать на кусочки|Cut ___ the fruit for the salad.|She cut ___ the bread for the ducks.
A2|Быт|switch on|включить прибор|Switch ___ the fan, please.|I switched ___ the lamp to read.
A2|Быт|switch off|выключить прибор|Please switch ___ your laptop.|We switched ___ the lights during the film.
A2|Быт|dress up|нарядиться|We dressed ___ for the wedding.|Do we need to dress ___ for this dinner?
A2|Быт|take away|унести с собой|I'd like a coffee to take ___.|Two sandwiches to take ___, please.
A2|Быт|save up|накопить деньги|I'm saving ___ for a bike.|How long did you save ___ for your trip?
A2|Быт|pay back|вернуть долг|I'll pay you ___ on Friday.|Have you paid your sister ___ yet?
A2|Быт|fall down|упасть на землю|The little boy fell ___ in the park.|The old fence fell ___ in the storm.
A2|Быт|hurry up|поторопиться|Hurry ___ or we'll miss the bus.|We hurried ___ to catch the last ferry.
A2|Быт|come on|подбодрить словом «давай»|Come ___, you can do it!|Come ___, just one more lap!
A2|Поездки|go back|отправиться обратно|I need to go ___ to the office for my coat.|Can we go ___ for the keys?
A2|Поездки|get back|вернуться к месту|We got ___ from the beach at eight.|I'll cook when I get ___ from work.
A2|Поездки|come down|спуститься|Come ___ for breakfast, please.|The kids came ___ from the top floor.
A2|Поездки|go up|подняться вверх|Go ___ the stairs to the second floor.|We went ___ in the lift to the roof.
A2|Поездки|go down|спуститься вниз|Go ___ the hill to the river.|Does this path go ___ to the beach?
A2|Поездки|turn around|развернуться|We turned ___ and drove home.|I turned ___ when I heard my name.
A2|Поездки|look down|посмотреть вниз|Don't look ___ from the bridge.|She looked ___ at the boats below.
A2|Поездки|look up|поднять взгляд|She looked ___ at the stars.|We looked ___ to watch the planes.
A2|Поездки|look out|быть начеку|Look ___! There's a bike behind you!|Look ___! The floor is wet!
A2|Поездки|come over|прийти в гости|Can you come ___ for dinner?|Why don't you come ___ and watch the match?
A2|Поездки|come along|пойти за компанию|We're going to the beach. Want to come ___?|Can I come ___ on your fishing trip?
B1|Поездки|go along|пойти вместе с другими|My cousins were going to a concert, so I went ___ too.|They invited me to the fair and I went ___ too.
B1|Поездки|move back|переехать обратно|We moved ___ to Bilbao in June.|I'd love to move ___ to my hometown.
B1|Поездки|go around|обойти препятствие|We had to go ___ the fallen tree.|Cyclists had to go ___ the roadworks.
A2|Поездки|step back|отступить на шаг|Please step ___ from the edge.|The crowd stepped ___ to let the runners pass.
B1|Поездки|pull up|подъехать и остановиться|A taxi pulled ___ outside our house.|A red car pulled ___ beside the café.
B1|Поездки|pull out|выехать на дорогу|A car pulled ___ in front of our bus.|Check the mirror before you pull ___ into traffic.
B1|Поездки|set out|выехать в путь|We set ___ for the coast at dawn.|They set ___ on foot to explore the valley.
B1|Поездки|catch up|догнать|Wait for me! I can't catch ___.|I ran faster to catch ___ with my friends.
B1|Поездки|keep up|не отставать|You're walking too fast. I can't keep ___.|My legs hurt and I couldn't keep ___.
A2|Поездки|get in|прибыть о поезде|What time does the train get ___?|Our coach got ___ just after lunch.
A2|Поездки|go away|уехать на время|We went ___ for the weekend.|Are you going ___ for the summer?
A2|Поездки|walk in|зайти пешком|He walked ___ without knocking.|Everyone stopped talking when the boss walked ___.
A2|Поездки|come out|выйти наружу|The children came ___ of the school.|We waited until the last guest came ___.
A2|Поездки|stay in|остаться дома|Let's stay ___ and watch a film.|I stayed ___ with a cold on Saturday.
A2|Поездки|stay up|не ложиться спать допоздна|We stayed ___ until midnight.|Can I stay ___ to watch the final?
A2|Поездки|get around|передвигаться по городу|We get ___ Bilbao by bike.|Is it easy to get ___ without a car?
B1|Поездки|look for|искать|I'm looking ___ the nearest pharmacy.|Have you found the charger you were looking ___?
A2|Поездки|come across|случайно обнаружить|I came ___ an old photo in a drawer.|We came ___ a tiny bakery by the canal.
B1|Поездки|show around|показать достопримечательности|I'll show you ___ our city.|A local guide showed us ___ the port.
B1|Поездки|go through|пройти через контроль|We went ___ passport control together.|All passengers must go ___ security.
B1|Поездки|get out of|избежать обязанности|He tried to get ___ washing the dishes.|You can't get ___ doing your homework again.
B1|Работа и учёба|come up|возникнуть в разговоре|The same question came ___ at both meetings.|Did the issue come ___ during the interview?
B1|Работа и учёба|turn out|оказаться в итоге|The task turned ___ to be easy.|The missing file turned ___ to be on my phone.
B1|Работа и учёба|end up|в итоге оказаться|We missed the last bus and ended ___ taking a taxi.|How did we end ___ in the wrong building?
B1|Работа и учёба|work out|рассчитать|We worked ___ the cost per customer.|Can you work ___ the total with tax?
A2|Работа и учёба|look up|найти в справочнике|Look ___ this word in a dictionary.|I looked ___ the opening hours online.
B1|Работа и учёба|go ahead|приступить с разрешения|The plan is approved. You can go ___.|The client said we could go ___.
B1|Работа и учёба|look back|вспоминать прошлое|I often look ___ on my first job.|Looking ___, I learned a lot from that mistake.
B1|Работа и учёба|take up|занимать время|These calls take ___ half my day.|Video calls take ___ most of Friday.
A2|Работа и учёба|bring in|привлечь специалиста|We brought ___ a designer to help us.|Should we bring ___ an expert?
B1|Работа и учёба|check out|ознакомиться с чем-то|Check ___ our new app.|Have you checked ___ our latest video?
B1|Работа и учёба|move on|перейти к следующему|Let's move ___ to the last question.|We moved ___ to the second experiment.
B1|Работа и учёба|reach out|связаться за помощью|I reached ___ to our support team.|A customer reached ___ for help.
A2|Работа и учёба|shut down|завершить работу системы|Shut ___ your computer before you leave.|The computer shut ___ without warning.
B1|Работа и учёба|wind up|в итоге сделать что-то|We wound ___ working all weekend.|How did I wind ___ paying for everyone?
B1|Работа и учёба|lay out|изложить по порядку|She laid ___ the plan in three steps.|Please lay ___ the options clearly.
B1|Работа и учёба|pay off|принести результат|Months of practice paid ___ when I passed the exam.|All those late nights finally paid ___.
B1|Работа и учёба|bring out|выпустить продукт|They brought ___ a new model in May.|When will they bring ___ a cheaper edition?
B1|Работа и учёба|pull back|отказаться от дальнейшего участия|Our partners pulled ___ from the project.|The investor pulled ___ from the deal.
B1|Работа и учёба|build up|постепенно нарастить|We built ___ a small team over two years.|It takes years to build ___ trust.
B1|Работа и учёба|start out|начинать карьеру|I started ___ as a waiter.|She started ___ as a junior analyst.
B1|Работа и учёба|send out|разослать|We sent ___ invitations to all our customers.|Who sent ___ the wrong price list?
B1|Работа и учёба|bring about|привести к изменениям|The new law brought ___ big changes.|What brought ___ this shift in demand?
B1|Работа и учёба|lay down|установить правила|The school laid ___ clear rules for visitors.|The contract lays ___ strict conditions.
B1|Работа и учёба|bring down|снизить показатель|The new route brought ___ delivery costs.|How can we bring ___ the waiting time?
B1|Работа и учёба|stand out|выделяться|Her bright design stood ___ from the rest.|Bright labels help products stand ___.
B1|Работа и учёба|play out|развернуться о событиях|Let's see how the situation plays ___.|Nobody knew how the election would play ___.
B1|Работа и учёба|move up|продвинуться выше|She moved ___ to a senior role.|He moved ___ to team leader in June.
B1|Работа и учёба|fill out|внести данные в форму|Fill ___ the form with your contact details.|You'll need to fill ___ a tax form.
B1|Работа и учёба|hand over|передать другому|I handed ___ the project to my colleague.|I handed the keys ___ to the new owner.
B1|Работа и учёба|pass on|передать информацию|Please pass ___ the message to your manager.|Can you pass this news ___ to the team?
B1|Работа и учёба|take in|усвоить информацию|There was too much information to take ___.|I couldn't take ___ so many details at once.
B1|Работа и учёба|follow up|продолжить после первого контакта|I'll follow ___ with an email tomorrow.|She promised to follow ___ after the call.
B1|Работа и учёба|come through|поступить о сообщении|Your email came ___ this morning.|Has the payment come ___ yet?
B1|Работа и учёба|come about|произойти|How did this change come ___?|How did your partnership come ___?
B1|Работа и учёба|close down|закрыться навсегда|The shop closed ___ in April.|Two cinemas closed ___ last year.
B1|Работа и учёба|put in|вложить усилия|Everyone put ___ a lot of work.|She put ___ hours of extra practice.
B1|Работа и учёба|set about|приступить к делу|We set ___ fixing the problem.|How should we set ___ improving delivery?
B1|Работа и учёба|break down|разбить на части|Let's break ___ the project into smaller tasks.|Can you break ___ the costs by region?
A2|Работа и учёба|go up|вырасти о цене|Food prices went ___ again.|Rents have gone ___ since spring.
A2|Работа и учёба|go down|снизиться о числе|The number of returns went ___ in May.|Sales went ___ after Christmas.
B1|Работа и учёба|come out|выйти в свет|Her new book comes ___ in March.|When does the next episode come ___?
B1|Работа и учёба|take on|нанять|The company took ___ five new drivers.|We're taking ___ two new assistants.
B1|Работа и учёба|set up|создать компанию|We set ___ a small business together.|He set ___ a charity in 2018.
A2|Работа и учёба|go on|происходить|What's going ___ in the meeting room?|Something strange is going ___ downstairs.
B1|Работа и учёба|go on|продолжать делать|He went ___ talking for another hour.|The speaker went ___ answering questions until noon.
B1|Общение и жизнь|call out|громко позвать|She called ___ my name from the balcony.|The nurse called ___ the next patient's name.
A2|Общение и жизнь|hang up|закончить звонок|He said goodbye and hung ___.|Don't hang ___ until I find a pen.
A2|Общение и жизнь|hold on|подождать на линии|Hold ___ while I transfer your call.|Please hold ___ while I check your booking.
A2|Общение и жизнь|hang on|погодить|Hang ___ a second while I get my coat.|Hang ___, I left my bag inside.
B1|Общение и жизнь|cut off|прервать связь|We got cut ___ during the call.|The storm cut us ___ in mid-sentence.
B1|Общение и жизнь|get through|дозвониться|I finally got ___ to reception.|Did you get ___ to the bank?
B1|Общение и жизнь|keep on|продолжать несмотря на помехи|It kept ___ raining all afternoon.|He kept ___ asking the same question.
B1|Общение и жизнь|make out|разобрать с трудом|I couldn't make ___ his words in the noise.|Can you make ___ the writing on that sign?
B1|Общение и жизнь|shut up|замолчать (грубо)|He rudely told me to shut ___.|It's rude to tell people to shut ___.
B1|Общение и жизнь|break out|вспыхнуть о споре|An argument broke ___ over the bill.|A fight broke ___ outside the club.
B1|Общение и жизнь|walk out|демонстративно уйти|He walked ___ of the meeting in protest.|Two actors walked ___ during rehearsals in protest.
B1|Общение и жизнь|hold back|сдерживать эмоции|I tried to hold ___ my tears.|She held ___ a laugh.
B1|Общение и жизнь|settle down|остепениться|After years abroad, he settled ___ and started a family.|He wants to settle ___ near his family.
B1|Общение и жизнь|come around|изменить мнение|She finally came ___ to my idea.|Dad came ___ to the idea after a week.
B1|Общение и жизнь|give in|уступить|After a long argument, he gave ___.|The children begged until I gave ___.
B1|Общение и жизнь|hold out|продержаться|We can hold ___ for another day without electricity.|How long can the team hold ___ without a break?
B1|Общение и жизнь|turn up|неожиданно появиться|He turned ___ at my party without an invitation.|My uncle turned ___ without calling first.
B1|Общение и жизнь|take back|взять слова обратно|I take ___ what I said about your idea.|I wish I could take those words ___.
B1|Общение и жизнь|back up|подтвердить слова|Two witnesses backed ___ my story.|The figures back ___ her claim.
A2|Техника|log out|выйти из аккаунта|Please log ___ before you leave.|Always log ___ on shared devices.
A2|Техника|sign up|записаться или зарегистрироваться|I signed ___ for an English course.|How do I sign ___ for the newsletter?
A2|Техника|sign in|войти в аккаунт|Sign ___ with your email address.|Can I sign ___ with my phone number?
A2|Техника|sign out|завершить сеанс|I signed ___ of my account.|Remember to sign ___ after class.
A2|Техника|plug in|подключить к розетке|Plug ___ the charger by the sofa.|I plugged ___ the monitor.
A2|Техника|print out|распечатать|I printed ___ my boarding pass.|Could you print ___ these tickets?
A2|Техника|scroll down|прокрутить вниз|Scroll ___ to the last question.|Scroll ___ past the photos.
A2|Техника|scroll up|прокрутить вверх|Scroll ___ to the title.|Scroll ___ to read the first comment.
A2|Техника|zoom in|приблизить изображение|Zoom ___ to see the street names.|We zoomed ___ on the tiny island.
A2|Техника|zoom out|отдалить изображение|Zoom ___ to see the whole country.|Zoom ___ until both cities are visible.
A2|Техника|type in|ввести с клавиатуры|Type ___ your postcode.|Type ___ the name of your street.
B1|Техника|pop up|всплыть на экране|An error message popped ___ on my screen.|A reminder popped ___ during the meeting.
B1|Техника|load up|загрузить программу|I'll load ___ the game.|The kids loaded ___ their favourite game.
B1|Техника|run into|столкнуться с трудностью|We ran ___ a problem with the update.|Did you run ___ any technical problems?
B1|Техника|freeze up|зависнуть|My laptop froze ___ during the demo.|The screen froze ___ again.
B1|Техника|cut out|пропадать о звуке|Your voice keeps cutting ___.|Your microphone cuts ___ every few seconds.
B1|Техника|set up|настроить устройство|Can you set ___ my new phone?|Who set ___ the wireless printer?
A2|Техника|send back|отправить обратно|I sent ___ the broken keyboard.|We sent ___ the wrong size.
B1|Техника|try out|испытать на практике|Let's try ___ the new search feature.|I'd love to try ___ that camera.
B1|Техника|start up|запуститься|My laptop takes ages to start ___.|The machine won't start ___ in the cold.
B1|Друзья и семья|ask out|пригласить на свидание|Leo asked me ___ on a date.|Have you asked her ___ yet?
A2|Друзья и семья|invite over|пригласить к себе|We invited our neighbours ___ for lunch.|Shall we invite Tom ___ for coffee?
A2|Друзья и семья|join in|присоединиться к занятию|Everyone joined ___ the game.|More dancers joined ___ after the first song.
A2|Друзья и семья|get on with|быть в хороших отношениях|I get ___ my sister really well.|How do you get ___ your boss?
B1|Друзья и семья|look up to|равняться на кого-то|I look ___ my older brother.|The younger players look ___ their captain.
B1|Друзья и семья|look down on|смотреть свысока|Never look ___ people for being different.|She never looks ___ people with less money.
B1|Друзья и семья|take after|пойти в родственника|She takes ___ her dad in both looks and character.|Who do the twins take ___?
B1|Друзья и семья|count on|рассчитывать на помощь|You can count ___ me to help.|You can always count ___ your friends.
B1|Друзья и семья|rely on|полагаться на кого-либо|We rely ___ our neighbours to feed the cat.|I rely ___ my parents for childcare.
B1|Друзья и семья|stand up for|заступаться за кого-то|He stood ___ his friend at school.|Nobody stood ___ the new student.
B1|Друзья и семья|fall for|влюбиться|I fell ___ her on our first date.|She fell ___ a musician from Madrid.
B1|Друзья и семья|turn to|обратиться за советом|Who do you turn ___ for advice?|I turned ___ my coach for advice.
B1|Друзья и семья|tell off|отчитать|The teacher told us ___ for being late.|Mum told me ___ for shouting.
B1|Друзья и семья|look out for|приглядывать за кем-то|We always look ___ each other.|Please look ___ your little brother at camp.
B1|Друзья и семья|split up|разойтись о паре|They split ___ last summer.|Why did they split ___?
A2|Друзья и семья|get together|собраться вместе|We get ___ every Sunday.|Our cousins get ___ every Christmas.
B1|Друзья и семья|make up for|компенсировать|I cooked dinner to make ___ being late.|Can I make ___ the delay with a free upgrade?
B1|Друзья и семья|talk over|обсудить перед решением|Let's talk it ___ before we decide.|We talked it ___ at breakfast.
B1|Друзья и семья|leave out|не включить|Don't leave anyone ___ of the team photo.|You left my name ___ of the list.
A2|Друзья и семья|let in|впустить|Can you let the cat ___?|Please let the visitors ___.
A2|Здоровье и отдых|work out|заниматься спортом|I work ___ at the gym twice a week.|Do you work ___ before breakfast?
A2|Здоровье и отдых|warm up|размяться|We warmed ___ before the race.|The players are warming ___ on the pitch.
B1|Здоровье и отдых|take up|начать новое хобби|I took ___ swimming last summer.|Why not take ___ painting?
B1|Здоровье и отдых|go for|выбрать из предложенного|I'll go ___ the vegetable soup.|I'll go ___ the chicken sandwich.
B1|Здоровье и отдых|come down with|заболеть|I think I'm coming ___ a cold.|I came ___ a cold on holiday.
B1|Здоровье и отдых|pass out|потерять сознание|He passed ___ in the heat.|She nearly passed ___ on the crowded bus.
B1|Здоровье и отдых|come round|прийти в сознание|She came ___ a minute after fainting.|He came ___ and asked for water.
B1|Здоровье и отдых|throw up|вырвать (о тошноте)|I felt sick and threw ___ on the boat.|The rough crossing made me throw ___.
B1|Здоровье и отдых|wear out|утомить|That long walk wore me ___.|The long flight wore us ___.
B1|Здоровье и отдых|cut out|полностью исключить из рациона|I cut ___ sugar completely.|She's cut ___ dairy products entirely.
A2|Здоровье и отдых|sleep in|поспать подольше|I like to sleep ___ on Sundays.|I finally slept ___ this morning.
B1|Здоровье и отдых|doze off|задремать|I dozed ___ on the sofa.|Dad dozed ___ halfway through the film.
B1|Здоровье и отдых|look through|просмотреть|I looked ___ a magazine at the dentist's.|We looked ___ the holiday brochures.
A2|Здоровье и отдых|get up|подняться с земли|He fell but got ___ straight away.|She slipped but got ___ again.
B1|Здоровье и отдых|take off|быстро стать популярным|Our podcast took ___ after that interview.|Sales of the game really took ___ in July.
B1|Здоровье и отдых|go off|испортиться о еде|This milk smells bad. It's gone ___.|Has the cream gone ___?
B1|Здоровье и отдых|take out|пригласить куда-то за свой счёт|She took me ___ for dinner on my birthday.|I'll take you ___ for lunch to celebrate.
A2|Здоровье и отдых|eat up|доесть всё|Eat ___ your soup before it gets cold.|Eat ___ your vegetables, please.
B1|Здоровье и отдых|chill out|расслабиться|Let's chill ___ at home tonight.|We chilled ___ by the pool.
B1|Здоровье и отдых|bounce back|быстро восстановиться|She bounced ___ after a difficult week.|Our team bounced ___ after two defeats.
`.trim();
