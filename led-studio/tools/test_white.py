"""The white LED of four-color devices: every color's white is moved to it, as calibrated. No network or real lights."""
import io
import json
from pathlib import Path
from types import SimpleNamespace
import unittest
from unittest.mock import Mock

import test_setup_safety as fixture


def rgbw_group(n=10):
    g = fixture.group(fixture.A, n=n)
    g["controllers"][0]["bytes"] = 4
    g["layout"]["devices"][0]["bytes"] = 4
    g["layout"]["devices"][0]["profile"] = "RGBW"
    return g


class White(unittest.TestCase):
    def setUp(self):
        fixture.SetupSafety.setUp(self)
        self.server.save_setup(self.left, rgbw_group())
        self.c = self.e.CONTROLLERS[0]
        self.assertEqual(self.c.bytes_per_led, 4)
        self.target = self.e.member_key(self.c)

    scene = fixture.SetupSafety.scene

    def split(self, *colors):
        """One frame with every light the given r, g, b, w; returns the device's w, r, g, b of the first light."""
        n = self.c.leds
        raw = b"".join(bytes(colors) for _ in range(n))
        blocks, frames = self.e.split_frames(raw)
        self.assertEqual(frames, 1)
        self.assertEqual(len(blocks[0]), n * 4)
        return tuple(blocks[0][:4])

    def calibrate(self, **change):
        return self.e.white_settings(dict(change, target=self.target))

    def test_on_by_default(self):
        self.assertEqual(self.e.white_of(self.c), self.e.WHITE_DEFAULT)
        self.assertTrue(self.e.white_mark())

    def test_full_white_moves_to_the_white_led(self):
        w, r, g, b = self.split(255, 255, 255, 0)
        self.assertEqual(w, 255)
        self.assertEqual(r, 0)                       # the 3000 K white LED already gives all of the red
        self.assertGreater(b, g)                     # blue and green add what makes it cooler

    def test_warm_tint_uses_the_white_led(self):
        w, r, g, b = self.split(0xff, 0xd9, 0x8a, 0)       # the warm glow in Candle Glow
        self.assertGreater(w, 100)
        self.assertEqual(r, 0)                       # all of its red comes from the white LED

    def test_saturated_colors_keep_the_old_bytes(self):
        for color in [(255, 0, 0, 0), (0, 128, 0, 0), (10, 0, 200, 0)]:
            on = self.split(*color)
            self.calibrate(on=False)
            off = self.split(*color)
            self.calibrate(on=True)
            self.assertEqual(on, off, color)
            self.assertEqual(on[0], 0)

    def test_off_is_the_previous_conversion(self):
        self.calibrate(on=False)
        self.assertEqual(self.split(255, 255, 255, 0), (0, 255, 255, 255))
        self.assertEqual(self.split(0, 0, 0, 200), (self.e.GAMMA[200], 0, 0, 0))
        self.assertEqual(self.e.white_mark(), "")

    def test_effect_wizard_white_keeps_its_led(self):
        for w in (60, 128, 255):
            self.assertEqual(self.split(0, 0, 0, w), (self.e.GAMMA[w], 0, 0, 0))

    def test_amount_and_calibration(self):
        self.calibrate(amount=0.0)
        self.assertEqual(self.split(255, 255, 255, 0)[0], 0)
        self.calibrate(amount=0.5)
        half = self.split(255, 255, 255, 0)
        self.assertTrue(100 < half[0] < 140)
        self.calibrate(amount=1.0, gain=2.0)          # a brighter white LED needs less of itself
        self.assertLess(self.split(255, 255, 255, 0)[0], 140)
        self.calibrate(gain=1.0, kelvin=6500)         # a cool white LED takes the whole of a cool white
        w, r, g, b = self.split(255, 255, 255, 0)
        self.assertEqual(w, 255)
        self.assertLess(b, 20)

    def test_settings_are_checked_and_kept(self):
        for bad in [dict(on="yes"), dict(kelvin=1900), dict(kelvin=3050), dict(gain=5), dict(amount=-0.1), dict(amount="1")]:
            with self.assertRaises(self.e.StudioError, msg=bad):
                self.calibrate(**bad)
        with self.assertRaises(self.e.MapChanged):
            self.e.white_settings(dict(target="nobody", on=False))
        before = self.e.map_mark()
        saved = self.calibrate(kelvin=2700, gain=1.2)
        self.assertNotEqual(saved["map"], before)
        self.assertEqual(saved["devices"][0]["white"]["kelvin"], 2700)
        config = json.loads(Path(self.e.CONFIG_PATH).read_text())
        self.assertEqual(config["controllers"][0]["white"], dict(self.e.WHITE_DEFAULT, kelvin=2700, gain=1.2))
        # Running the Setup Wizard again keeps it.
        self.server.save_setup(self.left, rgbw_group())
        self.assertEqual(self.e.white_of(self.e.CONTROLLERS[0])["kelvin"], 2700)

    def test_three_color_devices_have_none(self):
        self.server.save_setup(self.left, fixture.group(fixture.A, n=10))
        c = self.e.CONTROLLERS[0]
        self.assertIsNone(self.e.white_of(c))
        self.assertEqual(self.e.white_mark(), "")
        with self.assertRaisesRegex(self.e.StudioError, "no white LED"):
            self.e.white_settings(dict(target=self.e.member_key(c), on=False))

    def test_calibration_test_pattern(self):
        block = self.e.white_test_block(self.c, self.e.WHITE_DEFAULT)
        self.assertEqual(len(block), self.c.leds * 4)
        alone, mixed = block[:4], block[20:24]
        self.assertEqual(alone[1:], bytes(3))
        self.assertGreater(alone[0], 0)
        self.assertEqual(mixed[0], 0)
        self.assertEqual(mixed[1], alone[0])         # 3000 K at full brightness: red alone matches it
        self.assertEqual(block[4:8], alone)
        self.assertEqual(block[24:28], mixed)
        brighter = self.e.white_test_block(self.c, dict(self.e.WHITE_DEFAULT, gain=1.5))
        self.assertGreater(brighter[21], mixed[1])

    def test_calibration_test_session(self):
        self.e.start_locator = Mock()
        with self.assertRaises(self.e.StudioError):
            self.e.white_test(dict(action="show", owner="x", target=self.target))
        self.e.white_test(dict(action="show", owner="calibrate-1", target=self.target, kelvin=2700))
        self.e.start_locator.assert_called_once()
        c, owner, block = self.e.start_locator.call_args.args
        self.assertIs(c, self.c)
        self.assertEqual(block, self.e.white_test_block(self.c, dict(self.e.WHITE_DEFAULT, kelvin=2700)))
        self.assertEqual(self.e.white_of(self.c)["kelvin"], 3000)     # nothing saved by a test
        self.assertEqual(self.e.white_test(dict(action="stop", owner="calibrate-1")), {"stopped": True})

    def test_balance_dims_its_channels(self):
        before = self.split(255, 0, 255, 0)                   # purple
        mark = self.e.white_mark()
        saved = self.calibrate(blue=0.6)
        self.assertEqual(saved["devices"][0]["balance"], dict(self.e.BALANCE_DEFAULT, blue=0.6))
        self.assertNotEqual(self.e.white_mark(), mark)
        after = self.split(255, 0, 255, 0)
        self.assertEqual(after[1], before[1])                 # red as it was
        self.assertEqual(after[3], int(255 * 0.6))            # blue at 60%
        self.calibrate(blue=1.0)
        self.assertEqual(self.split(255, 0, 255, 0), before)
        self.assertIsNone(self.e.CONTROLLERS[0].balance)       # the default is not written out as a change

    def test_balance_with_the_white_led_off_and_on_three_color_lights(self):
        self.calibrate(on=False, green=0.5)
        self.assertEqual(self.split(0, 255, 0, 120), (self.e.GAMMA[120], 0, 127, 0))     # the Wizard's white kept
        self.server.save_setup(self.left, fixture.group(fixture.A, n=10))
        c = self.e.CONTROLLERS[0]
        self.assertEqual(self.e.balance_of(c)["green"], 0.5)              # the same controller keeps its balance
        self.e.white_settings(dict(target=self.e.member_key(c), red=0.8, green=1.0))
        blocks, _ = self.e.split_frames(bytes([255, 255, 0, 0]) * c.leds)
        self.assertEqual(tuple(blocks[0][:3]), (int(255 * 0.8), 255, 0))
        self.assertEqual(self.e.white_of(c), None)
        with self.assertRaises(self.e.StudioError):
            self.e.white_settings(dict(target=self.e.member_key(c), red=0.2))

    def test_balance_kept_on_setup(self):
        self.calibrate(red=0.9)
        self.server.save_setup(self.left, rgbw_group())
        self.assertEqual(self.e.balance_of(self.e.CONTROLLERS[0])["red"], 0.9)

    def test_color_test_shows_one_color_with_the_unsaved_balance(self):
        self.e.start_locator = Mock()
        self.e.white_test(dict(action="show", owner="calibrate-2", target=self.target, mode="color", color="#ff00ff", blue=0.5))
        block = self.e.start_locator.call_args.args[2]
        self.assertEqual(len(block), self.c.leds * 4)
        self.assertEqual(tuple(block[:4]), (0, 255, 0, 127))
        self.assertEqual(self.e.balance_of(self.c)["blue"], 1.0)
        # White is shown by red, green and blue alone, for their balance, even with the white LED on.
        self.e.white_test(dict(action="show", owner="calibrate-2", target=self.target, mode="color", color="#ffffff", green=0.8))
        block = self.e.start_locator.call_args.args[2]
        self.assertEqual(tuple(block[:4]), (0, 255, int(255 * 0.8), 255))       # w, r, g, b: no white LED
        with self.assertRaises(self.e.StudioError):
            self.e.white_test(dict(action="show", owner="calibrate-2", target=self.target, mode="color", color="purple"))

    def test_route(self):
        h = object.__new__(self.server.Front)
        h.server = SimpleNamespace(server_address=("127.0.0.1", self.server.PORTS["studio"]))
        raw = json.dumps(dict(target=self.target, amount=0.5)).encode()
        h.path, h.command = "/studio/api/white", "POST"
        h.headers = {"Host": "localhost", "X-Scene": "main", "Content-Length": str(len(raw)),
                     "Origin": "http://localhost", "Content-Type": "application/json"}
        h._send, h._text, h.rfile = Mock(), Mock(), io.BytesIO(raw)
        h._route()
        status, body = h._send.call_args.args[:2]
        self.assertEqual(status, 200, body)
        self.assertEqual(self.e.white_of(self.c)["amount"], 0.5)

    def post(self, body, scene="main"):
        h = object.__new__(self.server.Front)
        h.server = SimpleNamespace(server_address=("127.0.0.1", self.server.PORTS["studio"]))
        raw = json.dumps(body).encode()
        h.path, h.command = "/studio/api/white", "POST"
        h.headers = {"Host": "localhost", "X-Scene": scene, "Content-Length": str(len(raw)),
                     "Origin": "http://localhost", "Content-Type": "application/json"}
        h._send, h._text, h.rfile = Mock(), Mock(), io.BytesIO(raw)
        h._route()
        return h._send.call_args.args[:2]


