"""The Hue scenes and Hue effects in My effects are what tools/hue_effects.py makes from studio/hue-palettes.json."""
import json
import os
import re
import shutil
import tempfile
import unittest

import hue_effects as hue


class HueEffects(unittest.TestCase):
    def test_the_effects_in_the_repository_are_what_the_generator_makes(self):
        made = hue.effects()
        changed, missing, by_hand = hue.compare(made)
        self.assertEqual((changed, missing), ([], []), "run: python3 tools/hue_effects.py --write")
        self.assertEqual(hue.categories_missing(made), [])
        self.assertEqual(len([m for m in made if m[1] == "Hue scenes"]), 146)
        self.assertEqual(len([m for m in made if m[1] == "Hue effects"]), 10)
        self.assertIn("Fuchsia frost", by_hand)

    def test_the_palettes_are_complete_and_well_formed(self):
        with open(hue.PALETTES, encoding="utf-8") as f:
            data = json.load(f)
        self.assertIn("Apache License 2.0", data["about"])
        names = set()
        for s in data["scenes"]:
            self.assertRegex(s["name"], hue.NAME)
            self.assertNotIn(s["name"].lower(), names)
            names.add(s["name"].lower())
            self.assertTrue(1 <= s["bri"] <= 254, s)
            self.assertTrue(1 <= len(s["colors"]) <= 10, s)
            for c in s["colors"]:
                self.assertRegex(c, r"^#[0-9a-f]{6}$")
            self.assertEqual("kelvin" in s, s["group"] == "Defaults")
            self.assertTrue(s["group"] == "Defaults" or s["group"] in hue.MOVES, s)

    def test_dim_scenes_are_drawn_dimmer_but_never_too_dark(self):
        self.assertEqual(hue.bright(254), 1.0)
        self.assertEqual(hue.bright(127), 0.5)
        self.assertEqual(hue.bright(17), 0.3)
        self.assertIsNone(hue.dimmer(250))
        veil = hue.dimmer(64)
        self.assertEqual((veil["type"], veil["blend"], veil["colors"]["a"]), ("solid", "multiply", "#000000"))
        self.assertEqual(veil["opacity"], 0.7)
        for name, cat, text in hue.effects():
            comp = json.loads(re.search(r"^var composition = (.*);$", text, re.M).group(1))
            for L in comp["layers"]:
                if L["blend"] == "multiply":
                    self.assertLessEqual(L["opacity"], 0.7, name)

    def test_writing_leaves_effects_changed_by_hand_alone(self):
        with tempfile.TemporaryDirectory() as folder:
            mine = os.path.join(folder, "my-effects")
            os.mkdir(mine)
            cats = os.path.join(folder, "categories.json")
            shutil.copy(hue.CATEGORIES, cats)
            made = hue.effects()
            first, second = made[0][0], made[1][0]
            with open(os.path.join(mine, first + ".js"), "w", encoding="utf-8") as f:
                f.write("// mine\n")
            with open(os.path.join(mine, second + ".js"), "w", encoding="utf-8") as f:
                f.write("// %s\n// After the Hue scene \"old\" (Cozy): #000000\n" % second)
            self.assertEqual(hue.write(made, mine, cats), [first])
            with open(os.path.join(mine, first + ".js"), encoding="utf-8") as f:
                self.assertEqual(f.read(), "// mine\n")
            self.assertEqual(hue.compare(made, mine), ([], [], [first]))
            self.assertEqual(hue.categories_missing(made, cats), [])


if __name__ == "__main__":
    unittest.main()
