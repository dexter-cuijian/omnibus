"""Validate the files loaded by the buildless site."""

import json
from html.parser import HTMLParser
from pathlib import Path
import subprocess
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]


class PageAssets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = set()

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        url = values.get("src") if tag in {"script", "img"} else (
            values.get("href") if tag == "link" else None
        )
        if url:
            parsed = urlsplit(url)
            if not parsed.scheme and not parsed.netloc and parsed.path:
                self.paths.add(unquote(parsed.path))


def main():
    for script in sorted(ROOT.glob("*.js")):
        subprocess.run(["node", "--check", str(script)], check=True)

    for page in sorted(ROOT.glob("*.html")):
        parser = PageAssets()
        parser.feed(page.read_text(encoding="utf-8"))
        missing = sorted(path for path in parser.paths if not (ROOT / path).is_file())
        if missing:
            raise SystemExit(f"{page.name}: missing local assets: {', '.join(missing)}")

    for path in sorted((ROOT / "assets").glob("*.geojson")):
        data = json.loads(path.read_text(encoding="utf-8"))
        if data.get("type") != "FeatureCollection" or not data.get("features"):
            raise SystemExit(f"{path.name}: expected a non-empty GeoJSON FeatureCollection")

    credits_js = (ROOT / "assets" / "credits.js").read_text(encoding="utf-8")
    credits = json.loads(credits_js.removeprefix("window.portraitCredits=").strip().rstrip(";"))
    for portrait_id in credits:
        if not (ROOT / "assets" / f"{portrait_id}.webp").is_file():
            raise SystemExit(f"Missing portrait for {portrait_id}")

    print(f"JavaScript, HTML assets, GeoJSON, and {len(credits)} portrait files verified.")


if __name__ == "__main__":
    main()
