const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = __dirname;
const index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const scripts = [...index.matchAll(/<script src="([^"]+)"/g)].map(match => match[1]);
const original = { diagnosed: true, totalAnswered: 43, totalCorrect: 29, sessions: 3, streak: 2, lastStudyDate: '2026-08-29', tenseStats: { 'present-simple': {total: 10, correct: 8, level: 2, dueAt: 12345} }, grammarStats: {gerundInfinitive:{total:12,correct:7}, auxiliaries:{total:21,correct:14}} };
const store = new Map([['tense-day-progress-v1', JSON.stringify(original)]]);
function boot() {
  const nodes = new Map();
  const document = { addEventListener() {}, querySelector(selector) { if (!nodes.has(selector)) nodes.set(selector, {innerHTML:'', value:'', addEventListener(){}, classList:{add(){},remove(){}}}); return nodes.get(selector); } };
  const context = vm.createContext({ document, localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v),removeItem:k=>store.delete(k)}, window:{scrollTo(){},addEventListener(){}}, navigator:{}, location:{protocol:'https:'}, Date, Math, console, setTimeout(){}, confirm(){return false;} });
  for (const script of scripts) {
    const file = script.split('?')[0];
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
  }
  return {context, nodes, run: code=>vm.runInContext(code,context)};
}
const app=boot();
const json=code=>JSON.parse(app.run(`JSON.stringify(${code})`));
assert.equal(app.run('REPORTED_ITEMS.length'),192);
assert.equal(app.run('new Set(REPORTED_ITEMS.map(x=>x.id)).size'),192);
for (const group of ['tense','modal','reference','structure']) assert.equal(app.run(`REPORTED_ITEMS.filter(x=>x.group==='${group}').length`),48);
assert.equal(app.run('REPORTED_ITEMS.every(x=>x.answers.length===4 && new Set(x.answers).size===4 && x.changes.length>=2 && x.context && x.instruction)'),true);
for (const mode of [false,true]) for(let i=0;i<192;i++) {
  const q=json(`reportedQuestionFor(REPORTED_ITEMS[${i}],${mode})`);
  const item=json(`REPORTED_ITEMS[${i}]`);
  assert.equal(q.answers.length,4); assert.equal(new Set(q.answers).size,4);
  assert.equal(q.answers[q.correct],mode?item.rule:item.answers[0]);
  assert.ok(q.context && q.explanation && q.example);
}
assert.equal(app.run('state.totalAnswered'),43);
assert.deepEqual(json('state.grammarStats.auxiliaries'),original.grammarStats.auxiliaries);
assert.deepEqual(json('state.tenseStats["present-simple"]'),original.tenseStats['present-simple']);
assert.deepEqual(json('state.grammarStats.reportedSpeech'),{total:0,correct:0});
assert.deepEqual(json('state.grammarStats.quantity'),{total:0,correct:0});
assert.deepEqual(json('state.grammarStats.placePrepositions'),{total:0,correct:0});
assert.ok(app.nodes.get('#dashboard').innerHTML.includes('Сегодня'));
assert.ok(app.nodes.get('#main-nav').innerHTML.includes('aria-current="page">Сегодня'));
app.run('renderDashboard("topics")');
for (const label of ['Косвенная речь', 'Предлоги места', 'Количество', 'Связки глаголов', 'Фразовые глаголы']) {
  assert.ok(app.nodes.get('#dashboard').innerHTML.includes(label), label);
}
app.run('renderDashboard("progress")');
assert.ok(app.nodes.get('#dashboard').innerHTML.includes('Карта времён'));
assert.ok(app.nodes.get('#dashboard').innerHTML.includes('14 из 21'));
app.run('renderReportedGuide()');
for (const text of ['Present Continuous','Past Perfect Continuous','said to me','must','here','told','Начать 12 заданий']) assert.ok(app.nodes.get('#guide').innerHTML.includes(text),text);
for(let n=0;n<200;n++) {
  app.run('startReportedSession()');
  const qs=json('session.questions');
  assert.equal(qs.length,12);assert.equal(new Set(qs.map(x=>x.id)).size,12);
  assert.equal(qs.filter(x=>x.type==='reported').length,8);
  assert.equal(qs.filter(x=>x.type==='reported-rule').length,4);
  for(const group of ['tense','modal','reference','structure']) assert.equal(qs.filter(x=>x.id.startsWith(group+'-')).length,3);
  for(const question of qs.filter(x=>x.type==='reported-rule')) assert.equal(new Set(question.answers).size,4);
}
// Full correct session, double-answer guard, save/reload and old modes.
for(let i=0;i<12;i++) {app.run('answerQuestion(session.questions[session.index].correct)');app.run('answerQuestion(0)');app.run('nextQuestion()');}
assert.deepEqual(json('state.grammarStats.reportedSpeech'),{total:12,correct:12});
assert.equal(app.run('state.totalAnswered'),55);
assert.equal(app.run('state.sessions'),4);
assert.ok(app.nodes.get('#quiz').innerHTML.includes('12 / 12'));
const reloaded=boot();assert.equal(reloaded.run('state.grammarStats.reportedSpeech.total'),12);
assert.equal(reloaded.run('state.grammarStats.auxiliaries.total'),21);
for (const [fn,count] of [['startIdentifySession',10],['startGerundSession',16],['startAuxiliarySession',16],['startArticleSession',12],['startQuantitySession',12],['startPlacePrepositionSession',12],['startPhraseSession',14]]) { app.run(`${fn}()`);assert.equal(app.run('session.questions.length'),count);app.run('answerQuestion(session.questions[0].correct)'); }
assert.equal(app.run('rsEscape(`<img src=x onerror=x>`).includes("<img")'),false);
assert.deepEqual(scripts, ['reported-speech.js', 'quantity.js', 'prepositions.js', 'narrative-tenses.js', 'verb-links.js', 'verb-bank.js', 'courses.js', 'phrasal-verbs.js', 'writing.js', 'progress.js', 'study.js', 'dashboard.js', 'extra-practice.js', 'app.js'].map(file => file + '?v=27'));
const sw = fs.readFileSync(path.join(root,'sw.js'),'utf8');
assert.ok(scripts.every(script => sw.includes('./' + script)));

