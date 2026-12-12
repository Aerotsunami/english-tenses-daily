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
assert.equal(app.run('REPORTED_ITEMS.length'),96);
assert.equal(app.run('new Set(REPORTED_ITEMS.map(x=>x.id)).size'),96);
for (const group of ['tense','modal','reference','structure']) assert.equal(app.run(`REPORTED_ITEMS.filter(x=>x.group==='${group}').length`),24);
assert.equal(app.run('REPORTED_ITEMS.every(x=>x.answers.length===4 && new Set(x.answers).size===4 && x.changes.length>=2 && x.context && x.instruction)'),true);
for (const mode of [false,true]) for(let i=0;i<96;i++) {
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
assert.deepEqual(scripts, ['reported-speech.js', 'quantity.js', 'prepositions.js', 'narrative-tenses.js', 'verb-links.js', 'verb-bank.js', 'courses.js', 'phrasal-verbs.js', 'study.js', 'dashboard.js', 'app.js'].map(file => file + '?v=25'));
const sw = fs.readFileSync(path.join(root,'sw.js'),'utf8');
assert.ok(scripts.every(script => sw.includes('./' + script)));

const stories = json('NARRATIVE_STORIES');
const tenses = json('NARRATIVE_TENSES');
assert.equal(stories.length, 12);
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
assert.equal(app.run('VERB_LINK_GROUPS.flat().length'), 24);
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
console.log('PASS: navigation, 24 verb patterns, 300 phrasal meanings, old progress, previous modes and v25 cache.');

assert.equal(app.run("VERB_COUNT"), 270);
assert.equal(app.run("new Set(STUDY_CARDS.map(c=>c.id)).size"),396);
assert.ok(app.run(`COURSES.length === 12 && COURSES.every(c => c.cards.length === 8 &&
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
console.log("PASS: 900 verb variants, 96 level questions, mixed sessions, review, typed input and retry.");
