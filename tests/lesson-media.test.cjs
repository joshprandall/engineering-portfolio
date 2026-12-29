'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
function scope(){
  const timers=new Set(), context=vm.createContext({window:{}, document:{hidden:false},
    setInterval(fn){timers.add(fn);return fn},clearInterval(fn){timers.delete(fn)},Date:{now:()=>context.now},now:0});
  const read=name=>vm.runInContext(fs.readFileSync(path.join(__dirname,'..',name+'.js'),'utf8'),context);
  read('learning-playback');
  return {context,read,api:context.window.LearnPlayback,timers};
}
test('every source and activity has an independent on-site walkthrough',()=>{
  const {context,read,api}=scope();
  for (const name of ['knowledge-data','knowledge-upgrades','learning-guides','learning-cases','learning-lab-index','learning-practice'])read(name);
  const {JR_KNOWLEDGE:data,LearnPractice:P}=context.window;
  assert.equal(data.lessons.length,8000);
  for(const l of data.lessons){
    const cards=api.sequence(l),p=P.parent(l),a=P.application(l);
    assert.ok(cards.length>=6,l.id);
    assert.ok(cards.every(c=>c.body.trim().length && c.seconds>=7 && !/^(?:undefined|\[object Object\])$/.test(c.body)),l.id);
    assert.equal(cards.at(-1).label,'Check your answer',l.id);
    const combined=cards.map(c=>c.body).join(' ').replace(/\s+/g,' ');
    if(l!==p)assert.ok(combined.includes(P.activity(l).prompt.replace(/\s+/g,' ')),l.id);
    if(a){
      assert.ok(combined.includes(a.solution.replace(/\s+/g,' ')),l.id);
      assert.ok(combined.includes(a.check.options[a.check.answer].replace(/\s+/g,' ')),l.id);
    }
  }
});
test('a reset at 42 seconds preserves progress and offers recovery without reloading',async()=>{
  const {context,api,timers}=scope();
  let events, destroyed=0,state=1,t=42;
  const notes=[],times=[],play=[];
  context.window.YT={Player:class{
    constructor(frame,params){events=params.events}
    getCurrentTime(){return t}
    getPlayerState(){return state}
    destroy(){destroyed++}
  }};
  const frame={isConnected:true};
  const close=api.observe(frame,{warning:s=>notes.push(s),position:n=>times.push(n),playing:b=>play.push(b)});
  await Promise.resolve();await Promise.resolve();
  const tick=ms=>{context.now+=ms;timers.forEach(f=>f())};
  tick(1000);assert.equal(times.at(-1),42);assert.equal(play.at(-1),true);
  state=2;tick(30000);assert.equal(notes.length,0);
  state=1;t=43;tick(1000);
  state=-1;t=0;tick(14000);tick(30000);
  assert.equal(notes.length,1);assert.match(notes[0],/Retry/);assert.equal(times.at(-1),43);
  state=1;t=44;tick(500);assert.equal(notes.at(-1),'');
  events.onError();assert.match(notes.at(-1),/walkthrough/);
  state=0;tick(500);assert.equal(play.at(-1),false);
  close();assert.equal(timers.size,0);assert.equal(destroyed,1);
  const n=notes.length;events.onError();assert.equal(notes.length,n);
});
test('leaving the player while the API loads never installs a late observer',async()=>{
  const {context,api,timers}=scope();
  context.window.YT={Player:class {constructor(){assert.fail('connected a stale frame')}}};
  const close=api.observe({isConnected:true},{playing(){},position(){},warning(){}});
  close();close();await Promise.resolve();
  assert.equal(timers.size,0);
});
