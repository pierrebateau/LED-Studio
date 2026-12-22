"""Keeping an LED Studio effect on the Twinkly controllers themselves. No network: each controller's requests are
answered here."""

import json
from pathlib import Path
import unittest
from unittest.mock import patch

import test_publishing as fixtures


class Store(unittest.TestCase):
    scene = fixtures.Publishing.scene
    request = fixtures.Publishing.request
    data = fixtures.Publishing.data

    def setUp(self):
        fixtures.Publishing.setUp(self)
        self.assertEqual(self.request("/api/publish", self.data(), mark=self.e.map_mark())[0], 200)
        self.c = self.e.CONTROLLERS[0]
        self.movies, self.free, self.asked = [], 100, []
        self.mode, self.refuse = {"mode": "off", "code": 1000}, False
        self.current = None
        self.gestalt = {"frame_rate": 60, "code": 1000}

    def answer(self, method, path, body=None, **how):
        self.asked.append((method, path, body, how))
        if (method, path) == ("GET", "gestalt"):
            return dict(self.gestalt)
        if (method, path) == ("GET", "movies"):
            return {"movies": list(self.movies), "available_frames": self.free, "max": 55, "code": 1000}
        if (method, path) == ("POST", "movies/new"):
            self.movies.append(dict(body, id=len(self.movies)))
            return {"code": 1000}
        if (method, path) == ("POST", "movies/full"):
            return {"frames_number": self.movies[-1]["frames_number"], "code": 1000}
        if (method, path) == ("GET", "led/mode"):
            return dict(self.mode)
        if (method, path) == ("POST", "led/mode"):
            self.mode = {"mode": body["mode"], "code": 1000}
            return {"code": 1000}
        if method == "DELETE" and path.startswith("movies/"):
            gone = path[len("movies/"):]
            mine = next((m for m in self.movies if m["unique_id"] == gone), None)
            if self.refuse or self.mode["mode"] in ("movie", "playlist") or (mine and mine["id"] == self.current):
                raise self.e.ControllerError("%s refused %s (HTTP 412)" % (self.c.name, path))
            self.movies = [m for m in self.movies if m["unique_id"] != path[len("movies/"):]]
            return {"code": 1000}
        if (method, path) == ("GET", "movies/current"):
            m = next((m for m in self.movies if m["id"] == self.current), {})
            return {"id": self.current, "unique_id": m.get("unique_id", ""), "code": 1000}
        if (method, path) == ("POST", "movies/current"):
            self.current = body["id"]
            return {"code": 1000}
        if (method, path) == ("GET", "led/out/brightness"):
            return {"mode": "enabled", "value": 100, "code": 1000}
        raise AssertionError("unexpected %s %s" % (method, path))

    def store(self, path="/api/store", which=None):
        with patch.object(self.c, "call", side_effect=self.answer):
            code, state = self.request(path, json.dumps({"id": which or self.uid}).encode())
        self.assertEqual(code, 200)
        return state["problems"]

    def test_delete_switches_off_deletes_one_and_plays_the_other_again(self):
        other = "BB88DD08-3266-438A-8A82-CA433E117DED"
        self.movies = [dict(id=0, name="Glow red", unique_id=other, frames_number=80)]
        self.assertEqual(self.store(), [])
        mine = self.e.movie_uid(self.uid)
        self.mode = {"mode": "movie", "unique_id": other, "code": 1000}
        self.asked.clear()
        self.assertEqual(self.store("/api/unstore"), [])         # by the LED Studio effect's own id
        self.assertEqual([m["unique_id"] for m in self.movies], [other])
        calls = [(m, p) for m, p, _, _ in self.asked if m != "GET"]
        self.assertEqual(calls[:2], [("POST", "led/mode"), ("DELETE", "movies/" + mine)])
        self.assertEqual(self.mode["mode"], "movie")             # back to what it played
        self.assertEqual(self.current, 0)
        self.mode = {"mode": "movie", "unique_id": mine, "code": 1000}
        self.assertEqual(self.store(), [])                       # stored again: now playing; Glow red not current
        self.assertEqual(self.store("/api/unstore", other.lower()), [])   # a Twinkly app effect, by its own id
        self.assertEqual([m["unique_id"] for m in self.movies], [mine])
        self.assertIn("only effect it has left", self.store("/api/unstore")[0])   # also current: refused, said why
        self.assertIn("not on the lights", self.store("/api/unstore", other)[0])

    def test_stored_no_faster_than_the_controller_plays_from_memory(self):
        self.gestalt = {"frame_rate": 8.19, "measured_frame_rate": 7.51, "code": 1000}   # slower than the design
        design = self.e.Streamer.load(self.uid)
        self.assertGreater(design["fps"], 7)
        self.assertEqual(self.store(), [])
        stored = self.movies[-1]
        self.assertEqual(stored["fps"], 7)                       # the slower of the two, whole
        self.assertEqual(stored["frames_number"], int(round(design["frames"] * 7 / design["fps"])))
        full = next(b for m, p, b, _ in self.asked if p == "movies/full")
        self.assertEqual(len(full), stored["frames_number"] * self.c.leds * self.c.bytes_per_led)

    def test_current_movie_is_deleted_after_another_is_made_current(self):
        other = "BB88DD08-3266-438A-8A82-CA433E117DED"
        self.movies = [dict(id=0, name="Glow red", unique_id=other, frames_number=80)]
        self.assertEqual(self.store(), [])
        mine = self.e.movie_uid(self.uid)
        self.current = 1                                         # stored last, still current, lights off
        self.assertEqual(self.store("/api/unstore"), [])
        self.assertEqual([m["unique_id"] for m in self.movies], [other])
        self.assertEqual((self.current, self.mode["mode"]), (0, "off"))   # another made current; nothing shows

    def test_refused_delete_says_what_to_do(self):
        self.assertEqual(self.store(), [])
        self.refuse = True
        self.assertIn("Switch the lights off and try again", self.store("/api/unstore")[0])
        self.c.kind = "hue"
        self.assertIn("Twinkly Gen 2", self.store("/api/unstore")[0])

    def test_effect_is_uploaded_once_with_the_frames_the_feed_sends(self):
        self.assertEqual(self.store(), [])
        new = next(b for m, p, b, _ in self.asked if p == "movies/new")
        self.assertEqual(new["name"], "Test")
        self.assertEqual((new["descriptor_type"], new["leds_per_frame"], new["frames_number"], new["fps"]),
                         ("rgb_raw", self.c.leds, 1, 12))
        self.assertEqual(new["unique_id"], self.e.movie_uid(self.uid))
        full = next((b, h) for m, p, b, h in self.asked if p == "movies/full")
        self.assertEqual(full[0], Path(self.e.LIBRARY, self.uid + ".bin").read_bytes())
        self.assertEqual(full[1]["content_type"], "application/octet-stream")
        picture = Path(self.e.PREVIEWS, self.uid + ".json")
        self.assertTrue(picture.exists())
        self.assertEqual(Path(self.e.PREVIEWS, new["unique_id"] + ".json").read_bytes(), picture.read_bytes())
        self.asked.clear()
        self.assertEqual(self.store(), [])           # already there: nothing is sent again
        self.assertNotIn("movies/full", [p for _, p, _, _ in self.asked])

    def test_feed_stops_and_lights_go_off_while_storing_then_it_carries_on(self):
        self.mode = {"mode": "rt", "code": 1000}            # LED Studio is streaming
        order = []
        stream = self.e.STREAMER
        real = self.answer

        def answer(method, path, body=None, **how):
            order.append((method, path, self.mode["mode"], stream.feeding()))
            return real(method, path, body, **how)
        self.answer = answer
        stream.current, stream.playlist, stream.seconds = self.uid, None, 300
        with patch.object(stream, "feeding", side_effect=lambda: stream.current is not None), \
                patch.object(stream, "stop", side_effect=lambda keep=False: setattr(stream, "current", None)) as stop, \
                patch.object(stream, "play", return_value=[]) as play:
            self.assertEqual(self.store(), [])
        stop.assert_called_once_with(keep=True)
        play.assert_called_once_with(self.uid, None, 300)
        upload = [(m, p, mode, feeding) for m, p, mode, feeding in order if p in ("movies/new", "movies/full")]
        self.assertEqual(upload, [("POST", "movies/new", "off", False), ("POST", "movies/full", "off", False)])

    def test_redrawn_effect_gets_a_new_id(self):
        before = self.e.movie_uid(self.uid)
        self.assertEqual(self.request("/api/publish", self.data(value=200), mark=self.e.map_mark())[0], 200)
        self.assertNotEqual(self.e.movie_uid(self.uid), before)

    def test_refused_without_room_or_on_other_lights(self):
        self.free = 0
        self.assertIn("needs room for 1 frames", self.store()[0])
        self.assertNotIn("movies/new", [p for _, p, _, _ in self.asked])
        self.free = 100
        with patch.object(self.e, "native_blocked", return_value=True):
            self.assertIn("excluded LEDs", self.store()[0])
        self.c.kind = "hue"
        self.assertIn("Only Twinkly", self.store()[0])
        self.assertFalse(any(p == "movies/new" for _, p, _, _ in self.asked))

    def devices_page(self, path, **extra):
        body = json.dumps(dict(target=self.e.member_key(self.c), **extra)).encode()
        with patch.object(self.c, "call", side_effect=self.answer):
            return self.request("/studio/api/device/" + path, body)

    def test_devices_page_lists_marks_and_deletes_one_effect(self):
        app = "BB88DD08-3266-438A-8A82-CA433E117DED"
        older = self.e.MOVIE_MARK + "-0000-5000-8000-000000000009"
        self.movies = [dict(id=0, name="Glow red", unique_id=app, frames_number=80, fps=14),
                       dict(id=1, name="Old one", unique_id=older, frames_number=24, fps=12)]
        self.assertEqual(self.store(), [])
        mine = self.e.movie_uid(self.uid)
        self.assertTrue(mine.startswith(self.e.MOVIE_MARK))
        self.mode = {"mode": "movie", "unique_id": app, "code": 1000}
        code, got = self.devices_page("effects")
        self.assertEqual(code, 200)
        rows = {m["uniqueId"]: m for m in got["movies"]}
        self.assertEqual((rows[app]["studio"], rows[app]["playing"], rows[app]["seconds"]), (None, True, 5.7))
        self.assertEqual(rows[older]["studio"], "older")
        self.assertEqual((rows[mine]["studio"], rows[mine]["design"]), ("current", "Test"))
        code, got = self.devices_page("effects/delete", uniqueId=older)
        self.assertEqual(code, 200)
        self.assertEqual([m["uniqueId"] for m in got["movies"]], [app, mine])
        self.assertEqual(self.mode["mode"], "movie")             # Glow red plays again
        with self.assertRaisesRegex(self.e.StudioError, "Choose the effect again"):
            self.e.delete_stored(dict(target=self.e.member_key(self.c), uniqueId="../x"))

    def test_fractional_rate_is_sampled_at_whole_frames(self):
        size = self.e.FRAME_SIZES[0]
        design = {"fps": 12.5, "frames": 25, "starts": [0], "data": bytes(range(25)) * size}
        fps, count, blocks = self.e.movie_frames(design)
        self.assertEqual((fps, count, len(blocks[0])), (12, 24, 24 * size))
        whole = dict(design, fps=12.0)
        self.assertEqual(self.e.movie_frames(whole)[2][0], whole["data"])


if __name__ == "__main__":
    unittest.main()
