// Every Hue scene and Hue effect in My effects plays, on lights with and without a white LED, and is never dark.
// Run in Node. No controllers, browser or network needed.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { worker } from './effect-test-worker.mjs';

const { render } = worker('studio/js/effect-worker.js');
const folder = new URL('../studio/my-effects/', import.meta.url);
const n = 120, coords = [];
for (let i = 0; i < n; i++) { const t = i / n; coords.push(Math.cos(t * 40) * (1 - t), t * 2, Math.sin(t * 40) * (1 - t)); }
let count = 0;
for (const file of readdirSync(folder)) {
  const script = readFileSync(new URL(encodeURIComponent(file), folder), 'utf8');
  if (!/^\/\/ After the Hue (scene|light effect) "/m.test(script)) { continue; }
  for (const profile of ['rgb', 'rgbw']) {
    const result = render({ script, coords, maxFrameRate: 20, movieCapacity: 40, profile });
    const bytes = new Uint8Array(result.data);
    let sum = 0;
    for (const v of bytes) { sum += v; }
    assert.ok(sum / bytes.length >= 3, `${file} (${profile}) is too dark`);
  }
  count++;
}
assert.ok(count >= 150, `only ${count} Hue effects found`);
console.log(`Hue effects: ${count} rendered with and without a white LED.`);
