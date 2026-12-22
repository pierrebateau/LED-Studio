// What the lights are sent for one color, and back: the same sums as white_mixer in engine.py (keep the two alike).
// A color is kept as the eye should see it (#rrggbb). On its way to real LEDs it is made linear (to the power 2.5,
// as the Twinkly app does). A four-color device with its White LED on then gives the white LED all of the color's
// white it can, as calibrated: cal = { on, kelvin, gain, amount, balance } (see white.js). The balance { red, green,
// blue } of a Twinkly device then dims each of its colors by its own share.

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

const gainsOf = cal => (cal && cal.balance ? ['red', 'green', 'blue'].map(k => cal.balance[k]) : [1, 1, 1]);

// [r, g, b, w] (0-255) the lights are sent for a color. Without a white LED in use (none, or switched off): w is 0.
export function toLamp(hex, cal) {
  const light = rgbOf(hex).map(lin), k = gainsOf(cal);
  if (!cal || !cal.on) { return [...light.map((l, i) => byte(l * k[i])), 0]; }
  const wc = whiteLight(cal);
  const share = cal.amount > 0 ? Math.min(1, cal.amount * Math.min(...light.map((l, i) => l / wc[i]))) : 0;
  return [...light.map((l, i) => byte((l - share * wc[i]) * k[i])), byte(share)];
}

// The color (#rrggbb) whose light is what [r, g, b, w] (0-255) gives, and whether it had to be dimmed to be one color:
// red, green and blue together with the white LED can be brighter than one color can say.
export function fromLamp(rgbw, cal) {
  const wc = cal && cal.on ? whiteLight(cal) : [0, 0, 0], k = gainsOf(cal);
  const light = rgbw.slice(0, 3).map((v, i) => v / 255 / k[i] + rgbw[3] / 255 * wc[i]);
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
