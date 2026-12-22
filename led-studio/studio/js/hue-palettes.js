// The colors of the Philips Hue app's scene gallery, for the Effect Wizard's "Hue palette": choosing a scene gives
// the selected layer that scene's colors. The list is studio/hue-palettes.json (made by tools/hue_effects.py, from
// hass-scene_presets, Apache License 2.0); it is read once, the first time it is wanted.

let loading = null;

// The scenes, in the Hue app's order: [{ name, group, bri, colors }]. An empty list if the file could not be read
// (it is tried again the next time).
export function loadHuePalettes(get = (url) => fetch(url)) {
  if (!loading) {
    loading = Promise.resolve().then(() => get('hue-palettes.json')).then((res) => {
      if (!res.ok) { throw new Error('Could not load the Hue palettes.'); }
      return res.json();
    }).then((data) => {
      const scenes = (data && Array.isArray(data.scenes) ? data.scenes : []).filter((s) =>
        s && typeof s.name === 'string' && Array.isArray(s.colors) && s.colors.length && s.colors.every((c) => /^#[0-9a-f]{6}$/i.test(c)));
      if (!scenes.length) { throw new Error('The Hue palettes are empty.'); }
      return scenes;
    }).catch(() => { loading = null; return []; });
  }
  return loading;
}

// The scenes by their Hue group, in the order the groups first come: [[group, scenes]].
export function byGroup(scenes) {
  const groups = new Map();
  for (const s of scenes) {
    const g = s.group || 'Other';
    if (!groups.has(g)) { groups.set(g, []); }
    groups.get(g).push(s);
  }
  return [...groups];
}

// A scene's colors for the given color places of a layer (a, b, c, d): in turn, starting again from the first
// when the scene has fewer colors than the layer.
export function paletteFor(scene, keys) {
  const out = {};
  keys.forEach((k, i) => { out[k] = scene.colors[i % scene.colors.length].toLowerCase(); });
  return out;
}

// A background for a scene: its first color, very dim (as the Hue scenes in My effects have it).
export function backgroundOf(scene) {
  const v = parseInt(scene.colors[0].slice(1), 16);
  return '#' + [16, 8, 0].map((s) => Math.round(((v >> s) & 255) * 0.08).toString(16).padStart(2, '0')).join('');
}
