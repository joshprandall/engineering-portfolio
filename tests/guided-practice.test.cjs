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
    'physics-kinematics':[4,4,8],
    'physics-newton':[2,1],
    'physics-torque':[14,16,12],
    'physics-kirchhoff':[1,2,3],
    'physics-v06-lab-explore-wave-interference':[3,2,1],
    'physics-gravity':[40,10],
    'physics-angular-momentum':[18,36],
    'physics-v08-deep-dive-gravitational-potential-energy-near-earth':[39.2,58.8,98],
    'physics-v08-evidence-lab-gravitational-potential-energy-near-earth':[200,150,50],
    'physics-v08-deep-dive-doppler-effect':[440,482.17252396166134,404.6112600536193],
    'physics-v08-evidence-lab-wave-speed-frequency-wavelength':[340,340],
    'math-derivatives':[15,13],
    'math-integral':[4,1,5,13],
    'math-v06-radians':[0.9424777960769379,0.3141592653589793],
    'math-v06-unit-circle-coordinates':[1.7320508075688772,1,4],
    'math-v06-exponential-functions':[100,40.96,32.768],
    'math-v06-lab-explore-dot-product-geometry':[25,25,2],
    'math-v08-deep-dive-random-variable':[72,2,26],
    'math-v08-deep-dive-exponential-function':[10,56.568542494923804,66.5685424949238],
    'math-v06-determinants':[1,0],
    'math-v08-deep-dive-quadratic-function':[13.25,12,1.25],
    'math-v08-deep-dive-system-of-linear-equations':[42,28],
    'math-v08-deep-dive-definite-integral':[5,9,14,9],
    'advanced-pipeline':[10,24,28],
    'advanced-simd':[24,19,5],
    'advanced-v06-cuda-grids-and-blocks':[1024,1003,21],
    'advanced-v06-cuda-managed-memory-migration':[512,1024,2048],
    'advanced-v06-cuda-warp-execution':[8,16],
    'advanced-v07-context-switch':[60,6,66],
    'lab-parallel-thinking':[18,11,11],
    'advanced-v05-checkpoint-restart':[13,8,122],
    'software-sql-joins':[3,3,4],
    'software-queue':[8,2,3],
    'software-v06-lab-read-a-postgresql-query-plan':[200,600],
    'software-observability-code':[12,10000],
    'software-message-queues':[2,1,1],
    'software-arrays-linked':[2,3],
    'software-tree':[7,3],
    'cloud-dns-resolution':[300,180,120],
    'cloud-observability-signals':[300,80,240,60],
    'cloud-backup-321':[12,72],
    'cloud-v05-opentelemetry-signals':[0,4],
    'cloud-v07-lab-calculate-hpa-replica-targets':[4,6,5],
    'leadership-error-budget':[200,150,50],
    'leadership-v08-deep-dive-toil':[180,45,135],
    'leadership-v08-deep-dive-business-impact-analysis':[20,45,60],
    'leadership-v08-deep-dive-contingency-plan-testing':[30,34,4],
    'cyber-v08-evidence-lab-csf-protect-function':[20,17,3],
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

test('interactive examples retain physical meaning at reversals, cancellation and limits',()=>{
  const calc=(id,...values)=>P.model(lessons.find(l=>l.id===id)).calculate(...values);
  const numbers=r=>Array.from(r.bars,([,v])=>v);
  const close=(x,y)=>assert.ok(Math.abs(x-y)<1e-8,x+' should equal '+y);
  assert.deepEqual(numbers(calc('physics-kinematics',6,2,2)),[8,0,8]);
  assert.deepEqual(numbers(calc('physics-kinematics',6,2,6)),[9,9,18]);
  assert.match(calc('physics-kinematics',6,2,6).text,/position .* is 0 m/);
  for(const r of [1,2,6,12]){
    const [a,b,total]=numbers(calc('physics-kirchhoff',18,r,4,12));
    close(a+b,total);
    close(total*r+a*4,18);
    close(total*r+b*12,18);
  }
  const wave='physics-v06-lab-explore-wave-interference';
  close(numbers(calc(wave,7,7,180)).at(-1),0);
  close(numbers(calc(wave,7,7,0)).at(-1),14);
  const energy='physics-v08-deep-dive-gravitational-potential-energy-near-earth';
  for(const ref of [0,1,3,9])close(numbers(calc(energy,5,3,ref)).at(-1),98);
  for(const a of [0,30,45,90]){
    const [total,kinetic,potential]=numbers(calc('physics-v08-evidence-lab-gravitational-potential-energy-near-earth',2,8,a));
    close(total,kinetic+potential);
    close(kinetic,64*Math.cos(a*Math.PI/180)**2);
  }
  const square='math-v06-lab-explore-dot-product-geometry';
  assert.match(calc(square,0,0,3,4).text,/no angle/);
  assert.match(calc(square,-1,0,1,0).text,/180°/);
  assert.match(calc('math-v06-determinants',0,1,1,0).text,/reverses orientation/);
  for(const n of [1,2,3,10,30]){
    const [low,integral,high,width]=numbers(calc('math-v08-deep-dive-definite-integral',5,n));
    assert.ok(low<=integral && integral<=high);
    close(high-low,width);
    close(width,125/n);
  }
  assert.match(calc('math-v08-deep-dive-system-of-linear-equations',50,120).text,/fractional/);
  assert.match(calc('math-v08-deep-dive-system-of-linear-equations',50,80).text,/outside/);
  assert.deepEqual(numbers(calc('math-integral',5,5)),[4,9,13,0]);
});

test('systems models handle exact fits, tied workers, missing data and deadline boundaries',()=>{
  const calc=(id,...values)=>P.model(lessons.find(l=>l.id===id)).calculate(...values);
  const numbers=r=>Array.from(r.bars,([,v])=>v);
  for(const n of [1,31,32,33,256,1003,4096]){
    const [all,used,spare]=numbers(calc('advanced-v06-cuda-grids-and-blocks',n,32));
    assert.equal(all%32,0);
    assert.equal(used,n);
    assert.ok(spare>=0 && spare<32);
    assert.equal(used+spare,all);
  }
  const checkpoint='advanced-v05-checkpoint-restart';
  assert.deepEqual(numbers(calc(checkpoint,80,20,2)),[0,8,109]);
  assert.deepEqual(numbers(calc(checkpoint,99,100,2)),[99,0,200]);
  assert.deepEqual(numbers(calc('software-queue',5,5,3)),[5,5,8]);
  assert.deepEqual(numbers(calc('software-sql-joins',0,0,0)),[3,0,3]);
  assert.match(calc('software-arrays-linked',2,3).text,/leaves a gap/);
  assert.match(calc('software-tree',7,8).text,/without a match/);
  assert.match(calc('cloud-dns-resolution',300,120,300).text,/expired/);
  assert.deepEqual(numbers(calc('cloud-observability-signals',340,20)),[340,160,160,180]);
  assert.deepEqual(numbers(calc('cloud-v07-lab-calculate-hpa-replica-targets',7,51,50,7)),[7,8,7]);
  assert.match(calc('leadership-error-budget',100,100).text,/no margin/);
  assert.match(calc('leadership-v08-deep-dive-toil',10,30,30).text,/no time payback/);
  assert.match(calc('cyber-v08-evidence-lab-csf-protect-function',0,2,4).text,/no duplicate/);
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
        case 'math-v06-radians':result=Number(last.toFixed(3));break;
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
  assert.equal(count,192);
});
