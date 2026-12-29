(() => {
  'use strict';
  const packs = [
    ['Robotics · Motion and control', 'deep-learning/robotics/controls.json'],
    ['Robotics · Sensors and feedback', 'deep-learning/robotics/advanced-controls.json'],
    ['Robotics · Field estimation', 'deep-learning/robotics/field-estimation.json'],
    ['AI · Model evaluation', 'deep-learning/ai/model-evaluation.json']
  ];
  const armCase = 'robotics-controls-01-forward-kinematics-2r';
  const matrixCase = 'ai-ml-evidence-confusion-matrix';
  const costCase = 'ai-ml-evidence-threshold-cost-selection';

  // The first fixture adds illustrative scores to the lesson's fixed decisions at 0.50.
  // Integer hundredths keep ties exact as the learner moves the cutoff.
  const fixtures = {
    [matrixCase]: { labels: [1,1,0,0,1,0,0,0,1,0], scores: [93,84,55,32,76,25,10,15,40,35] },
    [costCase]: { labels: [1,1,0,0,1,0], scores: [90,60,55,40,30,20] }
  };
  function arm(shoulder, elbow) {
    const a = shoulder * Math.PI / 180;
    const b = (shoulder + elbow) * Math.PI / 180;
    const jointX = .4 * Math.cos(a), jointY = .4 * Math.sin(a);
    const x = jointX + .3 * Math.cos(b), y = jointY + .3 * Math.sin(b);
    return {jointX, jointY, x, y, error: Math.hypot(x - .4, y - .3)};
  }
  function classify({labels, scores}, threshold) {
    const cells = {tp:0, tn:0, fp:0, fn:0};
    const rows = scores.map((score, i) => {
      const cell = score >= threshold ? (labels[i] ? 'tp' : 'fp') : (labels[i] ? 'fn' : 'tn');
      cells[cell]++;
      return cell;
    });
    const {tp,tn,fp,fn} = cells;
    return {
      ...cells, rows,
      precision: tp + fp ? tp / (tp + fp) : null,
      recall: tp + fn ? tp / (tp + fn) : null,
      accuracy: (tp + tn) / rows.length, cost: fp + 4 * fn
    };
  }
  const sourceNames = {
    'modernrobotics.northwestern.edu': 'Modern Robotics',
    'docs.wpilib.org': 'WPILib',
    'index.ros.org': 'ROS package index',
    'github.com': 'ROS 2 documentation',
    'itl.nist.gov': 'NIST Engineering Statistics Handbook',
    'scikit-learn.org': 'scikit-learn',
    'openlearninglibrary.mit.edu': 'MIT Open Learning Library'
  };
  function sourceTitle(href) {
    const {hostname,pathname} = new URL(href);
    const name = sourceNames[hostname] || hostname;
    const page = pathname.split('/').filter(Boolean).pop();
    if (hostname === 'itl.nist.gov') return name + ' · Calibration';
    if (hostname === 'openlearninglibrary.mit.edu') return name + ' · 6.036';
    if (hostname === 'github.com') return name + ' · Time and transforms in tf2';
    return name + ' · ' + page.replace(/\.(html?|rst)$/,'').replace(/[-_]+/g,' ');
  }
  function sourcesFor(record) {
    const urls = JSON.stringify(record).match(/https:\/\/[^\s"\\<>]+/gu) || [];
    return [...new Set(urls.map(s => s.replace(/[.,;:)]+$/u,'')))];
  }
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {arm,classify,fixtures,packs,sourcesFor,sourceTitle,armCase,matrixCase,costCase};
    return;
  }

  const byId = id => document.getElementById(id);
  const el = (tag, text) => {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  };
  const number = value => (Math.abs(value) < .0005 ? 0 : value).toFixed(3);
  function updateArm() {
    const shoulder = Number(byId('shoulder').value), elbow = Number(byId('elbow').value);
    const {jointX,jointY,x,y,error} = arm(shoulder,elbow);
    for (const angle of ['shoulder','elbow']) {
      const label = byId(angle).value + '°';
      byId(angle + '-value').textContent = label;
      byId(angle).setAttribute('aria-valuetext', label);
    }
    function position(id, x, y, attributeX, attributeY) {
      byId(id).setAttribute(attributeX, 100 * x);
      byId(id).setAttribute(attributeY, 100 * y);
    }
    position('arm-first',jointX,jointY,'x2','y2');
    position('arm-joint',jointX,jointY,'cx','cy');
    position('arm-last',jointX,jointY,'x1','y1');
    position('arm-last',x,y,'x2','y2');
    position('arm-tip',x,y,'cx','cy');
    const result = 'Tip (' + number(x) + ', ' + number(y) + ') m · ' + number(error) + ' m from target.';
    byId('arm-desc').textContent = 'Shoulder at the origin. Elbow at (' + number(jointX) +
      ', ' + number(jointY) + ') m. ' + result;
    byId('arm-feedback').textContent = result + (error <= .005 ? ' Within 5 mm. Target reached!' : '');
  }
  function setArm(a,b) {
    byId('shoulder').value = a;
    byId('elbow').value = b;
    updateArm();
  }
  for (const id of ['shoulder','elbow']) byId(id).addEventListener('input', updateArm);
  byId('arm-reset').addEventListener('click', () => setArm(30,30));
  byId('arm-solve').addEventListener('click', () => setArm(0,90));

  let current;
  const percent = n => n == null ? 'undefined' : Math.round(n * 1000) / 10 + '%';
  const scoreLabel = n => (n / 100).toFixed(2);
  function updateMatrix() {
    const input = byId('threshold'), threshold = Number(input.value);
    const fixture = fixtures[current];
    const metrics = classify(fixture, threshold);
    byId('threshold-value').textContent = scoreLabel(threshold);
    input.setAttribute('aria-valuetext', scoreLabel(threshold));
    for (const cell of ['tp','fp','tn','fn']) byId(cell).textContent = metrics[cell];
    const stats = ['Precision ' + percent(metrics.precision), 'Recall ' + percent(metrics.recall),
      'Accuracy ' + percent(metrics.accuracy)];
    if (current === costCase) stats.unshift('Cost ' + metrics.cost);
    byId('matrix-feedback').textContent = stats.join(' · ') +
      (metrics.precision == null ? '. No predicted positives, so the precision denominator is zero.' : '');
    byId('matrix-rows').replaceChildren(...metrics.rows.map((cell,i) => {
      const tr = el('tr');
      tr.append(...[i,fixture.labels[i],scoreLabel(fixture.scores[i]),cell.toUpperCase()].map(t => el('td',t)));
      return tr;
    }));
  }
  function resetMatrix() { byId('threshold').value = 50; updateMatrix(); }
  byId('threshold').addEventListener('input', updateMatrix);
  byId('matrix-reset').addEventListener('click', resetMatrix);

  function study(record) {
    const sources = sourcesFor(record);
    // Keep the author's reasoning as text. Move long bare references into the numbered list.
    const paragraph = (node, text) => {
      const clean = text.replace('in offlineLab.code','shown below').replace('offlineLab.code','the offline check below');
      for (const part of clean.split(/(https:\/\/[^\s"\\<>]+)/gu)) {
        const i = sources.findIndex(url => part.startsWith(url));
        if (i === -1) { node.append(part); continue; }
        const link = el('a', '[' + (i+1) + ']');
        link.href = '#ws-source-' + i;
        link.setAttribute('aria-label', sourceTitle(sources[i]));
        node.append(link, part.slice(sources[i].length));
      }
      return node;
    };
    function steps(items,kind='ol') {
      const list = el(kind);
      for (const item of items) list.append(paragraph(el('li'),item));
      return list;
    }
    function reveal(title,...content) {
      const details = el('details');
      details.append(el('summary',title),...content);
      return details;
    }
    const section = byId('ws-study');
    section.replaceChildren();
    const principle = el('div');
    principle.className = 'ws-principle';
    principle.append(el('h3','How it works'),paragraph(el('p'), record.verifiedBoundary));
    if (record.starter.plainStart !== record.verifiedBoundary)
      principle.append(paragraph(el('p'),record.starter.plainStart));
    principle.append(paragraph(el('p'),record.analogy));
    const scope = el('div');
    if (record.technical.prerequisites.length)
      scope.append(el('p','Start with ' + record.technical.prerequisites.join(' and ').toLowerCase() + '.'));
    scope.append(paragraph(el('p'),record.technical.scope));
    const glossary = el('dl');
    for (const term of record.vocabulary) glossary.append(el('dt',term.term),el('dd',term.definition));
    section.append(principle,reveal('Assumptions and terms',scope,glossary),
      el('h3','Worked example'), steps(record.reasoningSteps),
      el('h3','Try it yourself'), steps(record.labPlan));
    if (record.offlineLab) {
      const code = el('code',record.offlineLab.code);
      const pre = el('pre');
      pre.append(code);
      section.append(reveal('Offline check · Node.js',el('p','Save this example as check.cjs. Run node check.cjs with Node.js 18 or later. A successful check exits without an assertion error.'),pre));
    }
    section.append(reveal('Check your understanding',steps(record.memoryLadder,'ul')));
    const refs = el('ol');
    sources.forEach((url,i) => {
      const a = el('a',sourceTitle(url)), li = el('li');
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.id = 'ws-source-' + i;
      li.append(a);
      refs.append(li);
    });
    section.append(el('h3','Further reading'),refs);
  }

  const catalog = new Map();
  const select = byId('ws-select'), done = byId('ws-done');
  const key = 'jr-workshop-practiced-v1';
  let practiced = new Set(), persistent = true;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(saved)) practiced = new Set(saved.filter(id => typeof id === 'string'));
  } catch { persistent = false; }
  function progress() {
    done.checked = practiced.has(current);
    const count = [...catalog.keys()].filter(id => practiced.has(id)).length;
    byId('ws-progress').textContent = count + ' of ' + catalog.size + ' practiced' +
      (persistent ? '' : ' · This visit only');
  }
  done.addEventListener('change', () => {
    if (done.checked) practiced.add(current);
    else practiced.delete(current);
    try { localStorage.setItem(key,JSON.stringify([...practiced])); }
    catch { persistent = false; }
    progress();
  });

  const caseURL = id => '?case=' + encodeURIComponent(id);
  const title = id => id.replace(/^(robotics-controls-\d+-|ai-ml-evidence-)/,'')
    .replaceAll('-',' ').replace(/\b(pid|pi|se2|2r|ece)\b/g,s => s.toUpperCase())
    .replace(/^./,s => s.toUpperCase()).replace('Kmeans','K-means');
  const padded = n => String(n).padStart(2,'0');
  let loadNotice = '';
  function show(focus=false) {
    const ids = [...catalog.keys()];
    const requested = new URLSearchParams(location.search).get('case');
    current = catalog.has(requested) ? requested : ids[0];
    const note = byId('ws-note');
    note.textContent = loadNotice + (requested && requested !== current ?
      ' This case is unavailable. Showing the first available case.' : '');
    note.hidden = !note.textContent;
    if (!current) return;
    const {group,record} = catalog.get(current), index = ids.indexOf(current);
    select.value = current;
    document.title = title(current) + ' | Robotics & AI workshop';
    byId('ws-group').textContent = group + ' / Case ' + padded(index+1);
    byId('ws-question').textContent = record.essentialQuestion;
    byId('ws-arm').hidden = current !== armCase;
    byId('ws-classifier').hidden = !Object.hasOwn(fixtures,current);
    if (current === armCase) setArm(30,30);
    if (Object.hasOwn(fixtures,current)) {
      byId('matrix-task').textContent = current === matrixCase ?
        'A score at or above the cutoff predicts positive. These ten sample scores reproduce the example at 0.50. Can you eliminate every false alarm without losing a true positive?' :
        'Each false alarm costs 1 and each miss costs 4. Scores equal to the cutoff count as positive. Find the lowest cost for these six examples.';
      resetMatrix();
    }
    for (const details of document.querySelectorAll('.ws-experiment details')) details.open = false;
    study(record);
    progress();
    for (const [name,offset] of [['ws-prev',-1],['ws-next',1]]) {
      const target = ids[index+offset], a = byId(name);
      a.hidden = !target;
      if (target) a.href = caseURL(target);
      else a.removeAttribute('href');
    }
    for (const a of document.querySelectorAll('.ws-top [data-case]')) {
      if (a.getAttribute('href') === caseURL(current)) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    }
    byId('ws-case').hidden = false;
    if (focus) {
      byId('ws-question').focus({preventScroll:true});
      // Keep the selector and case title below the shared sticky header.
      window.scrollTo({top:0, behavior:'instant'});
    }
  }
  function navigate(id, focus=true) {
    if (!catalog.has(id)) return;
    if (id !== current) history.pushState(null,'',caseURL(id));
    show(focus);
  }
  async function init() {
    const results = await Promise.allSettled(packs.map(async ([,path]) => {
      const res = await fetch(path);
      if (!res.ok) throw Error(path);
      return res.json();
    }));
    select.replaceChildren();
    results.forEach((result,i) => {
      if (result.status !== 'fulfilled') return;
      const group = packs[i][0];
      const options = el('optgroup');
      options.label = group;
      for (const [id,record] of Object.entries(result.value)) {
        catalog.set(id,{group,record});
        const option = el('option',padded(catalog.size) + ' · ' + title(id));
        option.value = id;
        options.append(option);
      }
      select.append(options);
    });
    if (!catalog.size) {
      byId('ws-note').hidden = false;
      byId('ws-note').textContent = 'The workshop could not load its cases. Check your connection and reload the page.';
      return;
    }
    if (results.some(r => r.status === 'rejected')) loadNotice = 'Some cases could not load. Reload to retry.';
    select.disabled = false;
    // Keep focus in the native selector so keyboard users can move through its options.
    select.addEventListener('change', () => navigate(select.value,false));
    byId('main').addEventListener('click',event => {
      const a = event.target.closest('a[data-case]');
      if (!a || event.button || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const id = new URL(a.href).searchParams.get('case');
      if (!catalog.has(id)) return;
      event.preventDefault();
      navigate(id);
    });
    window.addEventListener('popstate', () => {
      // Source anchors also create history entries. Preserve the active experiment for those.
      const requested = new URLSearchParams(location.search).get('case');
      if ((catalog.has(requested) ? requested : catalog.keys().next().value) !== current) show();
    });
    show();
  }
  init();
})();
