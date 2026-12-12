// Level | situation | headword | meaning | sentence without the particle(s).
const VERB_BANK = `
A2|Быт|wake up|просыпаться|I usually wake ___ before my alarm.
A2|Быт|get up|вставать с кровати|I get ___ at seven on weekdays.
A2|Быт|lie down|прилечь|I need to lie ___ for a few minutes.
A2|Быт|sit down|сесть|Please sit ___ while I make tea.
A2|Быт|stand up|встать на ноги|She stood ___ to let him pass.
A2|Быт|put on|надеть|Put ___ a jumper if you're cold.
A2|Быт|take off|снять одежду|He took ___ his wet shoes.
A2|Быт|try on|примерить|Can I try ___ these trousers?
B1|Быт|do up|застегнуть|Do ___ your coat before you go outside.
A2|Быт|take out|вынести|Could you take ___ the rubbish?
A2|Быт|put away|убрать на место|Please put ___ the dishes.
A2|Быт|tidy up|навести порядок|We tidied ___ before our guests arrived.
A2|Быт|throw away|выбросить|Don't throw ___ that receipt.
A2|Быт|wash up|помыть посуду|I'll wash ___ after dinner.
B1|Быт|wipe down|протереть поверхность|Wipe ___ the counter when you're done.
A2|Быт|heat up|разогреть|I'll heat ___ the soup for lunch.
A2|Быт|cool down|остыть|Let the cake cool ___ before you cut it.
B1|Быт|run out of|исчерпать запас|We've run ___ milk.
B1|Быт|stock up on|запастись|We stocked ___ firewood before winter.
A2|Быт|eat out|поесть вне дома|We usually eat ___ on Fridays.
B1|Быт|cut down on|сократить потребление|I'm trying to cut ___ sugar.
A2|Быт|turn on|включить|Could you turn ___ the light?
A2|Быт|turn off|выключить|Turn ___ the oven before you leave.
B1|Быт|clear out|освободить от вещей|We cleared ___ the spare room.
B1|Быт|sort out|разобрать и привести в порядок|I need to sort ___ these old papers.
B1|Быт|put up|повесить или установить|We put ___ some shelves in the kitchen.
A2|Поездки|set off|отправиться в путь|We set ___ just before sunrise.
A2|Поездки|pick up|забрать человека на машине|I'll pick you ___ at the airport.
A2|Поездки|drop off|подвезти и высадить|Can you drop me ___ near the station?
A2|Поездки|get in|сесть в автомобиль|Get ___ the car and fasten your seat belt.
A2|Поездки|get out of|выйти из автомобиля|We got ___ the taxi by the museum.
A2|Поездки|get on|сесть в общественный транспорт|We got ___ the bus outside the hotel.
A2|Поездки|get off|выйти из общественного транспорта|Get ___ at the next stop.
A2|Поездки|take off|взлететь|Our plane took ___ an hour late.
B1|Поездки|touch down|приземлиться|The plane touched ___ just after midnight.
A2|Поездки|check in|зарегистрироваться при прибытии|We checked ___ at the hotel after lunch.
A2|Поездки|check out|выехать из гостиницы|We have to check ___ by eleven.
B1|Поездки|pull over|съехать к обочине и остановиться|The driver pulled ___ so we could check the map.
A2|Поездки|slow down|сбавить скорость|Slow ___ before the bend.
B1|Поездки|speed up|ускориться|The train sped ___ as it left the city.
B1|Поездки|break down|сломаться в дороге|The van broke ___ on the motorway.
B1|Поездки|turn back|повернуть обратно|We turned ___ when the fog got thicker.
A2|Поездки|head back|направиться обратно|Let's head ___ to the hotel.
B1|Поездки|stop over|сделать остановку по пути|We stopped ___ in Lisbon on our way to Brazil.
B1|Поездки|see off|проводить отъезжающего|We went to the station to see her ___.
A2|Поездки|look around|осмотреться или осмотреть место|We looked ___ the old town before lunch.
B1|Поездки|hold up|задержать в пути|Roadworks held us ___ for forty minutes.
A2|Поездки|move in|въехать в жильё|We moved ___ at the start of June.
A2|Поездки|move out|съехать из жилья|Our neighbours moved ___ last week.
B1|Поездки|get away|уехать отдохнуть|We managed to get ___ for the weekend.
A2|Поездки|come back|вернуться|What time did you come ___ last night?
B1|Поездки|walk away|уйти пешком или покинуть место|He walked ___ without saying a word.
B1|Работа и учёба|set up|организовать или настроить|I'll set ___ a meeting for Thursday.
B1|Работа и учёба|carry out|провести или выполнить|We carried ___ a survey last month.
B1|Работа и учёба|go over|просмотреть и обсудить|Let's go ___ the agenda before the call.
B1|Работа и учёба|look into|изучить проблему|We'll look ___ the cause of the delay.
B1|Работа и учёба|figure out|разобраться или найти решение|I finally figured ___ why the printer wouldn't work.
A2|Работа и учёба|find out|узнать информацию|I found ___ what time the class starts.
B1|Работа и учёба|point out|указать на что-либо|She pointed ___ a mistake in the report.
B1|Работа и учёба|bring up|поднять тему|He brought ___ the budget during lunch.
B1|Работа и учёба|come up with|придумать|We came ___ a simpler design.
A2|Работа и учёба|write down|записать|Write ___ the address before you forget it.
A2|Работа и учёба|hand in|сдать работу|Please hand ___ your essays by Friday.
A2|Работа и учёба|hand out|раздать|The teacher handed ___ the worksheets.
A2|Работа и учёба|fill in|заполнить бланк|Could you fill ___ this form?
B1|Работа и учёба|take on|взять на себя работу|I can't take ___ another project this month.
B1|Работа и учёба|take over|перенять руководство или обязанности|Ana took ___ the team in April.
B1|Работа и учёба|follow up on|вернуться к вопросу и уточнить статус|I'll follow ___ the invoice tomorrow.
B1|Работа и учёба|put off|отложить|They put ___ the interview until Monday.
B1|Работа и учёба|call off|отменить|We called ___ the outdoor event because of the storm.
B1|Работа и учёба|pick up|освоить по ходу дела|I picked ___ some Spanish while living in Bilbao.
B1|Работа и учёба|keep up with|успевать за темпом|It's hard to keep ___ all the changes.
B1|Работа и учёба|catch up on|наверстать пропущенное|I spent Monday catching ___ emails.
B1|Работа и учёба|brush up on|освежить знания|I need to brush ___ my Spanish before the trip.
B1|Работа и учёба|sum up|подвести итог|Could you sum ___ the main points?
B1|Работа и учёба|rule out|исключить вариант|We can't rule ___ a fault in the wiring.
B1|Работа и учёба|back up|создать резервную копию|Back ___ your files before the update.
A2|Работа и учёба|log in|войти в систему|Log ___ with your work email.
A2|Общение и жизнь|hang out|проводить время вместе|We hung ___ at Marta's place after work.
B1|Общение и жизнь|get along with|ладить с кем-либо|I get ___ my new flatmates.
B1|Общение и жизнь|fall out with|поссориться с кем-либо|He fell ___ a friend over money.
B1|Общение и жизнь|make up|помириться|They argued on Tuesday and made ___ on Friday.
B1|Общение и жизнь|make up|выдумать|She made ___ an excuse for being late.
B1|Общение и жизнь|break up|расстаться|They broke ___ after two years together.
A2|Общение и жизнь|meet up|встретиться по договорённости|Let's meet ___ for coffee next week.
B1|Общение и жизнь|run into|случайно встретить|I ran ___ my old teacher at the market.
B1|Общение и жизнь|drop by|зайти ненадолго|Feel free to drop ___ after six.
B1|Общение и жизнь|show up|появиться или прийти|Only three people showed ___ for the class.
A2|Общение и жизнь|call back|перезвонить|I'm busy right now. Can I call you ___?
A2|Общение и жизнь|speak up|говорить громче|Could you speak ___? I can't hear you.
B1|Общение и жизнь|turn down|отклонить предложение|She turned ___ the job offer.
A2|Общение и жизнь|turn down|уменьшить громкость|Please turn ___ the music.
B1|Общение и жизнь|cheer up|развеселить или взбодрить|I brought some cake to cheer her ___.
A2|Общение и жизнь|calm down|успокоиться|He took a walk to calm ___.
B1|Общение и жизнь|open up|начать говорить о личном|It took him a while to open ___ about his worries.
B1|Общение и жизнь|let down|подвести или разочаровать|I promised to help, and I don't want to let her ___.
A2|Общение и жизнь|look after|присматривать или заботиться|Could you look ___ my cat this weekend?
B1|Общение и жизнь|put up with|терпеть|I can't put ___ that noise any longer.
B1|Общение и жизнь|look forward to|ждать с удовольствием|I'm looking ___ seeing you.
A2|Общение и жизнь|grow up|вырасти или провести детство|He grew ___ near the coast.
B1|Общение и жизнь|give up|бросить занятие или отказаться от попыток|I gave ___ trying to fix the old radio.
B1|Общение и жизнь|carry on|продолжить|She carried ___ talking despite the noise.
B1|Общение и жизнь|get over|оправиться от болезни или переживания|It took her a week to get ___ the flu.
B1|Общение и жизнь|bring up|воспитать ребёнка|His grandparents brought him ___.
A2|Быт|go out|выходить из дома развлечься|We go ___ for dinner every Friday.
A2|Быт|come in|войти|Come ___ and close the door.
A2|Быт|go in|зайти внутрь|The shop is open. Let's go ___.
A2|Быт|get out|выбраться наружу|The door was stuck and I couldn't get ___.
A2|Быт|put down|положить то, что держишь|Put ___ your phone and eat your soup.
A2|Быт|put back|вернуть на место|Put the milk ___ in the fridge.
A2|Быт|put out|потушить|Please put ___ the candle before bed.
A2|Быт|clean up|убрать грязь|We cleaned ___ the kitchen after the party.
A2|Быт|turn over|перевернуть|Turn the pancake ___ after a minute.
A2|Быт|turn up|прибавить громкость|Turn ___ the radio so I can hear the news.
A2|Быт|pick up|поднять с пола|He picked ___ a coin from the floor.
A2|Быт|pick out|выбрать из нескольких|Help me pick ___ a dress for the wedding.
A2|Быт|throw out|выкинуть ненужное|We threw ___ the broken chairs.
A2|Быт|bring back|привезти обратно|Please bring ___ my suitcase when you return.
B1|Быт|take back|отнести обратно в магазин|I'll take these jeans ___ to the shop.
B1|Быт|give back|отдать владельцу|Give me ___ my keys, please.
A2|Быт|blow up|надуть|We blew ___ balloons for the party.
B1|Быт|give out|раздать всем|The coach gave ___ water bottles to the runners.
B1|Быт|take down|снять со стены|We took ___ the old posters.
A2|Быт|run out|закончиться о запасе|Our milk ran ___ before breakfast.
A2|Быт|go off|зазвонить о будильнике|My alarm went ___ at six.
B1|Быт|come off|оторваться|A button came ___ my shirt.
A2|Быт|sit up|приподняться и сесть|I sat ___ in bed and looked at the clock.
B1|Быт|sit back|откинуться на спинку|Sit ___ in your chair and relax.
A2|Быт|get down|слезть вниз|Can you get ___ from that tree?
A2|Быт|line up|выстроиться в очередь|We lined ___ to buy tickets.
B1|Быт|hang up|повесить на крючок|Hang ___ your jacket by the door.
A2|Быт|break off|отломить кусочек|I broke ___ a piece of chocolate.
B1|Быт|set down|поставить на поверхность|She set ___ her cup on the table.
A2|Быт|fill up|наполнить доверху|I filled ___ my bottle at the fountain.
B1|Быт|cut up|нарезать на кусочки|Cut ___ the fruit for the salad.
A2|Быт|switch on|включить прибор|Switch ___ the fan, please.
A2|Быт|switch off|выключить прибор|Please switch ___ your laptop.
A2|Быт|dress up|нарядиться|We dressed ___ for the wedding.
A2|Быт|take away|унести с собой|I'd like a coffee to take ___.
A2|Быт|save up|накопить деньги|I'm saving ___ for a bike.
A2|Быт|pay back|вернуть долг|I'll pay you ___ on Friday.
A2|Быт|fall down|упасть на землю|The little boy fell ___ in the park.
A2|Быт|hurry up|поторопиться|Hurry ___ or we'll miss the bus.
A2|Быт|come on|подбодрить словом «давай»|Come ___, you can do it!
A2|Поездки|go back|отправиться обратно|I need to go ___ to the office for my coat.
A2|Поездки|get back|вернуться к месту|We got ___ from the beach at eight.
A2|Поездки|come down|спуститься|Come ___ for breakfast, please.
A2|Поездки|go up|подняться вверх|Go ___ the stairs to the second floor.
A2|Поездки|go down|спуститься вниз|Go ___ the hill to the river.
A2|Поездки|turn around|развернуться|We turned ___ and drove home.
A2|Поездки|look down|посмотреть вниз|Don't look ___ from the bridge.
A2|Поездки|look up|поднять взгляд|She looked ___ at the stars.
A2|Поездки|look out|быть начеку|Look ___! There's a bike behind you!
A2|Поездки|come over|прийти в гости|Can you come ___ for dinner?
A2|Поездки|come along|пойти за компанию|We're going to the beach. Want to come ___?
B1|Поездки|go along|пойти вместе с другими|My cousins were going to a concert, so I went ___ too.
B1|Поездки|move back|переехать обратно|We moved ___ to Bilbao in June.
B1|Поездки|go around|обойти препятствие|We had to go ___ the fallen tree.
A2|Поездки|step back|отступить на шаг|Please step ___ from the edge.
B1|Поездки|pull up|подъехать и остановиться|A taxi pulled ___ outside our house.
B1|Поездки|pull out|выехать на дорогу|A car pulled ___ in front of our bus.
B1|Поездки|set out|выехать в путь|We set ___ for the coast at dawn.
B1|Поездки|catch up|догнать|Wait for me! I can't catch ___.
B1|Поездки|keep up|не отставать|You're walking too fast. I can't keep ___.
A2|Поездки|get in|прибыть о поезде|What time does the train get ___?
A2|Поездки|go away|уехать на время|We went ___ for the weekend.
A2|Поездки|walk in|зайти пешком|He walked ___ without knocking.
A2|Поездки|come out|выйти наружу|The children came ___ of the school.
A2|Поездки|stay in|остаться дома|Let's stay ___ and watch a film.
A2|Поездки|stay up|не ложиться спать допоздна|We stayed ___ until midnight.
A2|Поездки|get around|передвигаться по городу|We get ___ Bilbao by bike.
B1|Поездки|look for|искать|I'm looking ___ the nearest pharmacy.
A2|Поездки|come across|случайно обнаружить|I came ___ an old photo in a drawer.
B1|Поездки|show around|показать достопримечательности|I'll show you ___ our city.
B1|Поездки|go through|пройти через контроль|We went ___ passport control together.
B1|Поездки|get out of|избежать обязанности|He tried to get ___ washing the dishes.
B1|Работа и учёба|come up|возникнуть в разговоре|The same question came ___ at both meetings.
B1|Работа и учёба|turn out|оказаться в итоге|The task turned ___ to be easy.
B1|Работа и учёба|end up|в итоге оказаться|We missed the last bus and ended ___ taking a taxi.
B1|Работа и учёба|work out|рассчитать|We worked ___ the cost per customer.
A2|Работа и учёба|look up|найти в справочнике|Look ___ this word in a dictionary.
B1|Работа и учёба|go ahead|приступить с разрешения|The plan is approved. You can go ___.
B1|Работа и учёба|look back|вспоминать прошлое|I often look ___ on my first job.
B1|Работа и учёба|take up|занимать время|These calls take ___ half my day.
A2|Работа и учёба|bring in|привлечь специалиста|We brought ___ a designer to help us.
B1|Работа и учёба|check out|ознакомиться с чем-то|Check ___ our new app.
B1|Работа и учёба|move on|перейти к следующему|Let's move ___ to the last question.
B1|Работа и учёба|reach out|связаться за помощью|I reached ___ to our support team.
A2|Работа и учёба|shut down|завершить работу системы|Shut ___ your computer before you leave.
B1|Работа и учёба|wind up|в итоге сделать что-то|We wound ___ working all weekend.
B1|Работа и учёба|lay out|изложить по порядку|She laid ___ the plan in three steps.
B1|Работа и учёба|pay off|принести результат|Months of practice paid ___ when I passed the exam.
B1|Работа и учёба|bring out|выпустить продукт|They brought ___ a new model in May.
B1|Работа и учёба|pull back|отказаться от дальнейшего участия|Our partners pulled ___ from the project.
B1|Работа и учёба|build up|постепенно нарастить|We built ___ a small team over two years.
B1|Работа и учёба|start out|начинать карьеру|I started ___ as a waiter.
B1|Работа и учёба|send out|разослать|We sent ___ invitations to all our customers.
B1|Работа и учёба|bring about|привести к изменениям|The new law brought ___ big changes.
B1|Работа и учёба|lay down|установить правила|The school laid ___ clear rules for visitors.
B1|Работа и учёба|bring down|снизить показатель|The new route brought ___ delivery costs.
B1|Работа и учёба|stand out|выделяться|Her bright design stood ___ from the rest.
B1|Работа и учёба|play out|развернуться о событиях|Let's see how the situation plays ___.
B1|Работа и учёба|move up|продвинуться выше|She moved ___ to a senior role.
B1|Работа и учёба|fill out|внести данные в форму|Fill ___ the form with your contact details.
B1|Работа и учёба|hand over|передать другому|I handed ___ the project to my colleague.
B1|Работа и учёба|pass on|передать информацию|Please pass ___ the message to your manager.
B1|Работа и учёба|take in|усвоить информацию|There was too much information to take ___.
B1|Работа и учёба|follow up|продолжить после первого контакта|I'll follow ___ with an email tomorrow.
B1|Работа и учёба|come through|поступить о сообщении|Your email came ___ this morning.
B1|Работа и учёба|come about|произойти|How did this change come ___?
B1|Работа и учёба|close down|закрыться навсегда|The shop closed ___ in April.
B1|Работа и учёба|put in|вложить усилия|Everyone put ___ a lot of work.
B1|Работа и учёба|set about|приступить к делу|We set ___ fixing the problem.
B1|Работа и учёба|break down|разбить на части|Let's break ___ the project into smaller tasks.
A2|Работа и учёба|go up|вырасти о цене|Food prices went ___ again.
A2|Работа и учёба|go down|снизиться о числе|The number of returns went ___ in May.
B1|Работа и учёба|come out|выйти в свет|Her new book comes ___ in March.
B1|Работа и учёба|take on|нанять|The company took ___ five new drivers.
B1|Работа и учёба|set up|создать компанию|We set ___ a small business together.
A2|Работа и учёба|go on|происходить|What's going ___ in the meeting room?
B1|Работа и учёба|go on|продолжать делать|He went ___ talking for another hour.
B1|Общение и жизнь|call out|громко позвать|She called ___ my name from the balcony.
A2|Общение и жизнь|hang up|закончить звонок|He said goodbye and hung ___.
A2|Общение и жизнь|hold on|подождать на линии|Hold ___ while I transfer your call.
A2|Общение и жизнь|hang on|погодить|Hang ___ a second while I get my coat.
B1|Общение и жизнь|cut off|прервать связь|We got cut ___ during the call.
B1|Общение и жизнь|get through|дозвониться|I finally got ___ to reception.
B1|Общение и жизнь|keep on|продолжать несмотря на помехи|It kept ___ raining all afternoon.
B1|Общение и жизнь|make out|разобрать с трудом|I couldn't make ___ his words in the noise.
B1|Общение и жизнь|shut up|замолчать (грубо)|He rudely told me to shut ___.
B1|Общение и жизнь|break out|вспыхнуть о споре|An argument broke ___ over the bill.
B1|Общение и жизнь|walk out|демонстративно уйти|He walked ___ of the meeting in protest.
B1|Общение и жизнь|hold back|сдерживать эмоции|I tried to hold ___ my tears.
B1|Общение и жизнь|settle down|остепениться|After years abroad, he settled ___ and started a family.
B1|Общение и жизнь|come around|изменить мнение|She finally came ___ to my idea.
B1|Общение и жизнь|give in|уступить|After a long argument, he gave ___.
B1|Общение и жизнь|hold out|продержаться|We can hold ___ for another day without electricity.
B1|Общение и жизнь|turn up|неожиданно появиться|He turned ___ at my party without an invitation.
B1|Общение и жизнь|take back|взять слова обратно|I take ___ what I said about your idea.
B1|Общение и жизнь|back up|подтвердить слова|Two witnesses backed ___ my story.
A2|Техника|log out|выйти из аккаунта|Please log ___ before you leave.
A2|Техника|sign up|записаться или зарегистрироваться|I signed ___ for an English course.
A2|Техника|sign in|войти в аккаунт|Sign ___ with your email address.
A2|Техника|sign out|завершить сеанс|I signed ___ of my account.
A2|Техника|plug in|подключить к розетке|Plug ___ the charger by the sofa.
A2|Техника|print out|распечатать|I printed ___ my boarding pass.
A2|Техника|scroll down|прокрутить вниз|Scroll ___ to the last question.
A2|Техника|scroll up|прокрутить вверх|Scroll ___ to the title.
A2|Техника|zoom in|приблизить изображение|Zoom ___ to see the street names.
A2|Техника|zoom out|отдалить изображение|Zoom ___ to see the whole country.
A2|Техника|type in|ввести с клавиатуры|Type ___ your postcode.
B1|Техника|pop up|всплыть на экране|An error message popped ___ on my screen.
B1|Техника|load up|загрузить программу|I'll load ___ the game.
B1|Техника|run into|столкнуться с трудностью|We ran ___ a problem with the update.
B1|Техника|freeze up|зависнуть|My laptop froze ___ during the demo.
B1|Техника|cut out|пропадать о звуке|Your voice keeps cutting ___.
B1|Техника|set up|настроить устройство|Can you set ___ my new phone?
A2|Техника|send back|отправить обратно|I sent ___ the broken keyboard.
B1|Техника|try out|испытать на практике|Let's try ___ the new search feature.
B1|Техника|start up|запуститься|My laptop takes ages to start ___.
B1|Друзья и семья|ask out|пригласить на свидание|Leo asked me ___ on a date.
A2|Друзья и семья|invite over|пригласить к себе|We invited our neighbours ___ for lunch.
A2|Друзья и семья|join in|присоединиться к занятию|Everyone joined ___ the game.
A2|Друзья и семья|get on with|быть в хороших отношениях|I get ___ my sister really well.
B1|Друзья и семья|look up to|равняться на кого-то|I look ___ my older brother.
B1|Друзья и семья|look down on|смотреть свысока|Never look ___ people for being different.
B1|Друзья и семья|take after|пойти в родственника|She takes ___ her dad in both looks and character.
B1|Друзья и семья|count on|рассчитывать на помощь|You can count ___ me to help.
B1|Друзья и семья|rely on|полагаться на кого-либо|We rely ___ our neighbours to feed the cat.
B1|Друзья и семья|stand up for|заступаться за кого-то|He stood ___ his friend at school.
B1|Друзья и семья|fall for|влюбиться|I fell ___ her on our first date.
B1|Друзья и семья|turn to|обратиться за советом|Who do you turn ___ for advice?
B1|Друзья и семья|tell off|отчитать|The teacher told us ___ for being late.
B1|Друзья и семья|look out for|приглядывать за кем-то|We always look ___ each other.
B1|Друзья и семья|split up|разойтись о паре|They split ___ last summer.
A2|Друзья и семья|get together|собраться вместе|We get ___ every Sunday.
B1|Друзья и семья|make up for|компенсировать|I cooked dinner to make ___ being late.
B1|Друзья и семья|talk over|обсудить перед решением|Let's talk it ___ before we decide.
B1|Друзья и семья|leave out|не включить|Don't leave anyone ___ of the team photo.
A2|Друзья и семья|let in|впустить|Can you let the cat ___?
A2|Здоровье и отдых|work out|заниматься спортом|I work ___ at the gym twice a week.
A2|Здоровье и отдых|warm up|размяться|We warmed ___ before the race.
B1|Здоровье и отдых|take up|начать новое хобби|I took ___ swimming last summer.
B1|Здоровье и отдых|go for|выбрать из предложенного|I'll go ___ the vegetable soup.
B1|Здоровье и отдых|come down with|заболеть|I think I'm coming ___ a cold.
B1|Здоровье и отдых|pass out|потерять сознание|He passed ___ in the heat.
B1|Здоровье и отдых|come round|прийти в сознание|She came ___ a minute after fainting.
B1|Здоровье и отдых|throw up|вырвать (о тошноте)|I felt sick and threw ___ on the boat.
B1|Здоровье и отдых|wear out|утомить|That long walk wore me ___.
B1|Здоровье и отдых|cut out|полностью исключить из рациона|I cut ___ sugar completely.
A2|Здоровье и отдых|sleep in|поспать подольше|I like to sleep ___ on Sundays.
B1|Здоровье и отдых|doze off|задремать|I dozed ___ on the sofa.
B1|Здоровье и отдых|look through|просмотреть|I looked ___ a magazine at the dentist's.
A2|Здоровье и отдых|get up|подняться с земли|He fell but got ___ straight away.
B1|Здоровье и отдых|take off|быстро стать популярным|Our podcast took ___ after that interview.
B1|Здоровье и отдых|go off|испортиться о еде|This milk smells bad. It's gone ___.
B1|Здоровье и отдых|take out|пригласить куда-то за свой счёт|She took me ___ for dinner on my birthday.
A2|Здоровье и отдых|eat up|доесть всё|Eat ___ your soup before it gets cold.
B1|Здоровье и отдых|chill out|расслабиться|Let's chill ___ at home tonight.
B1|Здоровье и отдых|bounce back|быстро восстановиться|She bounced ___ after a difficult week.
`.trim();