const stories = json('NARRATIVE_STORIES');
const tenses = json('NARRATIVE_TENSES');
assert.equal(stories.length, 24);
for (const [storyIndex, story] of stories.entries()) {
  assert.equal(story.targets.length, 3);
  for (const [tenseIndex, [phrase, explanation]] of story.targets.entries()) {
    assert.equal(story.text.split(phrase).length, 2);
    for (const identifyRole of [false, true]) {
      const question = json(`narrativeQuestionFor(NARRATIVE_STORIES[${storyIndex}], ${tenseIndex}, ${identifyRole})`);
      assert.ok(question.text.includes('<mark>' + phrase + '</mark>'));
      assert.ok(question.explanation.includes(explanation));
      assert.equal(question.answers[question.correct], tenses[tenseIndex][identifyRole ? 'role' : 'name']);
    }
  }
}
app.run('renderNarrativeGuide()');
assert.ok(app.nodes.get('#guide').innerHTML.includes('Порядок событий'));
app.run('startNarrativeSession()');
const narrativeQuestions = json('session.questions');
assert.equal(narrativeQuestions.length, 12);
assert.equal(new Set(narrativeQuestions.map(question => question.text.replace(/<\/?mark>/g, ''))).size, 12);
for (const tense of tenses) {
  for (const label of [tense.name, tense.role]) {
    assert.equal(narrativeQuestions.filter(question => question.answers[question.correct] === label).length, 2);
  }
}
for (let i = 0; i < 12; i++) app.run('answerQuestion(session.questions[session.index].correct); nextQuestion()');
assert.ok(app.nodes.get('#quiz').innerHTML.includes('12 / 12'));
assert.deepEqual(JSON.parse(boot().run('JSON.stringify(state.grammarStats.narrativeTenses)')), { total: 12, correct: 12 });
app.run('renderVerbLinks(); startVerbLinks()');
assert.ok(app.nodes.get('#guide').innerHTML.includes('look forward to reading'));
assert.equal(app.run('session.questions.length'), 12);
assert.equal(app.run('VERB_LINK_GROUPS.flat().length'), 48);
assert.ok(app.nodes.get('#quiz').innerHTML.includes('Выбери форму второго глагола'));
for (let i = 0; i < 12; i++) app.run('answerQuestion(session.questions[session.index].correct); nextQuestion()');

assert.equal(app.run('PHRASAL_ENTRIES.length'), 300);
assert.deepEqual(json('filterPhrasalEntries("  TAKE   OFF ", "").map(item => item.meaning)'), ['снять одежду', 'взлететь', 'быстро стать популярным']);
assert.equal(app.run('filterPhrasalEntries("взлететь", "Поездки").length'), 1);
assert.equal(app.run('filterPhrasalEntries("взлететь", "Быт").length'), 0);
assert.equal(app.run('new Set(PHRASAL_ENTRIES.map(item => item.verb + "|" + item.meaning)).size'), 300);
app.run('pvFilters.search="take off"; renderPhrasalGuide(); startPhrasalSession(filteredVerbs())');
assert.ok(app.nodes.get('#phrasal-matches').innerHTML.includes('взлететь'));
assert.equal(app.run('session.questions.length'), 3);
assert.ok(app.run('session.questions.every(question => new Set(question.answers).size === 4 && question.answers.includes("взлететь") && question.answers.includes("снять одежду"))'));
for (let i = 0; i < 3; i++) app.run('answerQuestion(session.questions[session.index].correct); nextQuestion()');
assert.deepEqual(JSON.parse(boot().run('JSON.stringify(state.grammarStats.phrasalVerbs)')), { total: 3, correct: 3 });
assert.deepEqual(JSON.parse(boot().run('JSON.stringify(state.grammarStats.verbLinks)')), { total: 12, correct: 12 });
console.log('PASS: navigation, 48 verb patterns, 300 phrasal meanings, old progress, previous modes and v27 cache.');

