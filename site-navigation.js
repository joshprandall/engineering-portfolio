/* Standard portfolio navigation. Learning and isolated games/labs opt in separately. */
(() => {
  const script=document.currentScript,base=new URL('./',script.src);
  const install=()=>{
    const nav=document.querySelector('header #primary-nav, header.site-header nav'),menu=document.querySelector('header #menu, header #mobile-menu');
    if(!nav||!menu||menu.dataset.navOwner)return;
    const header=menu.closest('header');
    // A fragment on its own scrolls to a main landmark but can leave the
    // keyboard cursor in the header. Keep the landmark out of the Tab order.
    const main=document.querySelector('main');
    if(main && !main.hasAttribute('tabindex'))main.tabIndex=-1;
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
    // Keep the active Learn section visible on narrow screens without moving
    // the page away from a deep link or taking focus from the search field.
    const sections=document.querySelector('.learn-page-nav');
    const revealSection=()=>{
      const current=sections.querySelector('[aria-current="page"]');
      if(!current || sections.scrollWidth<=sections.clientWidth)return;
      const rail=sections.getBoundingClientRect(), tab=current.getBoundingClientRect();
      if(tab.left<rail.left || tab.right>rail.right)sections.scrollTo({
        left:current===sections.lastElementChild ? sections.scrollWidth :
          sections.scrollLeft+tab.left-rail.left-(rail.width-tab.width)/2,
        behavior:'instant'
      });
    };
    if(sections){
      // The deferred reader marks its link after this shared script runs.
      const align=()=>{
        // Wait for final link widths, especially on the last section.
        if(document.fonts)document.fonts.ready.then(revealSection);
        else requestAnimationFrame(revealSection);
      };
      if(sections.querySelector('[aria-current="page"]'))align();
      else document.addEventListener('DOMContentLoaded',align,{once:true});
    }
    nav.id=nav.id||'primary-nav';
    const canonicalItems=[{"path":"index.html","label":"Home"},{"path":"about.html","label":"About Me"},{"path":"projects.html","label":"Projects"},{"path":"security-research.html","label":"Security Research"},{"path":"learn.html","label":"Learn"},{"path":"game-development.html","label":"Game Development"},{"path":"ai-development.html","label":"AI Development"}];
    const currentPath=location.pathname.split('/').pop()||'index.html';
    function sectionFor(page){
      if(['expertise-experience.html','resume.html','direction.html'].includes(page))return 'about.html';
      if(['play-evil-wizard.html','game-tools.html','engine-development.html','project-battle-chess.html'].includes(page))return 'game-development.html';
      if(page.startsWith('project-')||page==='agent-workbench.html')return 'projects.html';
      if(page.startsWith('learn-')||page==='lesson.html')return 'learn.html';
      if(page.startsWith('ai-'))return 'ai-development.html';
      return page;
    }
    const currentSection=sectionFor(currentPath);
    function setLinks(items,section){
      // Keep existing anchors (especially the focused one) when metadata
      // arrives after the learner has opened the menu.
      const existing=new Map([...nav.querySelectorAll('a')].map(a=>[a.getAttribute('href'),a]));
      const links=items.map(item=>{
        const a=existing.get(item.path)||document.createElement('a');
        if(a.getAttribute('href')!==item.path)a.href=item.path;
        if(a.textContent!==item.label)a.textContent=item.label;
        if(item.path===section)a.setAttribute('aria-current','page');
        else a.removeAttribute('aria-current');
        return a;
      });
      if(links.length===nav.children.length && links.every((a,i)=>a===nav.children[i]))return;
      const focused=nav.contains(document.activeElement) && document.activeElement;
      nav.replaceChildren(...links);
      if(focused)(links.includes(focused)?focused:menu).focus();
    }
    setLinks(canonicalItems,currentSection);
    menu.dataset.navOwner='site-navigation';document.body.classList.add('header-menu');
    const close=(restore=false)=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Open navigation');if(restore)menu.focus();};
    menu.setAttribute('aria-controls',nav.id);close();
    // The navigation precedes the trigger in the DOM. Enter, Space and
    // assistive-technology activation should lead directly to the links.
    const open=()=>{
      nav.classList.add('open');
      menu.setAttribute('aria-expanded','true');
      menu.setAttribute('aria-label','Close navigation');
    };
    menu.addEventListener('click',event=>{
      if(nav.classList.contains('open'))return close();
      open();
      if(event.detail===0)nav.querySelector('a')?.focus();
    });
    menu.addEventListener('keydown',event=>{
      if(event.key!=='ArrowDown' && event.key!=='ArrowUp')return;
      event.preventDefault();
      open();
      nav.querySelector(event.key==='ArrowUp'?'a:last-child':'a')?.focus();
    });
    nav.addEventListener('keydown',event=>{
      if(event.key==='Tab' && event.shiftKey && event.target===nav.querySelector('a')){
        event.preventDefault();
        close(true);
      }
    });
    nav.addEventListener('click',e=>{if(e.target.closest('a'))close();});
    document.addEventListener('click',e=>{if(!nav.contains(e.target)&&!menu.contains(e.target))close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){e.preventDefault();close(true);}});
    nav.addEventListener('focusout',()=>setTimeout(()=>{if(!nav.contains(document.activeElement)&&document.activeElement!==menu)close();},0));
    fetch(new URL('assets/site-navigation.json',base)).then(r=>{if(!r.ok)throw Error('Navigation metadata unavailable');return r.json();}).then(data=>{
      setLinks(data.items,data.parents[currentPath]||currentSection);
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
