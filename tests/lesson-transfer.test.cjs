'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const sandbox = {window:{}};
const read = name => fs.readFileSync(path.resolve(__dirname,'..',name),'utf8');
for (const script of ['knowledge-data','knowledge-upgrades','learning-guides',
  'learning-cases','learning-lab-index','learning-practice']) {
  vm.runInNewContext(read(script+'.js'),sandbox,{filename:script});
}
const {JR_KNOWLEDGE:{lessons}, LearnLiveGuides, LearnPractice:P}=sandbox.window;
const files=JSON.parse(read('deep-learning/index.json'));
const packs=new Map();
function base(record) {
  const file=files[record.domain+'|'+record.category];
  if (!packs.has(file)) packs.set(file,JSON.parse(read('deep-learning/'+file)));
  return {...packs.get(file)[record.id],...LearnLiveGuides[record.id]};
}
function guide(record){return P.guide(record,base(record));}
const sources=lessons.filter(l=>l===P.parent(l)&&P.application(l));
const activities=lessons.filter(l=>l!==P.parent(l));

test('Every application source has a second case with a cue and an answer independent of the graded question',()=>{
  const original=new Set(),reused=new Set(),answers=new Set();
  for(const l of sources) {
    const app=P.application(l), trial=P.secondExample(app,guide);
    assert.equal(app.lessonId,l.id);
    for(const field of ['question','hint','answer']) assert.ok(trial[field]?.trim(),l.id);
    assert.notEqual(trial.question,trial.answer,l.id);
    assert.notEqual(trial.question,app.problem,l.id);
    assert.notEqual(trial.question,app.check.q,l.id);
    assert.ok(l.objectives.length>=2,l.id);
    assert.equal(l.quiz,app.check);
    if (app.variation) {
      original.add(trial.question);
      assert.equal(P.secondExample(app),trial,l.id);
      if(!P.hasLab(l)) {
        assert.ok(guide(l).labPlan.includes(trial.question),l.id);
        assert.ok(guide(l).memoryLadder.includes(trial.question),l.id);
      }
    } else {
      reused.add(trial.question);
      assert.ok(P.hasLab(l),l.id);
      assert.equal(P.secondExample(app),null,l.id);
      assert.equal(trial.question,guide(l).essentialQuestion,l.id);
    }
    answers.add(trial.answer);
  }
  assert.equal(sources.length,1200);
  assert.equal(sources.filter(l=>P.application(l).variation).length,810);
  assert.equal(original.size,242);
  assert.equal(reused.size,390);
  assert.equal(answers.size,632);
});
test('Activity prompts, cases and self-checks cover all 44 formats and preserve specialized lab methods',()=>{
  const formats=new Set(),criteria=new Set(),questions=new Set(),assignments=new Set();
  for(const l of activities) {
    const a=P.activity(l), g=guide(l);
    const {question,hint,instruction,answer}=a.task;
    for(const line of [question,hint,instruction,answer,a.criterion,...g.memoryLadder,...g.reasoningSteps,...g.labPlan]){
      assert.ok(typeof line==='string'&&line.trim(),l.id);
      assert.doesNotMatch(line,/\[object Object\]|^undefined$|^null$/);
    }
    assert.ok(l.objectives.includes(instruction)&&l.objectives.includes(a.criterion),l.id);
    assert.ok(l.example.includes(question)&&l.explanation.includes(answer),l.id);
    assert.ok(g.memoryLadder.includes(instruction),l.id);
    if(P.hasLab(l)) {
      assert.deepEqual(g.labPlan,base(l).labPlan,l.id);
      assert.deepEqual(g.reasoningSteps,base(l).reasoningSteps,l.id);
    } else {
      assert.equal(g.essentialQuestion,question,l.id);
      assert.ok(g.labPlan.includes(hint),l.id);
      assert.ok(g.reasoningSteps.includes(answer),l.id);
    }
    questions.add(question);
    assignments.add(JSON.stringify([a.concept.id,question,instruction]));
    formats.add(a.format);
    criteria.add(a.criterion);
  }
  assert.equal(activities.length,6600);
  assert.equal(assignments.size,activities.length);
  assert.equal(formats.size,44);
  assert.equal(criteria.size,44);
  assert.ok(questions.size>1900);
});
test('Sampled transfer solutions match independent numerical checks',()=>{
  const cases=[...new Set(sources.map(l=>P.application(l).variation).filter(Boolean))];
  function check(prefix,expected) {
    const hits=cases.filter(v=>v.question.startsWith(prefix));
    assert.equal(hits.length,1,prefix);
    assert.ok(hits[0].answer.includes(expected),prefix+' => '+expected);
  }
  check('A classic snapshot',String(40*64/1024)+' MiB');
  check('A link transfers',String((8+2)/(.2+.2))+' GB/s');
  check('A router has a default','default route');
  check('A workload moves',String(30*(150-90))+' ns');
  check('A processor can host','resident warps');
  check('A cube’s side',String(3*4**2*.5)+' cm³/s');
  check('A boat moves',String(Math.hypot(4,3))+' m/s');
});
