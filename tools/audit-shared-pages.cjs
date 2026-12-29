// Run with node tools/audit-shared-pages.cjs > audit.jsonl after building the runtime.
// This is a local smoke audit, not an accessibility certification or a real-network benchmark.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {chromium} = require('playwright');
const repo = path.resolve(__dirname, '..');
const root = path.resolve(process.env.PORTFOLIO_RUNTIME_ROOT || path.join(repo, 'staging/website-2.0-runtime'));
const manifest = JSON.parse(fs.readFileSync(path.join(repo, 'manifests/site-routes.json')));
const paths = manifest.routes.map(row => row.path);
const json = row => console.log(JSON.stringify(row));
const staticCheck = file => {
  const html = fs.readFileSync(path.join(root, file), 'utf8');
  return {file, title: /<title[^>]*>\s*[^<\s]/i.test(html), lang: /<html\b[^>]*\blang\s*=/i.test(html),
    viewport: /<meta\b[^>]*\bname=["']viewport/i.test(html), main: /<main\b/i.test(html),
    lockedZoom: /<meta\b[^>]*(?:user-scalable\s*=\s*(?:0|no)|maximum-scale\s*=\s*1(?:\.0)?(?:\s|,|["']))/i.test(html),
    shared: /src=["'](?:\.\/)?site-navigation\.js/i.test(html)};
};
const mime = {'.js':'text/javascript','.css':'text/css','.html':'text/html','.json':'application/json',
  '.jpg':'image/jpeg','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png',
  '.woff2':'font/woff2','.mp4':'video/mp4','.mp3':'audio/mpeg','.ogg':'audio/ogg'};
const server = http.createServer((req, res) => {
  try {
    const file = decodeURIComponent(new URL(req.url, 'http://localhost').pathname).slice(1);
    const abs = path.resolve(root, file.endsWith('/') ? file + 'index.html' : file);
    if (!abs.startsWith(root + path.sep) || !fs.statSync(abs).isFile()) throw Error();
    res.writeHead(200, {'Content-Type': mime[path.extname(abs)] || 'application/octet-stream'});
    const stream = fs.createReadStream(abs);
    stream.on('error', () => res.destroy());
    res.on('close', () => stream.destroy());
    stream.pipe(res);
  } catch { res.writeHead(404).end(); }
});
async function audit(browser, base, file, width) {
  const phone = width < 700;
  const page = await browser.newPage({viewport: {width, height:phone ? 844 : 960}, isMobile:phone, hasTouch:phone,
    reducedMotion:'reduce', serviceWorkers:'block'});
  const row = {file,width,errors:[],missing:[]};
  page.on('pageerror', err => row.errors.push(err.message.slice(0,120)));
  page.on('response', res => { if (res.url().startsWith(base) && res.status() >= 400) row.missing.push(new URL(res.url()).pathname); });
  page.setDefaultTimeout(9000);
  await page.route('**/*', r => r.request().url().startsWith(base) ? r.continue() : r.abort());
  try {
    const target = file === 'lesson.html' ? 'lesson.html?lesson=advanced-cache-latency&view=lab' : file;
    await page.goto(base + target, {waitUntil:'domcontentloaded', timeout:32000});
    await page.locator('header [data-nav-owner]').waitFor({state:'attached'});
    const dynamic = {'project-learning-library.html':'#ld', 'security-research.html':'#security-tool-category',
      'learn-browse.html':'#knowledge-search', 'learn-paths.html':'#vnext-path-band','lesson.html':'.lp-model',
      'learn-glossary.html':'#more-terms'};
    if(dynamic[file])await page.locator(dynamic[file]).first().waitFor({state:'visible'});
    await page.evaluate(async () => {
      await document.fonts.ready;
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
    });
    Object.assign(row, await page.evaluate(() => {
      const all = s => Array.from(document.querySelectorAll(s));
      const visible = e => e.checkVisibility({visibilityProperty:true}) && e.getClientRects().length > 0;
      const sizes = performance.getEntriesByType('resource').filter(e => e.name.startsWith(location.origin + '/') &&
        ['script','link','fetch','xmlhttprequest'].includes(e.initiatorType)).map(e => e.decodedBodySize);
      const ids = all('[id]').map(e => e.id);
      const nav = performance.getEntriesByType('navigation')[0];
      const links = all('a.skip[href^="#"]');
      const section = document.querySelector('.learn-page-nav a[aria-current="page"]');
      const rail = section?.parentElement.getBoundingClientRect(), tab = section?.getBoundingClientRect();
      return {main:all('main').filter(visible).length, h1:all('h1').filter(visible).length,
        sectionVisible:!tab?.width || tab.left>=rail.left-2 && tab.right<=rail.right+2,
        skipTarget:links.length === 1 && document.getElementById(links[0].hash.slice(1))?.tagName === 'MAIN',
        alt:all('img:not([alt]):not([aria-hidden="true"])').filter(visible).map(e => e.src.split('/').pop()),
        referenced:all('[aria-labelledby],[aria-describedby],[aria-controls]').filter(visible).flatMap(e =>
          ['aria-labelledby','aria-describedby','aria-controls'].flatMap(k =>
            (e.getAttribute(k) || '').split(/\s+/).filter(id => id && !document.getElementById(id)))),
        duplicate:[...new Set(ids.filter((id, i) => id && ids.indexOf(id)!==i))],
        overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth), nodes:document.getElementsByTagName('*').length,
        dcl:Math.round(nav.domContentLoadedEventEnd), sourceBytes:sizes.reduce((s,v)=>s+v,0),
        current:all('header #primary-nav a[aria-current]').map(e=>e.getAttribute('href')),
        hiddenMenu:!visible(document.getElementById('primary-nav'))};
    }));
    const cdp = await page.context().newCDPSession(page);
    const ax = await cdp.send('Accessibility.getFullAXTree');
    const interactive = /^(button|link|textbox|combobox|slider|switch|checkbox|radio|spinbutton|searchbox|tab|DisclosureTriangle)$/;
    row.unnamed = [];
    for (const node of ax.nodes.filter(n => !n.ignored && interactive.test(n.role.value) && !n.name?.value?.trim())) {
      const {node: el} = await cdp.send('DOM.describeNode',{backendNodeId:node.backendDOMNodeId});
      row.unnamed.push([el.localName,...el.attributes].join(' ').slice(0,145));
    }
    await cdp.detach();
    const menu = page.locator('header [data-nav-owner]');
    if (row.hiddenMenu && await menu.isVisible()) {
      await menu.focus();
      await page.keyboard.press('Enter');
      row.keyboard = await page.evaluate(() => {
        const m = document.querySelector('header [data-nav-owner]');
        const links = document.querySelectorAll('header #primary-nav a');
        return {expanded:m.getAttribute('aria-expanded') === 'true', first:links[0]===document.activeElement};
      });
      await page.keyboard.press('Escape');
      row.keyboard.restored = await menu.evaluate(m => m === document.activeElement && m.getAttribute('aria-expanded') === 'false');
      await page.keyboard.press('ArrowUp');
      row.keyboard.last = await page.evaluate(() => document.querySelector('header #primary-nav a:last-child')===document.activeElement);
      await page.keyboard.press('Escape');
    }
    if (row.skipTarget) {
      await page.locator('a.skip[href^="#"]').focus();
      await page.evaluate(() => new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))));
      row.skipVisible = await page.locator('a.skip').evaluate(e => {
        const rect=e.getBoundingClientRect();
        return e.contains(document.elementFromPoint(rect.left + rect.width/2, rect.top + rect.height/2));
      });
      await page.keyboard.press('Enter');
      row.skipFocus = await page.evaluate(() => document.activeElement === document.querySelector('main'));
    }
    if(file === 'learn-glossary.html'){
      const cards=page.locator('#glossary-grid article');
      const total=await page.evaluate(()=>JR_KNOWLEDGE.glossary.length);
      row.glossary={initial:await cards.count()===Math.min(42,total)};
      await page.locator('#more-terms').focus();
      await page.keyboard.press('Enter');
      row.glossary.paging=await cards.count()===Math.min(84,total);
      row.glossary.focus=await cards.nth(42).evaluate(el=>el===document.activeElement);
      const term=await page.evaluate(()=>JR_KNOWLEDGE.glossary.map(g=>g.term).sort((a,b)=>a.localeCompare(b)).at(-1));
      await page.locator('#glossary-search').fill(term);
      await page.waitForFunction(t=>document.querySelector('#glossary-grid article h3')?.innerText===t, term);
      row.glossary.search=true;
    }
    if(file === 'learn-paths.html'){
      const count = () => page.locator('#path-grid .path-card:not([hidden])').count();
      row.syllabus = {deferred:await page.locator('.vnext-syllabus-list').count()===0};
      await page.locator('#vnext-path-band').selectOption('advanced');
      row.syllabus.advanced = await count()>0;
      await page.locator('#vnext-show-all').click();
      row.syllabus.all = await count() === await page.evaluate(() => JR_KNOWLEDGE.paths.length);
      const lesson = await page.evaluate(() => {
        const path=JR_KNOWLEDGE.paths[0], id=path.lesson_ids[0];
        return {path:path.id,id,title:JR_KNOWLEDGE.lessons.find(l=>l.id===id).title,count:path.lesson_ids.length};
      });
      await page.locator('#vnext-path-search').fill(lesson.title);
      const details=page.locator('#path-'+lesson.path+' .vnext-syllabus');
      await details.locator('summary').focus();
      await page.keyboard.press('Enter');
      const links = details.locator('.vnext-syllabus-list a');
      await links.first().waitFor();
      row.syllabus.first = await links.first().getAttribute('href')==='lesson.html?lesson='+encodeURIComponent(lesson.id);
      const checkbox = details.locator('.vnext-path-check input');
      await checkbox.check();
      await details.locator('summary').focus();
      await page.keyboard.press('Enter');
      await page.keyboard.press('Enter');
      row.syllabus.once = await links.count()===lesson.count && await checkbox.isChecked();
      row.syllabus.saved = await page.evaluate(id=>localStorage.getItem('jr-path-check-'+id)==='true',lesson.path);
      row.syllabus.complete = await page.evaluate(async ()=>{
        const cards=[...document.querySelectorAll('#path-grid .path-card')];
        const all=cards.map(card=>card.querySelector('details.vnext-syllabus'));
        await Promise.all(all.map(d=>new Promise(resolve=>{
          if (d.open && d.querySelector('.vnext-syllabus-list'))return resolve();
          d.addEventListener('toggle',resolve,{once:true});
          d.open=true;
        })));
        return all.every((d,i)=>{
          const links=[...d.querySelectorAll('.vnext-syllabus-list a')];
          const ids=JR_KNOWLEDGE.paths[i].lesson_ids;
          return links.length===ids.length && links.every((link,n)=>link.getAttribute('href')==='lesson.html?lesson='+encodeURIComponent(ids[n]));
        });
      });
    }
  } catch(e) { row.errors.push(e.message.slice(0,180)); }
  finally { await page.close(); }
  json(row);
  if (row.errors.length || row.missing.length || row.overflow > 1 || !row.skipTarget || !row.skipFocus ||
      !row.skipVisible || !row.sectionVisible || row.h1!==1 || row.main!==1 || row.current?.length!==1 || row.unnamed?.length ||
      row.duplicate?.length || row.referenced?.length || row.alt?.length ||
      row.keyboard && !Object.values(row.keyboard).every(Boolean) ||
      row.syllabus && !Object.values(row.syllabus).every(Boolean) ||
      row.glossary && !Object.values(row.glossary).every(Boolean)) process.exitCode=1;
}
(async()=>{
  const scans = paths.map(staticCheck);
  json({static:scans});
  const subset=process.argv.slice(2);
  const files = scans.filter(r => r.shared && (!subset.length || subset.includes(r.file)));
  if (!files.length) throw Error('No shared pages selected');
  const widths = (process.env.AUDIT_WIDTHS || '390,1440').split(',').map(Number);
  const tasks = files.flatMap(({file}) => widths.map(w => [file,w]));
  const browser=await chromium.launch({executablePath:process.env.PORTFOLIO_BROWSER_EXECUTABLE || undefined});
  await new Promise(resolve => server.listen(0,'127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port + '/';
  try {
    await Promise.all([0,1].map(async () => { while (tasks.length) await audit(browser, base,...tasks.shift()); }));
  } finally { await browser.close(); server.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
