"""Generate one page per colour theme from src/template.html.

    python3 src/build.py

Writes N/index.html for every theme in src/themes.py, plus the chooser list (assets/themes.json).
Edit the layout once in the template; every theme picks it up on the next build.
"""
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, "src"))
from themes import THEMES  # noqa: E402

REQUIRED = None


def main():
    global REQUIRED
    tpl = open(os.path.join(ROOT, "src", "template.html")).read()
    import re
    used = sorted(set(re.findall(r"var\((--[a-z0-9-]+)", tpl)) | set(re.findall(r'css\("(--[a-z0-9-]+)"\)', tpl))
                  | {f"--bloom{i}" for i in range(1, 5)})
    for t in THEMES:
        missing = [v for v in used if v not in t["vars"] and v not in ("--s", "--t", "--d", "--x", "--len", "--dx", "--r", "--tx", "--ty")]
        if missing:
            raise SystemExit(f"theme {t['name']} is missing: {missing}")
        page = (tpl.replace("{{THEME_VARS}}", "\n".join(f"  {k}:{v};" for k, v in t["vars"].items()))
                   .replace("{{THEME_NAME}}", t["name"]).replace("{{THEME_COLOR}}", t["theme_color"])
                   .replace("{{EVENTS_TITLE}}", t["events_title"]).replace("{{DESIGN}}", t["name"]).replace("{{BASE}}", "../").replace("{{PAGE_URL}}", f"https://ankurdeepti.com/{t['slug']}/"))
        os.makedirs(os.path.join(ROOT, t["slug"]), exist_ok=True)
        open(os.path.join(ROOT, t["slug"], "index.html"), "w").write(page)
        print(f"wrote {t['slug']}/index.html  ({t['name']})")
    json.dump([{k: t[k] for k in ("slug", "name", "blurb", "theme_color")} for t in THEMES],
              open(os.path.join(ROOT, "assets", "themes.json"), "w"), indent=1)


if __name__ == "__main__":
    main()