assert.equal(app.run("VERB_COUNT"), 270);
assert.equal(app.run("new Set(STUDY_CARDS.map(c=>c.id)).size"),492);
assert.ok(app.run(`COURSES.length === 12 && COURSES.every(c => c.cards.length === 16 &&
  c.cards.every(item => item.explanation && new Set(courseQuestion(item).answers).size === 3))`));
for (const mode of ["meaning", "choice", "type"]) {
  assert.ok(app.run(`PHRASAL_ENTRIES.every(entry => {
    const q = verbQuestion(entry,"${mode}");
    return entry.gap.split("___").length === 2 && entry.example.includes(entry.particle) &&
      new Set(q.answers).size === ("${mode}" === "type" ? 1 : 4) &&
      q.answers[q.correct] === ("${mode}" === "meaning" ? entry.meaning : entry.particle);
  })`));
}
for(const level of ["A2","B1"]) {
  app.run(`state.studyLevel="${level}";startLevelMix()`);
  assert.equal(app.run("session.questions.length"),10);
  assert.equal(app.run("session.questions.filter(q => q.type==='identify').length"),2);
  assert.equal(app.run("session.questions.filter(q => q.presentation?.label.startsWith(state.studyLevel)).length"),8);
  for(let i=0;i<10;i++) app.run("answerQuestion(session.questions[session.index].correct);nextQuestion()");
}
app.run("startPhrasalSession(filterPhrasalEntries('взлететь',''),'type');answerQuestion(-1);nextQuestion()");
assert.equal(app.run("reviewCards().length"),1);
assert.equal(boot().run("reviewCards().length"),1);
app.run("retryMistakes()");
assert.equal(app.run("session.questions.length"),1);
app.run("document.querySelector('#particle').value='  OFF '");
app.run("checkParticle({preventDefault(){}});nextQuestion()");
assert.equal(app.run("session.correct"),1);
assert.equal(boot().run("reviewCards().length"),0);
assert.equal(app.run("state.day.count"),boot().run("state.day.count"));
console.log("PASS: 900 verb variants, 192 level questions, mixed sessions, review, typed input and retry.");

// Check every writing prompt against the original answer key.
const practice = boot();
const exercise = code => practice.run(code);
assert.equal(exercise("PROMPTS.size"),192);
for (const mode of ["gap","fix","order","test"]) {
  const questions = JSON.parse(exercise(`JSON.stringify(variedQuestions(COURSES.flatMap(c => c.cards), "${mode}"))`));
  for (const q of questions) {
    if (mode === "test") { assert.equal(q.answers.length,3); continue; }
    assert.ok(q.answers[0] && q.example && q.explanation);
    if (mode === "order") {
      assert.equal(q.parts.join(" "), q.example);
      assert.ok(q.parts.length >= 2);
    } else {
      const completed = q.text.split("<br>").pop().replace(/___|<mark>.*<\/mark>/,q.answers[0]);
      assert.equal(completed,q.example);
      if (mode === "fix") assert.ok(!q.text.includes("<mark>"+q.answers[0]+"</mark>"));
    }
  }
}
assert.ok(exercise(`TENSES.every(t => t.questions.length === 12 && t.questions.every((q,i) => {
  const written = tenseWriteQuestion(t,i);
  return written.example && !/undefined|___/.test(written.example) && !written.presentation.task.includes("undefined");
}))`));
exercise(`state=defaultState();state.practiceFormat="order";startCourse("time");
  orderAction("pick",1);orderAction("pick",1);orderAction("unpick",1)`);
assert.equal(exercise("session.chosen.length"),0);
exercise(`session.questions[0].parts.forEach((v,i)=>orderAction("pick",i));orderAction("check-order");nextQuestion()`);
assert.equal(exercise("session.correct"),1);
exercise(`session.questions[1].parts.forEach((v,i,a)=>orderAction("pick",a.length-1-i));orderAction("check-order")`);
assert.equal(exercise("session.mistakes.length"),1);
assert.ok(exercise("session.typedError.length>0"));
exercise(`state.practiceFormat="gap";startCourse("dailyLife");checkText("<b>test</b>")`);
assert.ok(practice.nodes.get("#quiz").innerHTML.includes("&lt;b&gt;test&lt;/b&gt;"));
assert.equal(exercise('normalizeAnswer("  DON’T have. ")'),"do not have");
exercise(`state=defaultState();startCourse("questions");
  for(let n=0;n<20;n++){
    if(session.completed)startCourse("questions");
    answerQuestion(n<5 || n>=10 && n<18 ? session.questions[session.index].correct : -1);
    nextQuestion();
  }`);
