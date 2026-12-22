"""The Remote's Color tab: every light of a scene in one color, kept in the scene's memory. No live network."""

import unittest
from unittest.mock import Mock, patch

import test_setup_safety as fixture


class OneColor(unittest.TestCase):
    scene = fixture.SetupSafety.scene

    def setUp(self):
        fixture.SetupSafety.setUp(self)
        self.server.save_setup(self.left, fixture.group(fixture.A, fixture.B, n=4))
        self.e.note = Mock()

    def test_the_picture_is_the_color_on_every_light_gamma_corrected(self):
        e = self.e
        e.remember(color="#FF8000")
        design = e.color_design()
        self.assertEqual((design["id"], design["frames"]), (e.COLOR_ID, 1))
        self.assertEqual(design["starts"], [0, 12])
        self.assertEqual(design["data"], bytes([255, e.GAMMA[128], 0]) * 8)
        self.assertEqual(e.Streamer.load(e.COLOR_ID)["data"], design["data"])

    def test_choosing_a_color_keeps_it_ends_the_playlist_and_comes_back_on_power(self):
        e = self.e
        e.remember(playlist={"ids": ["abcdef01"], "seconds": 60, "on": True, "list": None})

        def play(uid, *args, save=None, **kwargs):          # (as the streamer does: keep what it is told to keep)
            if save:
                e.remember(**save)
            return []
        with patch.object(e.STREAMER, "play", side_effect=play) as play:
            self.assertEqual(e.apply_action("/api/color", {"color": "#00C8FF"}), [])
            self.assertEqual(play.call_args.args, (e.COLOR_ID,))
            self.assertEqual(e.recall()["library"], e.COLOR_ID)
            self.assertFalse(e.recall()["playlist"]["on"])
            self.assertEqual(e.chosen_color(), "#00c8ff")
            play.reset_mock()
            self.assertEqual(e.apply_action("/api/power", {"on": True}), [])
            self.assertEqual(play.call_args.args, (e.COLOR_ID,))

    def test_a_bad_color_is_not_understood(self):
        for body in ({"color": "red"}, {"color": "#12345"}, {"color": 5}, {}):
            self.assertIsNone(self.e.apply_action("/api/color", body))
        self.assertEqual(self.e.chosen_color(), self.e.COLOR_DEFAULT)

    def test_color_is_repeated_on_scenes_in_sync(self):
        self.assertIn("/api/color", self.server.SYNCED_ACTIONS)


if __name__ == "__main__":
    unittest.main()
