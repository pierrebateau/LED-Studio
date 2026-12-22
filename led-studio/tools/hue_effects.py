"""Makes the "Hue scenes" and "Hue effects" in My effects: Effect Wizard compositions after the Philips Hue app's
scene gallery and its light effects (Candle, Fireplace and so on).

The scenes' colors are kept in studio/hue-palettes.json (name, group, brightness and colors of each scene), which
the Effect Wizard also uses for its "Hue palette" choice. Each scene's group decides how its colors move.

Usage, from the led-studio folder (Python 3, nothing to install):

    python3 tools/hue_effects.py --check      say whether the effects are as this script makes them (the default)
    python3 tools/hue_effects.py --write      write them, and add any new ones to studio/categories-default.json
    python3 tools/hue_effects.py --palettes presets.json
                                              remake studio/hue-palettes.json from presets.json of
                                              https://github.com/Hypfer/hass-scene_presets (Apache License 2.0)

An effect is only written while its first lines still say it was made here (the "// After the Hue ..." line). One
that was changed in the Effect Wizard and saved has lost that line, and is left as it is.
"""
import json
import math
import os
import re
import sys

STUDIO = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PALETTES = os.path.join(STUDIO, "studio", "hue-palettes.json")
CATEGORIES = os.path.join(STUDIO, "studio", "categories-default.json")
MINE = os.path.join(STUDIO, "studio", "my-effects")
NAME = re.compile(r"^[A-Za-z0-9 _\-()']{1,60}$")
MADE_HERE = re.compile(r"^// After the Hue (scene|light effect) \"", re.M)
ABOUT = ("The color palettes of the Philips Hue app's scene gallery. From presets.json of hass-scene_presets "
         "(https://github.com/Hypfer/hass-scene_presets), Apache License 2.0. Colors converted from CIE xy to sRGB, "
         "and whites to kelvin, by tools/hue_effects.py. bri is the scene's Hue brightness, 1 to 254.")


# ---------- colors ----------

def hex_of(x, y):
    """CIE xy at full brightness as sRGB (Hue's own wide-gamut conversion), brightest channel at 255."""
    Y = 1.0
    X, Z = Y / y * x, Y / y * (1 - x - y)
    r = X * 1.656492 - Y * 0.354851 - Z * 0.255038
    g = -X * 0.707196 + Y * 1.655397 + Z * 0.036152
    b = X * 0.051713 - Y * 0.121364 + Z * 1.011530
    m = max(r, g, b)
    r, g, b = [max(0.0, v / m) for v in (r, g, b)]
    f = lambda v: 12.92 * v if v <= 0.0031308 else 1.055 * v ** (1 / 2.4) - 0.055
    return "#%02x%02x%02x" % tuple(round(f(v) * 255) for v in (r, g, b))


def cct(x, y):
    """The color temperature of a white given as CIE xy (McCamy's formula)."""
    n = (x - 0.3320) / (0.1858 - y)
    return 449 * n ** 3 + 3525 * n ** 2 + 6823.3 * n + 5520.33


def kelvin(k):
    """The same sums as kelvin() in runtime/Compose.js, so that the Effect Wizard (and a white LED) knows it as a white."""
    t = max(1000, min(12000, k)) / 100
    r = 255 if t <= 66 else 329.698727446 * (t - 60) ** -0.1332047592
    g = 99.4708025861 * math.log(t) - 161.1195681661 if t <= 66 else 288.1221695283 * (t - 60) ** -0.0755148492
    b = 255 if t >= 66 else 0 if t <= 19 else 138.5177312231 * math.log(t - 10) - 305.0447927307
    two = lambda v: "%02x" % max(0, min(255, int(math.floor(v + 0.5))))
    return "#" + two(r) + two(g) + two(b)


def dim(hex_, k):
    v = int(hex_[1:], 16)
    return "#%02x%02x%02x" % tuple(round(((v >> s) & 255) * k) for s in (16, 8, 0))


