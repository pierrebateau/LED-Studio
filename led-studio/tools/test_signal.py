"""A Twinkly's WiFi signal: read now and then, shown in LED Studio and noted in the log. No network."""

import unittest
from unittest.mock import Mock, patch

import test_publishing as fixtures


class Signal(unittest.TestCase):
    scene = fixtures.Publishing.scene
    request = fixtures.Publishing.request

    def setUp(self):
        fixtures.Publishing.setUp(self)
        self.c = self.e.CONTROLLERS[0]
        self.now = 1000.0
        self.e.time = Mock(wraps=self.e.time, monotonic=lambda: self.now, perf_counter=lambda: self.now)
        self.e.note = Mock()

    def heard(self, rssi):
        reply = {"station": {"ssid": "home", "rssi": rssi} if rssi is not None else {"ssid": "home"}, "code": 1000}
        with patch.object(self.c, "call", return_value=reply):
            return self.c.read_signal()

    def lines(self):
        return [call.args[0] for call in self.e.note.call_args_list if "WiFi" in call.args[0]]

    def test_signal_is_logged_when_it_moves_and_every_ten_minutes(self):
        self.assertEqual(self.heard(-69), -69)
        self.assertIn("WiFi signal -69 dBm (weak)", self.lines()[-1])
        self.heard(-71)
        self.assertEqual(len(self.lines()), 1)          # a small change is not written down
        self.heard(-60)
        self.assertIn("-60 dBm (good), was -69 dBm", self.lines()[-1])
        self.now += 601
        self.heard(-60)
        self.assertEqual(len(self.lines()), 3)

    def test_studio_shows_a_recent_signal_only(self):
        self.heard(-50)
        row = self.e.frame_rates()["devices"][0]
        self.assertEqual((row["rssi"], row["signal"]), (-50, "strong"))
        self.now += self.e.SIGNAL_EVERY * 5
        row = self.e.frame_rates()["devices"][0]
        self.assertEqual((row["rssi"], row["signal"]), (None, None))

    def test_firmware_without_a_signal_is_not_asked_again(self):
        self.assertIsNone(self.heard(None))
        self.assertTrue(self.c.rssi_unknown)

    def test_hiccup_line_carries_the_signal(self):
        self.heard(-78)
        stats = self.e.FeedStats(self.now)
        self.now += .5
        stats.record(0, "sent", None, dict(period=.05, late=0.0, drawing=0.0, sending=0.0))
        self.assertIn("WiFi signal -78 dBm (very weak)", self.e.note.call_args.args[0])

    def test_words(self):
        words = [self.e.signal_word(v) for v in (-40, -55, -56, -67, -68, -75, -76)]
        self.assertEqual(words, ["strong", "strong", "good", "good", "weak", "weak", "very weak"])


if __name__ == "__main__":
    unittest.main()
