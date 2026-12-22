// The white LED in the browser (studio/js/rgbw.js): the same bytes as white_mixer in engine.py, and the white the
// screen shows for a frame's W. No browser, network or lights.
import assert from 'node:assert/strict';
import { worker } from './effect-test-worker.mjs';

const { Compose } = worker('studio/js/effect-worker.js');
globalThis.Compose = Compose;
const { toLamp, whiteShown, WARM_SHOWN } = await import('../studio/js/rgbw.js');

// [r, g, b, w] for a color, as engine.py's split_frames gives them (worked out there: see tools/test_white.py).
const cal = (white, balance) => Object.assign({ on: true, kelvin: 3000, gain: 1, amount: 1 }, white, { balance: Object.assign({ red: 1, green: 1, blue: 1 }, balance) });
const engine = [
  [cal(), '#ffffff', [0, 152, 223, 255]],
  [cal(), '#ff00ff', [255, 0, 255, 0]],
  [cal(), '#ffd98a', [0, 67, 23, 255]],
  [cal(), '#1ec85a', [0, 138, 18, 1]],
  [cal({ kelvin: 2700, gain: 1.2, amount: 0.8 }, { blue: 0.7 }), '#ffffff', [51, 184, 168, 170]],
  [cal({ kelvin: 2700, gain: 1.2, amount: 0.8 }, { blue: 0.7 }), '#ffd98a', [51, 99, 28, 170]],
  [cal({ on: false }, { green: 0.5 }), '#ffffff', [255, 127, 255, 0]],
  [cal({ on: false }, { green: 0.5 }), '#ffd98a', [255, 85, 54, 0]],
];
for (const [c, hex, want] of engine) {
  assert.deepEqual(toLamp(hex, c), want, hex + ' ' + JSON.stringify(c));
}

// A frame's white is the warm white of 3000 K while the white LED is mixed into every color, whatever the LED is like.
assert.deepEqual(whiteShown(null), WARM_SHOWN);
assert.deepEqual(whiteShown(cal({ kelvin: 2200, gain: 0.5 })), WARM_SHOWN);
// Switched off for mixing, W is the white LED alone: its own color and brightness.
const warm = whiteShown(cal({ on: false }));
assert.ok(warm.every((v, i) => Math.abs(v - WARM_SHOWN[i]) <= 2), String(warm));
const candle = whiteShown(cal({ on: false, kelvin: 2200 })), cool = whiteShown(cal({ on: false, kelvin: 6500 }));
assert.ok(candle[2] < warm[2] && cool[2] > warm[2], 'warmer whites have less blue');
const dim = whiteShown(cal({ on: false, gain: 0.5 })), bright = whiteShown(cal({ on: false, gain: 2 }));
assert.ok(dim.every((v, i) => v < warm[i]) && bright[1] > warm[1] && bright.every(v => v <= 256));

console.log('RGBW colors and the white shown on screen passed.');
