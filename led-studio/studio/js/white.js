// The calibration of a Twinkly device, chosen while the lights show a test (see device_mixer in engine.py):
//  1. its color balance: red, green and blue are not as alike as a screen's (a purple easily looks blue). The
//     whole device shows a test color, and green and blue (or red) are dimmed until it looks as it does on screen.
//     Cheap LEDs lose red faster than blue as they are dimmed, so a balance can have a second set for when dim:
//     chosen with the test shown at 25% (between 25% and full each color changes gradually from one to the other).
//  2. on four-color (RGBW) lights, its white LED: runs of five lights by turns the white LED alone and the same
//     white made from red, green and blue. When the two runs look alike, it fits. Balance first: step 2 compares
//     the white LED with red, green and blue as balanced.
// Both tests can be shown at 25%, 50% or full brightness.
// What is chosen can be copied to other Twinkly devices, in this scene and in others: lights of the same kind are
// often alike (see copy_calibration in server.py).

function make(tag, props, ...kids) {
  const e = Object.assign(document.createElement(tag), props || {});
  for (const k of kids) { if (k) { e.append(k); } }
  return e;
}

async function post(path, scene, body) {
  const res = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Scene': scene.id }, body: JSON.stringify(body) });
  const out = await res.json().catch(() => ({}));
  if (!res.ok) { throw new Error(out.error || 'Could not reach LED Studio.'); }
  return out;
}

// Saves a change to one device's white LED; resolves the frame rates and white settings of the scene as saved.
export function saveWhite(scene, device, change) {
  return post('api/white', scene, Object.assign({ target: device.target }, change));
}

// The colors to balance with: the ones that show a poor balance first (purple and pink go blue, orange goes red or
// yellow), and white.
const TESTS = [['#8000ff', 'Purple'], ['#c040ff', 'Violet'], ['#ff40c0', 'Pink'], ['#ff8000', 'Orange'],
  ['#ffd000', 'Yellow'], ['#00c0b0', 'Teal'], ['#ffffff', 'White']];

