import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { journeyStages } from '../lib/earth-stars-experience.mjs';
import { pages } from '../app/site-data.js';
import { corporateGfx } from '../lib/corporate-gfx-contract.mjs';
const read=p=>readFileSync(new URL('../'+p,import.meta.url),'utf8');
test('R4 candidate experience binds five unique conceptual scenes to existing public routes and local assets',()=>{
  assert.equal(corporateGfx.revision,'CRC-GFX-2026-12-09-R4-CANDIDATE');
  assert.deepEqual(journeyStages.map(x=>x.id),['earth','humanity','civilization','worlds','stars']);
  for(const stage of journeyStages){
    assert.ok(Object.hasOwn(pages,stage.href.replace('/explore/','')));
    assert.ok(existsSync(new URL('../public'+stage.image,import.meta.url)));
    assert.match(stage.accent,/^#[0-9A-F]{6}$/);
  }
});
test('experience uses explicit user activation, accessible names and direct route fallback',()=>{
  const component=read('components/earth-stars-journey.js');
  assert.match(component,/useState\(0\)/);
  assert.match(component,/aria-pressed=\{selected===i\}/);
  assert.match(component,/aria-live="polite"/);
  assert.match(component,/onClick=\{\(\)=>setSelected\(i\)\}/);
  assert.match(component,/Explore all five chapters directly/);
  assert.match(component,/Conceptual (?:procedural 3D )?visualization/);
  assert.doesNotMatch(component,/setInterval|requestAnimationFrame|fetch\(|https?:\/\//);
  const css=read('app/corporate-gfx.css');
  assert.match(css,/\.crc-gfx-controls button:focus-visible/);
  assert.match(css,/prefers-reduced-motion:reduce\)\{\.crc-gfx-experience/);
  assert.match(css,/\.crc-gfx-experience\{grid-template-columns:1fr\}/);
});

test('R4 native 3D candidate preserves fallback and explicit motion boundaries',()=>{
 const scene=read('components/cinematic-scene.js');
 for(const token of ["getContext('webgl'","hitSphere","gl.drawArrays","IntersectionObserver","prefers-reduced-motion","visibilitychange","webglcontextlost","cancelAnimationFrame","750000","motion-paused","data-render-state"])assert.ok(scene.includes(token),token);
 assert.doesNotMatch(scene,/fetch\(|https?:\/\//);
 const journey=read('components/earth-stars-journey.js');assert.match(journey,/earth-stars-r4-candidate/);assert.match(journey,/Play 3D motion/);assert.doesNotMatch(journey,/OrbitScene/);
 assert.match(read('app/page.js'),/CinematicScene/);
});
