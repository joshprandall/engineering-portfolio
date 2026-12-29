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
    return {...g, essentialQuestion:study.question, memoryLadder:study.memoryLadder,
      labPlan:study.labPlan, starter:{...g.starter, plainStart:study.explanation.split('\n')[0],
      tryThis:study.labPlan[0]}};
  }

  window.LearnPractice = {guide, parent, labFor, hasLab:l => labIds.has(l.id), study:l => cases[l.id],
    guided:l => !!cases[l.id] || !!l.flagship, focused:l => !!videos[parent(l).id]};
})();
