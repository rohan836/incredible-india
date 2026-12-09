#!/usr/bin/env python3
"""Download licensed Maharashtra photos for offline use. Run from any directory."""
import json
import pathlib
import time
import urllib.request
import urllib.error

root = pathlib.Path(__file__).resolve().parent
text = (root / "media.js").read_text(encoding="utf-8")
items = json.loads(text.split("const MH_MEDIA = ", 1)[1].strip().removesuffix(";"))
failed = []
for item in items:
    target = root / item["local"]
    target.parent.mkdir(parents=True, exist_ok=True)
    if target.exists() and target.stat().st_size > 100:
        print("Already cached:", target.name)
        continue
    for attempt in range(3):
        try:
            req = urllib.request.Request(item["remote"], headers={"User-Agent":"IncredibleIndiaSchoolPresentation/1.0 (educational Wikimedia Commons asset download)"})
            with urllib.request.urlopen(req, timeout=40) as response:
                content = response.read(20_000_001)
                if not response.headers.get_content_type().startswith("image/") or len(content) > 20_000_000 or not content.startswith(b"\xff\xd8"):
                    raise ValueError("Expected a JPEG image of at most 20 MB")
            temp = target.with_suffix(".tmp")
            temp.write_bytes(content)
            temp.replace(target)
            print("Saved:", target.name)
            break
        except (OSError, ValueError, urllib.error.URLError) as exc:
            print(item["id"], "attempt", attempt + 1, str(exc))
            time.sleep(2 ** (attempt + 1))
    else:
        failed.append(item["id"])
    time.sleep(1)
if failed:
    raise SystemExit("Unable to download: " + ", ".join(failed))
print("All Maharashtra photos cached. Keep attribution in README.md and media.js.")
