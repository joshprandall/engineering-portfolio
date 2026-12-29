"""Offline regression tests for the optional Learn video metadata audit."""
from io import BytesIO
import json
import unittest
from unittest.mock import patch
from urllib.error import HTTPError

from tools import check_topic_videos as audit


class TopicVideoCheck(unittest.TestCase):
    def test_collects_source_lessons_once_and_groups_shared_videos(self):
        entries = audit.index_videos(audit.CATALOG.read_text(encoding="utf-8"))
        self.assertEqual(len(entries), 618)
        self.assertEqual(sum(map(len, entries.values())), 1400)
        self.assertEqual(set(entries["EiBuTzXZ2KM"]), {
            "cloud-v05-documentation-only-ipv4-ranges",
            "cloud-v06-documentation-ipv4-networks",
        })
        marked = {key: v["start"] for key, assignments in entries.items()
                  for v in assignments.values() if "start" in v}
        self.assertEqual(marked, {"EiBuTzXZ2KM": 504, "gZYZogLegGA": 949,
                                  "IJDJ0kBx2LM": 657, "jhS_VD247Qo": 4298})

    def test_reports_all_affected_lessons_on_channel_change_or_error(self):
        entry = ("EiBuTzXZ2KM", {"first": {"title": "Example", "channel": "School"},
                                 "second": {"title": "Example", "channel": "School"}})
        self.assertIsNone(audit.check(entry, lambda key: entry[1]["first"]))
        result = audit.check(entry, lambda key: {"title": "Example", "channel": "New"})
        self.assertIn("Changed channel  first, second", result)

        def missing(key):
            raise HTTPError(key, 404, "Not Found", {}, None)

        self.assertIn("HTTP 404  first, second", audit.check(entry, missing))

    @patch.object(audit, "urlopen")
    def test_rejects_an_unrelated_embed_even_when_titles_match(self, request):
        data = {"title": "Sample", "author_name": "School",
                "html": '<iframe src="https://www.youtube.com/embed/EiBuTzXZ2KM"></iframe>'}
        request.side_effect = lambda *args, **kwargs: BytesIO(json.dumps(data).encode())
        self.assertEqual(audit.fetch("EiBuTzXZ2KM")["channel"], "School")
        with self.assertRaises(ValueError):
            audit.fetch("IJDJ0kBx2LM")
