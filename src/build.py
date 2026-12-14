"""Assemble index.html : insère les SVG (logo, sceau, ornements) et les titres vectorisés dans la page.
À relancer seulement si on change le design. Pour changer un plat ou un prix : modifier carte.js, pas besoin de build."""
import re, json, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
src = (root / "src" / "index.src.html").read_text(encoding="utf-8")
A = root / "assets"

def svg(m):
    name, cls = m.group(1), m.group(2)
    s = (A / f"{name}.svg").read_text(encoding="utf-8")
    s = s.replace(' xmlns="http://www.w3.org/2000/svg"', "", 1)
    attrs = ' aria-hidden="true" focusable="false"' + (f' class="{cls}"' if cls else "")
    return s.replace("<svg", "<svg" + attrs, 1)

def parts(name):
    s = (A / f"{name}.svg").read_text(encoding="utf-8")
    vb = re.search(r'viewBox="([^"]+)"', s).group(1)
    inner = s[s.index(">") + 1 : s.rindex("</svg>")]
    return vb, inner
def sprite(names):
    return '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + "".join(
        f'<symbol id="i-{n}" viewBox="{parts(n)[0]}" fill="currentColor">{parts(n)[1]}</symbol>' for n in names) + "</svg>"
def use(m):
    name, cls = m.group(1), m.group(2)
    vb = parts(name)[0]
    c = f' class="{cls}"' if cls else ""
    return f'<svg viewBox="{vb}"{c} aria-hidden="true" focusable="false"><use href="#i-{name}" x="{vb.split()[0]}" y="{vb.split()[1]}" width="{vb.split()[2]}" height="{vb.split()[3]}"/></svg>'
src = src.replace("<!--SPRITE-->", sprite(["logo", "sceau", "filigrane"]))
src = re.sub(r"<!--USE:(\w+):(\w*)-->", use, src)
out = re.sub(r"<!--SVG:(\w+):(\w*)-->", svg, src)
out = out.replace("/*TITRES*/", (A / "titres.json").read_text(encoding="utf-8"))
(root / "index.html").write_text(out, encoding="utf-8")
print("index.html", len(out.encode()) // 1024, "Ko")
