"""After a change of calibration the server makes the designs' bytes again from the frames LED Studio drew, without
LED Studio or a phone drawing them again. No network or real lights."""
import io
import json
from pathlib import Path
from types import SimpleNamespace
import unittest
import zlib
from unittest.mock import Mock, patch

import test_setup_safety as fixture
from test_white import rgbw_group

SCRIPT = "// a design"


class FastRedraw(unittest.TestCase):
    scene = fixture.SetupSafety.scene

    def setUp(self):
        fixture.SetupSafety.setUp(self)
        self.server.save_setup(self.left, rgbw_group(n=10))
        self.c = self.e.CONTROLLERS[0]
        self.target = self.e.member_key(self.c)
        folder = Path(self.e.LIBRARY).parent / "effects"
        folder.mkdir()
        self.e.MY_EFFECTS = str(folder)
        (folder / "Test.js").write_text(SCRIPT)
        self.uid = self.e.design_id("Test")
        self.lib = Path(self.e.LIBRARY)
        # Two frames with whites, tints and saturated colors: every part of the calibration shows in them.
        colors = [(255, 255, 255, 0), (255, 217, 138, 0), (255, 0, 255, 0), (0, 0, 0, 200), (10, 200, 30, 0)]
        self.raw = b"".join(bytes(colors[(i + f) % len(colors)]) for f in range(2) for i in range(self.c.leds))
        # Calibration starts nothing in the background in these tests unless a test asks for it.
        self.soon = patch.object(self.e, "redraw_soon", Mock())
        self.soon.start()
        self.addCleanup(self.soon.stop)

    def request(self, path, raw, mark):
        h = object.__new__(self.server.Front)
        h.server = SimpleNamespace(server_address=("127.0.0.1", self.server.PORTS["studio"]))
        h.path, h.command = path, "POST"
        h.headers = {"Host": "localhost", "X-Scene": "main", "X-Map-Mark": mark, "Content-Length": str(len(raw))}
        h._send, h._text, h.rfile = Mock(), Mock(), io.BytesIO(raw)
        h._route()
        return h._send.call_args.args[:2]

    def publish(self, name="Test", raw=None):
        fields = dict(name=name, id=self.e.design_id(name), fps=12, frames=2, settings=[], script=SCRIPT,
                      preview=dict(xy=[0, 0], count=1, frames=1, rgb="AAAA"))
        head = json.dumps(fields).encode()
        code, result = self.request("/api/publish", len(head).to_bytes(4, "big") + head + (raw or self.raw), self.e.map_mark())
        self.assertEqual(code, 200, result)

    def meta(self):
        return json.loads((self.lib / (self.uid + ".json")).read_text())

    def state(self):
        return {e["id"]: e for e in self.e.studio_publish_status()}[self.uid]["state"]

    def old(self):
        return {e["id"]: e for e in self.e.get_state(redraw_only=True)["effects"]}[self.uid]["old"]

    def fresh(self):
        blocks, _ = self.e.split_frames(self.raw)
        return b"".join(blocks)

    def calibrate(self, **change):
        self.e.white_settings(dict(change, target=self.target))

    def test_publishing_keeps_the_studio_frames(self):
        self.publish()
        kept = (self.lib / (self.uid + ".raw")).read_bytes()
        self.assertEqual(zlib.decompress(kept), self.raw)
        meta = self.meta()
        self.assertEqual(meta["raw"]["shape"], self.e.shape_mark())
        self.assertEqual(meta["raw"]["size"], len(kept))
        self.assertLess(len(kept), len(self.raw))
        self.assertEqual(self.state(), "ok")

    def test_calibration_change_is_redrawn_by_the_server(self):
        self.publish()
        before = (self.lib / (self.uid + ".bin")).read_bytes()
        shape = self.e.shape_mark()
        self.calibrate(kelvin=2700, blue=0.6)
        self.e.redraw_soon.assert_called()
        self.assertEqual(self.e.shape_mark(), shape)            # the shape is the same: only the calibration changed
        self.assertNotEqual(self.meta()["map"], self.e.map_mark())
        # Until the server has done it, pages still leave it alone (no browser drawing).
        self.assertEqual(self.state(), "ok")
        self.assertFalse(self.old())
        self.e.STREAMER.refresh_frames = Mock()
        self.assertEqual(self.e.redraw_all_for_calibration(), 1)
        after = (self.lib / (self.uid + ".bin")).read_bytes()
        self.assertNotEqual(after, before)
        self.assertEqual(after, self.fresh())                   # exactly what a fresh save would have stored
        self.assertEqual(self.meta()["map"], self.e.map_mark())
        self.e.STREAMER.refresh_frames.assert_called_once_with(self.uid)
        self.assertEqual(self.state(), "ok")
        self.assertFalse(self.old())
        self.assertEqual(self.e.redraw_all_for_calibration(), 0)      # nothing left to do
        self.assertFalse(self.e.REDRAW["held"])

    def test_the_background_thread_does_it(self):
        self.publish()
        self.soon.stop()
        self.calibrate(red=0.8)
        thread = self.e.RESPLIT["thread"]
        if thread:
            thread.join(10)
        self.assertIsNone(self.e.RESPLIT["thread"])
        self.assertEqual((self.lib / (self.uid + ".bin")).read_bytes(), self.fresh())
        self.soon.start()

    def test_designs_without_kept_frames_go_to_studio(self):
        self.publish()
        meta = self.meta()
        meta.pop("raw")                                         # saved by an earlier version
        (self.lib / (self.uid + ".json")).write_text(json.dumps(meta))
        self.calibrate(on=False)
        self.assertEqual(self.state(), "changed")
        self.assertTrue(self.old())
        self.assertEqual(self.e.redraw_all_for_calibration(), 0)

    def test_saving_device_bytes_drops_the_kept_frames(self):
        self.publish()
        self.assertEqual(self.e.save_design(self.uid, {"name": ["Test"], "fps": ["12"], "frames": ["2"]},
                                            self.fresh(), self.e.map_mark()), None)
        self.assertFalse((self.lib / (self.uid + ".raw")).exists())
        self.assertNotIn("raw", self.meta())

    def test_damaged_kept_frames_fall_back_to_studio(self):
        self.publish()
        path = self.lib / (self.uid + ".raw")
        path.write_bytes(bytes(len(path.read_bytes())))         # same size, other bytes
        self.calibrate(on=False)
        self.assertEqual(self.state(), "ok")
        self.assertEqual(self.e.redraw_all_for_calibration(), 0)
        self.assertEqual(self.state(), "changed")               # LED Studio draws it again after all
        self.assertTrue(self.old())
        self.assertFalse(self.e.REDRAW["held"])

    def test_map_and_rate_changes_still_need_studio(self):
        self.publish()
        self.e.frame_rate_settings(dict(target=self.target, fps=30))
        self.assertNotEqual(self.meta()["raw"]["shape"], self.e.shape_mark())
        self.assertEqual(self.state(), "changed")
        self.assertTrue(self.old())
        self.calibrate(on=False)
        self.assertEqual(self.e.redraw_all_for_calibration(), 0)

    def test_a_page_drawing_the_design_keeps_it(self):
        self.publish()
        self.calibrate(on=False)
        self.assertTrue(self.e.redraw_claim(dict(id=self.uid, by="phone"))["ok"])
        self.assertEqual(self.e.redraw_all_for_calibration(), 0)
        self.assertNotEqual(self.meta()["map"], self.e.map_mark())
        self.assertEqual(self.e.REDRAW["held"][self.uid][0], "phone")

    def test_a_change_meanwhile_is_not_overwritten(self):
        self.publish()
        self.calibrate(on=False)
        here, shape = self.e.map_mark(), self.e.shape_mark()
        split = self.e.split_frames

        def calibrated_meanwhile(raw):
            out = split(raw)
            self.calibrate(on=True)
            return out
        with patch.object(self.e, "split_frames", calibrated_meanwhile):
            self.assertFalse(self.e.redraw_for_calibration(self.uid, here, shape))
        self.assertNotEqual(self.meta()["map"], here)
        self.assertFalse(self.e.REDRAW["held"])

    def test_playing_favorites_and_playlists_first(self):
        for name in ("Alpha", "Beta", "Gamma", "Test"):
            self.publish(name)
            (Path(self.e.MY_EFFECTS) / (name + ".js")).write_text(SCRIPT)
        ids = {n: self.e.design_id(n) for n in ("Alpha", "Beta", "Gamma", "Test")}
        self.e.remember(favorites=[ids["Gamma"]], schedule=[dict(time="07:00", action="on", what=ids["Beta"])])
        self.e.STREAMER.current = ids["Test"]
        self.calibrate(on=False)
        order = []
        with patch.object(self.e, "redraw_for_calibration", lambda uid, *a: order.append(uid) or True):
            self.e.redraw_all_for_calibration()
        self.assertEqual(order[0], ids["Test"])
        self.assertEqual(set(order[1:3]), {ids["Beta"], ids["Gamma"]})
        self.assertEqual(order[3], ids["Alpha"])
        # Pages that must draw them (no kept frames) get the same hints.
        for uid in ids.values():
            (self.lib / (uid + ".raw")).unlink()
        status = {e["id"]: e for e in self.e.studio_publish_status()}
        self.assertTrue(status[ids["Gamma"]]["first"] and status[ids["Beta"]]["first"])
        self.assertNotIn("first", status[ids["Alpha"]])
        self.assertTrue(status[ids["Test"]]["playing"])
        effects = {e["id"]: e for e in self.e.get_state(redraw_only=True)["effects"]}
        self.assertTrue(effects[ids["Gamma"]]["first"])
        self.assertNotIn("first", effects[ids["Alpha"]])
        self.e.STREAMER.current = None

    def test_removing_and_backups(self):
        self.publish()
        backup = self.e.make_backup()
        import zipfile
        z = zipfile.ZipFile(io.BytesIO(backup))
        self.assertFalse([n for n in z.namelist() if n.endswith(".raw")])
        self.assertNotIn("raw", json.loads(z.read("library/%s.json" % self.uid)))
        self.e.studio_remove_design("Test")
        self.assertFalse(list(self.lib.glob(self.uid + ".*")))


if __name__ == "__main__":
    unittest.main()
