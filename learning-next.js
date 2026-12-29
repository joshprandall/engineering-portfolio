/* A transparent syllabus and learning checks for the existing Knowledge Platform. */
(() => {
  'use strict';
  if (document.body.dataset.libraryPage !== 'paths' || !window.JR_KNOWLEDGE) return;
  const D=window.JR_KNOWLEDGE,root=document.getElementById('path-grid');if(!root)return;
  const byId=new Map(D.lessons.map(l=>[l.id,l]));
  const depthOrder=['orientation','foundation','core','applied','undergraduate','advanced','graduate','research'];
  const depthNames={orientation:'Orientation',foundation:'Foundations',core:'Core',applied:'Applied',undergraduate:'Undergraduate',advanced:'Advanced',graduate:'Graduate bridge',research:'Doctoral / Research'};
  const urlTarget=new URL(location.href).searchParams.get('targetDepth');
  let storedTarget='foundation';try{storedTarget=localStorage.getItem('jr-knowledge-depth-target-v1')||'foundation'}catch{}
  const targetDepth=depthOrder.includes(urlTarget)?urlTarget:(depthOrder.includes(storedTarget)?storedTarget:'foundation');
  const depthIndex=Math.max(0,depthOrder.indexOf(targetDepth));
  const targetBand=depthIndex<=1?'foundation':depthIndex<=4?'intermediate':'advanced';
  const featured=['systems-foundation','advanced-systems','software-core','security-foundation','it-leadership','math-for-computing','physics-foundation','quantum-onramp'];
  const outcomes={cloud:'Trace and troubleshoot a service from a client to the underlying infrastructure.',advanced:'Model a compute bottleneck, identify its limiting resources, and explain assumptions.',software:'Design, test, and document a small implementation with meaningful edge cases.',cyber:'Explain a trust boundary, demonstrate the control, and describe how it could fail.',leadership:'Write an operational decision, an owner, a check, and a clear follow-up.',math:'Show the derivation, assumptions, units, and a numerical verification.',physics:'Describe the model, list its physical assumptions, and check a limiting case.'};
  const q=s=>document.querySelector(s);
  const initial=document.createElement('div');
  initial.className='vnext-path-intro';
  initial.innerHTML=`
    <div>
      <p class="eyebrow">GUIDED LEARNING</p>
      <h1>Choose a learning path</h1>
      <p>Search by goal or lesson title. Open a syllabus to see the lessons in order and check your work. Your target is <strong>${depthNames[targetDepth]}</strong>.</p>
    </div>
    <label>Find a path <input id="vnext-path-search" type="search" placeholder="Try quantum or Linux"></label>
    <label>Path level
      <select id="vnext-path-band">
        <option value="all">All levels</option>
        <option value="foundation">Foundation</option>
        <option value="intermediate">Intermediate</option>
        <option value="advanced">Advanced</option>
      </select>
    </label>
    <label><input id="vnext-featured-only" type="checkbox" ${depthIndex<=1?'checked':''}> Paths with capstones only</label>
    <button class="text-button" type="button" id="vnext-show-all">Show all paths</button>
    <p id="vnext-path-results" role="status"></p>`;
  root.before(initial);
  const input=q('#vnext-path-search'),levelFilter=q('#vnext-path-band'),featuredOnly=q('#vnext-featured-only'),status=q('#vnext-path-results');
  levelFilter.value=targetBand;
  const cards=[...root.querySelectorAll('.path-card')];
  if(cards.length!==D.paths.length){status.textContent='Learning paths could not be indexed. Reload before starting a path.';return;}
  D.paths.forEach((p,i)=>{
    const card=cards[i],title=card.querySelector('h3'),progress=card.querySelector('.path-count');if(!title)return;card.id='path-'+p.id;
    const details=document.createElement('details');details.className='vnext-syllabus';
    const sum=document.createElement('summary');sum.textContent=`View syllabus · ${p.lesson_ids.length} lessons`;
    sum.setAttribute('aria-label',`${sum.textContent} for ${p.title}`);
    const start=card.querySelector('button[data-path]');
    if(start)start.setAttribute('aria-label',`${start.textContent.replace('↗','').trim()} for ${p.title}`);
    details.append(sum);
    // Build lesson nodes only for expanded paths. Keep the list when it is
    // closed again so an existing keyboard selection or checked item survives.
    const renderSyllabus=()=>{
      if(!details.open || details.querySelector('.vnext-syllabus-list'))return;
      const outcome=document.createElement('p');
      outcome.className='vnext-path-outcome';
      outcome.textContent=outcomes[p.domain]||'Apply the idea in a new situation and explain your reasoning.';
      details.append(outcome);
      const list=document.createElement('ol');
      list.className='vnext-syllabus-list';
      p.lesson_ids.forEach((id,n)=>{
        const l=byId.get(id), li=document.createElement('li');
        if(!l){
          li.textContent='Missing lesson: '+id;
          li.className='vnext-syllabus-missing';
        }else{
          const a=document.createElement('a');
          a.href=`lesson.html?lesson=${encodeURIComponent(id)}`;
          a.textContent=l.title;
          a.setAttribute('aria-label',`Open lesson ${n+1}: ${l.title}`);
          const desc=document.createElement('small');
          desc.textContent=`${l.kind||'Lesson'} · ${l.minutes||'?'} min · ${l.difficulty||'All levels'} · ${l.summary}`;
          li.append(a,desc);
        }
        list.append(li);
      });
      details.append(list);
      const check=document.createElement('div');check.className='vnext-path-check';
      check.innerHTML='<h4>Apply what you learned</h4><p>Before marking this path complete, explain its core model without notes, reproduce a practical example, change one assumption, and use evidence to evaluate the result.</p><label><input type="checkbox"> I can explain the model and show an independently checked example.</label><p class="vnext-check-result" role="status"></p>';
      const storageKey=`jr-path-check-${p.id}`;
      const checkbox=check.querySelector('input'),result=check.querySelector('.vnext-check-result');
      try{checkbox.checked=localStorage.getItem(storageKey)==='true'}catch{}
      checkbox.addEventListener('change',()=>{
        try{
          localStorage.setItem(storageKey,String(checkbox.checked));
          result.textContent=checkbox.checked?'Reflection saved in this browser. Lesson completion is tracked separately.':'Reflection cleared.';
        }catch{
          result.textContent='Storage is unavailable. This change will last only until you leave this page.';
        }
      });
      details.append(check);
      if(featured.includes(p.id)){
        const cap=document.createElement('a');cap.className='vnext-capstone-link';
        cap.href=`learn-capstones.html?path=${encodeURIComponent(p.id)}`;
        cap.textContent='Try the foundation capstone →';
        details.append(cap);
      }
    };
    details.addEventListener('toggle',renderSyllabus);
    card.append(details);
    if(featured.includes(p.id))card.classList.add('vnext-featured-path');
    progress?.setAttribute('aria-label',`Progress for ${p.title}`);
  });
  // Keep lesson titles searchable without creating links for every path or
  // rebuilding the same strings on each keystroke.
  const searchText=[];
  function matchesTerm(p,i,term){
    if(!term)return true;
    if(!searchText[i]){
      const titles=p.lesson_ids.map(id=>byId.get(id)?.title||'');
      searchText[i]=[p.title,p.description||p.summary||'',...titles].join(' ').toLocaleLowerCase();
    }
    return searchText[i].includes(term);
  }
  function filter(){
    const term=input.value.trim().toLocaleLowerCase(),first=featuredOnly.checked,band=levelFilter.value;
    let visible=0;
    cards.forEach((card,i)=>{
      const p=D.paths[i],level=String(p.level||p.difficulty||'').toLocaleLowerCase();
      const matches=(band==='all'||level.split(' → ').includes(band))&&(!first||featured.includes(p.id))&&matchesTerm(p,i,term);
      card.hidden=!matches;
      if(matches)visible++;
    });
    status.textContent=visible?`${visible} of ${D.paths.length} paths shown.`:'No paths match. Choose Show all paths to clear the filters.';
  }
  input.addEventListener('input',filter);
  levelFilter.addEventListener('change',()=>{
    if(levelFilter.value!=='foundation')featuredOnly.checked=false;
    filter();
  });
  featuredOnly.addEventListener('change',filter);
  q('#vnext-show-all').addEventListener('click',()=>{
    input.value='';
    levelFilter.value='all';
    featuredOnly.checked=false;
    filter();
    input.focus();
  });
  const chosenPath=new URL(location.href).searchParams.get('path');
  if(chosenPath){
    const index=D.paths.findIndex(p=>p.id===chosenPath);
    if(index>=0){featuredOnly.checked=false;levelFilter.value='all';input.value=D.paths[index].title;}
  }
  filter();
  if(chosenPath){const card=document.getElementById('path-'+chosenPath);if(card&&!card.hidden){const details=card.querySelector('details.vnext-syllabus');if(details)details.open=true;}}

})();
