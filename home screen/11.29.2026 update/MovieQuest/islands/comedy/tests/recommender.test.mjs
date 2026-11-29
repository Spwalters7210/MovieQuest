import test from 'node:test';import assert from 'node:assert/strict';
import {newProfile,applyChoice,recommend,scoreMovie} from '../src/common/recommender.js';
import {ENCOUNTERS} from '../src/common/encounters.js';import {ROOMS} from '../src/common/rooms.js';
test('comedy choices modify profile',()=>{const p=newProfile();applyChoice(p,{chaos:2});assert.equal(p.chaos,3);});
test('movie ranking returns scores',()=>{const results=recommend(newProfile());assert.ok(results.length>=3);assert.ok(results[0].score>=results.at(-1).score);});
test('five encounters have three choices and valid rooms',()=>{assert.equal(ENCOUNTERS.length,5);for(const e of ENCOUNTERS){assert.ok(ROOMS[e.room]);assert.equal(e.choices.length,3);}});
test('all doors lead to rooms',()=>{for(const r of Object.values(ROOMS))for(const d of r.doors)assert.ok(ROOMS[d.to]);});

 test("all 243 complete choice paths produce valid ranked results",()=>{for(let path=0;path<243;path++){let n=path;const p=newProfile();for(const e of ENCOUNTERS){applyChoice(p,e.choices[n%3].effects);n=Math.floor(n/3);}const results=recommend(p);assert.ok(results.length>=3);assert.ok(results.every((m,i)=>Number.isFinite(m.score)&&m.score>=0&&m.score<=100&&(i===0||results[i-1].score>=m.score)));}});
