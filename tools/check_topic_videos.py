"""Check the public metadata for the Learn reader's selected YouTube videos.

Manual check only. No network requests are made by the application or CI here.
The published data is read as JSON, without executing JavaScript.
"""
import argparse
from concurrent.futures import ThreadPoolExecutor
import json
from pathlib import Path
import re
import sys
from urllib.error import HTTPError
from urllib.request import urlopen

CATALOG = Path(__file__).resolve().parents[1] / "learning-cases.js"
ID = re.compile(r"[A-Za-z0-9_-]{11}")


def index_videos(text):
    def records(name):
        literal = text.split(f"window.{name} = ", 1)[1]
        return json.JSONDecoder().raw_decode(literal)[0]

    videos = {}
    for lesson, video in records("LearnVideos").items():
        videos[lesson] = video
    for group in records("LearnApplications"):
        for lesson in group["connections"]:
            if lesson in videos:
                raise ValueError(f"Multiple video assignments for {lesson}")
            videos[lesson] = group["video"]
    index = {}
    for lesson, video in videos.items():
        key = video["youtubeId"]
        if not ID.fullmatch(key):
            raise ValueError(f"Invalid video ID for {lesson}")
        index.setdefault(key, {})[lesson] = video
    return index


def fetch(key):
    url = f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={key}&format=json"
    with urlopen(url, timeout=18) as response:
        data = json.load(response)
    if f"youtube.com/embed/{key}" not in data["html"]:
        raise ValueError("Expected an embed for this ID")
    return {"title": data["title"], "channel": data["author_name"]}


def check(entry, lookup=fetch):
    key, lessons = entry
    try:
        metadata = lookup(key)
    except HTTPError as error:
        reason = f"HTTP {error.code}"
    except (OSError, ValueError, TypeError, KeyError) as error:
        reason = str(error)
    else:
        changed = [field for field in ("title", "channel")
                   if any(v[field].strip() != metadata.get(field, "").strip()
                          for v in lessons.values())]
        if not changed:
            return None
        reason = "Changed " + ", ".join(changed)
    return f"{key}  {reason}  {', '.join(lessons)}"


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("ids", nargs="*", help="Limit checks to the given catalog video IDs")
    args = parser.parse_args()
    index = index_videos(CATALOG.read_text(encoding="utf-8"))
    keys = list(dict.fromkeys(args.ids)) or list(index)
    unknown = set(keys) - set(index)
    if unknown:
        parser.error("Not in catalog: " + ", ".join(sorted(unknown)))
    issues = 0
    with ThreadPoolExecutor(max_workers=4) as pool:
        for result in pool.map(check, ((key, index[key]) for key in keys)):
            if result:
                issues += 1
                print(result, flush=True)
    print(f"Checked {len(keys)} videos. {issues} need attention.")
    return int(issues > 0)


if __name__ == "__main__":
    sys.exit(main())
