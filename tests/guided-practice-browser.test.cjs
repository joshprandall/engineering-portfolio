'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const playwright = require('playwright');


const engine = process.env.PORTFOLIO_BROWSER_ENGINE || 'chromium';
const root = path.resolve(process.env.PORTFOLIO_RUNTIME_ROOT || path.join(__dirname,'..'));
const output = path.resolve(process.env.PORTFOLIO_QA_DIR || 'visual-qa/guided',engine);
const mime = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.json':'application/json',
  '.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.svg':'image/svg+xml','.woff2':'font/woff2',
  '.mp4':'video/mp4','.mp3':'audio/mpeg','.wav':'audio/wav','.ogg':'audio/ogg'};
const server = http.createServer((req,res) => {
  let file;
  try { file = path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://localhost').pathname)); }
  catch { res.writeHead(400).end(); return; }
  if (!file.startsWith(root+path.sep)) { res.writeHead(403).end(); return; }
  if (!fs.statSync(file,{throwIfNoEntry:false})?.isFile()) { res.writeHead(404).end(); return; }
  res.setHeader('Content-Type',mime[path.extname(file)] || 'application/octet-stream');
  const stream = fs.createReadStream(file);
  stream.on('error', () => res.destroy());
  res.on('close', () => stream.destroy());
  stream.pipe(res);
});

async function checkViewport(browser,base,mobile) {
  const name = mobile?'phone':'desktop';
  const ctx=await browser.newContext({viewport:mobile?{width:390,height:844}:{width:1440,height:900},
    isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
  const network=[],errors=[],syllabus=[];
  await ctx.route('https://**/*',route=>{
    const url = route.request().url();
    if(url.includes('youtube-nocookie.com')) network.push(url);
    return route.abort();
  });
  await ctx.route(/\.(mp4|mp3|ogg|wav)(\?.*)?$/,route=>route.abort());
  const page=await ctx.newPage();
  page.on('request',r=>{
    if(new URL(r.url()).pathname==='/assets/learning-academy.json')syllabus.push(r.frame().url());
  });
  page.setDefaultTimeout(15000);
  page.setDefaultNavigationTimeout(45000);
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400 && r.url().startsWith(base) && !r.url().endsWith('favicon.ico'))errors.push(r.url())});
  const el=s=>page.locator(s);
  const go = async href=>{
    await page.goto(base+href,{waitUntil:'domcontentloaded'});
    // The site adds its study plan after the core lesson mounts. Confirm the
    // intended plan has loaded before navigating away from fast direct links.
    if(new URL(page.url()).pathname.endsWith('/lesson.html')) {
      const id=new URL(page.url()).searchParams.get('lesson');
      await el('#study-plan .academy-lesson-contract[data-lesson="'+id+'"]').waitFor({state:'attached'});
    }
  };
  const shot = n=>page.screenshot({path:path.join(output,name+'-'+n+'.png')});
  const fit = async step=>{
    // Measure after the destination has loaded its fonts and laid out the header.
    await page.evaluate(async()=>{
      await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    });
    const gap=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
    assert.ok(gap<=1,name+' '+step+' overflow by '+gap+'px');
  };
  try {
    await go('learn.html');
    await el('.academy-overview').waitFor({state:'attached'});
    await el('a[href="learn-workshop.html"]').first().waitFor();
    if (process.env.PORTFOLIO_OSU_PREVIEW==='1') {
      await page.waitForFunction(()=>window.SolarNavigation?.revision===7);
      await page.evaluate(()=>window.SolarNavigationLoader.ready.then(()=>true));
      assert.equal(await el('.solar-shell .fallback-links a').count(),7);
      assert.equal(await page.evaluate(()=>typeof window.SiteAudio?.suppressed),'boolean');
    }
    const slider=el('#lp-arrivals'),forecast=el('#lp-forecast');
    await slider.fill('100');
    assert.match(await forecast.innerText(),/stays at 1,200 jobs/);
    await slider.press('End');
    assert.match(await forecast.innerText(),/2,100 jobs/);
    assert.equal(await el('[data-queue-line]').getAttribute('d'),'M48 148L117 84L324 36');
    await slider.fill('80');
    assert.match(await forecast.innerText(),/another 60 seconds/);
    await el('.lp-demo').evaluate(node=>node.scrollIntoView({block:'center'}));
    await fit('learn home');await shot('demo');
    await el('a[href="learn-workshop.html"]').first().click();
    await el('#ws-question').waitFor();
    assert.equal(await el('#ws-select option').count(),48);
    await fit('workshop entry');
    await go('learn-browse.html?show=guided#discover');
    await el('#record-filter').waitFor();
    const count=async()=>parseInt(await el('#result-count').textContent(),10);
    const expected=await page.evaluate(()=>Object.keys(window.LearnCases).length+8);
    assert.equal(await count(),expected);
    await el('#record-filter').selectOption('source');assert.equal(await count(),1400);
    await el('#record-filter').selectOption('activity');assert.equal(await count(),6600);
    await el('#record-filter').selectOption('due');assert.equal(await count(),0);
    await el('#record-filter').selectOption('cases');
    assert.equal(await count(),await page.evaluate(()=>{
      const P=window.LearnPractice;
      return window.JR_KNOWLEDGE.lessons.filter(l=>P.caseRecord(l)===l ||
        (!l.verification?.parentLessonId && P.application(l))).length;
    }));
    assert.equal(await el('.lesson-card').first().getAttribute('data-entry'),'practice');
    await el('#record-filter').selectOption('labs');assert.equal(await count(),await page.evaluate(()=>LearnLabIds.length));
    assert.equal(await el('.lesson-card').first().getAttribute('data-entry'),'lab');
    await el('#record-filter').selectOption('models');
    assert.equal(await count(),64);
    assert.equal(await el('.lesson-card').first().getAttribute('data-entry'),'lab');
    await el('#record-filter').selectOption('video');
    assert.equal(await el('.lesson-card').first().getAttribute('data-entry'),'video');
    await el('#record-filter').selectOption('guided');
    assert.equal(await el('[data-popout="1"]').count(),0);
    await el('#knowledge-search').fill('processes signals');
    await el('[data-lesson="cloud-linux-processes"]').waitFor();
    await fit('filter');await shot('filter');
    await el('[data-lesson="cloud-linux-processes"] h3').click();
    await el('.lesson-title').waitFor();
    await el('#prior-skills').waitFor();
    await fit('overview');await shot('overview');
    await el('[data-lesson-view="practice"]').click();
    const text='A normal exit can produce 143. <strong>My notes</strong>';
    await el('[data-response]').fill(text);
    await el('[data-show-step]').click();
    assert.equal(await el('#lp-steps li:visible').count(),1);
    await el('[data-show-all]').click();
    assert.equal(await el('#lp-steps li:visible').count(),5);
    await el('[data-review-days="3"]').click();
    const plan=await page.evaluate(()=>JSON.parse(localStorage.getItem('jr-knowledge-review-plan-v1'))['cloud-linux-processes']);
    assert.equal(plan.days,3);
    assert.equal(plan.source,'manual');
    assert.equal(await page.evaluate(()=>localStorage.getItem('jr-knowledge-recall-v1')),null);
    await el('[data-show-step]').click();
    assert.equal(await el('#lp-steps li:visible').count(),0);
    await el('[data-lesson-view="overview"]').click();
    await el('[data-lesson-view="practice"]').click();
    assert.equal(await el('[data-response]').inputValue(),text);
    await el('[data-investigation]').scrollIntoViewIfNeeded();
    await fit('investigation'); await shot('investigation');
    const original=await page.evaluate(()=>LearnCases['cloud-linux-processes'].checks[0]);
    const choices = el('.quiz-options button');
    const displayed = (await choices.allTextContents()).map(s=>s.slice(3));
    const correct=displayed.indexOf(original.options[original.answer]);
    assert.ok(correct>=0);
    const wrong=(correct+1)%displayed.length;
    await choices.nth(wrong).click();
    assert.match(await el('#quiz-feedback').innerText(),/^Not quite\./);
    assert.deepEqual(await el('[data-option-explanations] li').allTextContents(),
      displayed.map(s=>original.optionExplanations[original.options.indexOf(s)]));
    await el('[data-quiz-retry]').click();
    await choices.nth(correct).click();
    assert.match(await el('#quiz-feedback').innerText(),/^Correct\./);
    await el('[data-quiz-go]').last().click();
    await fit('check');
    await page.evaluate(()=>PortfolioTheme.setTheme('light'));
    await shot('practice');
    await el('[data-lesson-view="lab"]').click();
    await el('[data-lab-notes]').fill('Compare status and termination.');
    await el('[data-lesson-view="video"]').click();
    assert.equal(network.length,0);
    await fit('video');
    await el('[data-video-load]').click();
    assert.match(await el('[data-video-slot] iframe').getAttribute('src'),/^https:\/\/www.youtube-nocookie.com\/embed\/lP7xoqkqDZQ\?/);
    await el('[data-video-stop]').click();
    assert.equal(await el('[data-video-slot] iframe').count(),0);
    await el('.video-curator summary').click();
    await el('[data-video-url]').fill('https://invalid.example/?v=26QPDBe-NB8');
    await el('[data-pin-video]').click();
    assert.match(await el('[data-video-status]').innerText(),/could not/);
    await el('[data-video-url]').fill('https://youtu.be/26QPDBe-NB8?t=2');
    await el('[data-pin-video]').click();
    assert.equal(await el('[data-video-load]').getAttribute('data-video-load'),'26QPDBe-NB8');
    await el('.video-curator summary').click();
    await el('[data-clear-video]').click();
    assert.equal(await el('[data-video-load]').getAttribute('data-video-load'),'lP7xoqkqDZQ');
    await el('[data-lesson-view="lab"]').click();
    assert.equal(await el('[data-lab-notes]').inputValue(),'Compare status and termination.');
    await go('lesson.html?lesson=cloud-url-journey&view=video');
    await el('[data-video-load]').waitFor();
    await el('[data-lesson-view="overview"]').click();
    assert.match(await el('#essential-question').innerText(),/hostname resolves/);
    if(mobile)await page.setViewportSize({width:320,height:720});
    await fit('legacy reader');
    const priorLoads=syllabus.length;
    await go('learn-labs.html?lesson=cloud-subnetting&view=lab&standalone=1');
    await el('[data-flagship-experiment]').waitFor();
    await el('.academy-lesson-contract[data-lesson="cloud-subnetting"]').waitFor({state:'attached'});
    if(!process.env.PORTFOLIO_OSU_PREVIEW || process.env.PORTFOLIO_OSU_LAYOUT==='1'){
      assert.equal(syllabus.length-priorLoads,1,'Only the destination lesson needs syllabus data');
      assert.match(syllabus.at(-1),/lesson\.html\?lesson=cloud-subnetting/);
    }
    assert.match(page.url(),/lesson\.html\?lesson=cloud-subnetting&view=lab&standalone=1/);
    await fit('legacy lab');
    await go('lesson.html?lesson=math-eigen&view=video');
    assert.equal(await el('[data-video-load]').getAttribute('data-video-load'),'cdZnhQjJu4I');
    assert.match(await el('[data-lecture]').getAttribute('href'),/^https:\/\/ocw\.mit\.edu\/.+eigenvalues-and-eigenvectors\/$/);
    await el('[data-video-load]').click();
    assert.match(await el('[data-video-slot] iframe').getAttribute('src'),/embed\/cdZnhQjJu4I/);
    await el('[data-video-stop]').click();
    await fit('MIT lecture');
    await go('lesson.html?lesson=math-derivatives&view=lab');
    await el('.lp-prior summary').click();
    assert.match(await el('.lp-prior h3').innerText(),/./);
    assert.ok(await el('.lp-prior li').count()>=4);
    await fit('prior lab');
    await go('lesson.html?lesson=advanced-cache-latency&view=lab');
    const result=el('.lp-model [data-conclusion]');
    assert.match(await result.innerText(),/= 6 ns/);
    await el('#lp-var-1').fill('2.5');
    assert.match(await result.innerText(),/= 4 ns/);
    assert.equal(await el('.lp-measure strong').first().textContent(), '2 ns');
    await el('#lp-var-2').press('Home');
    assert.match(await result.innerText(),/below lookup/);
    await el('[data-model-reset]').click();
    assert.match(await result.innerText(),/= 6 ns/);
    await el('.lp-model').evaluate(node=>node.scrollIntoView({block:'center'}));
    await fit('interactive example');await shot('model');
    const number=el('[data-number]'),feedback=el('[data-result]');
    await number.fill(' ');
    await el('[data-transfer] [type="submit"]').click();
    assert.match(await feedback.innerText(),/Enter a number/);
    await number.fill('3');
    await number.press('Enter');
    assert.match(await feedback.innerText(),/^Try again/);
    assert.ok(!await el('[data-plot]').isVisible());
    await number.fill('4,0');
    await number.press('Enter');
    assert.match(await feedback.innerText(),/^Correct/);
    await el('[data-plot]').click();
    assert.equal(await el('#lp-var-1').inputValue(),'2.5');
    await el('[data-next-problem]').click();
    assert.equal(await number.inputValue(),'');
    await el('[data-solution]').click();
    assert.match(await feedback.innerText(),/Solution. 5 ns/);
    await fit('calculation');await shot('calculation');
    await go('lesson.html?lesson=physics-energy&view=practice');
    await el('[data-investigation="physics-energy"]').waitFor();
    assert.equal(await el('[data-response]').inputValue(),'');
    await el('[data-show-step]').click();
    assert.equal(await el('#lp-steps li:visible').count(),1);
    await fit('loaded investigation');
    await go('lesson.html?lesson=cloud-v09-failure-analysis-lab-why-terraform-keeps-state&view=practice');
    const activity=el('[data-source-case="cloud-terraform-state"]');
    await activity.locator('summary').click();
    const explanation=await page.evaluate(()=>JR_KNOWLEDGE.lessons.find(l=>l.id==='cloud-terraform-state').explanation.split('\n')[0]);
    assert.ok((await activity.innerText()).includes(explanation));
    assert.match(await activity.locator('a').getAttribute('href'),/cloud-terraform-state&view=explain/);
    await fit('derived case');
    const hasSource=await page.evaluate(()=>!!LearnCases['cloud-terraform-state']);
    if(hasSource){
      await el('[data-quiz-go]').last().click();
      assert.match(await el('[data-source-question] a').getAttribute('href'),/cloud-terraform-state/);
    }
    await activity.locator('a').click();
    await el('#concept').waitFor();
    await el('.academy-lesson-contract[data-lesson="cloud-terraform-state"]').waitFor({state:'attached'});
    await fit('source after activity');

    // One video can serve several source lessons. Follow its search result
    // so the check exercises whichever member represents the group.
    await go('learn-browse.html?show=video#discover');
    await el('#record-filter').waitFor();
    assert.equal(await el('#record-filter').inputValue(),'video');
    assert.equal(await count(),618);
    const cards=el('.lesson-card[data-entry="video"]');
    assert.ok(await cards.count()>0);
    assert.equal(await cards.count(),await el('.lesson-card').count());
    await cards.first().evaluate(n=>n.scrollIntoView({block:'center'}));
    if (mobile) assert.ok(await cards.first().evaluate(n=>
      document.querySelector('.search-stage').getBoundingClientRect().bottom<=n.getBoundingClientRect().top));
    await fit('topic collection');await shot('videos');
    const search=el('#knowledge-search');
    assert.match(await search.getAttribute('placeholder'),/video title or channel/i);
    await search.fill('Jakob Jenkov');
    const channelCount=await count();
    assert.ok(channelCount>0 && channelCount<618);
    const channelIds=await cards.evaluateAll(nodes=>nodes.map(n=>n.dataset.lesson));
    await search.fill('Race Conditions in Java Multithreading');
    assert.equal(await count(),1);
    const sampleId=await cards.getAttribute('data-lesson');
    assert.ok(channelIds.includes(sampleId));
    await cards.locator('h3').click();
    await el('.academy-lesson-contract[data-lesson="'+sampleId+'"]').waitFor({state:'attached'});
    const app=await page.evaluate(id=>{
      const lesson=JR_KNOWLEDGE.lessons.find(l=>l.id===id);
      return {...LearnPractice.application(lesson),why:lesson.why};
    },sampleId);
    assert.equal(app.video.youtubeId,'RMR75VzYoos');
    assert.equal(app.why,app.focus);
    assert.equal(await el('[data-video-load]').getAttribute('data-video-load'),app.video.youtubeId);
    assert.equal(await el('[data-video-slot] iframe').count(),0);
    assert.equal(await el('.video-meta h3').textContent(),app.video.title);
    assert.ok((await el('.video-meta').innerText()).includes(app.video.why));
    const prompts=await el('#video-prompts .video-prompts').innerText();
    for(const text of [app.problem,app.focus,app.pitfall])assert.ok(prompts.includes(text));
    await el('[data-video-load]').click();
    assert.ok((await el('[data-video-slot] iframe').getAttribute('src')).includes('/embed/'+app.video.youtubeId+'?'));
    await el('[data-video-stop]').click();
    assert.equal(await el('[data-video-slot] iframe').count(),0);
    const related=await el('[data-entry="video"][data-open]').evaluateAll(nodes=>nodes.map(n=>n.dataset.open));
    for(const id of related)assert.ok(id!==sampleId && Object.hasOwn(app.connections,id));
    await fit('shared topic video');
    await el('.video-meta').evaluate(n=>n.scrollIntoView({block:'start'}));
    await shot('topic');

    await el('[data-lesson-view="explain"]').click();
    const example=await el('.application-example').textContent();
    assert.ok(example.includes(app.problem) && example.includes(app.solution));
    await el('[data-lesson-view="practice"]').click();
    assert.equal(await el('#lp-problem').textContent(),app.problem);
    const steps=el('#lp-steps li:visible');
    assert.equal(await steps.count(),0);
    await el('[data-show-step]').click();
    assert.deepEqual(await steps.locator('strong').allTextContents(),['Hint']);
    await el('[data-show-all]').click();
    assert.deepEqual(await steps.locator('strong').allTextContents(),['Hint','Solution','Common mistake']);
    assert.deepEqual(await steps.locator('p').allTextContents(),[app.focus,app.solution,app.pitfall]);
    assert.equal(await el('.quiz h3').textContent(),app.check.q);
    const options=(await choices.allTextContents()).map(s=>s.slice(3));
    assert.deepEqual([...options].sort(),[...app.check.options].sort());
    await choices.nth(options.indexOf(app.check.options[app.check.answer])).click();
    assert.match(await el('#quiz-feedback').innerText(),/^Correct\./);
    assert.deepEqual(await el('[data-option-explanations] li').allTextContents(),
      options.map(s=>app.check.optionExplanations[app.check.options.indexOf(s)]));
    await fit('applied check');
    await go('lesson.html?lesson=cloud-v05-documentation-only-ipv4-ranges&view=video');
    assert.match(await el('[data-video-chapter]').textContent(),/4:37/);
    const fallback=new URL(await el('[data-companion-source] a[href^="https://www.youtube.com/watch"]').getAttribute('href'));
    assert.equal(fallback.searchParams.get('t'),'277s');
    assert.equal(await el('[data-video-slot] iframe').count(),0);
    await el('[data-video-load]').click();
    const chapter=new URL(await el('[data-video-slot] iframe').getAttribute('src'));
    assert.equal(chapter.pathname,'/embed/c1vm8CE6Ci8');
    assert.equal(chapter.searchParams.has('start'),false);
    await el('[data-video-stop]').click();
    assert.equal(await el('[data-video-slot] iframe').count(),0);
    await el('[data-local-play]').click();
    // Reduced-motion visits get manual steps. Timed playback requires an explicit click.
    assert.equal(await el('.lp-story [data-toggle]').innerText(),'Play');
    await el('.lp-story [data-next]').click();
    assert.match(await el('.lp-story-head span').innerText(),/Step 2 of/);
    await el('.lp-story [data-toggle]').click();
    await page.waitForFunction(()=>document.querySelector('.lp-story [data-toggle]')?.textContent==='Pause');
    await el('.lp-story [data-toggle]').click();
    await el('.lp-story [data-back]').click();
    assert.match(await el('.lp-story-head span').innerText(),/Step 1 of/);
    await el('.lp-story input[type=range]').press('End');
    assert.equal(await el('.lp-story [data-toggle]').innerText(),'Replay');
    await fit('local walkthrough');await shot('walkthrough');
    await el('[data-video-stop]').click();
    assert.equal(await el('.lp-story').count(),0);
    await el('[data-video-load]').click();
    await el('[data-retry-video]').click();
    assert.equal(await el('[data-video-slot] iframe').count(),1);
    await el('[data-local-play]').click();
    assert.equal(await el('[data-video-slot] iframe').count(),0);
    await el('[data-finish]').click();
    await el('.quiz-options button').first().waitFor();
    assert.equal(await el('.lp-story').count(),0);
    await el('[data-lesson-view="video"]').click();
    await el('.video-curator summary').click();
    await el('[data-video-url]').fill('https://youtu.be/lP7xoqkqDZQ');
    await el('[data-pin-video]').click();
    await el('[data-video-load]').click();
    const pinned=new URL(await el('[data-video-slot] iframe').getAttribute('src'));
    assert.equal(pinned.pathname,'/embed/lP7xoqkqDZQ');
    assert.equal(pinned.searchParams.has('start'),false);
    assert.equal(await el('[data-video-chapter]').count(),0);
    await el('[data-video-stop]').click();
    assert.deepEqual(errors,[]);
    console.log('PASS',engine,name,'filters, checks, video choice, lab notes, legacy routes');
  } catch(e) {
    console.error('Reader failures',errors, page.url());
    await shot('failure').catch(()=>{});
    throw e;
  } finally { await ctx.close(); }
}
(async () => {
  fs.mkdirSync(output,{recursive:true});
  await new Promise(resolve => server.listen(0,'127.0.0.1',resolve));
  const base = 'http://127.0.0.1:'+server.address().port+'/';
  const browser = await playwright[engine].launch({headless:true,
    executablePath:process.env.PORTFOLIO_BROWSER_EXECUTABLE || undefined,
    ...(engine==='chromium' ? {args:['--no-sandbox','--disable-dev-shm-usage']} : {})});
  try {
    for (const mobile of [false,true]) await checkViewport(browser,base,mobile);
  } finally { await browser.close(); }
})().catch(err => { console.error(err); process.exitCode=1; }).finally(() => server.close());
