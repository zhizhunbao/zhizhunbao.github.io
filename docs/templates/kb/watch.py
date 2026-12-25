"""Local preview with automatic rebuild: serve _site (repo root), rebuild it when a source file under docs/ changes.

docfx 2.81 has no watch mode (`docfx --serve` builds once), so this polls the sources every second. After each build
it writes _site/kb-build.txt; kb.js, on localhost only, polls that file and reloads the page when it changes.
The preview builds into _site at the repo root, outside docs/: built into docs/_site (the GitHub Actions output) a
full build took 390 s instead of about 55 s (measured 2026-10-25, 4,300 pages).

Since 2026-11-07 a change inside one section is rebuilt alone (a section = the outermost folder below docs/ with its
own toc.yml, such as docs/market or docs/programming, never an entry inside it such as docs/programming/swebok): docfx builds that folder into _site_partial, and its files are copied into _site, so a change
costs seconds instead of a full build of 13,000 pages. Until the next full build, the search index keeps
the previous full build's entries, and links from the section to other sections are rewritten from .md to .html.

Since 2026-11-30 (user: "不要整站啊", after an evening of 21-minute whole-site builds, 27,000 pages) nothing rebuilds
the whole site on its own:
- any number of changed sections is built as sections (the old limit of 3 is gone);
- a root page or docs/toc.yml (the top menu) rebuilds the root only: index.html, toc.html and toc.json;
- a file under templates/kb/public (CSS, scripts) is copied into _site/public;
- a file under docs/images is copied into _site/images;
- anything else outside the sections (the layout, the docfx config) is reported, not built: it reaches a page when
  that page's section is next rebuilt, or all pages with a full build;
- startup serves the last build as it is; only an empty _site, or --full, builds the whole site.
A page deleted from a section is removed from _site when that section is rebuilt.
Run it with start-knowledge-base.bat, or:
    python docs/templates/kb/watch.py [port] [--full]
"""
import functools
import http.server
import json
import os
import re
import shutil
import subprocess
import sys
import threading
import time
from pathlib import Path

DOCS = Path(__file__).resolve().parents[2]
SITE = DOCS.parent / "_site"
PARTIAL_SITE = DOCS.parent / "_site_partial"
BUILD_CONFIG = DOCS / "docfx.build.json"        # written by git_times.py
PARTIAL_CONFIG = DOCS / "docfx.partial.json"    # written here for a section build
GENERATED = {"docfx.build.json", "docfx.partial.json"}
DOCFX = Path.home() / ".dotnet" / "tools" / "docfx.exe"
ARGS = [a for a in sys.argv[1:] if a != "--full"]
FULL = "--full" in sys.argv[1:]
PORT = int(ARGS[0]) if ARGS else 8080
ROOT = "."  # the pseudo-section of the root pages and the top menu (docs/*.md, docs/toc.yml)
ROOT_OUTPUT_SKIP = {"index.json", "manifest.json", "sitemap.xml", "kb-build.txt"}  # whole-site files: a root build must not replace them


def snapshot():
    """Modification time of every source file (the generated _site and docfx config files are left out)."""
    times = {}
    for root, dirs, files in os.walk(DOCS):
        dirs[:] = [d for d in dirs if d not in ("_site", "obj")]
        for f in files:
            if f not in GENERATED:
                p = os.path.join(root, f)
                times[p] = os.stat(p).st_mtime
    return times


def changed_files(old, new):
    return {p for p in set(old) | set(new) if old.get(p) != new.get(p)}


def section_of(path):
    """Outermost folder below docs/ with its own toc.yml, as a path relative to docs/ ('programming'); None = whole site.

    Outermost, not nearest (2026-11-07): an entry with its own toc.yml (programming/swebok) built alone takes its own
    toc as the left menu and loses the section's (the SWEBOK pages showed only their own chapter in the sidebar).
    """
    rel = Path(path).relative_to(DOCS)
    if not rel.parts or rel.parts[0] == "templates":
        return None
    folder = (DOCS / rel).parent
    found = None
    while folder != DOCS:
        if (folder / "toc.yml").is_file():
            found = folder.relative_to(DOCS).as_posix()
        folder = folder.parent
    return found


