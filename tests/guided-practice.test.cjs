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
const priorChecks = new Map(lessons.map(l=>[l.id,{
  quiz:JSON.stringify(l.quiz),
  assessment:(l.assessment||[]).map(q=>JSON.stringify(q))
}]));
run('learning-guides');
run('learning-cases');
run('learning-lab-index');
run('learning-practice');
const {LearnPractice:P, LearnCases:cases, LearnLiveGuides:preserved, LearnVideos:videos,
  LearnApplications:applications} = sandbox.window;
const backgroundVideos = new Set([
  'BWZ-MHIhqjM','26QPDBe-NB8','GmNkYayuaA4','8hly31xKli0','8ZtInClXe1Q',
  'eopc_ijIfLg','kpCJyQ2usJ4','F3N5EkMX_ks','N2PpRnFqnqY','aSrqRSk43lY','Tk9LOL9--Y4'
]);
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
    const bank=[q,...(l.assessment||[])];
    for(const original of priorChecks.get(l.id).assessment){
      assert.ok(bank.some(check=>JSON.stringify(check)===original),l.id);
    }
    // Recall questions may now follow a scored application.
    for(const check of bank.filter(item=>item.kind==='source-match')) {
      const p=P.parent(l);
      assert.ok(!p.verification.parentLessonId);
      assert.equal(check.options[check.answer],p.verifiedClaims[0]);
      assert.equal(new Set(check.options).size,check.options.length,l.id);
      assert.equal(check.optionExplanations.length,check.options.length);
      assert.ok(check.options.every((o,i)=>check.optionExplanations[i].endsWith(o)));
      answers.add(check.answer);
    }
    const g=guide(l);
    assert.ok(g.labPlan.length>=4 && g.memoryLadder.length>=4 && g.essentialQuestion,l.id);
  }
  assert.equal(answers.size,4);
});
test('worked lessons have sources, teaching, lab variations, and two explained checks',()=>{
  const matched=lessons.filter(l=>P.study(l));
  let prior=0;
  assert.equal(matched.length,192);
  assert.equal(lessons.filter(l=>l.flagship).length,8);
  assert.equal(lessons.filter(l=>P.guided(l)).length,200);
  assert.equal(matched.length,Object.keys(cases).length);
  assert.equal(new Set(matched.map(l=>l.domain)).size,7);
  assert.equal(Object.keys(videos).length,lessons.filter(l=>P.guided(l)).length);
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
    assert.deepEqual(l.quiz,c.checks[0],l.id);
    assert.ok(l.assessment.includes(c.checks[1]),l.id);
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

test('419 application groups map each additional source once and supply distinct transfer checks',()=>{
  assert.equal(applications.length,419);
  const sources=new Map(lessons.filter(l=>!l.verification.parentLessonId).map(l=>[l.id,l]));
  const connections=new Set(),focusLines=new Set(),questions=new Set();
  for(const field of ['problem','solution','pitfall']){
    assert.equal(new Set(applications.map(a=>a[field].trim())).size,applications.length,field);
  }
  for(const group of applications){
    const {problem,solution,pitfall,connections:links,check}=group;
    const label=group.video.youtubeId;
    assert.ok(problem.trim() && solution.trim() && pitfall.trim(),label);
    assert.ok(Object.keys(links).length,label);
    for(const [id,focus] of Object.entries(links)){
      const source=sources.get(id);
      assert.ok(source && !P.guided(source),id);
      assert.ok(!connections.has(id),id);
      assert.ok(focus.trim() && !focusLines.has(focus.trim()),id);
      connections.add(id);
      focusLines.add(focus.trim());
      assert.equal(source.why,focus,id);
      assert.ok(source.example.includes(problem) && source.example.includes(solution),id);
      assert.ok(source.misconception.includes(pitfall),id);
      const app=P.application(source);
      assert.equal(app.focus,focus,id);
      assert.equal(app.problem,problem,id);
      assert.equal(app.solution,solution,id);
      assert.equal(app.pitfall,pitfall,id);
      assert.deepEqual(app.check,check,id);
      assert.equal(app.video.youtubeId,label,id);
    }
    assert.equal(check.kind,'application',label);
    assert.ok(check.q.trim() && check.explanation.trim(),label);
    assert.notEqual(check.q.trim(),problem.trim(),label);
    questions.add(check.q.trim());
    assert.ok(Number.isInteger(check.answer) && check.answer>=0 && check.answer<3,label);
    assert.equal(check.explanation,check.optionExplanations[check.answer],label);
    for(const choices of [check.options,check.optionExplanations]){
      assert.equal(choices.length,3,label);
      assert.equal(new Set(choices.map(choice=>choice.trim())).size,3,label);
      assert.ok(choices.every(choice=>choice.trim()),label);
    }
  }
  assert.equal(questions.size,419);
  assert.equal(connections.size,1200);
  assert.equal(focusLines.size,1200);
  for(const [id,source] of sources)assert.equal(connections.has(id),!P.guided(source),id);
});

test('all 8,000 records use their source video and preserve the earlier question bank',()=>{
  const used=new Set();
  let applied=0,retained=0,matching=0;
  for(const l of lessons){
    const parent=P.parent(l),app=P.application(l),sourceApp=P.application(parent);
    assert.equal(Boolean(app),!P.guided(parent),l.id);
    const expected=videos[parent.id] || sourceApp.video;
    const g=guide(l);
    assert.ok(P.focused(l) && g.video.focused,l.id);
    assert.match(expected.youtubeId,/^[\w-]{11}$/,l.id);
    assert.ok(!backgroundVideos.has(expected.youtubeId),l.id);
    assert.ok(!Object.hasOwn(expected,'start'),l.id);
    if (expected.chapter) {
      assert.ok(Number.isSafeInteger(expected.chapter) && expected.chapter>0,l.id);
      assert.equal(g.video.chapter,expected.chapter,l.id);
    }
    const topic=P.topicVideo(l);
    for(const field of ['youtubeId','title','channel','why']){
      assert.ok(expected[field].trim(),l.id);
      assert.equal(topic[field],expected[field],l.id);
      assert.equal(g.video[field],expected[field],l.id);
    }
    used.add(expected.youtubeId);
    if(!app){
      if(parent!==l)assert.equal(l.quiz.kind,'source-match',l.id);
      if(l.flagship)assert.equal(JSON.stringify(l.quiz),priorChecks.get(l.id).quiz,l.id);
      continue;
    }
    applied++;
    if(parent===l && !P.hasLab(l)){
      assert.equal(g.essentialQuestion,app.problem,l.id);
      assert.deepEqual([...g.reasoningSteps],[app.focus,app.solution,app.pitfall],l.id);
      assert.ok(g.memoryLadder.includes(app.check.q),l.id);
    }
    assert.equal(app.focus,sourceApp.focus,l.id);
    assert.equal(app.problem,sourceApp.problem,l.id);
    assert.deepEqual(l.quiz,sourceApp.check,l.id);
    const rest=l.assessment;
    assert.ok(rest?.length && rest.every(q=>q.q!==l.quiz.q),l.id);
    if(rest.some(q=>q.kind==='source-match')){
      assert.equal(rest.filter(q=>q.kind==='source-match').length,1,l.id);
      matching++;
    }else{
      assert.ok(rest.some(q=>JSON.stringify(q)===priorChecks.get(l.id).quiz),l.id);
      retained++;
    }
  }
  assert.equal(applied,6428);
  assert.equal(matching,6283);
  assert.equal(retained,145);
  assert.equal(used.size,618);
  assert.equal(new Set(applications.map(a=>a.video.youtubeId)).size,419);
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

test('each practice view has a matching prompt and a complete explanation in its own subject pack',()=>{
  const forms={},built=new Set();
  for(const l of lessons){
    const record=P.caseRecord(l), item=P.investigation(l,guide);
    const app=P.application(l),parent=P.parent(l);
    assert.ok(item.question && item.steps.length>=2 && item.steps.every(step=>step.trim()),l.id);
    assert.equal(parent.id,P.parent(item.origin).id,l.id);
    assert.equal(item.origin.domain,l.domain,l.id);
    assert.equal(item.origin.category,l.category,l.id);
    forms[item.type]=(forms[item.type]||0)+1;
    if(record) {
      built.add(record.id);
      assert.ok(P.hasLab(record));
      if(P.hasLab(l))assert.equal(record.id,l.id);
    }
    if(app && (!record || record===parent || !P.hasLab(l))){
      assert.equal(item.type,'application',l.id);
      assert.equal(item.origin,parent,l.id);
      assert.equal(item.question,app.problem,l.id);
      assert.deepEqual([...item.steps],[app.focus,app.solution,app.pitfall],l.id);
      assert.equal(P.investigation(l,()=>undefined).type,'application',l.id);
    }else if(record && P.study(record)){
      assert.equal(item.type,'worked',l.id);
      assert.equal(item.origin,record,l.id);
      assert.equal(item.question,P.study(record).question,l.id);
    }else if(record){
      assert.equal(item.type,'lab',l.id);
      assert.equal(item.origin,record,l.id);
      assert.equal(P.investigation(l,()=>undefined),null);
      assert.doesNotMatch(item.steps[0],/^State the question in your own words/);
    }else{
      assert.equal(item.type,'reflection');
      assert.equal(item.context,parent.example);
    }
  }
  assert.equal(built.size,sandbox.window.LearnLabIds.length);
  assert.deepEqual(forms,{application:5620,lab:948,worked:1432});
});

test('worked lesson videos have distinct IDs and each check explains every option',()=>{
  const ids=Object.values(videos).map(v=>v.youtubeId);
  assert.equal(new Set(ids).size,ids.length);
  for(const [id,study] of Object.entries(cases)){
    assert.equal(new Set(study.checks.map(q=>q.q)).size,2,id);
    for(const q of study.checks){
      assert.equal(new Set(q.optionExplanations).size,q.options.length,id);
      assert.equal(new Set(q.options).size,q.options.length,id);
      assert.ok(q.optionExplanations.every(e=>e.trim()),id);
    }
  }
});

test('interactive examples reproduce the lesson and handle their input boundaries',()=>{
  const expected={
    'leadership-v06-queue-growth-under-overload':[140,100,80],
    'leadership-v08-deep-dive-load-shedding':[100,70,30],
    'cyber-v06-cybersecurity-asset-inventory':[100,102,106],
    'cyber-v08-deep-dive-cybersecurity-risk-communication':[80,30,50],
    'cyber-ransomware-recovery':[35,45,20,15],
    'physics-power':[98,140,42],
    'math-v06-vector-addition':[11,5],
    'math-dot-product':[5,3,4],
    'software-idempotency':[3,4,5],
    'software-caching':[2,5,7],
    'software-feature-flags':[3,1,1.1],
    'cloud-v06-lab-kubernetes-resource-scheduling':[200/3,200,200,400/7],
    'advanced-amdahl':[100,82,70],
    'advanced-cache-latency':[2,4,6],
    'advanced-memory-bandwidth':[80,84,82],
    'advanced-roofline':[800,200,200]
  };
  const models=new Map();
  for(const l of lessons){
    const p=P.parent(l),spec=P.model(l);
    assert.equal(spec,P.model(p),l.id);
    if(!spec || l!==p)continue;
    assert.ok(P.study(l)&&expected[l.id],l.id);
    models.set(l.id,spec);
    const result=spec.calculate(...spec.inputs.map(row=>row[1]));
    assert.equal(result.bars.length,expected[l.id].length);
    result.bars.forEach(([,n],i)=>assert.ok(Math.abs(n-expected[l.id][i])<1e-7,l.id));
    function checkAll(args){
      if(args.length===spec.inputs.length){
        const {bars,text}=spec.calculate(...args);
        assert.ok(bars.every(([label,v])=>label&&Number.isFinite(v)&&v>=0),l.id);
        assert.doesNotMatch(text,/Infinity|NaN|undefined/,l.id);
        return;
      }
      const [,value,min,max,step=1]=spec.inputs[args.length];
      for(const n of new Set([min,value,max,min+step,max-step,0])){
        if(n>=min&&n<=max)checkAll([...args,n]);
      }
    }
    checkAll([]);
  }
  assert.equal(models.size,Object.keys(expected).length);
  const queue=models.get('leadership-v06-queue-growth-under-overload');
  assert.match(queue.calculate(140,30,100,80).text,/1200 .*60 s/);
  assert.match(queue.calculate(140,30,100,100).text,/stays at this size/);
  assert.match(queue.calculate(140,30,100,110).text,/grows by 10/);
  const cache=models.get('advanced-cache-latency');
  assert.equal(cache.calculate(2,2.5,80).bars[1][1],2);
  assert.match(cache.calculate(2,5,0).text,/below lookup/);
});

test('linked activities preserve the original question and include source applications once',()=>{
  let extended=0;
  for(const l of lessons) {
    const a=P.activity(l),study=a && P.study(a.concept);
    if(!study)continue;
    extended++;
    const bank=[l.quiz,...l.assessment];
    for(const q of study.checks)assert.equal(bank.filter(x=>x.q===q.q).length,1,l.id);
    assert.ok(!study.checks.includes(l.quiz),l.id);
  }
  assert.equal(extended,1287);
});

test('calculation keys agree with the live plots, including zero and signed answers',()=>{
  let count=0;
  for(const l of lessons.filter(l=>P.parent(l)===l && P.model(l))){
    const spec=P.model(l);
    const results=new Set();
    for(let i=0;i<3;i++){
      const {values,answer,question,unit,why}=P.challenge(l,i);
      assert.ok(question && unit && why);
      assert.equal(values.length,spec.inputs.length,l.id);
      results.add(values.join(','));
      for(const [j,n] of values.entries()){
        const [,,min,max,step=1]=spec.inputs[j];
        assert.ok(n>=min && n<=max && Math.abs((n-min)/step-Math.round((n-min)/step))<1e-8,l.id);
      }
      const {bars,text}=spec.calculate(...values);
      const [a,b,c,d]=values, last=bars.at(-1)[1];
      let result=last;
      switch(l.id) {
        case 'leadership-v06-queue-growth-under-overload':
          result=Number(text.match(/≈ ([0-9.]+) s/)[1]);break;
        case 'cyber-ransomware-recovery': result=Math.max(0,c-d);break;
        case 'physics-power':case 'advanced-memory-bandwidth': result=bars[1][1];break;
        case 'math-dot-product':result=Math.sign(6*a+8*b)*bars[1][1];break;
        case 'cloud-v06-lab-kubernetes-resource-scheduling':
          result=Number(bars[0][1]<=100 && bars[1][1]<=100)+Number(bars[2][1]<=100 && bars[3][1]<=100);break;
      }
      assert.ok(Math.abs(answer-result)<1e-7,l.id+' variant '+i);
      count++;
    }
    assert.equal(results.size,3,l.id);
    assert.deepEqual(P.challenge(l,3),P.challenge(l,0));
  }
  assert.equal(count,48);
});