// Opens the calibration for one device. others: [{ scene, device }], the other Twinkly devices it can be copied to.
// Resolves the saved settings (with copied and failed when it was copied), or null if it was cancelled.
export function openWhiteCalibration(scene, device, others = []) {
  return new Promise((resolve) => {
    const white = device.white ? Object.assign({ on: true, kelvin: 3000, gain: 1, amount: 1 }, device.white) : null;
    const balance = Object.assign({ red: 1, green: 1, blue: 1 }, device.balance || {});
    const dimmed = Object.assign({}, balance, balance.dim || {});
    const owner = 'white-' + (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2, 14));
    let showing = null, keep = null, timer = null, busy = false, color = TESTS[0][0], level = 100;

    const slider = (label, hint, min, max, step, value, say) => {
      const input = make('input', { type: 'range', min, max, step, value });
      const out = make('output', { textContent: say(Number(value)) });
      input.setAttribute('aria-label', label);
      input.addEventListener('input', () => { out.textContent = say(Number(input.value)); changed(); });
      const help = hint ? make('small', { textContent: hint }) : null;
      return { input, row: make('label', { className: 'white-slider' }, make('span', { textContent: label }), input, out, help) };
    };
    const percent = v => Math.round(v * 100) + '%';
    const red = slider('Red', '', 0.3, 1, 0.01, balance.red, percent);
    const green = slider('Green', '', 0.3, 1, 0.01, balance.green, percent);
    const blue = slider('Blue', 'Purple turning blue? Lower blue. Orange turning yellow? Lower green.', 0.3, 1, 0.01, balance.blue, percent);
    const kelvin = white && slider('Color of the white LED', 'Move until the RGB runs match the white LED\'s color.',
      2000, 6500, 100, white.kelvin, v => v + ' K');
    const gain = white && slider('Brightness of the white LED', 'Move until the RGB runs are as bright as the white LED.',
      0.3, 2, 0.05, white.gain, percent);
    const amount = white && slider('White taken by the white LED', 'Not part of the test. Less keeps more of red, green and blue lit in effects.',
      0, 1, 0.05, white.amount, percent);

    // The balance when dim: off, the balance above is the same at every brightness.
    const dimRed = slider('Red when dim', '', 0.3, 1, 0.01, dimmed.red, percent);
    const dimGreen = slider('Green when dim', '', 0.3, 1, 0.01, dimmed.green, percent);
    const dimBlue = slider('Blue when dim', 'Show the test at 25% for these. Between 25% and 100% each color changes gradually from one balance to the other.', 0.3, 1, 0.01, dimmed.blue, percent);
    const dimTick = make('input', { type: 'checkbox', checked: !!balance.dim });
    const dimRows = make('div', { className: 'white-dim' }, dimRed.row, dimGreen.row, dimBlue.row);
    dimRows.hidden = !balance.dim;
    const dimCheck = make('label', { className: 'check white-check' }, dimTick,
      make('span', { textContent: 'A different balance when dim, for lights whose purple is right at 100% but turns blue at 25%' }));

    const values = () => Object.assign({ red: Number(red.input.value), green: Number(green.input.value), blue: Number(blue.input.value),
      dim: dimTick.checked ? { red: Number(dimRed.input.value), green: Number(dimGreen.input.value), blue: Number(dimBlue.input.value) } : null },
    white ? { kelvin: Number(kelvin.input.value), gain: Number(gain.input.value), amount: Number(amount.input.value) } : {});

    // How bright both tests are shown, as the eye sees it.
    const levels = make('div', { className: 'seg-row white-levels' });
    levels.setAttribute('role', 'group');
    levels.setAttribute('aria-label', 'Test brightness');
    const setLevel = (v) => {
      level = v;
      for (const b of levels.children) {
        const on = Number(b.dataset.level) === v;
        b.classList.toggle('on', on);
        b.setAttribute('aria-pressed', String(on));
      }
      changed();
    };
    for (const v of [25, 50, 100]) {
      const b = make('button', { type: 'button', className: 'seg', textContent: v + '%' });
      b.dataset.level = String(v);
      b.addEventListener('click', () => setLevel(v));
      levels.append(b);
    }
    dimTick.addEventListener('change', () => {
      dimRows.hidden = !dimTick.checked;
      if (dimTick.checked) {
        for (const [from, to] of [[red, dimRed], [green, dimGreen], [blue, dimBlue]]) {
          to.input.value = from.input.value;
          to.input.dispatchEvent(new Event('input'));
        }
        setLevel(25);                              // the dim balance is chosen at 25%
      } else {
        changed();
      }
    });

    // The test colors, and the one chosen beside the screen's own, to compare with the lights.
    const shown = make('i', { className: 'white-shown' });
    const picks = make('div', { className: 'wz-swatches white-tests' });
    const custom = make('input', { type: 'color', value: color });
    custom.setAttribute('aria-label', 'Another test color');
    const choose = (c) => {
      color = c;
      custom.value = c;
      shown.style.background = c;
      for (const b of picks.querySelectorAll('button')) { b.setAttribute('aria-pressed', String(b.dataset.color === c)); }
      if (showing === 'color') { changed(); }
    };
    for (const [c, name] of TESTS) {
      const b = make('button', { type: 'button', title: name });
      b.dataset.color = c;
      b.style.background = c;
      b.setAttribute('aria-label', 'Test color ' + name);
      b.addEventListener('click', () => choose(c));
      picks.append(b);
    }
    custom.addEventListener('input', () => choose(custom.value));
    picks.append(custom);

    // Copy to other devices: a tick for each, under the name of its scene when there are several.
    const ticks = [];
    const copyBox = make('div', { className: 'white-copy', hidden: true });
    const copyOpen = others.length ? make('button', { type: 'button', textContent: 'Copy to other devices…' }) : null;
    if (copyOpen) {
      copyOpen.setAttribute('aria-expanded', 'false');
      copyBox.append(make('p', { textContent: 'Saving also gives the devices ticked here this color balance' + (white
        ? ', and those with a white LED its color, brightness and share. Whether each uses its white LED stays as it is.'
        : '. The white LED of four-color lights keeps its own calibration.') }));
      const scenes = new Set(others.map(o => o.scene.id));
      let last = null;
      for (const o of others) {
        if (scenes.size > 1 && o.scene.id !== last) { copyBox.append(make('h4', { textContent: o.scene.name })); }
        last = o.scene.id;
        const tick = make('input', { type: 'checkbox' });
        tick.addEventListener('change', copyLabel);
        ticks.push({ tick, to: { scene: o.scene.id, target: o.device.target } });
        const what = white && !o.device.white ? ' · color balance only' : '';
        copyBox.append(make('label', { className: 'tick' }, tick, make('span', { textContent: o.device.name + what })));
      }
      copyOpen.addEventListener('click', () => {
        copyBox.hidden = !copyBox.hidden;
        copyOpen.setAttribute('aria-expanded', String(!copyBox.hidden));
      });
    }
    const copyTo = () => ticks.filter(t => t.tick.checked).map(t => t.to);
    function copyLabel() {
      const n = copyTo().length;
      save.textContent = n ? `Save and copy to ${n}` : 'Save';
    }

    const note = make('p', { className: 'note' });
    note.setAttribute('role', 'status');
    const testColor = make('button', { type: 'button', textContent: 'Show color on the lights' });
    const testWhite = white && make('button', { type: 'button', textContent: 'Show white test on the lights' });
    const cancel = make('button', { type: 'button', textContent: 'Cancel' });
    const save = make('button', { type: 'button', className: 'primary', textContent: 'Save' });
    const title = make('h2', { tabIndex: -1, textContent: white ? 'Calibrate colors and white LED' : 'Calibrate colors' });
    const card = make('div', { className: 'dialog-card white-card' }, title,
      make('h3', { textContent: (white ? '1. ' : '') + 'Color balance' }),
      make('p', { textContent: `${device.name}: show a test color and compare the lights with the color here. Lower the colors that are too strong until they look the same. Try purple, orange and white.${white ? ' The test uses red, green and blue only, without the white LED: white then shows their balance best.' : ''}` }),
      make('div', { className: 'white-level-row' }, make('span', { textContent: 'Test brightness' }), levels),
      make('div', { className: 'white-compare' }, picks, shown), red.row, green.row, blue.row, dimCheck, dimRows,
      make('div', { className: 'white-actions' }, testColor),
      white ? make('h3', { textContent: '2. White LED' }) : null,
      white ? make('p', { textContent: 'The lights show runs of five: the white LED alone, which stays the same, and the same white made from red, green and blue (RGB). The first two sliders change only the RGB runs. When both runs look alike, the sliders say what your white LED is like. At 100% a white LED brighter than red, green and blue together cannot be matched: use 50%.' }) : null,
      white ? kelvin.row : null, white ? gain.row : null, white ? amount.row : null,
      white ? make('div', { className: 'white-actions' }, testWhite) : null,
      copyOpen ? make('div', { className: 'white-actions white-copy-open' }, copyOpen) : null, copyBox,
      note, make('div', { className: 'dialog-buttons' }, cancel, save));
    const root = make('div', { className: 'dialog' }, card);
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-modal', 'true');
    choose(color);
    setLevel(level);

    const tell = (text, kind) => { note.className = 'note' + (kind ? ' ' + kind : ''); note.textContent = text; };
    const label = () => {
      testColor.textContent = showing === 'color' ? 'Stop showing the color' : 'Show color on the lights';
      if (testWhite) { testWhite.textContent = showing === 'white' ? 'Stop the white test' : 'Show white test on the lights'; }
    };
    async function show() {
      const mode = showing;
      if (!mode) { return; }
      try {
        await post('api/white-test', scene, Object.assign({ action: 'show', owner, target: device.target, mode, color, level }, values()));
        tell(mode === 'color' ? 'The lights show the test color. Compare them with the color here.' : 'The lights show the white test. Compare the runs of five.', 'good');
      } catch (err) {
        stopTest(false);
        tell(err.message, 'bad');
      }
    }
    function changed() {
      if (!showing) { return; }
      clearTimeout(timer);
      timer = setTimeout(show, 150);
    }
    function stopTest(send) {
      clearTimeout(timer);
      clearInterval(keep);
      keep = null;
      if (showing && send !== false) { post('api/white-test', scene, { action: 'stop', owner }).catch(() => {}); }
      showing = null;
      label();
    }
    function toggle(mode) {
      if (showing === mode) { stopTest(); tell(''); return; }
      const was = showing;
      showing = mode;
      label();
      show();
      if (!was) { keep = setInterval(() => post('api/white-test', scene, { action: 'keep', owner, target: device.target }).catch(() => {}), 8000); }
    }
    testColor.addEventListener('click', () => toggle('color'));
    if (testWhite) { testWhite.addEventListener('click', () => toggle('white')); }
    const close = (answer) => {
      stopTest();
      root.remove();
      document.removeEventListener('keydown', onKey, true);
      resolve(answer);
    };
    cancel.addEventListener('click', () => close(null));
    save.addEventListener('click', async () => {
      if (busy) { return; }
      busy = save.disabled = true;
      tell('Saving…');
      const to = copyTo();
      try { close(await saveWhite(scene, device, Object.assign(values(), to.length ? { copyTo: to } : {}))); }
      catch (err) { tell(err.message || 'Could not save the calibration.', 'bad'); }
      finally { busy = save.disabled = false; }
    });
    const onKey = (e) => {
      if (e.key === 'Escape' && !busy) { e.preventDefault(); e.stopPropagation(); close(null); }
      else if (e.key !== 'Tab') { e.stopPropagation(); }                    // the page's own shortcuts wait their turn
    };
    document.addEventListener('keydown', onKey, true);
    document.body.append(root);
    title.focus();
  });
}
