/* Layer authored cases over stable IDs. Keep stored progress and source provenance intact. */
(function () {
  'use strict';
  const corpus = window.JR_KNOWLEDGE;
  if (!corpus) return;
  const cases = window.LearnCases || {};
  const videos = window.LearnVideos || {};
  const lessons = new Map(corpus.lessons.map(l => [l.id, l]));
  const parent = l => lessons.get(l.verification?.parentLessonId) || l;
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
  function guide(l, base) {
    const study = cases[l.id];
    const video = videos[parent(l).id];
    const g = video ? {...base, video:{...video, focused:true}} : {...base};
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

  window.LearnPractice = {guide, parent, activity, labFor, hasLab:l => labIds.has(l.id), study:l => cases[l.id],
    guided:l => !!cases[l.id] || !!l.flagship, focused:l => !!videos[parent(l).id]};
})();
