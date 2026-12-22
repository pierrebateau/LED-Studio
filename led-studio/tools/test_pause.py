"""Pausing LED Studio: it lets go of the lights and asks them nothing, so their own apps can use them. No network."""

import json
import unittest
from unittest.mock import patch

import test_publishing as fixtures


class Pause(unittest.TestCase):
    scene = fixtures.Publishing.scene
    request = fixtures.Publishing.request

    def setUp(self):
        fixtures.Publishing.setUp(self)
        self.c = self.e.CONTROLLERS[0]
        self.addCleanup(self.server.PAUSED.update, on=False)

    def pause(self, on):
        with patch.object(self.server.Front, "client_address", ("127.0.0.1", 0), create=True):
            code, reply = self.request("/api/pause", json.dumps({"on": on}).encode())
        self.assertEqual((code, reply), (200, {"paused": on}))

    def test_paused_server_asks_the_lights_nothing_and_refuses_light_actions(self):
        self.pause(True)
        self.assertTrue(self.server.settings()["paused"])
        with patch.object(self.c, "_http") as http, patch.object(self.c, "_login") as login:
            with self.assertRaisesRegex(self.e.ControllerError, "paused"):
                self.c.call("GET", "led/mode")
            state = self.e.get_state()                   # what the Remote polls
            self.assertTrue(state["paused"])
            self.assertTrue(all(d["online"] for d in state["devices"]))
            self.assertIn("paused", self.e.apply_action("/api/power", {"on": True})[0])
            self.assertIn("paused", self.e.apply_action("/api/store", {"id": self.uid})[0])
            self.assertEqual(self.e.apply_action("/api/favorite", {"id": self.uid, "on": True}), [])   # kept here only
            with self.assertRaisesRegex(self.e.StudioError, "paused"):
                self.e.studio_preview(b"", 12)
            http.assert_not_called()
            login.assert_not_called()

    @staticmethod
    def inline(target, args=(), daemon=None):
        """A thread that runs at once, so the test sees what it did."""
        return type("T", (), {"start": staticmethod(lambda: target(*args)), "join": staticmethod(lambda *_: None)})()

    def test_pause_stops_the_feed_but_remembers_it_and_resume_carries_on(self):
        with patch.object(self.e.STREAMER, "stop") as stop, patch.object(self.e, "resume") as resume, \
                patch.object(self.e.threading, "Thread", side_effect=self.inline):
            self.server.set_pause(True, "test")
            stop.assert_called_once_with(keep=True)          # keep: still what to carry on with
            resume.assert_not_called()
            self.server.set_pause(False, "test")
            resume.assert_called_once()
        self.assertFalse(self.server.settings()["paused"])

    def test_bad_request_changes_nothing(self):
        with patch.object(self.server.Front, "client_address", ("127.0.0.1", 0), create=True):
            code, _ = self.request("/api/pause", json.dumps({"on": "yes"}).encode())
        self.assertEqual(code, 400)
        self.assertFalse(self.server.PAUSED["on"])


if __name__ == "__main__":
    unittest.main()
