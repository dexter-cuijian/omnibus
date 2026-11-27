"""Validate the files loaded by the buildless site."""

import json
from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]


class PageAssets(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = set()
        self.base = "."

    def handle_starttag(self, tag, attrs):
        values = dict(attrs)
        if tag == "base":
            self.base = values.get("href", ".")
        url = values.get("src") if tag in {"script", "img"} else (
            values.get("href") if tag == "link" else None
        )
        if url:
            parsed = urlsplit(url)
            if not parsed.scheme and not parsed.netloc and parsed.path:
                self.paths.add(unquote(parsed.path))


def main():
    for script in sorted((ROOT / "src").rglob("*.js")):
        subprocess.run(["node", "--check", str(script)], check=True)

    subprocess.run(["node", str(ROOT / "scripts" / "sync-topic-shells.cjs"), "--check"], check=True)
    pages = (path for path in ROOT.rglob("*.html") if ".git" not in path.parts)
    for page in sorted(pages):
        parser = PageAssets()
        parser.feed(page.read_text(encoding="utf-8"))
        base = page.parent / parser.base
        missing = sorted(path for path in parser.paths if not (base / path).is_file())
        if missing:
            raise SystemExit(f"{page.relative_to(ROOT)}: missing local assets: {', '.join(missing)}")

    for path in sorted((ROOT / "assets").glob("*.geojson")):
        data = json.loads(path.read_text(encoding="utf-8"))
        if data.get("type") != "FeatureCollection" or not data.get("features"):
            raise SystemExit(f"{path.name}: expected a non-empty GeoJSON FeatureCollection")

    credits_js = (ROOT / "src" / "topics" / "chronicle" / "credits.js").read_text(encoding="utf-8")
    credits = json.loads(credits_js.removeprefix("window.portraitCredits=").strip().rstrip(";"))
    for portrait_id in credits:
        if not (ROOT / "assets" / f"{portrait_id}.webp").is_file():
            raise SystemExit(f"Missing portrait for {portrait_id}")

    macondo_js = (ROOT / "src" / "topics" / "macondo" / "macondo.js").read_text(encoding="utf-8")
    characters = macondo_js.split("const macondoCharacters = [", 1)[1].split("\n].map", 1)[0]
    macondo_ids = re.findall(r"^  \['([a-z-]+)',", characters, re.MULTILINE)
    if not macondo_ids:
        raise SystemExit("No Macondo character IDs found")
    for character_id in macondo_ids:
        if not (ROOT / "assets" / "macondo-portraits" / f"{character_id}.webp").is_file():
            raise SystemExit(f"Missing Macondo illustration for {character_id}")

    photo_js = (ROOT / "src" / "topics" / "nadal" / "photos.js").read_text(encoding="utf-8")
    public_photos = photo_js.split("const localPhotoPreview", 1)[0]
    photo_ids = re.findall(r'^  \["([a-z0-9-]+)","\d{4}', public_photos, re.MULTILINE)
    if not photo_ids:
        raise SystemExit("No public Nadal photographs found")
    for photo_id in photo_ids:
        for image in (f"champions/{photo_id}.jpg", f"thumbnails/{photo_id}.webp"):
            if not (ROOT / "nadal" / "assets" / image).is_file():
                raise SystemExit(f"Missing Nadal gallery asset: {image}")

    count = len(credits) + len(macondo_ids)
    print(f"JavaScript, topic routes, HTML assets, GeoJSON, {count} portraits and {len(photo_ids)} gallery photos verified.")


if __name__ == "__main__":
    main()