def plan(changes):
    """What a set of changed files needs: (sections to build, files to copy as (source, destination), files only reported).

    Never the whole site (2026-11-30). ROOT among the sections = the root pages and the top menu.
    """
    sections, copies, others = set(), [], []
    for p in sorted(changes):
        rel = Path(p).relative_to(DOCS)
        s = section_of(p)
        if s is not None:
            sections.add(s)
        elif len(rel.parts) == 1 and rel.suffix in (".md", ".yml"):
            sections.add(ROOT)
        elif rel.parts[:3] == ("templates", "kb", "public"):
            copies.append((Path(p), SITE / "public" / Path(*rel.parts[3:])))
        elif rel.parts[0] == "images" or (len(rel.parts) == 1 and rel.suffix == ".svg"):
            copies.append((Path(p), SITE / rel))
        else:
            others.append(rel.as_posix())
    # a section inside another changed section is covered by it
    sections = {s for s in sections if not any(s != o and s.startswith(o + "/") for o in sections)}
    return sections, copies, others


def copy_files(copies):
    """Static files that need no build: copied into _site (a deleted source removes the copy)."""
    for src, dst in copies:
        if src.is_file():
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(src, dst)
        elif dst.is_file():
            dst.unlink()
    print(f"[{time.strftime('%H:%M:%S')}] copied {len(copies)} static file(s)", flush=True)
    (SITE / "kb-build.txt").write_text(str(time.time()), encoding="utf-8")


def run_git_times():
    subprocess.run([sys.executable, str(Path(__file__).with_name("git_times.py"))], capture_output=True)


def run_docfx(config, output):
    # --disableGitFeatures: the "Last updated" times come from git_times.py, so docfx's own per-file git lookups only
    # cost time ("may have side effect on performance when the repo is large", docfx build CLI reference)
    return subprocess.run([str(DOCFX), str(config), "-o", str(output), "--disableGitFeatures"],
                          capture_output=True, text=True, encoding="utf-8", errors="replace")


def report(kind, start, r):
    tail = [line for line in r.stdout.splitlines() if "warning(s)" in line or "error(s)" in line]
    print(f"[{time.strftime('%H:%M:%S')}] {kind} built in {time.time() - start:.1f}s: "
          f"{' '.join(s.strip() for s in tail)}", flush=True)
    if r.returncode != 0:
        print(r.stdout[-2000:], flush=True)


def build():
    """Whole site: git_times.py first (docfx.build.json = docfx.json plus each page's "Last updated" time), then docfx."""
    print(f"[{time.strftime('%H:%M:%S')}] building the whole site ...", flush=True)
    start = time.time()
    run_git_times()
    report("whole site", start, run_docfx(BUILD_CONFIG, SITE))
    # the search index in parts, as GitHub Actions publishes it (split_index.py)
    subprocess.run([sys.executable, str(Path(__file__).with_name("split_index.py")), str(SITE)])
    (SITE / "kb-build.txt").write_text(str(time.time()), encoding="utf-8")


MD_LINK = re.compile(r'href="(?![a-z]+:|#|/)([^"#]*?)\.md(#[^"]*)?"')
EMPTY_NAVREL = '<meta name="kb:navrel" content="">'