assert.equal(exercise('topicRating("questions",state.grammarStats.questions).delta'),30);
assert.equal(boot().run('topicRating("questions",state.grammarStats.questions).status'),"Уверенно");
exercise(`startCourse("time");for(let i=0;i<8;i++){answerQuestion(-1);nextQuestion()}
  retryMistakes();answerQuestion(0);renderDashboard("progress")`);
assert.equal(exercise("state.recent.time.length"),8);
assert.equal(exercise("weakestTopics(progressTopics())[0].key"),"time");
assert.ok(practice.nodes.get("#dashboard").innerHTML.includes("Что подтянуть"));
console.log("PASS: 192 x 4 exercise modes, 144 tense prompts, ordering, normalization, trends, retry isolation and recommendations.");

// One count per distinct context, independent of exercise format.
const contexts = JSON.parse(exercise(`JSON.stringify([ 
  ...COURSES.flatMap(c=>c.cards.map(x=>courseQuestion(x).example)), 
  ...PHRASE_ITEMS.map(phraseComplete), 
  ...PHRASAL_ENTRIES.flatMap(e=>[e.example,e.secondGap.replace("___",e.particle)]), 
  ...TENSES.flatMap(t=>t.questions.map((_,i)=>tenseWriteQuestion(t,i).example).concat(IDENTIFY_ITEMS[t.key].map(x=>x[0]))), 
  ...ARTICLE_ITEMS.map(articleComplete), 
  ...[ 
  ...AUXILIARY_ITEMS, 
  ...MODAL_ITEMS, 
  ...ABILITY_ITEMS, 
  ...ABILITY_NUANCE_ITEMS, 
  ...ABILITY_FORM_ITEMS, 
  ...MANAGED_TO_ITEMS].map(e=>(e.text||e.prompt).includes("___")?(e.text||e.prompt).replace("___",e.correct):e.correct), 
  ...GERUND_INFINITIVE_ITEMS.map(e=>e.example), 
  ...ADJECTIVE_ENDING_ITEMS.map(e=>e.text.replace("___",e.correct)), 
  ...[ 
  ...QUANTITY_ITEMS, 
  ...PLACE_PREPOSITION_ITEMS].map(e=>e.text.replace("___",e.answer)), 
  ...VERB_LINK_GROUPS.flat().map(e=>e[0].replace("___",e[1])), 
  ...REPORTED_ITEMS.map(r=>r.direct), 
  ...NARRATIVE_STORIES.map(s=>s.text)])`));
assert.equal(contexts.length,2376);
assert.equal(new Set(contexts.map(text=>text.trim().toLowerCase())).size,contexts.length);
assert.ok(contexts.every(s=>!s.includes("undefined") && !s.includes("___") && !s.includes("~")));
assert.ok(exercise(`PHRASAL_ENTRIES.every(entry=>{
  delete state.cards[entry.id];
  const a=verbQuestion(entry,"type");
  trackCard(a, true);
  const b=verbQuestion(entry,"type");
  trackCard(b, false);
  return a.id===b.id && a.text!==b.text && a.text===verbQuestion(entry,"type").text &&
    a.answers[0]===entry.particle && b.answers[0]===entry.particle;
})`));
assert.ok(exercise(`PHRASE_ITEMS.every(item=>{
  const q = phraseQuestionFor(item);
  return new Set(q.answers).size===4 && q.answers[q.correct]===item.form && !q.explanation.includes("undefined");
})`));
assert.ok(exercise(`[...AUXILIARY_ITEMS,...MODAL_ITEMS,...ABILITY_ITEMS,...ABILITY_FORM_ITEMS,
  ...ABILITY_NUANCE_ITEMS,...MANAGED_TO_ITEMS,...ADJECTIVE_ENDING_ITEMS].every(item=>
    new Set(item.answers).size===4 && item.answers.includes(item.correct))`));
assert.ok(exercise(`TENSES.every(t=>{
  startFocusSession(t.key);
  if(session.questions.length!==6 || IDENTIFY_ITEMS[t.key].length!==9) return false;
  startIdentifyForTense(t.key);
  return session.questions.length===3;
})`));
console.log("PASS: 2376 distinct contexts, verb rotation, phrase answers, short sessions.");