def layer(kind, colors, p, opacity=1.0, blend="normal"):
    return {"type": kind, "start": 0, "end": 1, "fade": 0.04, "opacity": opacity, "blend": blend,
            "colors": dict(zip("abcd", colors)), "p": p}


# ---------- the scenes ----------

# The movement of each group, the way the Hue app's dynamic scenes play their colors: slowly for calm groups,
# livelier for parties. c is the scene's five colors (fewer are repeated round).
def calm(c):
    return 40, dim(c[0], 0.08), [layer("prism", c[0:3], {"palette": 1, "spread": 1, "flow": 4, "speed": 1, "pastel": 0}),
                                 layer("glows", c[3:5], {"count": 6, "size": 7, "speed": 2}, 0.7)]


def lush(c):
    return 36, dim(c[0], 0.08), [layer("silk", c[0:3], {"folds": 2, "speed": 2, "sheen": 4}),
                                 layer("glows", c[3:5], {"count": 7, "size": 6, "speed": 2}, 0.6)]


def night(c):
    return 45, dim(c[1], 0.1), [layer("mist", c[0:2], {"size": 7, "amount": 7, "speed": 1}),
                                layer("glows", c[2:4], {"count": 6, "size": 6, "speed": 1}, 0.8),
                                layer("sparkle", [c[4], "#ffffff"], {"amount": 2, "speed": 2, "sharp": 6}, 0.6, "add")]


def sunrise(c):
    return 40, dim(c[0], 0.1), [layer("gradient", [c[0], c[1]], {"way": 0, "repeat": 1, "speed": 1}),
                                layer("glows", c[2:4], {"count": 5, "size": 7, "speed": 1}, 0.7),
                                layer("shimmer", [c[4]], {"depth": 3, "speed": 2}, 0.3, "add")]


def party(c):
    return 20, dim(c[0], 0.05), [layer("plasma", c[0:2], {"scale": 3, "speed": 5, "contrast": 5}),
                                 layer("confetti", [c[2], c[3], c[4], c[0]], {"amount": 4, "speed": 6, "sharp": 5}, 0.8, "add")]


def futuristic(c):
    return 24, dim(c[1], 0.05), [layer("ribbons", c[0:2], {"count": 3, "waves": 2, "width": 5, "speed": 4, "way": 0}),
                                 layer("swirl", c[2:5], {"arms": 2, "twist": 5, "speed": 3, "soft": 7}, 0.6)]


def spooky(c):
    return 30, dim(c[3], 0.06), [layer("swirl", c[0:3], {"arms": 3, "twist": 6, "speed": 3, "soft": 7}),
                                 layer("glows", c[3:5], {"count": 6, "size": 5, "speed": 3}, 0.8),
                                 layer("sparkle", [c[1], c[4]], {"amount": 2, "speed": 4, "sharp": 7}, 0.5, "add")]


def festive(c):
    return 30, "#000000", [layer("bulbs", c[0:4], {"every": 1, "twinkle": 4, "speed": 3, "march": False}),
                           layer("sparkle", [c[4], "#ffffff"], {"amount": 3, "speed": 4, "sharp": 6}, 0.7, "add")]


MOVES = {"Cozy": calm, "Refreshing": calm, "Dreamy": calm, "Peaceful": calm, "Pure": calm, "Daily": calm,
         "Rustic": calm, "Wanderlust": calm, "Vibrant": calm, "Romantic": calm, "Winter whisper": calm,
         "Lush": lush, "Serenity": night, "Luxurious": night, "Sunrise": sunrise,
         "Party vibes": party, "Race Day": party, "Sports live": party, "Misc Additions": party,
         "Futuristic": futuristic, "Halloween": spooky, "Winter holidays": festive}


def bright(bri):
    """How bright a scene is drawn, from its Hue brightness (1 to 254): calm and night scenes are dimmer. Never
    below 30 %, so that nothing is too dark to see on the lights."""
    return max(0.3, min(1.0, bri / 254.0))


