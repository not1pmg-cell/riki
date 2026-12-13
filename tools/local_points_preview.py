"""Isolated loopback server for automated visual tests only; standalone preview retired."""
import argparse
import mimetypes
import json
import re
import subprocess
import shutil
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = {"assets", "vendor", "js"}
EXT = {".mjs", ".js", ".css", ".json", ".png", ".webp", ".svg", ".jpg", ".jpeg", ".gif", ".avif", ".woff", ".woff2", ".ttf", ".tgs", ".mp4", ".webm", ".mp3", ".ogg", ".wav"}
CSP = "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; media-src 'self' blob:; worker-src 'self' blob:; connect-src 'self'; form-action 'none'; frame-src 'none'; object-src 'none'; base-uri 'self'"


def public_file(root, path):
    raw = unquote(urlsplit(path).path)
    if "\\" in raw or "\x00" in raw or any(part.startswith(".") for part in raw.split("/") if part):
        return None
    relative = Path(raw.lstrip("/") or "index.html")
    if relative.as_posix() not in {"index.html", "catalog.json", "boxes.json", "icon.png"}:
        if len(relative.parts) < 2 or relative.parts[0] not in PUBLIC or relative.suffix.lower() not in EXT:
            return None
    candidate = root / relative
    if any((root / Path(*relative.parts[:i])).is_symlink() for i in range(1, len(relative.parts) + 1)):
        return None
    if not candidate.resolve().is_relative_to(root.resolve()) or not candidate.is_file():
        return None
    return candidate


def build_sha(root):
    try:
        if (root / ".riki-build").is_file():
            value = (root / ".riki-build").read_text(encoding="ascii").strip()
        else:
            value = subprocess.check_output(["git", "-C", str(root), "rev-parse", "--verify", "HEAD"], stderr=subprocess.DEVNULL, text=True, timeout=2).strip()
        return value if re.fullmatch(r"[0-9a-f]{40}", value) else None
    except (OSError, ValueError, subprocess.SubprocessError):
        return None


class Handler(BaseHTTPRequestHandler):
    root = ROOT
    visual_test = False

    def end_headers(self):
        self.send_header("Content-Security-Policy", CSP)
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        super().end_headers()

    def serve(self, send_body):
        url = urlsplit(self.path)
        if not self.visual_test:
            self.send_error(410, "Standalone preview retired")
            return
        if url.path == "/__visual_test__/local-points-preview.js":
            payload = (self.root / "tools" / "fixtures" / "local-points-preview.js").read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", "application/javascript")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            if send_body:
                self.wfile.write(payload)
            return
        if url.path == '/build.json':
            payload = json.dumps({'sha': build_sha(self.root)}).encode('utf-8')
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Content-Length', str(len(payload)))
            self.end_headers()
            if send_body:
                self.wfile.write(payload)
            return
        if url.path in {"/", "/index.html"} and parse_qs(url.query).get("practice") != ["1"]:
            self.send_response(302)
            self.send_header("Location", "/?practice=1")
            self.end_headers()
            return
        try:
            target = public_file(self.root, self.path)
        except (OSError, ValueError, RuntimeError):
            target = None
        if target is None:
            self.send_error(404)
            return
        if target == self.root / "index.html":
            html = target.read_text(encoding="utf-8")
            html = html.replace('<html lang="en">', '<html lang="en" data-riki-training="isolated">', 1)
            if 'data-riki-training="isolated"' not in html:
                self.send_error(500, "Training entry marker missing")
                return
            # No external script/font bootstrap in the isolated deployment.
            html = re.sub(r'<link[^>]+href="https?://[^"]+"[^>]*>', '', html, flags=re.I)
            html = re.sub(r'<script[^>]+src="https?://[^"]+"[^>]*></script>', '', html, flags=re.I)
            html = html.replace("</body>", '<script src="/__visual_test__/local-points-preview.js"></script></body>', 1)
            payload = html.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            if send_body:
                self.wfile.write(payload)
            return
        with target.open("rb") as stream:
            self.send_response(200)
            kind = "application/gzip" if target.suffix == ".tgs" else mimetypes.guess_type(target.name)[0]
            self.send_header("Content-Type", kind or "application/octet-stream")
            self.send_header("Content-Length", str(target.stat().st_size))
            self.end_headers()
            if send_body:
                shutil.copyfileobj(stream, self.wfile)

    def do_GET(self):
        self.serve(True)

    def do_HEAD(self):
        self.serve(False)

    def reject(self):
        self.send_error(405, "No write or payment API in local Points preview")

    do_POST = do_PUT = do_PATCH = do_DELETE = do_OPTIONS = reject


class VisualTestHandler(Handler):
    """Explicitly used only by automated visual capture on loopback."""
    visual_test = True


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", args.port), Handler) as server:
        print("Standalone preview retired; this endpoint returns HTTP 410.", flush=True)
        server.serve_forever()
