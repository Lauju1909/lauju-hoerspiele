#!/usr/bin/env python3
"""
Lauju Hörspiele – Barrierefreie Windows-App (NVDA-optimiert)
Hinweis (Technik-Test): Alle Hörspiele in dieser App sind experimentelle Tests von Lauju,
um auszuprobieren, was heute technisch im Hörspielbereich möglich ist.
"""

import http.server
import os
import re
import socketserver
import sys
import threading
import time
import webbrowser
from pathlib import Path

from app_version import APP_NAME, CATALOG_URL, GITHUB_REPO, __version__


def get_web_dir() -> Path:
    if getattr(sys, "frozen", False) and hasattr(sys, "_MEIPASS"):
        return Path(sys._MEIPASS) / "web"
    return Path(__file__).resolve().parent / "web"


def parse_semver(ver: str) -> tuple[int, int, int]:
    cleaned = str(ver or "0.0.0").strip().lstrip("vV")
    parts = []
    for seg in cleaned.split("."):
        try:
            parts.append(int(re.sub(r"[^0-9].*$", "", seg) or "0"))
        except ValueError:
            parts.append(0)
    while len(parts) < 3:
        parts.append(0)
    return (parts[0], parts[1], parts[2])


def is_newer_version(remote: str, local: str) -> bool:
    return parse_semver(remote) > parse_semver(local)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def make_handler(web_dir: Path):
    class BoundHandler(QuietHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(web_dir), **kwargs)

    return BoundHandler


def start_server(web_dir: Path):
    socketserver.TCPServer.allow_reuse_address = True
    httpd = socketserver.TCPServer(("127.0.0.1", 0), make_handler(web_dir))
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


def main():
    web_dir = get_web_dir()
    if "--smoke-test" in sys.argv:
        idx = web_dir / "index.html"
        assert idx.exists(), f"Missing {idx}"
        content = idx.read_text(encoding="utf-8")
        assert "Lauju Hörspiele" in content
        assert "Technik-Test" in content
        print(f"SMOKE_TEST_OK {APP_NAME} v{__version__} ({GITHUB_REPO})")
        return

    httpd, port = start_server(web_dir)
    url = f"http://127.0.0.1:{port}/index.html"
    webbrowser.open(url)
    try:
        while True:
            time.sleep(1.0)
    except KeyboardInterrupt:
        httpd.shutdown()


if __name__ == "__main__":
    main()