def dimmer(bri):
    """A black layer over everything, multiplied in: it dims the whole scene evenly (the white LED too), and can be
    changed (or removed) in the Effect Wizard like any other layer. None when the scene is at (nearly) full brightness."""
    veil = round(1 - bright(bri), 2)
    return layer("solid", ["#000000"], {}, veil, "multiply") if veil >= 0.05 else None


def scene_effect(s):
    """The script for one scene of hue-palettes.json."""
    if "kelvin" in s:
        # A white scene: that white, as bright as the scene.
        about = "%d K" % s["kelvin"]
        seconds, base = 60, "#000000"
        layers = [layer("solid", [kelvin(s["kelvin"])], {}, round(max(0.08, min(1.0, s["bri"] / 254.0)), 2))]
    else:
        cols = (s["colors"] * 5)[:5]
        about = " ".join(cols)
        seconds, base, layers = MOVES[s["group"]](cols)
        veil = dimmer(s["bri"])
        if veil:
            layers.append(veil)
    comp = {"name": s["name"], "shape": "cone", "seconds": seconds, "base": base, "layers": layers}
    return ("// %s\n// Made with the Effect Wizard in LED Studio. Open it there to change it.\n"
            "// After the Hue scene \"%s\" (%s): %s\n"
            "var composition = %s;\n"
            "var settings = Compose.settings(composition);\n"
            "var createAnimation = function (settings) { return Compose.animation(composition, settings); };\n"
            % (s["name"], s.get("hue", s["name"]), s["group"], about, json.dumps(comp, separators=(",", ":"))))


# ---------- the light effects ----------

K = kelvin
L = layer
# The Hue name, what it looks like, and the composition: loop length, background and layers.
LIGHT_EFFECTS = [
    ("Candle", "a soft, flickering warm glow", 24, "#120500", [
        L("solid", [K(2200)], {}, 0.55),
        L("shimmer", [K(2000)], {"depth": 7, "speed": 6}, 0.6, "add"),
        L("glows", ["#ff8a1a", K(2000)], {"count": 6, "size": 5, "speed": 4}, 0.45, "add")]),
    ("Fireplace", "flames with flashes of red and orange", 20, "#1c0300", [
        L("glows", ["#ff4a00", "#ff2400"], {"count": 8, "size": 6, "speed": 3}, 0.6),
        L("fire", ["#ffd27a", "#ff3a00"], {"height": 6, "speed": 6}),
        L("shimmer", ["#ff7a1a"], {"depth": 6, "speed": 7}, 0.35, "add")]),
    ("Sparkle", "a warm glow with short, bright twinkles", 30, "#0c0703", [
        L("solid", [K(2700)], {}, 0.35),
        L("sparkle", ["#ffffff", K(4000)], {"amount": 4, "speed": 5, "sharp": 7}, 1, "add")]),
    ("Glisten", "like Sparkle, faster and more intense", 20, "#0c0703", [
        L("solid", [K(3000)], {}, 0.3),
        L("sparkle", ["#ffffff", K(5000)], {"amount": 7, "speed": 9, "sharp": 9}, 1, "add"),
        L("shimmer", [K(3500)], {"depth": 4, "speed": 8}, 0.3, "add")]),
    ("Opal", "soft pastel colors drifting into each other", 40, "#0a0608", [
        L("prism", ["#ffb3d9", "#b3d1ff", "#c8ffd9"], {"palette": 1, "spread": 1, "flow": 5, "speed": 2, "pastel": 6}),
        L("glows", ["#fff0c2", "#e6c8ff"], {"count": 6, "size": 7, "speed": 2}, 0.5)]),
    ("Prism", "every color, flowing slowly round the lights", 36, "#000000", [
        L("prism", ["#ff2aa0", "#2a5cff", "#2affc8"], {"palette": 0, "spread": 1, "flow": 6, "speed": 3, "pastel": 1})]),
    ("Underwater", "light playing on water, as in a pool or aquarium", 30, "#02101c", [
        L("mist", ["#0a6a9a", "#04203a"], {"size": 7, "amount": 7, "speed": 2}),
        L("caustics", ["#bff6ff", "#06507a"], {"scale": 3, "speed": 4, "sharp": 6}, 0.9, "add")]),
    ("Cosmos", "a deep night sky with drifting nebulae and stars", 45, "#04001a", [
        L("mist", ["#2a0a5c", "#0a0430"], {"size": 8, "amount": 7, "speed": 1}),
        L("glows", ["#8a3cff", "#ff4ad4"], {"count": 5, "size": 7, "speed": 1}, 0.55),
        L("sparkle", ["#ffffff", "#b3c8ff"], {"amount": 3, "speed": 2, "sharp": 7}, 0.9, "add")]),
    ("Sunbeam", "a warm amber glow crossed now and then by a beam of warm white", 30, "#1a0800", [
        L("solid", ["#ff9a40"], {}, 0.7),
        L("sweep", [K(3000)], {"way": 0, "width": 6, "speed": 2}, 0.9, "add")]),
    ("Enchant", "a magical swirl of violet and pink with glittering light", 32, "#08001a", [
        L("swirl", ["#b04aff", "#ff6ad4", "#6a8aff"], {"arms": 2, "twist": 5, "speed": 2, "soft": 8}),
        L("sparkle", ["#fff0c2", "#ffd0ff"], {"amount": 3, "speed": 4, "sharp": 7}, 0.8, "add")]),
]
# Names already taken in My effects when these were added (by the Hue scene "Opal").
EFFECT_NAMES = {"Opal": "Opal Hue"}


