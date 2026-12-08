import json
import sqlite3
import sys
import tempfile
import threading
import unittest
from pathlib import Path
from unittest.mock import Mock, patch

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "deploy/visits"))
import notify


EVENT = {
    "id": "a" * 32, "time": 0, "page": "/ru/", "country": "-", "code": "UZ",
    "city": "Tashkent", "region": "Tashkent", "agent": "Mozilla/5.0 (iPhone) Version/18.2 Mobile/123 Safari/604.1",
    "language": "ru-RU", "source": "example.org",
}


class VisitAlertsTest(unittest.TestCase):
    def test_device_families(self):
        for agent, expected in [
            (EVENT["agent"], "Phone · iOS · Safari 18"),
            ("(Macintosh) Version/17.0 Mobile/15E148 Safari/605", "Tablet · iPadOS · Safari 17"),
            ("(Linux; Android 14) Chrome/140.0 Safari/537.36", "Tablet · Android · Chrome 140"),
            ("(Linux; Android 14) Chrome/140.0 Mobile SamsungBrowser/28.0", "Phone · Android · Samsung Internet 28"),
            ("(Windows NT 10.0) Chrome/140.0 Edg/140.0", "Desktop · Windows · Edge 140"),
            ("undisclosed", "Unknown device"),
        ]:
            with self.subTest(agent=agent):
                self.assertEqual(notify.device_info(agent), expected)

    def test_only_expected_fields_reach_telegram(self):
        message = notify.format_visit(EVENT)
        for expected in ("Tashkent, UZ", "Phone · iOS · Safari 18", "/ru/ (Russian)", "ru-RU", "example.org"):
            self.assertIn(expected, message)
        self.assertNotIn("Tashkent, Tashkent", message)
        self.assertNotIn("Mozilla", message)
        missing = dict(EVENT, city="", region="", country="-", code="-", language="-", source="example.org/private?q=x")
        message = notify.format_visit(missing)
        self.assertIn("Approx. location: Unavailable", message)
        self.assertIn("Direct or unavailable", message)
        self.assertNotIn("private", message)

    def test_localized_project_entries(self):
        for page, language in (("/work/magnit/", "English"), ("/ru/work/sawab/", "Russian"), ("/uz/work/camping/", "Uzbek")):
            self.assertIn(f"Entry page: {page} ({language})", notify.format_visit(dict(EVENT, page=page)))
        with self.assertRaises(ValueError):
            notify.format_visit(dict(EVENT, page="/work/magnit/?private=1"))

    def test_datagram_queue_and_telegram_retry(self):
        with tempfile.TemporaryDirectory() as directory:
            path = Path(directory) / "queue.sqlite"
            with sqlite3.connect(path) as db:
                db.execute("CREATE TABLE outbox (id TEXT PRIMARY KEY, message TEXT NOT NULL)")
                sock = Mock()
                packet = b"nginx: " + json.dumps(EVENT).encode()
                sock.recv.side_effect = [b"invalid", packet, packet, StopIteration]
                ready = threading.Event()
                with self.assertRaises(StopIteration):
                    notify.receive(sock, path, ready)
                self.assertTrue(ready.is_set())
                self.assertEqual(db.execute("SELECT COUNT(*) FROM outbox").fetchone(), (1,))
                with patch.object(notify, "send_message", side_effect=[notify.DeliveryError(429, 6), None]) as send:
                    with patch.object(notify.time, "sleep", side_effect=[None, StopIteration]) as sleep:
                        with self.assertRaises(StopIteration):
                            notify.deliver(db, {}, ready)
                self.assertEqual(send.call_count, 2)
                self.assertEqual(sleep.call_args_list[0].args, (6,))
                self.assertEqual(db.execute("SELECT COUNT(*) FROM outbox").fetchone(), (0,))


if __name__ == "__main__":
    unittest.main()
