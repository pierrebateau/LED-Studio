// The Effect Wizard's "Hue palette": choosing a Hue scene gives the selected layer that scene's colors.
// Run in Node. No browser, network requests or controller output.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { worker } from './effect-test-worker.mjs';

const { Compose, LEDPaint, Projection } = worker('studio/js/effect-worker.js');
globalThis.window = { Compose, LEDPaint, Projection, addEventListener() {} };
const palettes = JSON.parse(readFileSync(new URL('../studio/hue-palettes.json', import.meta.url), 'utf8'));
const { loadHuePalettes, byGroup, paletteFor, backgroundOf } = await import('../studio/js/hue-palettes.js');

// The parts by themselves.
const blossom = palettes.scenes.find((s) => s.name === 'Blossom');
assert.deepEqual(paletteFor(blossom, ['a', 'b']), { a: blossom.colors[0], b: blossom.colors[1] });
assert.deepEqual(paletteFor({ colors: ['#FF0000', '#00ff00'] }, ['a', 'b', 'c', 'd']), { a: '#ff0000', b: '#00ff00', c: '#ff0000', d: '#00ff00' });
assert.equal(backgroundOf({ colors: ['#ff8000'] }), '#140a00');
const groups = byGroup(palettes.scenes);
assert.equal(groups[0][0], 'Defaults');
assert.equal(groups.reduce((n, [, list]) => n + list.length, 0), palettes.scenes.length);
let asked = 0;
const failing = () => { asked++; return Promise.resolve({ ok: false }); };
assert.deepEqual(await loadHuePalettes(failing), []);
assert.deepEqual(await loadHuePalettes(failing), []);
assert.equal(asked, 2, 'a failed read is tried again');

// In the wizard, with a minimal page: every element is kept, so the picker can be found by its label.
const noop = () => {};
const labelled = new Map();
function el(tag, attrs, ...children) {
  const node = Object.assign({
    tag, children: [...children], parentElement: { append: noop }, focus: noop, remove: noop, classList: { toggle: noop }, style: { setProperty: noop }, dataset: {},
    setAttribute(key, value) { if (key === 'aria-label') { labelled.set(value, this); } },
    append(...more) { this.children.push(...more); }, querySelectorAll: () => [], getContext: () => new Proxy({}, { get: () => () => true }),
    addEventListener(event, listener) { this[event] = listener; }
  }, attrs);
  Object.defineProperty(node, 'firstElementChild', { get() { return this.children[0]; } });
  return node;
}
const controls = new Map();
const $ = (key) => { if (!controls.has(key)) { controls.set(key, el()); } return controls.get(key); };
globalThis.document = { addEventListener: noop, querySelector: () => null, querySelectorAll: () => [], createElement: el, body: { append: noop } };
globalThis.localStorage = { getItem: noop, setItem: noop, removeItem: noop };
globalThis.Worker = class { terminate() {} postMessage() {} };
const later = globalThis.setTimeout;
globalThis.setTimeout = (fn, ms) => later(fn, ms).unref();
let fetched = 0;
globalThis.fetch = async (path) => {
  assert.equal(path, 'hue-palettes.json');
  fetched++;
  return { ok: true, json: async () => structuredClone(palettes) };
};
const { createWizard } = await import('../studio/js/wizard.js');
const coords = [-1, 1, 0, 0, 0, 0, 1, 1, 0];
const host = {
  $, el, NAME_RE: /^\w+$/, flat: () => false, mine: () => [], treeOn: () => false, cats: { categories: [], effects: {} },
  viewOpts: () => ({}), layout: () => ({ coords, ledCount: 3, devices: [] }), coords: () => coords, fps: () => 12,
  capacity: () => 2000, profile: () => 'rgb', showing: () => false, treeFollow: noop
};
const wizard = createWizard(host);
const glows = { ...Compose.newLayer('glows') }, keys = Compose.type('glows').colors.map((c) => c.key);
await wizard.open({ name: 'Test' }, { name: 'Test', seconds: 12, base: '#000000', shape: 'cone', layers: [glows] });
await loadHuePalettes();
await new Promise((resolve) => later(resolve, 0));
const picker = labelled.get('Hue palette');
assert.ok(picker, 'the Hue palette picker is shown for a layer with colors');
assert.equal(picker.disabled, false);
const options = picker.children.slice(1);
assert.deepEqual(options.map((g) => g.label), groups.map(([g]) => g));
const scene = palettes.scenes.find((s) => s.group === 'Serenity');
picker.value = scene.name;
picker.change();
let comp = wizard.hold().comp;
assert.deepEqual(keys.map((k) => comp.layers[0].colors[k]), keys.map((k, i) => scene.colors[i % scene.colors.length]));
assert.equal(comp.base, '#000000', 'the background is only set when asked');
assert.equal(wizard.dirty(), true);

// With "Also set the background". (The panel is drawn again after a choice, the list filled in once it is read.)
await new Promise((resolve) => later(resolve, 0));
const again = labelled.get('Hue palette');
assert.notEqual(again, picker);
assert.equal(again.children.slice(1).flatMap((g) => g.children).find((o) => o.selected).value, scene.name, 'the chosen scene is shown');
const box = (function find(node) {
  for (const kid of node.children || []) {
    if (kid && kid.type === 'checkbox') { return kid; }
    const got = kid && typeof kid === 'object' && find(kid);
    if (got) { return got; }
  }
  return null;
})($('#wz-inspector').children.findLast((s) => s.children?.[0]?.textContent === 'Hue palette'));
box.checked = true;
box.change();
const other = palettes.scenes.find((s) => s.name === 'Blossom');
again.value = other.name;
again.change();
comp = wizard.hold().comp;
assert.equal(comp.layers[0].colors[keys[0]], other.colors[0]);
assert.equal(comp.base, backgroundOf(other));
assert.equal(fetched, 1, 'the palettes are read once');
console.log('Hue palette picker passed.');
