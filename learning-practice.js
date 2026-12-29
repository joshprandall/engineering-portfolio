/* Layer authored cases over stable IDs. Keep stored progress and source provenance intact. */
(function () {
  'use strict';
  const corpus = window.JR_KNOWLEDGE;
  if (!corpus) return;
  const cases = window.LearnCases || {};
  const videos = window.LearnVideos || {};
  const lessons = new Map(corpus.lessons.map(l => [l.id, l]));
  const parent = l => lessons.get(l.verification?.parentLessonId) || l;
  // Each topic can share a demonstration, with its own teaching note.
  const applications = new Map();
  for (const app of window.LearnApplications || []) {
    for (const [id, focus] of Object.entries(app.connections)) applications.set(id,{...app,focus});
  }
  const application = l => applications.get(parent(l).id);
  const topicVideo = l => videos[parent(l).id] || application(l)?.video;
  const source = l => l.verifiedClaims?.[0] || l.takeaway;
  // Each practice format uses the actual source case. The source, inherited
  // claim and activity keep their separate identities and progress records.
  const prompts = {
    'Practical Lab':'Reproduce the example on paper. Change one input and predict what you would observe before checking the rule.',
    'Troubleshooting Lab':'Suppose the example gives an unexpected result. Name two possible causes and one observation that separates them.',
    'Evidence Verification Lab':'Find a sentence in the linked source that supports the example. Which part still depends on an assumption?',
    'Teach-Back Lab':'Explain the example to a beginner. Give them one question that would distinguish understanding from guessing.',
    'Failure Analysis Lab':'Remove one prerequisite. What would fail first, and what would you record to check your prediction?',
    'Decision Lab':'Make a choice for the person in this situation. Which fact would make you reverse it?',
    'Worked Example':'Cover the last sentence and reconstruct it from the other details. Which step depends on the rule?',
    'Scenario Analysis':'Sort the details into observations, assumptions and conclusions. Which conclusion is most sensitive to a missing fact?',
    'Recall Drill':'Read the case once. Look away and reconstruct the key fact and one condition that matters.',
    'Misconception Clinic':'Give a plausible wrong explanation for the result. Point to the detail that rules it out.',
    'Design Review':'Identify a design choice in the case. Describe a constraint that would make a different choice preferable.',
    'Quick Reference':'Condense the example into a three-line reference with the condition, the rule and a check.',
    'Configuration Lab':'List the starting conditions. Sketch how altering one of them would affect the outcome.',
    'Retrieval Ladder':'Recall the term, then its meaning, then the example. Which step first required a hint?',
    'Worked Walkthrough':'Annotate each step with what you already know and the inference it permits.',
    'Diagnostic Lab':'Pick the first observation you would collect to confirm the explanation. What result would lead you elsewhere?',
    'Explain-Back Challenge':'Restate the case in everyday language. Reintroduce each technical term and explain what precision it adds.',
    'Compare & Contrast':'Construct a closely related example where one assumption differs. Which conclusions still hold in both?',
    'Trace Lab':'Trace the chain from the initial conditions to the outcome. Mark each point where you rely on the source.',
    'Scenario Brief':'Summarize the situation and its most important constraint in two sentences. Name one unanswered question.',
    'Mistake Hunt':'Change one detail so the original conclusion no longer follows. Show how a reader could catch that mistake.',
    'Fault-Isolation Lab':'Divide the example into two stages. What evidence would localize an incorrect result to just one of them?',
    'Design Critique':'Find the strongest assumption in this example. Suggest a small change that reduces dependence on it.',
    'Evidence Reading':'Locate the passage behind the rule. Identify a qualifying word and explain how it narrows the conclusion.',
    'Prediction Lab':'Before looking at the explanation, change one input and predict a result. What observation could overturn it?',
    'Field Note':'Record what someone could directly observe. Put your interpretation on a separate line and name what is missing.',
    'Flash Review':'Hide the example. Recall one concrete detail, then explain how that detail connects to the rule.',
    'Counterexample Lab':'Make a broader claim than the case supports. Construct a second case that breaks that broader claim.',
    'Transfer Challenge':'Move the example to another setting. Identify the one condition you must keep for the reasoning to transfer.',
    'Reasoning Check':'Work backward from the conclusion. Which earlier detail makes the biggest difference to the argument?',
    'Measurement Lab':'Choose one observable quantity or event. Specify a baseline and what change would support your interpretation.',
    'Decision Brief':'Recommend a next step in one sentence. Include the evidence for it and the uncertainty that remains.',
    'Concept Connection':'Connect this case to a second idea you know. Which detail matters for both, and where does the connection end?',
    'Runbook Lab':'Write the first three steps for someone checking this case. Include a stop condition before any consequential action.',
    'Exam-Style Practice':'Explain the outcome without notes. Award one point each for the rule, its application and a stated limitation.',
    'Confidence Calibration':'Estimate your confidence before explaining the case. Check the source and name the detail that most changed your estimate.',
    'Verification Lab':'Specify what would count as a successful independent check. Name a result that would leave the question open.',
    'Recovery Lab':'Assume a step was missed. Identify the last reliable observation and how to confirm the reasoning from there.',
    'Boundary-Condition Lab':'Find a limiting case where a condition just stops holding. What can you still conclude at that boundary?',
    'Transfer Lab':'Use a new set of conditions, keep the same rule and work out the expected result. Compare both cases.',
    'Checklist Lab':'Turn the example into three yes-or-no checks. For each one, say what evidence would justify a yes.',
    'Decision-Matrix Lab':'Compare two possible approaches using two criteria. Does your choice change if you reverse the priority of the criteria?',
    'Concept-Mapping Lab':'Draw the key ideas as nodes. Label each connection with the relationship the example illustrates.',
    'Hypothesis Lab':'Propose two explanations for the observation and a predicted result that would favor one of them.'
  };
  function activity(l) {
    const concept = parent(l);
    if (concept === l) return null;
    const format = l.title.split(':',1)[0].replace(/ \d+$/,'');
    return {concept, format, prompt:prompts[format]};
  }
  const topics = new Map();
  const domains = new Map();
  const category = l => l.domain + '|' + l.category;
  const group = (index, key, l) => {
    if (!index.has(key)) index.set(key, []);
    index.get(key).push(l);
  };
  const boilerplate = new Set([
    'The cited source states that this behavior is always the exact opposite.',
    'The cited source defines the opposite behavior.',
    'The concept has no defined behavior and is only an informal label.',
    'It has no defined technical behavior and is only a naming convention.',
    'A stronger statement that is not established by the cited evidence.',
    'The cited source proves the exact opposite in every case.'
  ]);
  const norm = value => value.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  for (const l of lessons.values()) {
    if (l !== parent(l)) continue;
    const entry = {title:l.title, claim:source(l), topic:norm(l.title), key:norm(source(l))};
    group(topics, category(l), entry);
    group(domains, l.domain, entry);
  }

  // A matching check asks about attribution. Every alternative is a real statement
  // from a different source concept, never an invented technical falsehood.
  function match(l) {
    const p = parent(l);
    const entries = [{title:p.title, claim:source(p)}];
    const used = new Set([norm(p.title), norm(source(p))]);
    const seed = [...l.id].reduce((n,c) => (31*n + c.charCodeAt(0)) >>> 0, 7);
    for (const pool of [topics.get(category(p)), domains.get(p.domain)]) {
      for (let i=0; i<pool.length && entries.length<4; i++) {
        const entry = pool[(i + seed) % pool.length];
        if (used.has(entry.key) || used.has(entry.topic)) continue;
        used.add(entry.key);
        used.add(entry.topic);
        entries.push(entry);
      }
      if (entries.length===4) break;
    }
    const answer = seed % entries.length;
    entries.splice(answer, 0, entries.shift());
    return {
      kind:'source-match',
      q:'Which statement is paired with “' + p.title + '” in the source lesson?',
      options:entries.map(e => e.claim), answer,
      explanation:source(p),
      optionExplanations:entries.map(e => e.title + ' • ' + e.claim)
    };
  }

  for (const l of lessons.values()) {
    const study = cases[l.id];
    if (study) {
      const {objectives, explanation, why, example, misconception, checks, sources} = study;
      const existing = l.quiz && !boilerplate.has(l.quiz.options[1]) ? [l.quiz] : [];
      const references = [...sources, ...(l.references || [])]
        .filter((r, i, all) => all.findIndex(item => item[1]===r[1])===i);
      Object.assign(l, {objectives, explanation, why, example, misconception, references,
        quiz:checks[0], assessment:[...checks.slice(1), ...existing, ...(l.assessment || [])]});
    } else if (!l.quiz || boilerplate.has(l.quiz.options[1])) {
      l.quiz = match(l);
    }
    const app=application(l);
    if (!app) continue;
    // Keep existing checks, including the original source-matching exercise.
    l.assessment=[l.quiz,...(l.assessment || [])].filter(q=>q && q.q!==app.check.q);
    l.quiz=app.check;
    if (l!==parent(l)) continue;
    const boilerplateExample=/^(Open the Evidence view, verify|Before opening the source, predict|Use the cited evidence to|Use the evidence link to|Use the cited source to)/;
    if (l.example && !boilerplateExample.test(l.example)) app.alternate=l.example;
    if (app.alternate && l.why) app.context=l.why;
    l.explanation=l.explanation.split('\n\n').filter(p=>!/^(This object is|This learning object|The linked authoritative|This object focuses)/i.test(p)).join('\n\n') || source(l);
    l.why=app.focus;
    l.example=app.problem+'\n\n'+app.solution;
    l.misconception=[app.pitfall,l.misconception].filter(Boolean).join(' ');
  }

  // Follow recall with a worked application where the source supplies one.
  // Reuse the source questions by reference and keep activity scores separate.
  for (const l of lessons.values()) {
    const p=parent(l),study=cases[p.id];
    if (p===l || !study) continue;
    const existing=[l.quiz,...(l.assessment || [])];
    const supplemental=study.checks.filter(q=>!existing.some(item=>item?.q===q.q));
    l.assessment=[...(l.assessment||[]),...supplemental];
  }
  const labIds = new Set(window.LearnLabIds || []);
  const relatedLabs = new Map();
  for (const id of labIds) {
    const l = lessons.get(id);
    if (l) group(relatedLabs, parent(l).id, l);
  }
  function labFor(l) {
    const links = relatedLabs.get(parent(l).id) || [];
    return links.find(other => other.id!==l.id && cases[other.id]) ||
      links.find(other => other.id!==l.id);
  }
  // A family shares a single subject pack. Prefer the activity's own
  // investigation, then its source concept, then a related worked lab.
  function caseRecord(l) {
    if (labIds.has(l.id)) return l;
    const p = parent(l);
    return labIds.has(p.id) ? p : labFor(l);
  }
  function investigation(l, getGuide) {
    const record=caseRecord(l), a=activity(l), p=parent(l);
    const app=application(l);
    if (app && (!record || record===p || !labIds.has(l.id))) return {
      question:app.problem, context:'', steps:[app.focus,app.solution,app.pitfall],
      origin:p, type:'application'
    };
    if (!record) return {
      question:a?.prompt || 'Which detail in the example illustrates the central rule? Explain the connection in your own words.',
      context:p.example,
      steps:[p.explanation, p.takeaway],
      origin:p, type:'reflection'
    };
    const study=cases[record.id];
    if (study) return {
      question:study.question,
      context:study.prerequisite,
      steps:[...study.explanation.split('\n\n'), study.example, study.misconception],
      origin:record, type:'worked'
    };
    const g=getGuide(record);
    if (!g) return null;
    return {question:g.essentialQuestion, context:'', steps:g.reasoningSteps, origin:record, type:'lab'};
  }
  function guide(l, base) {
    const study = cases[l.id];
    const video = topicVideo(l);
    const g = video ? {...base, video:{...video, focused:true}} : {...base};
    const app=applications.get(l.id);
    if (app && !labIds.has(l.id)) {
      return {...g, essentialQuestion:app.problem,
        starter:{...g.starter, plainStart:source(l), tryThis:app.problem},
        reasoningSteps:[app.focus,app.solution,app.pitfall],
        memoryLadder:[...(g.memoryLadder||[]).slice(0,2),app.problem,app.check.q,...(g.memoryLadder||[]).slice(4)]};
    }
    if (!study) return g;
    const priorLab = g.labPlan?.length && ![
      'Predict the outcome first.',
      'Predict the outcome before manipulating the model or revealing the answer.'
    ].includes(g.labPlan[0]) ? {question:g.essentialQuestion, steps:g.labPlan} : null;
    return {...g, priorLab, reasoningSteps:study.reasoningSteps || g.reasoningSteps,
      essentialQuestion:study.question, memoryLadder:study.memoryLadder,
      labPlan:study.labPlan, starter:{...g.starter, plainStart:study.explanation.split('\n')[0],
      tryThis:study.labPlan[0]}};
  }

  // Each chart compares quantities that share one unit. The default settings
  // reproduce the lesson example. Changes are local and never update progress.
  const fmt = n => String(Number(n.toFixed(3)));
  const experiments = {
    'leadership-v06-queue-growth-under-overload': {
      title:'When will the queue empty?', unit:'jobs/s',
      ask:'Start with an empty queue. What happens if the arrival rate after the burst reaches capacity?',
      inputs:[['Burst arrivals (jobs/s)',140,0,250],['Burst length (s)',30,1,120],['Service capacity (jobs/s)',100,1,250],['Later arrivals (jobs/s)',80,0,250]],
      calculate(burst,t,service,late){
        const waiting=Math.max(0,burst-service)*t, spare=service-late;
        const message=spare<0?'The queue then grows by '+(-spare)+' jobs/s.':
          waiting===0?'No jobs need to drain.':spare===0?'The queue stays at this size.':
          'Drain time is '+waiting+' ÷ '+spare+' ≈ '+fmt(waiting/spare)+' s.';
        return {bars:[['Burst',burst],['Capacity',service],['Later',late]],
          text:'After '+t+' s, '+waiting+' jobs are waiting. '+message+' Rates are constant within each interval.'};
      }
    },
    'leadership-v08-deep-dive-load-shedding': {
      title:'Prioritize essential requests',unit:'requests/s',
      ask:'The service can finish 120 equal-cost requests each second. At what reserve do essential requests start to go unserved?',
      inputs:[['Reserve (requests/s)',20,0,120],['Essential demand (requests/s)',70,0,160],['Optional demand (requests/s)',55,0,160]],
      calculate(reserve,essential,optional){
        const limit=120-reserve, high=Math.min(essential,limit), low=Math.min(optional,limit-high);
        return {bars:[['Admission limit',limit],['Essential admitted',high],['Optional admitted',low]],
          text:'Each second, '+(essential-high)+' essential and '+(optional-low)+' optional requests are declined. The reserve is unavailable to both groups.'};
      }
    },
    'cyber-v06-cybersecurity-asset-inventory': {
      title:'Reconcile two asset lists',unit:'IDs',
      ask:'Keep the shared count fixed. Which list changes if you identify a device that only appears in the observations?',
      inputs:[['In both lists',96,0,150],['Registered only',4,0,50],['Observed only',6,0,50]],
      calculate(both,a,b){
        return {bars:[['Registered',both+a],['Observed',both+b],['Distinct',both+a+b]],
          text:'Count each shared ID once. '+(both+a)+' + '+(both+b)+' − '+both+' = '+(both+a+b)+' distinct IDs. Investigate '+(a+b)+' unmatched IDs.'};
      }
    },
    'cyber-v08-deep-dive-cybersecurity-risk-communication': {
      title:'Size the manual fallback',unit:'bookings',
      ask:'How many bookings will wait during the outage? Assume constant demand, no cancellations and no initial backlog.',
      inputs:[['Bookings per hour',40,0,100],['Outage (hours)',2,1,12],['Manual capacity per hour',15,0,100]],
      calculate(d,t,r){
        const handled=Math.min(d,r)*t, remaining=d*t-handled;
        return {bars:[['Received',d*t],['Processed',handled],['Waiting',remaining]],
          text:d*t+' received − '+handled+' processed = '+remaining+' waiting. Verify the manual rate in a timed exercise before relying on it.'};
      }
    },
    'cyber-ransomware-recovery': {
      title:'Can the service meet both recovery goals?',unit:'min',
      ask:'Compare the interruption with the recovery time objective (RTO) and the age of the last usable data at the interruption with the recovery point objective (RPO).',
      inputs:[['Interruption (min)',35,0,120],['Time target (min)',45,0,120],['Data gap (min)',20,0,120],['Data target (min)',15,0,120]],
      calculate(t,rto,gap,rpo){
        const status=(a,b)=>a===b?'met exactly':a<b?'met with '+(b-a)+' min to spare':'missed by '+(a-b)+' min';
        return {bars:[['Interruption',t],['RTO',rto],['Data gap',gap],['RPO',rpo]],text:'RTO '+status(t,rto)+'. RPO '+status(gap,rpo)+'.'};
      }
    },
    'physics-power': {
      title:'Lift the load faster',unit:'W',
      ask:'What changes when you halve the lift time? Use g = 9.8 m/s² and assume the load starts and ends at rest.',
      inputs:[['Mass (kg)',10,1,60],['Height (m)',1.5,0.5,10,0.5],['Time (s)',1.5,0.5,20,0.5],['Efficiency (%)',70,10,100]],
      calculate(m,h,t,e){
        const energy=m*9.8*h, output=energy/t, input=output*100/e;
        return {bars:[['Average useful power',output],['Average input power',input],['Average losses',e===100?0:input-output]],
          text:'Energy gained = '+fmt(energy)+' J. Divide by '+t+' s for average useful power, then divide by '+fmt(e/100)+' for input power.'};
      }
    },
    'math-v06-vector-addition': {
      title:'Distance and displacement',unit:'m',
      ask:'The first leg runs east. Move the second leg west (negative) or east (positive). Can you return to your starting point?',
      inputs:[['First leg east (m)',6,0,15],['Second leg east (m)',-3,-15,15],['Second leg north (m)',4,-15,15]],
      calculate(x,a,b){
        const distance=x+Math.hypot(a,b), net=Math.hypot(x+a,b);
        return {bars:[['Path length',distance],['Displacement magnitude',net]],
          text:'Net displacement = ('+(x+a)+', '+b+') m. The path exceeds its magnitude by '+fmt(Math.max(0,distance-net))+' m.'};
      }
    },
    'math-dot-product': {
      title:'Project motion onto a lane',unit:'m',
      ask:'The lane points along the unit vector (0.6, 0.8). Find a nonzero displacement with zero motion along the lane.',
      inputs:[['East component (m)',5,-20,20],['North component (m)',0,-20,20]],
      calculate(x,y){
        const along=(6*x+8*y)/10, side=(8*x-6*y)/10;
        return {bars:[['Full length',Math.hypot(x,y)],['Along lane, magnitude',Math.abs(along)],['Across lane, magnitude',Math.abs(side)]],
          text:'Signed projection = 0.6 × ('+x+') + 0.8 × ('+y+') = '+fmt(along)+' m. '+(along===0?'There is no motion along the lane.':along>0?'Motion is forward along the lane.':'Motion is backward along the lane.')};
      }
    },
    'software-idempotency': {
      title:'Repeat a request after losing a reply',unit:'copies',
      ask:'Both operations start from the same quantity. Compare “set to one more than the original” with “add one” when the same request arrives several times.',
      inputs:[['Original quantity',3,0,20],['Deliveries',2,1,10]],
      calculate(n,r){
        return {bars:[['Initially',n],['Set to '+(n+1),n+1],['Add one each time',n+r]],
          text:'The repeated additions produce '+(r-1)+(r===2?' extra copy':' extra copies')+' relative to setting the quantity. Assume all deliveries take effect in order.'};
      }
    },
    'software-feature-flags': {
      title:'Can a small pilot hide a high failure rate?',unit:'%',
      ask:'Keep each group’s failure rate fixed. Change the pilot share of 10,000 requests and watch the blended rate.',
      inputs:[['Pilot share (%)',5,1,99],['Pilot failures (%)',3,0,20],['Old path failures (%)',1,0,20]],
      calculate(s,p,c){
        const failures=s*p+(100-s)*c;
        return {bars:[['Pilot',p],['Old path',c],['All requests',failures/100]],
          text:s*p+' pilot failures + '+(100-s)*c+' old path failures = '+failures+' failures. The blended rate weights each group by its share of traffic.'};
      }
    },
    'cloud-v06-lab-kubernetes-resource-scheduling': {
      title:'Find a node that fits',unit:'%',
      ask:'In this two-node example, after existing requests, A has 3 CPU and 2 GiB left to allocate. B has 1 CPU and 7 GiB left. Both requests must fit on one node. Other scheduling rules are excluded.',
      inputs:[['Requested CPU',2,0.5,4,0.5],['Requested memory (GiB)',4,1,8]],
      calculate(cpu,mem){
        const a=cpu<=3 && mem<=2, b=cpu<=1 && mem<=7;
        return {bars:[['A · CPU requested',cpu/3*100],['A · memory requested',mem/2*100],['B · CPU requested',cpu*100],['B · memory requested',mem/7*100]],
          text:'Each percentage is relative to the remaining allocatable amount. Above 100% exceeds it. '+(a && b?'Both nodes fit.':a?'Only A fits.':b?'Only B fits.':'Neither node fits.')};
      }
    },
    'advanced-amdahl': {
      title:'Which optimization saves more time?',unit:'s',
      ask:'The baseline is 20 s decoding, 60 s filtering and 20 s exporting. Compare two separate upgrades, each affecting only one stage.',
      inputs:[['Decoding speedup (×)',10,1,20],['Filtering speedup (×)',2,1,20]],
      calculate(d,f){
        const a=80+20/d,b=40+60/f;
        return {bars:[['Baseline',100],['Upgrade decoding',a],['Upgrade filtering',b]],
          text:'Whole-job speedup is '+fmt(100/a)+'× with faster decoding and '+fmt(100/b)+'× with faster filtering. Unchanged stages still take their original time.'};
      }
    },
    'advanced-memory-bandwidth': {
      title:'Transfer a block of data',unit:'ns',
      ask:'Compare transfer times before and after doubling bandwidth. Assume one fixed delay per block and decimal GB/s.',
      inputs:[['Block size (bytes)',64,64,16384,64],['Fixed delay (ns)',80,0,200],['Bandwidth (GB/s)',16,1,128]],
      calculate(bytes,delay,b){
        return {bars:[['Fixed delay',delay],['Original time',delay+bytes/b],['Double bandwidth',delay+bytes/(2*b)]],
          text:'At '+b+' bytes/ns, moving '+bytes+' bytes takes '+fmt(bytes/b)+' ns beyond the fixed delay. Doubling bandwidth saves '+fmt(bytes/(2*b))+' ns.'};
      }
    },
    'advanced-roofline': {
      title:'Locate the performance limit',unit:'GFLOP/s',
      ask:'The model uses floating-point operations per byte moved. Which hardware upgrade can raise this bound?',
      inputs:[['Intensity (FLOP/byte)',2,0.5,16,0.5],['Bandwidth (GB/s)',100,10,400,10],['Compute peak (GFLOP/s)',800,100,2000,100]],
      calculate(i,b,p){
        return {bars:[['Compute ceiling',p],['Bandwidth ceiling',b*i],['Attainable bound',Math.min(p,b*i)]],
          text:'The ceilings meet at '+fmt(p/b)+' FLOP/byte. '+(b*i===p?'At the ridge both ceilings must rise to improve the bound.':b*i<p?'Bandwidth sets the bound.':'Compute sets the bound.')+' Actual throughput can be lower.'};
      }
    }
  };
  // The same serial expectation applies in a program cache and a CPU cache.
  for (const [id,unit,hit,miss,penalty] of [['software-caching','ms',2,10,50],['advanced-cache-latency','ns',2,5,80]]) {
    experiments[id]={
      title:'What does a miss cost?',unit,
      ask:'Each read pays the lookup cost. A miss adds another wait. What miss rate makes the extra wait as large as the lookup on average?',
      inputs:[['Lookup ('+unit+')',hit,1,20],['Miss rate (%)',miss,0,100,0.1],['Extra wait on a miss ('+unit+')',penalty,0,200]],
      calculate(time,rate,extra){
        const wait=rate*extra/100;
        const crossover=extra<time?'Even at a 100% miss rate the average extra wait stays below lookup cost.':
          'They are equal at a miss rate of about '+fmt(100*time/extra)+'%.';
        return {bars:[['Lookup',time],['Average extra wait',wait],['Mean per read',time+wait]],
          text:'Mean time per read = '+time+' + '+fmt(rate/100)+' × '+extra+' = '+fmt(time+wait)+' '+unit+'. '+crossover+' Assume serial reads with no overlap.'};
      }
    };
  }
  function model(l) {return experiments[parent(l).id];}

  // The new settings are intentionally separate from the live sliders until
  // the learner chooses to plot them. Each row contains inputs and the answer.
  const challenges={
    'leadership-v06-queue-growth-under-overload':[
      'After the burst ends, how many seconds will it take to clear the queue?', 's',
      'Multiply the excess arrival rate by the burst length, then divide by the spare service rate after the burst.',
      [[150,20,90,50,30],[160,15,120,80,15],[110,20,100,90,20]]],
    'leadership-v08-deep-dive-load-shedding':[
      'How many optional requests can be admitted per second?', 'requests/s',
      'Subtract the reserve from 120, then serve essential demand first. Optional admissions cannot exceed demand or fall below zero.',
      [[15,75,60,30],[30,95,25,0],[10,50,35,35]]],
    'cyber-v06-cybersecurity-asset-inventory':[
      'How many distinct IDs are present?', 'IDs',
      'Add the three disjoint groups. Shared IDs already appear once in the first group.',
      [[80,5,8,93],[92,0,3,95],[60,13,7,80]]],
    'cyber-v08-deep-dive-cybersecurity-risk-communication':[
      'How many bookings are waiting when normal service returns?', 'bookings',
      'Use the hourly shortfall times the outage length. Extra capacity cannot produce a negative backlog.',
      [[60,3,25,105],[40,2,45,0],[25,4,16,36]]],
    'cyber-ransomware-recovery':[
      'By how many minutes does the data gap exceed its target? Enter zero when it meets the target.', 'min',
      'Compare the data gap to the RPO. The interruption length is a separate measure.',
      [[25,30,40,25,15],[60,45,12,15,0],[20,20,32,30,2]]],
    'physics-power':[
      'What average input power does the lift require?', 'W',
      'Multiply mass by 9.8 and height. Divide by seconds and then by efficiency as a decimal.',
      [[10,2,4,50,98],[20,1.5,3,80,122.5],[12,2,2,60,196]]],
    'math-v06-vector-addition':[
      'What is the magnitude of the net displacement?', 'm',
      'Add the two eastward components with their signs. Use this sum and the northward component as the legs of a right triangle.',
      [[7,-4,4,5],[6,-6,0,0],[3,2,-12,13]]],
    'math-dot-product':[
      'What is the signed projection along the lane? Use a minus sign for backward motion.', 'm',
      'Multiply east by 0.6 and north by 0.8, then add the signed results. The bar shows only the magnitude.',
      [[-4,3,0],[-3,-4,-5],[8,4,8]]],
    'software-idempotency':[
      'How many copies are in the collection after all “add one” requests?', 'copies',
      'Start at the original quantity and count each delivery once.',
      [[4,3,7],[0,7,7],[10,5,15]]],
    'software-feature-flags':[
      'What percentage of all requests fail?', '%',
      'Weight each failure rate by the fraction of requests in that group, then add the two contributions.',
      [[20,5,1,1.8],[50,2,4,3],[10,10,0,1]]],
    'cloud-v06-lab-kubernetes-resource-scheduling':[
      'How many nodes could individually fit this request?', 'nodes',
      'Check CPU and memory together against each remaining budget. Count A if both fit within 3 CPU and 2 GiB, and B if both fit within 1 CPU and 7 GiB.',
      [[1,2,2],[0.5,5,1],[2.5,3,0]]],
    'advanced-amdahl':[
      'What is the total run time if only filtering is upgraded?', 's',
      'Leave the two 20 s stages unchanged. Divide the 60 s filtering stage by its speedup.',
      [[5,4,55],[2,3,60],[4,10,46]]],
    'advanced-memory-bandwidth':[
      'What is the total transfer time at the stated bandwidth, before doubling?', 'ns',
      'Divide the number of bytes by bytes per nanosecond, then add the fixed delay.',
      [[256,40,8,72],[1024,60,32,92],[16000,80,16,1080]]],
    'advanced-roofline':[
      'What throughput bound does the model predict?', 'GFLOP/s',
      'Multiply bandwidth by intensity. Choose the lower of this value and the compute peak.',
      [[4,150,800,600],[12,100,500,500],[5,120,600,600]]],
    'software-caching':[
      'What is the mean time per read?', 'ms',
      'Multiply the extra delay by the miss rate as a fraction. Add one lookup per read.',
      [[3,20,30,9],[1,0,50,1],[5,25,70,22.5]]],
    'advanced-cache-latency':[
      'What is the mean time per read?', 'ns',
      'Add the lookup cost to the miss probability times the extra wait.',
      [[2,2.5,80,4],[1,10,40,5],[3,50,30,18]]]
  };
  function challenge(l,number) {
    const id=parent(l).id;
    if(!challenges[id])return null;
    const [question,unit,why,variants]=challenges[id];
    const row=variants[number%variants.length];
    return {question,unit,why,values:row.slice(0,-1),answer:row[row.length-1],count:variants.length};
  }


  window.LearnPractice = {challenge, model, guide, parent, activity, labFor, caseRecord, investigation,
    hasLab:l => labIds.has(l.id), study:l => cases[l.id],
    application, topicVideo, guided:l => !!cases[l.id] || !!l.flagship, focused:l => !!topicVideo(l)};
})();
