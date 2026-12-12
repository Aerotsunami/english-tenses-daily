const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = __dirname;

function boot() {
  const nodes = new Map();
  const store = new Map();
  const document = { addEventListener() {}, querySelector(selector) { if (!nodes.has(selector)) nodes.set(selector, { innerHTML: '', classList: { add() {}, remove() {} } }); return nodes.get(selector); } };
  const context = vm.createContext({ document, localStorage: { getItem: key => store.get(key) || null, setItem: (key, value) => store.set(key, value), removeItem: key => store.delete(key) }, window: { scrollTo() {}, addEventListener() {} }, navigator: {}, location: { protocol: 'https:' }, Date, Math, console, setTimeout() {}, confirm() { return false; } });
  const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const [, file] of html.matchAll(/<script src="([^"?]+)/g)) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), context, { filename: file });
  return { nodes, run: code => vm.runInContext(code, context) };
}

const app = boot();
const json = code => JSON.parse(app.run(`JSON.stringify(${code})`));
const groups = ['inside', 'area', 'point', 'activity', 'nearby', 'beside'];
assert.equal(app.run('PLACE_PREPOSITION_ITEMS.length'), 120);
assert.equal(app.run('new Set(PLACE_PREPOSITION_ITEMS.map(item => item.id)).size'), 120);
for (const group of groups) assert.equal(app.run(`PLACE_PREPOSITION_ITEMS.filter(item => item.group === '${group}').length`), 20);
assert.equal(app.run('PLACE_PREPOSITION_ITEMS.every(item => ["in", "at", NEAR_OR_CLOSE, "next to"].includes(item.answer) && item.text.includes("___") && item.explanation)'), true);
for (let index = 0; index < 120; index += 1) {
  const question = json(`placeQuestionFor(PLACE_PREPOSITION_ITEMS[${index}])`);
  const item = json(`PLACE_PREPOSITION_ITEMS[${index}]`);
  assert.equal(question.answers.length, 2);
  assert.equal(question.answers[question.correct], item.answer);
  if (item.group === 'nearby') {
    assert.equal(question.example, [item.text.replace('___', 'near'), item.text.replace('___', 'close to')].join('<br>'));
    assert.ok(question.answers.includes('next to'));
  } else {
    assert.equal(question.example, item.text.replace('___', item.answer));
  }
}
for (let run = 0; run < 200; run += 1) {
  app.run('startPlacePrepositionSession()');
  const questions = json('session.questions');
  assert.equal(questions.length, 12);
  assert.equal(new Set(questions.map(question => question.text)).size, 12);
  for (const group of groups) {
    const sourceTexts = new Set(json(`PLACE_PREPOSITION_ITEMS.filter(item => item.group === '${group}').map(item => item.text)`));
    assert.equal(questions.filter(question => sourceTexts.has(question.text)).length, 2);
  }
}
app.run('renderPlacePrepositionGuide()');
for (const phrase of ['in the room', 'at the entrance', 'at the restaurant', 'in the restaurant', 'at his desk', 'in his desk', 'at home', 'near Shanghai', 'close to Dublin', 'next to the office']) assert.ok(app.nodes.get('#guide').innerHTML.includes(phrase), phrase);
app.run('startPlacePrepositionSession()');
for (let index = 0; index < 12; index += 1) { app.run('answerQuestion(session.questions[session.index].correct)'); app.run('nextQuestion()'); }
assert.deepEqual(json('state.grammarStats.placePrepositions'), { total: 12, correct: 12 });
console.log('PASS: 120 preposition examples, 200 balanced sessions, guide, mappings and progress.');
