"""Generate the invitation pages from src/template.html.

    python3 src/build.py

One page per invitation set (which events a guest list sees, defined in shared/data.js → sets),
all in the chosen colour theme. Edit the layout once in the template; every set picks it up.

    ankurdeepti.com/                 groom side · 17, 18 & 19 Jan   (same as /groom/)
    ankurdeepti.com/groom-wedding/   groom side · 18 & 19 Jan
    ankurdeepti.com/groom-19/        groom side · 19 Jan only
    ankurdeepti.com/reception/       reception only · 19 Jan, 8:30 PM
    ankurdeepti.com/wedding-vijayawada/  18 & 19 Jan + post-wedding reception 22 Jan, Vijayawada
    ankurdeepti.com/vijayawada/      post-wedding reception only · 22 Jan, Vijayawada
    ankurdeepti.com/bride-wedding/   bride side · 18 & 19 Jan
    ankurdeepti.com/bride/           bride side · 16, 17 (Nakshatra), 18 & 19 Jan

Every set also exists in the alternate theme under /ivory/… (e.g. /ivory/bride/).
Old links (/1/, /3/, /4/) redirect to the home page and /2/ to /ivory/, keeping any ?to= greeting.
"""
import hashlib
import os
import re
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "src"))
from themes import THEMES  # noqa: E402

THEME = "Midnight Sapphire"          # the main links use this theme; swap the two names to switch
ALT_THEME, ALT_PREFIX = "Ivory Dawn", "ivory"   # every set is also published in this theme under /ivory/…
#        path (folder)      set id            label written to the RSVP sheet
PAGES = [("",               "groom",          "Groom side · 17–19 Jan"),
         ("groom",          "groom",          "Groom side · 17–19 Jan"),
         ("groom-wedding",  "groom-wedding",  "Groom side · 18–19 Jan"),
         ("groom-19",       "groom-19",       "Groom side · 19 Jan"),
         ("reception",      "reception",      "Reception · 19 Jan"),
         ("wedding-vijayawada", "wedding-vijayawada", "18–19 Jan + 22 Jan Vijayawada"),
         ("vijayawada",     "vijayawada",     "22 Jan · Vijayawada"),
         ("bride-wedding",  "bride-wedding",  "Bride side · 18–19 Jan"),
         ("bride",          "bride",          "Bride side · 16–19 Jan")]
OLD_LINKS = ["1", "2", "3", "4"]
PER_ELEMENT_VARS = ("--n", "--s", "--t", "--d", "--x", "--len", "--dx", "--r", "--tx", "--ty")

REDIRECT = """<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Ankur &amp; Deepti · Wedding Invitation</title>
<meta http-equiv="refresh" content="0; url={to}"><link rel="canonical" href="https://ankurdeepti.com{to}">
<script>location.replace("{to}" + location.search)</script></head><body><a href="{to}">Open the invitation</a></body></html>
"""


def themed_template(tpl, name):
    theme = next(t for t in THEMES if t["name"] == name)
    used = (set(re.findall(r"var\((--[a-z0-9-]+)", tpl)) | set(re.findall(r'css\("(--[a-z0-9-]+)"\)', tpl))
            | {f"--bloom{i}" for i in range(1, 5)})
    missing = sorted(v for v in used if v not in theme["vars"] and v not in PER_ELEMENT_VARS)
    if missing:
        raise SystemExit(f"theme {theme['name']} is missing: {missing}")
    return (tpl.replace("{{THEME_VARS}}", "\n".join(f"  {k}:{v};" for k, v in theme["vars"].items()))
               .replace("{{THEME_NAME}}", theme["name"]).replace("{{THEME_COLOR}}", theme["theme_color"])
               .replace("{{EVENTS_TITLE}}", theme["events_title"]))


def version_stamp(tpl):
    """Add ?v=<content hash> to the shared files, so a browser can never mix a new page with an old cached data file."""
    for name in ("shared/data.js", "shared/common.js", "shared/base.css"):
        h = hashlib.md5(open(os.path.join(ROOT, name), "rb").read()).hexdigest()[:8]
        assert tpl.count("{{BASE}}" + name + '"') == 1, name
        tpl = tpl.replace("{{BASE}}" + name + '"', "{{BASE}}" + name + "?v=" + h + '"')
    return tpl


def main():
    tpl = version_stamp(open(os.path.join(ROOT, "src", "template.html")).read())
    for theme, prefix in ((THEME, ""), (ALT_THEME, ALT_PREFIX)):
        themed = themed_template(tpl, theme)
        for path, set_id, label in PAGES:
            full = "/".join(p for p in (prefix, path) if p)
            base = "../" * (full.count("/") + 1) if full else ""
            page = (themed.replace("{{BASE}}", base).replace("{{SET}}", set_id)
                          .replace("{{DESIGN}}", label + ("" if not prefix else f" · {theme}"))
                          .replace("{{PAGE_URL}}", f"https://ankurdeepti.com/{full + '/' if full else ''}"))
            out = os.path.join(ROOT, full, "index.html")
            os.makedirs(os.path.dirname(out), exist_ok=True)
            open(out, "w").write(page)
            print(f"wrote /{full + '/' if full else '':24s} {label} · {theme}")
    for old in OLD_LINKS:
        os.makedirs(os.path.join(ROOT, old), exist_ok=True)
        to = f"/{ALT_PREFIX}/" if old == "2" else "/"
        open(os.path.join(ROOT, old, "index.html"), "w").write(REDIRECT.replace("{to}", to))
    print("old links: /1/ /3/ /4/ -> /   and   /2/ -> /ivory/")


if __name__ == "__main__":
    main()
