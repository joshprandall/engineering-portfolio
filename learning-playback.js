/* Lesson playback. The walkthrough and its controls require no external player. */
(() => {
  'use strict';
  const clock = value => Math.floor(value/60)+':'+String(Math.floor(value%60)).padStart(2,'0');
  const clip = t => typeof t === 'string' ? t.trim() : '';
  function sequence(lesson) {
    const P=window.LearnPractice, source=P.parent(lesson);
    const a=P.application(source), c=P.study(source), activity=P.activity(lesson);
    const seen=new Set(), cards=[];
    function card(label,body) {
      body=clip(body);
      if (!body || seen.has(body)) return;
      seen.add(body);
      // Keep decimal numbers, scientific notation and formulas exactly as written.
      const parts=(body.includes('\nA) ')||label==='Check your answer')?[body]:body.split(/(?<=[.!?])\s+(?=[A-Z0-9“])|\n+/u);
      let buf='';
      const emit=()=>{
        if(!buf)return;
        cards.push({label,body:buf,seconds:Math.max(7,Math.ceil(buf.split(/\s+/).length/2.6)+2)});
        buf='';
      };
      for(const text of parts){
        if(buf && buf.length+text.length>320)emit();
        buf=clip(buf+' '+text);
      }
      emit();
    }
    card('The idea', source.takeaway || source.verifiedClaims?.[0] || source.summary);
    if(activity)card(activity.format,activity.prompt);
    if(a){
      card('What to notice',a.focus);
      card('Make a prediction',a.problem);
      card('Work it out',a.solution);
      card('What can go wrong',a.pitfall);
      card('Try another case',[a.check.q,...a.check.options.map((t,i)=>String.fromCharCode(65+i)+') '+t)].join('\n'));
      card('Check your answer','Answer '+String.fromCharCode(65+a.check.answer)+' · '+a.check.options[a.check.answer]+'\n'+a.check.explanation);
    }else{
      card('The question',c?.question || source.objectives?.[0]);
      card('How it works',c?.explanation || source.explanation);
      card('A worked example',c?.example || source.example);
      card('What can go wrong',c?.misconception || source.misconception);
      card('Where it matters',c?.why || source.why);
      const check=c?.checks?.[0] || source.quiz;
      if(check?.options?.[check.answer]){
        card('Test yourself',[check.q,...check.options.map((t,i)=>String.fromCharCode(65+i)+') '+t)].join('\n'));
        card('Check your answer','Answer '+String.fromCharCode(65+check.answer)+' · '+check.options[check.answer]+'\n'+(check.explanation||''));
      }
    }
    // Replay the same default input set and scale that the interactive lab uses.
    const model=P.model(lesson);
    if(model){
      const values=model.inputs.map(r=>r[1]);
      const result=model.calculate(...values);
      cards.splice(Math.max(1,cards.findIndex(c=>/^(Try another case|Test yourself)$/.test(c.label))),0,{
        label:model.title,
        body:model.inputs.map(([name,v])=>name+' = '+v).join(' · ')+'\n'+result.text,
        bars:result.bars,unit:model.unit,
        seconds:Math.max(13,Math.ceil(result.text.split(/\s+/).length/2.5)+8)
      });
    }
    return cards;
  }

  // Each step represents a different moment in the case, or a controlled comparison.
  const diagrams={
    'software-recursion':[
      ['Call stack','f(4)','f(3)','f(2)','f(1)','f(0)'],
      ['Return values','0','1','3','6','10']],
    'cloud-v05-aws-iam':[
      ['List objects','Role','ListBucket','Bucket','Allowed'],
      ['Read report','Role','GetObject','Report','Denied']],
    'advanced-race-condition':[
      ['Ordinary writes','Read 12','Read 12','Store 13','Store 13'],
      ['Atomic increments','12','13','14']],
    'physics-em-waves':[
      ['Known values','3 × 10⁸ m/s','100 MHz'],
      ['Wavelength','λ = c / f','3 × 10⁸ ÷ 10⁸','3 m']],
    'physics-kinematics':[
      ['Position','0 m','3 m','4 m','3 m','0 m'],
      ['Distance traveled','0 m','3 m','4 m','5 m','8 m']],
    'math-eigen':[
      ['Apply the matrix','(1, 1)','A · v','(3, 3)'],
      ['Compare','λ = 3','A · v − λv','(0, 0)']],
    'cloud-url-journey':[
      ['Request path','DNS','Transport','TLS','HTTP'],
      ['Certificate mismatch','Address found','TLS check fails','Stop']],
    'cloud-v05-documentation-only-ipv4-ranges':[
      ['Private space','10.0.0.0/8','172.16.0.0/12','192.168.0.0/16'],
      ['For documentation','192.0.2.0/24','198.51.100.0/24','203.0.113.0/24']],
    'software-observability-code':[
      ['A structured entry','level = info','event = read','request_id = 27'],
      ['Trace one request','Filter by request_id','Order by time']]
  };

  function walkthrough(host,lesson,options) {
    const cards=sequence(lesson), source=window.LearnPractice.parent(lesson);
    const find=s=>host.querySelector(s), total=cards.reduce((sum,c)=>sum+c.seconds,0);
    const starts=cards.map((_,i)=>cards.slice(0,i).reduce((n,c)=>n+c.seconds,0));
    let index=0, seconds=0, timer=0, started, reading=false;
    host.innerHTML='<div class="lp-story-head"><strong></strong><span></span></div>'+
      '<div class="lp-story-step" tabindex="-1" role="group" aria-label="Current step">'+
      '<strong></strong><p></p><div class="lp-story-diagram"></div></div>'+
      '<div class="lp-story-time"><input type="range" min="0" value="0" step="1" aria-label="Walkthrough position"><output aria-live="off"></output></div>'+
      '<div class="lp-story-actions"><button type="button" class="button" data-back>Previous</button>'+
      '<button type="button" class="button primary" data-toggle>Play</button>'+
      '<button type="button" class="button" data-next>Next</button>'+
      '<button type="button" class="button" data-voice>Read step aloud</button>'+
      '<button type="button" class="text-button" data-finish>Try the quiz</button></div>';
    find('.lp-story-head strong').textContent=source.title;
    const range=find('input'),toggle=find('[data-toggle]'),speak=find('[data-voice]');
    speak.hidden=!('speechSynthesis' in window);
    range.max=total;
    function pause(){
      clearInterval(timer);timer=0;
      if(reading){options.silence();reading=false}
      toggle.textContent=seconds>=total?'Replay':'Play';
    }
    function draw(i){
      index=i;
      const card=cards[i], frame=find('.lp-story-step');
      find('.lp-story-head span').textContent='Step '+(i+1)+' of '+cards.length;
      frame.querySelector('strong').textContent=card.label;
      frame.querySelector('p').textContent=card.body;
      const diagram=find('.lp-story-diagram');
      diagram.replaceChildren();
      const diagramSet=diagrams[source.id] || (source.id==='cloud-v06-documentation-ipv4-networks' ? diagrams['cloud-v05-documentation-only-ipv4-ranges'] : null);
      if(card.bars){
        const max=Math.max(...card.bars.map(([,value])=>value)) || 1;
        for(const [label,value] of card.bars){
          const row=document.createElement('div');
          row.className='lp-measure';
          const name=document.createElement('span'),readout=document.createElement('strong');
          name.textContent=label;readout.textContent=Number(value.toFixed(3))+' '+card.unit;
          const track=document.createElement('div'),bar=document.createElement('i');
          track.setAttribute('aria-hidden','true');
          bar.style.width=100*value/max+'%';track.append(bar);row.append(name,readout,track);
          diagram.append(row);
        }
        const lab=document.createElement('button');lab.className='text-button';lab.type='button';
        lab.textContent='Change the inputs in Lab';lab.onclick=()=>{pause();options.lab()};
        diagram.append(lab);
      }else if(diagramSet && !/another case|Test yourself|Check your answer/.test(card.label)){
        const [label,...values]=diagramSet[starts[i]>=total*.34?1:0];
        const title=document.createElement('small');
        title.textContent=label;
        const list=document.createElement('ol');
        for(const [j,value] of values.entries()){
          const item=document.createElement('li');
          item.textContent=value;
          item.style.setProperty('--order',String(j));list.append(item);
        }
        diagram.append(title,list);
      }
      find('[data-back]').disabled=i===0;find('[data-next]').disabled=i===cards.length-1;
    }
    function update(t){
      seconds=Math.min(total,Math.max(0,t));
      const i=starts.filter(x=>x<=seconds).length-1;
      if(i!==index)draw(i);
      range.value=seconds;range.setAttribute('aria-valuetext',clock(seconds)+' of '+clock(total)+', '+cards[i].label);
      find('output').textContent=clock(seconds)+' / '+clock(total);
      if(seconds>=total)pause();
    }
    function play(){
      pause();options.silence();
      if(seconds>=total)update(0);
      started=performance.now()-seconds*1000;
      toggle.textContent='Pause';
      timer=setInterval(()=>{
        if(!host.isConnected || document.hidden){pause();return}
        update(Math.floor((performance.now()-started)/1000));
      },250);
    }
    function step(delta){
      pause();update(starts[index+delta]);toggle.textContent='Play';
      find('.lp-story-step').focus({preventScroll:true});
    }
    find('[data-back]').onclick=()=>step(-1);
    find('[data-next]').onclick=()=>step(1);
    toggle.onclick=()=>timer?pause():play();
    range.oninput=()=>{pause();update(Number(range.value));if(seconds<total)toggle.textContent='Play'};
    speak.onclick=()=>{pause();options.read(cards[index].body);reading=true};
    find('[data-finish]').onclick=()=>{pause();options.quiz()};
    draw(0);update(0);
    if(!options.reduced())play();
    toggle.focus({preventScroll:true});
    document.addEventListener('visibilitychange',pause);
    return ()=>{pause();document.removeEventListener('visibilitychange',pause)};
  }
  // The normal player still works if the optional IFrame API cannot load.
  let pending;
  function api(){
    if(window.YT?.Player)return Promise.resolve(window.YT);
    if(pending)return pending;
    pending=new Promise((resolve,reject)=>{
      const script=document.createElement('script');
      const previous=window.onYouTubeIframeAPIReady;
      const finish=()=>{
        clearTimeout(timer);
        if(window.onYouTubeIframeAPIReady===ready)window.onYouTubeIframeAPIReady=previous;
      };
      const fail=()=>{finish();script.remove();pending=null;reject(new Error('Player controls unavailable'))};
      const ready=()=>{
        finish();resolve(window.YT);
        if(typeof previous==='function')previous();
      };
      const timer=setTimeout(fail,15000);
      window.onYouTubeIframeAPIReady=ready;
      script.onerror=fail;
      script.src='https://www.youtube.com/iframe_api';
      document.head.append(script);
    });
    return pending;
  }

  function observe(frame,{position,warning,playing}){
    let player=null,closed=false,last=0,lastAdvance=Date.now(),started=false,stuck=false,finished=false;
    const active=()=>!closed && frame.isConnected;
    function alertOnce(message){
      if(!active() || stuck || finished)return;
      stuck=true;playing(false);warning(message);
    }
    function sample(state,time){
      if(!active())return;
      const now=Date.now();
      if(state===0){
        finished=true;playing(false);warning('');return;
      }
      if(state===2 || document.hidden){
        lastAdvance=now;playing(false);return;
      }
      if(state===1){
        finished=false;
        if(!started || (Number.isFinite(time) && Math.abs(time-last)>.1)){
          started=true;lastAdvance=now;
          if(stuck){warning('');stuck=false}
          playing(true);
          if(Number.isFinite(time) && time>=0){last=time;position(Math.floor(time))}
        }
      }
      if(!started && state!==3){lastAdvance=now;return}
      if(now-lastAdvance>12000)alertOnce('Playback appears to have stopped. Retry the video or switch to the guided walkthrough.');
    }
    const timer=setInterval(()=>{
      if(!active()){dispose();return}
      if(player?.getPlayerState)sample(player.getPlayerState(),player.getCurrentTime?.());
    },1000);
    function dispose(){
      if(closed)return;
      closed=true;clearInterval(timer);playing(false);
      player?.destroy?.();
    }
    api().then(YT=>{
      if(!active())return;
      player=new YT.Player(frame,{events:{
        onReady:()=>{lastAdvance=Date.now()},
        onStateChange:e=>sample(e.data,e.target.getCurrentTime?.()),
        onError:()=>alertOnce('YouTube could not play this video. The guided walkthrough works here without YouTube.')
      }});
    }).catch(()=>{
      if(active())warning('If the video does not play, try again or use the guided walkthrough below.');
    });
    return dispose;
  }
  window.LearnPlayback={sequence,walkthrough,observe,clock};
})();
