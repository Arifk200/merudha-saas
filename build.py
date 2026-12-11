#!/usr/bin/env python3
"""Tiny static-site builder (standard library only).

Shared header / footer / dialog live in src/partials. Each page in src/pages
starts with a small front-matter block, then `---`, then its body:

    title: Page title
    desc: Meta description
    nav: home | products | trail | about | contact
    css: home            (extra stylesheet(s), space separated, from css/)
    js: home migoi       (extra script(s), space separated, from js/)
    out: about           (output folder, empty for the site root)
    ---
    <body markup>

Run:  python3 build.py
"""
import pathlib, re

ROOT = pathlib.Path(__file__).parent
SRC = ROOT / "src"
NAV = ["home", "products", "trail", "about", "contact"]


def partial(name):
    return (SRC / "partials" / f"{name}.html").read_text()


def build_page(path):
    head, body = path.read_text().split("\n---\n", 1)
    meta = dict(line.split(":", 1) for line in head.strip().splitlines())
    meta = {k.strip(): v.strip() for k, v in meta.items()}
    out = meta.get("out", "")
    root = "../" * (len(out.split("/")) if out else 0)

    css = "".join(f'<link rel="stylesheet" href="{root}css/{c}.css">\n  ' for c in ["base", "ui", "fx"] + meta.get("css", "").split() + ["theme"] if c)
    js = "".join(f'<script src="{root}js/{j}.js"></script>\n  ' for j in ["core", "ui", "fx"] + meta.get("js", "").split() if j)

    page = partial("layout")
    page = (page.replace("{{head}}", partial("head")).replace("{{sprite}}", partial("sprite"))
            .replace("{{header}}", partial("header")).replace("{{footer}}", partial("footer"))
            .replace("{{dialog}}", partial("dialog")).replace("{{body}}", body))
    for n in NAV:
        page = page.replace("{{cur_%s}}" % n, 'aria-current="page"' if meta.get("nav") == n else "")
    page = (page.replace("{{css}}", css.rstrip()).replace("{{js}}", js.rstrip())
            .replace("{{title}}", meta["title"]).replace("{{desc}}", meta["desc"])
            .replace("{{root}}", root))
    # make folder links work when opened straight from disk (file://) as well as on a server
    def fix(m):
        u = m.group(2)
        if re.match(r"(https?:|mailto:|tel:|#|data:)", u): return m.group(0)
        base, hash_ = (u.split("#", 1) + [""])[:2] if "#" in u else (u, None)
        if base == "" or base.endswith("/"):
            base += "index.html"
        return f'{m.group(1)}"{base}{"#" + hash_ if hash_ is not None else ""}"'
    page = re.sub(r'(href=)"([^"]*)"', fix, page)
    dest = ROOT / out / "index.html"
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(page)
    left = re.findall(r"{{\w+}}", page)
    print(f"built {dest.relative_to(ROOT)}" + (f"  UNRESOLVED {left}" if left else ""))


if __name__ == "__main__":
    for p in sorted((SRC / "pages").glob("*.html")):
        build_page(p)