class CopyCalibration(unittest.TestCase):
    """One device's calibration copied to others, in the same scene and in other scenes."""

    scene = fixture.SetupSafety.scene
    calibrate = White.calibrate
    post = White.post

    def setUp(self):
        fixture.SetupSafety.setUp(self)
        both = rgbw_group()
        both["controllers"].append(dict(both["controllers"][0], ip=fixture.B, name="String 1", offset=10))
        both["layout"]["devices"].append(dict(both["layout"]["devices"][0], ip=fixture.B, name="String 1", offset=10))
        both["layout"].update(ledCount=20, strings=[[0, 10], [10, 10]], coords=[p for i in range(2) for p in [float(i), 0.5, 0] * 10])
        self.server.save_setup(self.left, both)
        self.server.save_setup(self.right, fixture.group(fixture.C, n=10))        # three colors only
        self.c, self.twin = self.e.CONTROLLERS
        self.target, self.twin_target = self.e.member_key(self.c), self.e.member_key(self.twin)
        self.o = self.right["engine"]
        self.plain = self.o.CONTROLLERS[0]
        self.plain_target = self.o.member_key(self.plain)

    def test_copied_to_this_scene_and_another(self):
        self.calibrate(on=False)                     # whether the white LED is used is not copied
        self.e.white_settings(dict(target=self.twin_target, on=False))
        self.e.white_settings(dict(target=self.twin_target, on=True))
        marks = self.e.map_mark(), self.o.map_mark()
        status, body = self.post(dict(target=self.target, kelvin=2700, gain=1.2, amount=0.8, blue=0.7, green=0.9,
                                      copyTo=[dict(scene="main", target=self.twin_target),
                                              dict(scene="other", target=self.plain_target)]))
        self.assertEqual(status, 200, body)
        self.assertEqual([(d["name"], d["white"]) for d in body["copied"]], [("String 1", True), ("String 0", False)])
        self.assertEqual(body["failed"], [])
        self.assertEqual(self.e.white_of(self.c), dict(on=False, kelvin=2700, gain=1.2, amount=0.8))
        self.assertEqual(self.e.white_of(self.twin), dict(on=True, kelvin=2700, gain=1.2, amount=0.8))
        balance = dict(red=1.0, green=0.9, blue=0.7)
        self.assertEqual(self.e.balance_of(self.twin), balance)
        self.assertEqual(self.o.balance_of(self.plain), balance)
        self.assertIsNone(self.o.white_of(self.plain))
        # Both scenes draw their designs again, and the answer shows this scene as it is now.
        self.assertNotEqual(self.e.map_mark(), marks[0])
        self.assertNotEqual(self.o.map_mark(), marks[1])
        self.assertEqual(body["map"], self.e.map_mark())
        self.assertEqual([d["balance"] for d in body["devices"]], [balance, balance])
        config = json.loads(Path(self.o.CONFIG_PATH).read_text())
        self.assertEqual(config["controllers"][0]["balance"], balance)

    def test_a_three_color_device_copies_only_its_balance(self):
        self.calibrate(kelvin=2500)
        status, body = self.post(dict(target=self.plain_target, red=0.8, copyTo=[dict(scene="main", target=self.target)]), scene="other")
        self.assertEqual(status, 200, body)
        self.assertEqual(self.e.balance_of(self.c)["red"], 0.8)
        self.assertEqual(self.e.white_of(self.c)["kelvin"], 2500)

    def test_checked_before_anything_is_saved(self):
        files = [Path(s["engine"].CONFIG_PATH) for s in self.server.SCENES]
        before = [f.read_bytes() for f in files]
        for copy_to, status in [([dict(scene="main", target=self.twin_target), dict(scene="gone", target="x")], 409),
                                ([dict(scene="other", target="nobody")], 409),
                                ([dict(scene="main", target=self.target)], 400),
                                ([dict(scene="other", target=self.plain_target)] * 2, 400),
                                ([], 400), ("all", 400), ([dict(scene="other")], 400)]:
            got, body = self.post(dict(target=self.target, blue=0.5, copyTo=copy_to))
            self.assertEqual(got, status, (copy_to, body))
        self.assertEqual(before, [f.read_bytes() for f in files])
        got, body = self.post(dict(target=self.target, blue=0.2, copyTo=[dict(scene="other", target=self.plain_target)]))
        self.assertEqual(got, 400, body)                                 # a bad value saves nothing either
        self.assertEqual(before, [f.read_bytes() for f in files])

    def test_a_device_that_cannot_be_saved_is_reported(self):
        self.o.SCENE["alive"] = False
        status, body = self.post(dict(target=self.target, blue=0.6, copyTo=[dict(scene="other", target=self.plain_target)]))
        self.assertEqual(status, 200, body)
        self.assertEqual(body["copied"], [])
        self.assertEqual([d["name"] for d in body["failed"]], ["String 0"])
        self.assertEqual(self.e.balance_of(self.c)["blue"], 0.6)


if __name__ == "__main__":
    unittest.main()
