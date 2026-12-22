"""Effects that came with LED Studio are brought up to date with it, unless their owner changed them."""

import json
from pathlib import Path
import tempfile
import unittest
from unittest.mock import Mock

import effects_shipped
import test_setup_safety as fixture


class ShippedEffects(unittest.TestCase):
    scene = fixture.SetupSafety.scene

    def setUp(self):
        fixture.SetupSafety.setUp(self)
        self.e.note = Mock()
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        root = Path(tmp.name)
        self.mine, self.bundled, self.shipped = root / "mine", root / "bundled", root / "shipped.json"
        self.mine.mkdir()
        self.bundled.mkdir()

    def ship(self, **versions):
        self.shipped.write_text(json.dumps({"effects": {name.replace("_", " "): [effects_shipped.fingerprint(v) for v in vs]
                                                         for name, vs in versions.items()}}))

    def update(self):
        return self.e.update_shipped_effects(str(self.mine), str(self.bundled), str(self.shipped))

    def test_an_unchanged_old_version_is_replaced_a_changed_one_is_not(self):
        old, new = b"var composition = {old};\n", b"var composition = {new};\n"
        self.ship(Prism=[old, new], Opal_Hue=[old, new], Shine=[old, new])
        for name in ("Prism", "Opal Hue", "Shine", "Bright"):
            (self.bundled / (name + ".js")).write_bytes(new)
        (self.mine / "Prism.js").write_bytes(old.replace(b"\n", b"\r\n"))     # (unpacked with Windows line endings)
        (self.mine / "Opal Hue.js").write_bytes(b"var composition = {mine};\n")
        (self.mine / "Shine.js").write_bytes(new)
        self.assertEqual(self.update(), ["Prism"])
        self.assertEqual((self.mine / "Prism.js").read_bytes(), new)
        self.assertEqual((self.mine / "Opal Hue.js").read_bytes(), b"var composition = {mine};\n")
        self.assertFalse((self.mine / "Bright.js").exists())       # (deleted by its owner, or new: not added here)
        self.assertEqual(self.update(), [])

    def test_nothing_happens_without_the_bundled_effects_or_the_list(self):
        (self.mine / "Prism.js").write_bytes(b"x")
        self.assertEqual(self.update(), [])
        (self.bundled / "Prism.js").write_bytes(b"y")
        self.assertEqual(self.update(), [])
        self.assertEqual((self.mine / "Prism.js").read_bytes(), b"x")

    def test_the_list_knows_every_effect_as_it_is_now(self):
        gaps = effects_shipped.missing()
        self.assertEqual(gaps, [], "Run python tools/effects_shipped.py --write after changing or adding an effect.")

    def test_the_engine_and_the_tool_take_the_same_fingerprint(self):
        for data in (b"", b"a\r\nb\n", "Baby's breath \u00e9".encode()):
            self.assertEqual(self.e.shipped_mark(data), effects_shipped.fingerprint(data))


if __name__ == "__main__":
    unittest.main()
