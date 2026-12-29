'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {arm,classify,fixtures,packs,sourcesFor,sourceTitle,armCase,matrixCase,costCase} =
  require('../learning-workshop.js');

test('All 48 supplementary workshop cases have navigable IDs, worked steps and HTTPS sources', () => {
  const ids = new Set();
  for (const [,file] of packs) {
    const records = JSON.parse(fs.readFileSync(path.join(__dirname,'..',file),'utf8'));
    assert.equal(Object.keys(records).length,12);
    for (const [id,r] of Object.entries(records)) {
      assert.match(id,/^[a-z0-9-]+$/);
      assert.ok(!ids.has(id));
      ids.add(id);
      assert.ok(r.essentialQuestion && r.verifiedBoundary && r.starter.plainStart);
      assert.ok(r.reasoningSteps.length >= 3 && r.labPlan.length >= 3 && r.memoryLadder.length);
      assert.ok(r.vocabulary.every(v => v.term && v.definition));
      const urls = sourcesFor(r);
      assert.ok(urls.length,id);
      for (const url of urls) {
        assert.equal(new URL(url).protocol,'https:');
        assert.ok(sourceTitle(url).length > 5);
      }
    }
  }
  assert.equal(ids.size,48);
  for (const id of [armCase,matrixCase,costCase]) assert.ok(ids.has(id));
});

test('Planar arm uses a relative elbow angle and physical lengths', () => {
  assert.ok(arm(0,90).error < 1e-12);
  assert.ok(arm(74,-90).error < .005);
  const turned = arm(90,90);
  assert.ok(Math.abs(turned.x + .3) < 1e-12 && Math.abs(turned.y - .4) < 1e-12);
  for (let a=-180;a<=180;a+=15) for (let b=-180;b<=180;b+=15) {
    const {jointX,jointY,x,y} = arm(a,b);
    assert.ok(Math.abs(Math.hypot(jointX,jointY)-.4) < 1e-12);
    assert.ok(Math.abs(Math.hypot(x-jointX,y-jointY)-.3) < 1e-12);
    assert.ok(Math.hypot(x,y) >= .1-1e-12 && Math.hypot(x,y) <= .7+1e-12);
  }
});

test('Ten labeled examples match the worked decisions and the no-positive edge case', () => {
  const data = fixtures[matrixCase], half = classify(data,50);
  assert.deepEqual(half.rows,['tp','tp','fp','tn','tp','tn','tn','tn','fn','tn']);
  assert.deepEqual([half.precision,half.recall,half.accuracy],[.75,.75,.8]);
  assert.equal(classify(data,55).fp,1);
  assert.equal(classify(data,56).precision,1);
  assert.equal(classify(data,100).precision,null);
  assert.equal(classify(data,0).recall,1);
});

test('Cost model includes equal scores and reaches the declared minimum', () => {
  const data = fixtures[costCase];
  assert.deepEqual([100,90,60,55,40,30,20].map(t => classify(data,t).cost), [12,8,4,5,6,2,3]);
  assert.equal(classify(data,31).cost,6);
  const costs = [];
  for (let t=0;t<=100;t++) {
    const {tp,fp,tn,fn,cost} = classify(data,t);
    assert.equal(tp + fp + tn + fn,6);
    costs.push(cost);
  }
  assert.equal(Math.min(...costs),2);
});
