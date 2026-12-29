/* Standard portfolio navigation. Learning and isolated games/labs opt in separately. */
(() => {
  const script=document.currentScript,base=new URL('./',script.src);
  const install=()=>{
    const nav=document.querySelector('header #primary-nav, header.site-header nav'),menu=document.querySelector('header #menu, header #mobile-menu');
    if(!nav||!menu||menu.dataset.navOwner)return;
    const header=menu.closest('header');
    // The Learn library historically carried its own header classes. Normalize
    // every global header to the portfolio shell so appearance and controls are identical.
    header?.classList.remove('site-header');
    header?.classList.add('site-global-header');
    const tools=menu.closest('.global-controls,.header-tools,.tools');
    tools?.classList.remove('header-tools');
    tools?.classList.add('global-controls','tools');
    // Publishing layout variables inside a resize delivery can trigger a second
    // delivery before WebKit has finished restoring a page from history.
    let pendingHeader = 0;
    new ResizeObserver(()=>{
      if(pendingHeader) return;
      pendingHeader=requestAnimationFrame(()=>{
        pendingHeader=0;
        const height=header.getBoundingClientRect().height;
        const style=document.documentElement.style;
        if(height>0 && style.getPropertyValue('--header-height')!==height+'px')
          style.setProperty('--header-height',height+'px');
      });
    }).observe(header);
    document.querySelector('[data-learning-search]')?.addEventListener('click',()=>{
      const input=[...document.querySelectorAll('#knowledge-search,#glossary-search,#vnext-path-search')].find(node=>node.getClientRects().length&&!node.disabled);
      if(input){input.scrollIntoView({block:'center'});input.focus();return;}
      location.assign(new URL('learn-browse.html?focus=search',base));
    });
    if(new URL(location.href).searchParams.get('focus')==='search'){
      const focusLearning=()=>document.querySelector('#knowledge-search')?.focus();
      requestAnimationFrame(focusLearning);addEventListener('load',()=>setTimeout(focusLearning,150),{once:true});
    }
    nav.id=nav.id||'primary-nav';
    const canonicalItems=[{"path":"index.html","label":"Home"},{"path":"about.html","label":"About Me"},{"path":"projects.html","label":"Projects"},{"path":"security-research.html","label":"Security Research"},{"path":"learn.html","label":"Learn"},{"path":"game-development.html","label":"Game Development"},{"path":"ai-development.html","label":"AI Development"}];
    const currentPath=location.pathname.split('/').pop()||'index.html';
    const canonicalCurrent=['expertise-experience.html','resume.html','direction.html'].includes(currentPath)?'about.html':currentPath;
    const buildLinks=items=>items.map(item=>{const a=document.createElement('a');a.href=item.path;a.textContent=item.label;if(item.path===canonicalCurrent)a.setAttribute('aria-current','page');return a;});
    nav.replaceChildren(...buildLinks(canonicalItems));
    menu.dataset.navOwner='site-navigation';document.body.classList.add('header-menu');
    const close=(restore=false)=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');if(restore)menu.focus();};
    menu.setAttribute('aria-controls',nav.id);close();
    menu.addEventListener('click',()=>{const open=!nav.classList.contains('open');nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Close navigation':'Open navigation');});
    nav.addEventListener('click',e=>{if(e.target.closest('a'))close();});
    document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){e.preventDefault();close(true);}});
    nav.addEventListener('focusout',()=>setTimeout(()=>{if(!nav.contains(document.activeElement)&&document.activeElement!==menu)close();},0));
    fetch(new URL('assets/site-navigation.json',base)).then(r=>{if(!r.ok)throw Error('Navigation metadata unavailable');return r.json();}).then(data=>{
      const page=location.pathname.split('/').pop()||'index.html';const current=data.parents[page]||page;nav.replaceChildren(...data.items.map(item=>{const a=document.createElement('a');a.href=item.path;a.textContent=item.label;if(item.path===current)a.setAttribute('aria-current','page');return a;}));
    }).catch(()=>{/* Server-rendered valid links remain available when metadata cannot load. */});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',install,{once:true});else install();
})();


// project-evaluation-loader-v1
(() => {
  const load = () => {
    const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
    const relevant = page === 'projects.html' || page === 'play-evil-wizard.html' || page.startsWith('project-');
    if (!relevant || document.querySelector('script[data-project-mastery]')) return;
    const script = document.createElement('script');
    script.src = 'project-mastery.js?v=20261109-v1';
    script.defer = true;
    script.dataset.projectMastery = 'true';
    document.head.append(script);
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', load, { once: true });
  } else {
    load();
  }
})();


// platform-mastery-loader-v1
(() => {
  const page = (location.pathname.split('/').pop() || 'index.html').toLowerCase();

  const addScript = (src, key) => {
    if (document.querySelector('script[data-platform-loader="' + key + '"]')) return;
    const script = document.createElement('script');
    script.src = src;
    script.defer = true;
    script.dataset.platformLoader = key;
    document.head.append(script);
  };

  const addStyle = (href, key) => {
    if (document.querySelector('link[data-platform-style="' + key + '"]')) return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href;
    link.dataset.platformStyle = key;
    document.head.append(link);
  };

  const load = () => {
    // The academy module mounts only on the overview, seven subject pages and
    // the reader. In particular, a legacy lab link redirects to the reader,
    // where loading the syllabus twice can cancel the first request in WebKit.
    if (page === 'lesson.html' || page === 'learn.html' ||
        /^learn-(cloud|advanced|software|cyber|leadership|math|physics)\.html$/.test(page)) {
      addScript('learning-academy.js?v=20261109-v1', 'learning-academy');
    }

    if (page === 'ai-development.html' || /^ai-[a-z0-9-]+\.html$/.test(page)) {
      addScript('ai-mastery.js?v=20261109-v1', 'ai-mastery');
    }

    if (page === 'security-research.html') {
      addStyle('security-toolkit.css?v=20261109-v1', 'security-toolkit');
      addScript('security-toolkit.js?v=20261109-v1', 'security-toolkit');
    }
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', load, { once: true });
  } else {
    load();
  }
})();
