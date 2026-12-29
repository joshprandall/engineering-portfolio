'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {test} = require('node:test');
const sandbox = {window:{}};
const root = path.resolve(__dirname,'..');
const read = name => fs.readFileSync(path.join(root,name),'utf8');
const run = name => vm.runInNewContext(read(name+'.js'),sandbox,{filename:name});
run('knowledge-data');
run('knowledge-upgrades');
const {lessons} = sandbox.window.JR_KNOWLEDGE;
const before = lessons.map(l => [l.id,l.verification,l.flagship]);
const snapshots = JSON.stringify(before);
run('learning-guides');
run('learning-cases');
run('learning-lab-index');
run('learning-practice');
const {LearnPractice:P, LearnCases:cases, LearnLiveGuides:preserved, LearnVideos:videos} = sandbox.window;
const packs = new Map();
const index = JSON.parse(read('deep-learning/index.json'));
function guide(l) {
  const file = index[l.domain+'|'+l.category];
  if (!packs.has(file)) packs.set(file, JSON.parse(read('deep-learning/'+file)));
  return P.guide(l,{...packs.get(file)[l.id],...preserved[l.id]});
}
test('all lessons keep identity, reference lineage, flagship experiments and valid feedback',()=>{
  assert.equal(lessons.length,8000);
  assert.equal(lessons.filter(l=>l.verification.parentLessonId).length,6600);
  assert.equal(JSON.stringify(lessons.map(l=>[l.id,l.verification,l.flagship])),snapshots);
  const answers = new Set();
  for(const l of lessons) {
    const q=l.quiz;
    assert.ok(q?.options[q.answer] && (q.explanation||q.explain),l.id);
    assert.equal(new Set(q.options).size,q.options.length,l.id);
    assert.ok(!q.options.some(s=>/A stronger statement that is not established|the exact opposite in every case|defines the opposite behavior/.test(s)),l.id);
    if(q.kind==='source-match') {
      const p=P.parent(l);
      assert.ok(!p.verification.parentLessonId);
      assert.equal(q.options[q.answer],p.verifiedClaims[0]);
      assert.equal(q.optionExplanations.length,q.options.length);
      assert.ok(q.options.every((o,i)=>q.optionExplanations[i].endsWith(o)));
      answers.add(q.answer);
    }
    const g=guide(l);
    assert.ok(g.labPlan.length>=4 && g.memoryLadder.length>=4 && g.essentialQuestion,l.id);
    if(P.focused(l))assert.equal(g.video.youtubeId,videos[P.parent(l).id].youtubeId);
  }
  assert.equal(answers.size,4);
});
test('worked lessons have sources, teaching, lab variations, and two explained checks',()=>{
  const matched=lessons.filter(l=>P.study(l));
  let prior=0;
  assert.equal(matched.length,Object.keys(cases).length);
  assert.equal(new Set(matched.map(l=>l.domain)).size,7);
  assert.equal(Object.keys(videos).length,matched.length);
  assert.equal(Object.keys(preserved).length,7);
  for(const l of matched){
    const c=P.study(l),g=guide(l);
    assert.ok(g.reasoningSteps.length>=3 && !g.reasoningSteps[0].startsWith('State the question in your own words'),l.id);
    if(g.priorLab){
      prior++;
      assert.ok(g.priorLab.question && g.priorLab.steps.length>=4,l.id);
      assert.notDeepEqual(g.priorLab.steps,c.labPlan,l.id);
    }
    assert.ok(!l.verification.parentLessonId&&!l.flagship,l.id);
    assert.equal(g.essentialQuestion,c.question);
    assert.ok(c.prerequisite&&c.objectives.length>=2&&l.explanation.split('\n\n').length>=3,l.id);
    assert.ok(c.sources.length&&c.sources.every(([title,url])=>title && new URL(url).protocol==='https:'),l.id);
    assert.equal(c.checks.length,2,l.id);
    for(const q of c.checks) {
      assert.ok(q.explanation&&q.options[q.answer]&&q.options.length>=3,l.id);
      assert.equal(q.options.length,q.optionExplanations.length,l.id);
      assert.ok(q.optionExplanations.every(Boolean),l.id);
    }
    assert.match(g.video.youtubeId,/^[\w-]{11}$/);
    assert.ok(g.video.title&&g.video.channel,l.id);
  }
  assert.equal(prior,31);
});

test('every practice activity opens a real source example and a task for its format',()=>{
  const formats = new Set();
  for(const l of lessons) {
    const a=P.activity(l);
    if(!l.verification.parentLessonId){assert.equal(a,null);continue;}
    assert.equal(a.concept.id,l.verification.parentLessonId);
    assert.ok(a.concept.example && a.concept.explanation && a.prompt,l.id);
    formats.add(a.format);
  }
  assert.equal(formats.size,44);
});

test('guided labs stay in the same concept family and the index is current',()=>{
  assert.equal(read('learning-lab-index.js'),require('../tools/index-guided-labs.cjs')());
  assert.equal(lessons.filter(l=>P.hasLab(l)).length,sandbox.window.LearnLabIds.length);
  for(const l of lessons) {
    const linked=P.labFor(l);
    if(!linked) continue;
    assert.notEqual(linked.id,l.id);
    assert.equal(P.parent(linked).id,P.parent(l).id);
    assert.ok(P.hasLab(linked));
  }
});
