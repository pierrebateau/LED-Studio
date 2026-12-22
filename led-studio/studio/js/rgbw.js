// What the lights are sent for one color, and back: the same sums as white_mixer in engine.py (keep the two alike).
// A color is kept as the eye should see it (#rrggbb). On its way to real LEDs it is made linear (to the power 2.5,
// as the Twinkly app does). A four-color device with its White LED on then gives the white LED all of the color's
// white it can, as calibrated: cal = { on, kelvin, gain, amount, balance } (see white.js). The balance { red, green,
// blue } of a Twinkly device then dims each of its colors by its own share. With a balance for when dim too
// (balance.dim, for a quarter of full brightness), each color's share follows a curve through the two.

const lin = v => Math.pow(v / 255, 2.5);
const byte = v => Math.max(0, Math.min(255, Math.floor(v * 255 + 1e-9)));

function rgbOf(hex) {
  const v = parseInt(String(hex).slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
}
function hexOf(rgb) {
  return '#' + rgb.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
}

// The light of the white LED at full, as red, green and blue at full would give it (linear).
function whiteLight(cal) {
  return rgbOf(Compose.kelvin(cal.kelvin)).map(v => lin(v) * cal.gain);
}

const DIM_LEVEL = 0.25;
const CHANNELS = ['red', 'green', 'blue'];

// For red, green and blue: [balance at full brightness, power]. At eye level x (0 to 1) the color is dimmed by
// balance * x ** power, which is the dim balance at DIM_LEVEL. The same sums as balance_curves in engine.py.
export function curvesOf(balance) {
  const full = balance || { red: 1, green: 1, blue: 1 }, dim = full.dim || full;
  return CHANNELS.map(k => [full[k], dim[k] !== full[k] ? Math.log(dim[k] / full[k]) / Math.log(DIM_LEVEL) : 0]);
}
const levelGain = ([full, power], x) => (power && x > 0 ? full * Math.pow(Math.min(1, x), power) : full);

// [r, g, b, w] (0-255) the lights are sent for a color. Without a white LED in use (none, or switched off): w is 0.
export function toLamp(hex, cal) {
  const level = rgbOf(hex).map(v => v / 255), light = level.map(x => Math.pow(x, 2.5));
  const curves = curvesOf(cal && cal.balance);
  if (!cal || !cal.on) { return [...light.map((l, i) => Math.floor(l * levelGain(curves[i], level[i]) * 255)), 0]; }
  const wc = whiteLight(cal);
  const share = cal.amount > 0 ? Math.min(1, cal.amount * Math.min(...light.map((l, i) => l / wc[i]))) : 0;
  return [...light.map((l, i) => byte((l - share * wc[i]) * levelGain(curves[i], level[i]))), byte(share)];
}

// The light (linear) one color needs to be sent v (0 to 1) with part of it, made, taken by the white LED: found by
// halving, as the curve has no simple way back. Without a curve it is v / balance + made.
function lightFor(v, made, curve) {
  if (!curve[1]) { return v / curve[0] + made; }
  const sent = l => (l - made) * levelGain(curve, Math.pow(l, 0.4));
  let low = made, high = made + 1;
  while (sent(high) < v && high < 1e6) { high *= 2; }
  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    if (sent(mid) < v) { low = mid; } else { high = mid; }
  }
  return high;
}

// The color (#rrggbb) whose light is what [r, g, b, w] (0-255) gives, and whether it had to be dimmed to be one color:
// red, green and blue together with the white LED can be brighter than one color can say.
export function fromLamp(rgbw, cal) {
  const wc = cal && cal.on ? whiteLight(cal) : [0, 0, 0], curves = curvesOf(cal && cal.balance);
  const light = rgbw.slice(0, 3).map((v, i) => lightFor(v / 255, rgbw[3] / 255 * wc[i], curves[i]));
  const top = Math.max(1, ...light);
  return { hex: hexOf(light.map(l => Math.pow(l / top, 1 / 2.5) * 255)), dimmed: top > 1 + 1e-6 };
}

export const HEX = /^#?[0-9a-f]{6}$/i;

// How a frame's white (its W, see engine.py) is shown on the screen: [r, g, b] in 256ths of W. It is the warm white of
// 3000 K (#ffb16e) the Studio takes the white LED to be. A four-color device mixing its white LED into every color
// (cal.on) makes it as that white, whatever its own white LED is like: red, green and blue make up the difference.
// With its white LED switched off for that, W goes to the white LED alone, which then shows its own color and
// brightness as calibrated. The screen shows one white for a scene: see previewWhite in app.js.
export const WARM_SHOWN = [256, 178, 111];
export function whiteShown(cal) {
  if (!cal || cal.on !== false || !cal.kelvin || typeof Compose === 'undefined') { return WARM_SHOWN; }
  const bright = Math.pow(cal.gain || 1, 1 / 2.5);            // the brightness is linear light: as the eye sees it
  return rgbOf(Compose.kelvin(cal.kelvin)).map(v => Math.min(256, Math.round(v * 256 / 255 * bright)));
}
