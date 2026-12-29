// The bundled cases and both instruments work without external services.
// Run once per Playwright engine with PORTFOLIO_BROWSER_ENGINE=chromium or webkit.
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const playwright = require('playwright');
const {armCase,matrixCase,costCase,packs} = require('../learning-workshop.js');

const engine = process.env.PORTFOLIO_BROWSER_ENGINE || 'chromium';
const root = path.resolve(process.env.PORTFOLIO_RUNTIME_ROOT || path.join(__dirname,'..'));
const output = path.resolve(process.env.PORTFOLIO_QA_DIR || 'visual-qa/workshop',engine);
const cases = Object.assign({}, ...packs.map(([,file]) => JSON.parse(fs.readFileSync(path.join(root,file),'utf8'))));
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
  const name = mobile ? 'phone' : 'desktop';
  const viewport = mobile ? {width:390,height:844} : {width:1440,height:1000};
  const ctx = await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
  await ctx.route('https://**/*',r => r.abort());
  // The dedicated media suite covers the shared audio and video decoders.
  await ctx.route(/\.(?:mp4|mp3|ogg|wav)(?:\?.*)?$/i,r => r.abort());
  const page = await ctx.newPage();
  page.setDefaultTimeout(12000);
  page.setDefaultNavigationTimeout(30000);
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('response', r => {
    if (r.status() >= 400 && r.url().startsWith(base) && !r.url().endsWith('/favicon.ico'))
      errors.push(r.status()+' '+r.url());
  });
  const loc = sel => page.locator(sel);
  const picker = loc('#ws-select');
  async function open(id) {
    await page.goto(base+'learn-workshop.html?case='+id,{waitUntil:'domcontentloaded'});
    await loc('#ws-question').waitFor();
    assert.equal(await picker.inputValue(),id);
  }
  async function fit(label) {
    const offenders = await page.evaluate(() => {
      const nodes = document.querySelectorAll('.workshop, .workshop :is(h1,h2,p,li,pre,table,svg,button,section,input,select)');
      return [...nodes].filter(e => {
        const rect = e.getBoundingClientRect();
        return rect.width && (rect.left < -1 || rect.right > innerWidth+1 ||
          (!['SELECT','INPUT'].includes(e.tagName) && e.scrollWidth > e.clientWidth+2));
      }).map(e => e.id || e.className || e.tagName);
    });
    assert.deepEqual(offenders,[],label+' overflow at '+page.viewportSize().width+'px: '+offenders.join(', '));
  }
  async function capture(id) {
    await page.screenshot({path:path.join(output,name+'-'+id+'.png'),animations:'disabled'});
  }

  await open(armCase);
  assert.equal(await picker.locator('option').count(),48);
  assert.equal(await loc('main').count(),1);
  assert.ok(await loc('#ws-arm').isVisible());
  await fit('arm'); await capture('arm');
  const before = await loc('#arm-tip').getAttribute('cx');
  await loc('#shoulder').press('ArrowRight');
  assert.notEqual(before,await loc('#arm-tip').getAttribute('cx'));
  await loc('#arm-solve').click();
  assert.match(await loc('#arm-feedback').innerText(),/0\.400, 0\.300.*Target reached/);
  await loc('#arm-reset').click();
  assert.equal(await loc('#elbow').inputValue(),'30');
  await loc('#ws-done').check();
  await page.reload({waitUntil:'domcontentloaded'});
  await loc('#ws-question').waitFor();
  assert.ok(await loc('#ws-done').isChecked());
  await loc('#ws-next').click();
  assert.equal(await picker.inputValue(),Object.keys(cases)[1]);
  assert.ok(!await loc('#ws-done').isChecked());
  await page.goBack();
  await page.waitForFunction(id => document.querySelector('#ws-select').value === id,armCase);
  assert.ok(await loc('#ws-done').isChecked());
  await loc('.ws-top a[data-case]').last().click();
  assert.equal(await picker.inputValue(),matrixCase);
  assert.match(await loc('#matrix-feedback').innerText(),/Precision 75%.*Recall 75%.*Accuracy 80%/);
  await loc('[data-theme-toggle]').first().click();
  assert.equal(await loc('html').getAttribute('data-theme'),'light');
  // Verify the light-mode table itself. Dark numerals can mask unreadable inherited labels.
  const contrast = await page.evaluate(() => {
    function luminance(value) {
      const rgb = value.match(/[\d.]+/g).slice(0,3).map(Number).map(n => n / 255)
        .map(s => s <= .04045 ? s/12.92 : ((s+.055)/1.055) ** 2.4);
      return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2];
    }
    const bg = luminance(getComputedStyle(document.querySelector('#ws-classifier')).backgroundColor);
    return [...document.querySelectorAll('.ws-matrix :is(th,td,caption)')].map(node => {
      const fg = luminance(getComputedStyle(node).color);
      return (Math.max(fg,bg)+.05)/(Math.min(fg,bg)+.05);
    });
  });
  assert.ok(contrast.length && contrast.every(value => value >= 4.5),'Check light-mode table contrast');
  await fit('matrix'); await capture('matrix');
  await loc('#threshold').press('End');
  assert.match(await loc('#matrix-feedback').innerText(),/undefined/);
  await loc('#matrix-reset').click();
  assert.equal(await loc('#tp').innerText(),'3');
  await picker.selectOption(costCase);
  await loc('#threshold').fill('30');
  assert.match(await loc('#matrix-feedback').innerText(),/Cost 2 /);
  await loc('#threshold').press('ArrowRight');
  assert.match(await loc('#matrix-feedback').innerText(),/Cost 6 /);
  await loc('#ws-classifier summary').click();
  assert.equal(await loc('#matrix-rows tr').count(),6);
  if (mobile) await page.setViewportSize({width:320,height:740});
  await fit('cost table');
  await picker.focus();
  for (const [id,record] of Object.entries(cases)) {
    await picker.selectOption(id);
    assert.equal(await loc('#ws-question').textContent(),record.essentialQuestion);
    assert.equal(new URL(page.url()).searchParams.get('case'),id);
    assert.ok(await loc('#ws-study a[href^="https:"][rel~="noopener"]').count());
    await loc('#ws-study details').evaluateAll(nodes => nodes.forEach(e => { e.open = true; }));
    await fit(id);
  }
  assert.equal(await loc('#ws-next').isVisible(),false);
  assert.deepEqual(errors,[]);
  await ctx.close();
  console.log('PASS',engine,name,'48 workshop cases, two experiments, threshold cost model and saved practice');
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
