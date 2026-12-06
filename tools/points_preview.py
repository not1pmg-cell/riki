"""Isolated local RIKI preview. Never imports bot, wallet or database modules."""
from __future__ import annotations

import argparse
import mimetypes
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path, PurePosixPath
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]
PREFIXES = {"assets", "css", "js", "models"}
EXTENSIONS = {".css", ".js", ".mjs", ".json", ".png", ".jpg", ".jpeg", ".webp", ".svg", ".gif", ".avif", ".woff", ".woff2", ".ttf", ".mp4", ".webm", ".mp3", ".ogg", ".wav", ".tgs"}
CSP = ("default-src 'self'; script-src 'self' 'unsafe-inline'; "
       "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; "
       "font-src 'self' data:; media-src 'self' blob:; worker-src 'self' blob:; "
       "connect-src 'self'; frame-src 'none'; form-action 'none'; "
       "object-src 'none'; base-uri 'self'")


def static_file(root: Path, target: str) -> Path | None:
    """Allow only explicit public frontend resources, never directories or API paths."""
    try:
        raw = unquote(urlsplit(target).path, errors="strict")
        if "\\" in raw or "\x00" in raw or any(p in {".", ".."} for p in raw.split("/")):
            return None
        parts = PurePosixPath(raw.lstrip("/") or "index.html").parts
        if any(p.startswith(".") for p in parts):
            return None
        relative = Path(*parts)
        allowed = relative.as_posix() in {"index.html", "catalog.json"} or (
            len(parts) > 1 and parts[0] in PREFIXES and relative.suffix.lower() in EXTENSIONS
        )
        if not allowed:
            return None
        resolved_root = root.resolve()
        candidate = resolved_root / relative
        for i in range(1, len(parts) + 1):
            if resolved_root.joinpath(*parts[:i]).is_symlink():
                return None
        candidate = candidate.resolve()
        if not candidate.is_relative_to(resolved_root) or not candidate.is_file():
            return None
        return candidate
    except (ValueError, OSError, UnicodeError, RuntimeError):
        return None


class PreviewHandler(BaseHTTPRequestHandler):
    root = ROOT

    def end_headers(self):
        self.send_header("Content-Security-Policy", CSP)
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def serve(self, body: bool):
        candidate = static_file(self.root, self.path)
        if candidate is None:
            self.send_error(404, "Not available in Points preview")
            return
        try:
            stream = candidate.open("rb")
        except OSError:
            self.send_error(404)
            return
        with stream:
            size = candidate.stat().st_size
            kind = mimetypes.guess_type(candidate.name)[0] or "application/octet-stream"
            if candidate.suffix == ".tgs":
                kind = "application/gzip"
            self.send_response(200)
            self.send_header("Content-Type", kind)
            self.send_header("Content-Length", str(size))
            self.end_headers()
            if body:
                while chunk := stream.read(65536):
                    self.wfile.write(chunk)

    def do_GET(self):
        self.serve(True)

    def do_HEAD(self):
        self.serve(False)

    def reject(self):
        self.send_error(405, "Points preview has no write or payment API")

    do_POST = do_PUT = do_PATCH = do_DELETE = do_OPTIONS = reject


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8765)
    args = parser.parse_args()
    with ThreadingHTTPServer(("127.0.0.1", args.port), PreviewHandler) as server:
        print(f"Local Points preview: http://127.0.0.1:{server.server_port}", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