def light_effect(hue, about, seconds, base, layers):
    name = EFFECT_NAMES.get(hue, hue)
    comp = {"name": name, "shape": "cone", "seconds": seconds, "base": base, "layers": layers}
    return name, ("// %s\n// Made with the Effect Wizard in LED Studio. Open it there to change it.\n"
                  "// After the Hue light effect \"%s\": %s.\n"
                  "var composition = %s;\nvar settings = Compose.settings(composition);\n"
                  "var createAnimation = function (settings) { return Compose.animation(composition, settings); };\n"
                  % (name, hue, about, json.dumps(comp, separators=(",", ":"))))


# ---------- all of them ----------

def load_palettes(path=PALETTES):
    with open(path, encoding="utf-8") as f:
        return json.load(f)["scenes"]


def effects(palettes=None):
    """Every effect this script makes: [(name, category, script)]."""
    out = [(s["name"], "Hue scenes", scene_effect(s)) for s in (palettes or load_palettes())]
    for e in LIGHT_EFFECTS:
        name, text = light_effect(*e)
        out.append((name, "Hue effects", text))
    for name, _, _ in out:
        assert NAME.match(name), name
    return out


def compare(made, mine=MINE):
    """What is different on disk: (changed, missing, by hand). An effect saved without its "After the Hue" line was
    changed by hand, and is not counted as changed."""
    changed, missing, by_hand = [], [], []
    for name, _, text in made:
        path = os.path.join(mine, name + ".js")
        if not os.path.exists(path):
            missing.append(name)
            continue
        with open(path, encoding="utf-8", newline="") as f:
            now = f.read()
        if not MADE_HERE.search(now):
            by_hand.append(name)
        elif now != text:
            changed.append(name)
    return changed, missing, by_hand


def categories_missing(made, path=CATEGORIES):
    with open(path, encoding="utf-8") as f:
        cats = json.load(f)
    return [name for name, cat, _ in made if cat not in (cats["effects"].get(name) or []) or name not in cats["later"]]


