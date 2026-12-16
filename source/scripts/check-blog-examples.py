#!/usr/bin/env python3
"""Run the Python examples of the blog articles and compare what they print.

Ordinary blocks. Every ```python block of an article is executed, in order, in
one namespace (like the cells of a notebook), with no licence key, so the
examples run exactly as they do for a reader without a key. When the next
fenced block is a ```text block, with no heading and no other code between
them, it is the expected output: what the Python block printed must equal it.

Licensed blocks. A block whose first line is

    # needs the <name> capability

is a complete script of its own: it runs in a fresh namespace, with the licence
key given by --key-file, and never shares names with the other blocks. Without
--key-file these blocks are skipped and reported.

A block whose first line is `# not run: <reason>` is skipped and reported.

Usage:
    python3.13 scripts/check-blog-examples.py                      # every article
    python3.13 scripts/check-blog-examples.py public/blog/25_syndrome_audit.md
    python3.13 scripts/check-blog-examples.py --key-file ~/licence.key

It needs an interpreter with qector-mega, numpy, stim, sinter and pymatching
installed. Each article runs in its own process. Exit status 1 when any
example fails.
"""

from __future__ import annotations

import contextlib
import io
import json
import os
import re
import subprocess
import sys
import tempfile
import traceback
from pathlib import Path

FENCE = re.compile(r"^```([A-Za-z0-9_+-]*)\s*$")
LICENSED = re.compile(r"^#\s*needs the (\w+) capability")
MARK = "@@BLOG-EXAMPLES-RESULT@@"
ARTICLE_LIMIT_S = 600


def blocks(markdown: str):
    """Yield (kind, language, text, first_line) for fenced blocks and headings."""
    lines = markdown.split("\n")
    i = 0
    while i < len(lines):
        line = lines[i]
        match = FENCE.match(line)
        if match:
            language = match.group(1).lower()
            start = i + 1
            i += 1
            body = []
            while i < len(lines) and not lines[i].startswith("```"):
                body.append(lines[i])
                i += 1
            yield ("code", language, "\n".join(body), start + 1)
        elif line.startswith("#"):
            yield ("heading", "", line, i + 1)
        i += 1


def kind_of(text: str) -> str:
    first = text.lstrip().split("\n", 1)[0]
    if first.startswith("# not run:"):
        return "not-run"
    if LICENSED.match(first):
        return "licensed"
    return "plain"


def run_blocks(path: Path, mode: str) -> dict:
    """Run the plain blocks (mode "plain") or the licensed ones (mode "licensed")."""
    items = list(blocks(path.read_text(encoding="utf-8")))
    shared: dict = {"__name__": "__main__"}
    ran = compared = 0
    problems: list[str] = []
    for index, (kind, language, text, line) in enumerate(items):
        if kind != "code" or language not in ("python", "py") or kind_of(text) != mode:
            continue
        expected = None
        if index + 1 < len(items):
            next_kind, next_language, next_text, _ = items[index + 1]
            if next_kind == "code" and next_language == "text":
                expected = next_text
        namespace = shared if mode == "plain" else {"__name__": "__main__"}
        captured = io.StringIO()
        ran += 1
        try:
            with contextlib.redirect_stdout(captured):
                exec(compile(text, f"{path.name}:{line}", "exec"), namespace)
        except BaseException as error:  # noqa: BLE001 - report every failure, SystemExit included
            last = traceback.format_exception_only(type(error), error)[-1].strip()
            problems.append(f"{path.name}:{line}: the block raised {last}")
            continue
        printed = captured.getvalue().rstrip("\n")
        if expected is None:
            if printed.strip():
                problems.append(f"{path.name}:{line}: the block prints output, but no ```text block follows it")
            continue
        compared += 1
        if printed != expected.rstrip("\n"):
            shown = "\n".join(f"      {row}" for row in printed.split("\n")[:14])
            wanted = "\n".join(f"      {row}" for row in expected.rstrip("\n").split("\n")[:14])
            problems.append(f"{path.name}:{line}: output differs\n    printed:\n{shown}\n    article shows:\n{wanted}")
    return {"ran": ran, "compared": compared, "problems": problems}


def child(mode: str, path: Path) -> int:
    with tempfile.TemporaryDirectory() as scratch:
        os.chdir(scratch)  # an example that writes a file writes it here
        result = run_blocks(path, mode)
    sys.stdout.flush()
    print(MARK + json.dumps(result), flush=True)
    return 0


def run_child(mode: str, path: Path, key_file: str | None) -> dict:
    env = {k: v for k, v in os.environ.items() if k not in ("QECTOR_LICENSE_KEY", "QECTOR_LICENSE_FILE")}
    if mode == "licensed" and key_file:
        env["QECTOR_LICENSE_FILE"] = key_file
    else:
        env["HOME"] = tempfile.gettempdir()  # no key from ~/.config/qector either
    try:
        done = subprocess.run([sys.executable, __file__, "--child", mode, str(path)], env=env,
                              capture_output=True, text=True, timeout=ARTICLE_LIMIT_S)
    except subprocess.TimeoutExpired:
        return {"ran": 0, "compared": 0, "problems": [f"{path.name}: the examples ran longer than {ARTICLE_LIMIT_S} s"]}
    for row in reversed(done.stdout.splitlines()):
        if row.startswith(MARK):
            return json.loads(row[len(MARK):])
    tail = (done.stderr or done.stdout).strip().splitlines()[-3:]
    return {"ran": 0, "compared": 0, "problems": [f"{path.name}: the checker process failed: {' | '.join(tail)}"]}


def main() -> int:
    args = sys.argv[1:]
    if args[:1] == ["--child"]:
        return child(args[1], Path(args[2]))
    key_file = None
    if "--key-file" in args:
        at = args.index("--key-file")
        key_file = str(Path(args[at + 1]).expanduser().resolve())
        del args[at:at + 2]
        if not Path(key_file).is_file():
            print(f"--key-file: no such file: {key_file}")
            return 2
    root = Path(__file__).resolve().parent.parent / "public" / "blog"
    paths = [Path(arg).resolve() for arg in args] or sorted(root.glob("*.md"))
    totals = {"ran": 0, "compared": 0, "skipped": 0}
    all_problems: list[str] = []
    for path in paths:
        kinds = [kind_of(text) for kind, language, text, _ in blocks(path.read_text(encoding="utf-8"))
                 if kind == "code" and language in ("python", "py")]
        result = run_child("plain", path, None) if "plain" in kinds else {"ran": 0, "compared": 0, "problems": []}
        skipped = kinds.count("not-run")
        if "licensed" in kinds:
            if key_file:
                licensed = run_child("licensed", path, key_file)
                for name in ("ran", "compared"):
                    result[name] += licensed[name]
                result["problems"] += licensed["problems"]
            else:
                skipped += kinds.count("licensed")
        totals["ran"] += result["ran"]
        totals["compared"] += result["compared"]
        totals["skipped"] += skipped
        all_problems += result["problems"]
        status = "ok" if not result["problems"] else f"{len(result['problems'])} problem(s)"
        print(f"  {path.name}: {result['ran']} block(s) run, {result['compared']} output(s) compared, "
              f"{skipped} skipped: {status}", flush=True)
    print(f"blog examples: {len(paths)} article(s), {totals['ran']} block(s) run, {totals['compared']} output(s) compared, "
          f"{totals['skipped']} skipped, {len(all_problems)} problem(s)")
    for problem in all_problems:
        print(f"\n{problem}")
    return 1 if all_problems else 0


if __name__ == "__main__":
    sys.exit(main())