def build_sections(sections):
    """Only the given sections: build them into _site_partial, then copy their folders into _site."""
    names = ", ".join(sorted(sections))
    print(f"[{time.strftime('%H:%M:%S')}] building {names} ...", flush=True)
    start = time.time()
    run_git_times()
    config = json.loads(BUILD_CONFIG.read_text(encoding="utf-8"))
    b = config["build"]
    content_excludes = b["content"][0].get("exclude", [])
    real = sorted(s for s in sections if s != ROOT)
    files = [f"{s}/**/*.{{md,yml}}" for s in real]
    if ROOT in sections:
        # the root pages, the top menu, and each section's own toc.yml so the top menu's "href: ai/" entries resolve
        files += ["*.md", "toc.yml", "*/toc.yml"]
    b["content"] = [{"files": files, "exclude": content_excludes}]
    b["resource"] = [{"files": [f"{s}/**/{d}/**" for s in real for d in ("images", "media")]
                               + [f"{s}/**/quiz/*.json" for s in real]}]
    b.pop("sitemap", None)
    PARTIAL_CONFIG.write_text(json.dumps(config, ensure_ascii=False, indent=2), encoding="utf-8")
    if PARTIAL_SITE.exists():
        shutil.rmtree(PARTIAL_SITE)
    r = run_docfx(PARTIAL_CONFIG, PARTIAL_SITE)
    copied = 0
    for s in sections:
        src = PARTIAL_SITE if s == ROOT else PARTIAL_SITE / s
        if not src.is_dir():
            continue
        if s == ROOT:
            built = [f for f in src.iterdir() if f.is_file() and f.suffix in (".html", ".json") and f.name not in ROOT_OUTPUT_SKIP]
        else:
            built = [f for f in src.rglob("*") if f.is_file()]
            # a page deleted from the section: its old output goes too
            keep = {f.relative_to(src) for f in built}
            if (SITE / s).is_dir():
                for old in list((SITE / s).rglob("*")):
                    if old.is_file() and old.relative_to(SITE / s) not in keep:
                        old.unlink()
        for f in built:
            dst = (SITE if s == ROOT else SITE / s) / f.relative_to(src)
            dst.parent.mkdir(parents=True, exist_ok=True)
            if f.suffix == ".html":
                # links to pages outside the built sections stay as .md (docfx cannot resolve them): make them .html
                text = MD_LINK.sub(lambda m: f'href="{m.group(1)}.html{m.group(2) or ""}"',
                                   f.read_text(encoding="utf-8"))
                # docs/toc.yml (the top menu) is not in a section build, so docfx leaves the page's link to it empty
                depth = len(dst.relative_to(SITE).parts) - 1
                text = text.replace(EMPTY_NAVREL, f'<meta name="kb:navrel" content="{"../" * depth}toc.html">')
                dst.write_text(text, encoding="utf-8")
            elif s == ROOT and f.suffix == ".json":
                # the top menu's data: its links to section pages are outside the root build too
                text = re.sub(r'"([^"#:]*?)\.md(#[^"]*)?"', lambda m: f'"{m.group(1)}.html{m.group(2) or ""}"',
                              f.read_text(encoding="utf-8"))
                # a section's index page is not in the root build either, so docfx leaves its "~/" root prefix
                # ("~/projects/index.html", a 404 in the browser); the menu sits at the site root, so drop it
                text = re.sub(r'"(href|topicHref)":"~/', r'"\1":"', text)
                dst.write_text(text, encoding="utf-8")
            else:
                shutil.copyfile(f, dst)
            copied += 1
    report(f"{names} ({copied} files)", start, r)
    (SITE / "kb-build.txt").write_text(str(time.time()), encoding="utf-8")


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()


def serve():
    handler = functools.partial(Quiet, directory=str(SITE))
    http.server.ThreadingHTTPServer(("localhost", PORT), handler).serve_forever()


if __name__ == "__main__":
    SITE.mkdir(exist_ok=True)
    # serve at once: the last build stays viewable while the startup build runs
    threading.Thread(target=serve, daemon=True).start()
    print(f"serving http://localhost:{PORT}/ ; watching {DOCS}", flush=True)
    last = snapshot()
    if FULL or not (SITE / "index.html").is_file():
        build()
    else:
        print("serving the last build as it is; changes rebuild their own section only (--full for the whole site)", flush=True)
    while True:
        time.sleep(1)
        now = snapshot()
        if now != last:
            time.sleep(0.5)  # let an editor or script finish writing
            now = snapshot()  # taken before the build, so a save during the build triggers the next one
            sections, copies, others = plan(changed_files(last, now))
            last = now
            if others:
                print(f"[{time.strftime('%H:%M:%S')}] not built (outside every section): {', '.join(others[:5])}"
                      f"{' ...' if len(others) > 5 else ''}; restart with --full to apply it to every page", flush=True)
            if copies:
                copy_files(copies)
            if sections:
                build_sections(sections)