def write(made, mine=MINE, path=CATEGORIES):
    _, _, by_hand = compare(made, mine)
    for name, _, text in made:
        if name in by_hand:
            continue
        with open(os.path.join(mine, name + ".js"), "w", encoding="utf-8", newline="\n") as f:
            f.write(text)
    with open(path, encoding="utf-8") as f:
        cats = json.load(f)
    cats.setdefault("later_categories", [])
    for name, cat, _ in made:
        # A new name goes into "later" as well, so that an existing install is given it too (see categories() in server.py).
        for key in ("categories", "later_categories"):
            if cat not in cats[key]:
                cats[key].append(cat)
        if name not in cats["effects"]:
            cats["effects"][name] = [cat]
        if name not in cats["later"]:
            cats["later"].append(name)
    with open(path, "w", encoding="utf-8", newline="\n") as f:
        f.write(json.dumps(cats, indent=1, ensure_ascii=False) + "\n")
    return by_hand


# ---------- the palettes, from hass-scene_presets ----------

def palettes_from(presets_path, taken):
    """hue-palettes.json's scenes from presets.json. taken: the names in My effects that are not Hue scenes (a scene
    with one of those names is given " Hue" after its own)."""
    with open(presets_path, encoding="utf-8") as f:
        data = json.load(f)
    groups = {c["id"]: c["name"] for c in data["categories"]}
    taken = {t.lower() for t in taken}
    out, names = [], set()
    for p in data["presets"]:
        group = groups[p["categoryId"]]
        name = p["name"].replace("São", "Sao").strip()
        name = name[0].upper() + name[1:]
        if name.lower() in names:
            name = "%s (%s)" % (name, group)
        if name.lower() in taken:
            name += " Hue"
        assert NAME.match(name), name
        names.add(name.lower())
        s = {"name": name}
        if p["name"] != name:
            s["hue"] = p["name"]
        s["group"] = group
        s["bri"] = int(p.get("bri", 254))
        if group == "Defaults":
            xy = p["lights"][0]
            k = max(2000, min(6500, int(round(cct(xy["x"], xy["y"]) / 100.0)) * 100))
            s["kelvin"] = k
            s["colors"] = [kelvin(k)]
        else:
            s["colors"] = [hex_of(l["x"], l["y"]) for l in p["lights"]]
        out.append(s)
    return out


def palettes_text(scenes):
    """One scene to a line, so that a change shows up as a change of that line."""
    lines = ",\n  ".join(json.dumps(s, ensure_ascii=False, separators=(", ", ": ")) for s in scenes)
    return '{\n "about": %s,\n "scenes": [\n  %s\n ]\n}\n' % (json.dumps(ABOUT), lines)


def main(argv):
    if "--palettes" in argv:
        presets = argv[argv.index("--palettes") + 1]
        with open(CATEGORIES, encoding="utf-8") as f:
            ours = {n for n, c in json.load(f)["effects"].items() if "Hue scenes" in c or "Hue effects" in c}
        taken = [f[:-3] for f in os.listdir(MINE) if f.endswith(".js") and f[:-3] not in ours]
        scenes = palettes_from(presets, taken)
        with open(PALETTES, "w", encoding="utf-8", newline="\n") as f:
            f.write(palettes_text(scenes))
        print("%d scenes written to %s" % (len(scenes), os.path.relpath(PALETTES, STUDIO)))
        return 0
    made = effects()
    if "--write" in argv:
        by_hand = write(made)
        print("%d effects written." % (len(made) - len(by_hand)))
        for name in by_hand:
            print("  left as it is (changed in the Effect Wizard): %s" % name)
        return 0
    changed, missing, by_hand = compare(made)
    cats = categories_missing(made)
    for name in changed:
        print("different: %s" % name)
    for name in missing:
        print("missing: %s" % name)
    for name in cats:
        print("not in categories-default.json: %s" % name)
    print("%d effects, %d different, %d missing, %d changed by hand." % (len(made), len(changed), len(missing), len(by_hand)))
    return 1 if changed or missing or cats else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
