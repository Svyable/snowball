#!/usr/bin/env python3
"""Validate initial-HTML social cards and JPEG bytes without JavaScript or third-party packages.

Run locally against the generated Pages directory; use --live after deployment.
"""
import argparse
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlparse
from urllib.request import Request, urlopen

BASE = "https://svyable.github.io/snowball/"
IMAGE = BASE + "assets/snowball-social-v1.jpg"
ROUTES = [""]
ALT = "Snowball: a luminous six-branch proof cascade growing from a shared central result."

class Head(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_head = False
        self.tags = {}
    def handle_starttag(self, tag, attrs):
        if tag == "head":
            self.in_head = True
        if self.in_head and tag == "meta":
            a = dict(attrs)
            key = a.get("property") or a.get("name")
            if key and key.startswith(("og:", "twitter:")):
                self.tags.setdefault(key, []).append(a.get("content"))
    def handle_endtag(self, tag):
        if tag == "head":
            self.in_head = False

def jpeg_dimensions(data):
    if data[:2] != b"\xff\xd8":
        raise ValueError("Not a JPEG")
    i = 2
    while i + 4 < len(data):
        if data[i] != 255:
            raise ValueError("Malformed JPEG marker")
        while data[i] == 255:
            i += 1
        marker = data[i]
        i += 1
        n = int.from_bytes(data[i:i+2], "big")
        if marker in (0xc0, 0xc1, 0xc2):
            return (int.from_bytes(data[i+5:i+7], "big"),
                    int.from_bytes(data[i+3:i+5], "big"))
        if n < 2:
            raise ValueError("Malformed JPEG segment")
        i += n
    raise ValueError("No JPEG size")

def require(actual, expected, label):
    if actual != expected:
        raise AssertionError(f"{label}: {actual!r} != {expected!r}")

def fetch(url, live):
    if not live:
        return None
    req = Request(url, headers={"User-Agent": "Twitterbot/1.0"})
    with urlopen(req, timeout=25) as response:
        require(response.status, 200, url)
        return response.read(), response.headers.get_content_type()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("root", nargs="?", default="docs")
    parser.add_argument("--live", action="store_true")
    args = parser.parse_args()
    root = Path(args.root)
    for route in ROUTES:
        if args.live:
            data, mime = fetch(BASE + route, True)
            require(mime, "text/html", route)
        else:
            data = (root / route / "index.html").read_bytes()
        head = Head()
        head.feed(data.decode("utf-8"))
        expected = {
            "og:type": "website", "og:site_name": "Snowball",
            "og:url": BASE + route, "og:image": IMAGE,
            "og:image:secure_url": IMAGE, "og:image:type": "image/jpeg",
            "og:image:width": "1200", "og:image:height": "630",
            "og:image:alt": ALT, "twitter:card": "summary_large_image",
            "twitter:image": IMAGE, "twitter:image:alt": ALT,
        }
        for k,v in expected.items():
            require(head.tags.get(k), [v], route + " " + k)
        for field in ("title", "description"):
            vals = head.tags.get("og:" + field)
            if not vals or len(vals) != 1 or not vals[0]:
                raise AssertionError(f"{route}: missing or duplicated {field}")
            require(head.tags.get("twitter:" + field), vals, route + " " + field)
        print("Initial HTML social card:", BASE + route)
    parsed = urlparse(IMAGE)
    require(parsed.scheme, "https", "public image scheme")
    if args.live:
        image, mime = fetch(IMAGE, True)
        require(mime, "image/jpeg", "public image type")
        require(image == (root / "assets/snowball-social-v1.jpg").read_bytes(), True,
                "public JPEG matches the committed asset byte for byte")
    else:
        image = (root / "assets/snowball-social-v1.jpg").read_bytes()
    require(jpeg_dimensions(image), (1200, 630), "JPEG dimensions")
    if len(image) >= 300000:
        raise AssertionError("Preview exceeds 300 kB")
    print(f"JPEG 1200x630, {len(image)} bytes: {IMAGE}")

if __name__ == "__main__":
    main()
