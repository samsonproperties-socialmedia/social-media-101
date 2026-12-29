#!/usr/bin/env python3
"""Build single-file preview with inlined CSS/JS/images (optimized)."""
import base64, io, pathlib, re
from PIL import Image
HUB = pathlib.Path(__file__).parent
OUT = pathlib.Path.home() / "workspace/samson-hub-preview-dec29.html"
html = (HUB / "index.html").read_text()
html = html.replace('<link rel="stylesheet" href="styles.css">',
                    "<style>\n" + (HUB / "styles.css").read_text() + "\n</style>")
for m in list(re.finditer(r'<script src="([^"]+)"></script>', html)):
    js = (HUB / m.group(1)).read_text().replace("</script>", "<\\/script>")
    html = html.replace(m.group(0), "<script>\n" + js + "\n</script>")
def data_uri(p, maxw=820, q=72):
    im = Image.open(p)
    if im.width > maxw:
        im = im.resize((maxw, round(im.height * maxw / im.width)))
    buf = io.BytesIO()
    if p.suffix.lower() == ".png" and im.mode in ("RGBA", "LA", "P"):
        im.save(buf, "PNG", optimize=True); mime = "image/png"
    else:
        im.convert("RGB").save(buf, "JPEG", quality=q, optimize=True); mime = "image/jpeg"
    return f"data:{mime};base64," + base64.b64encode(buf.getvalue()).decode()
# dynamic audience photo templates -> data-uri map
import json
photo_map = {f.stem: data_uri(f, 600, 66) for f in sorted((HUB/"assets/photos").glob("*.jpg")) if f.stem.startswith(("audience-","persona-","lifestyle-"))}
html = html.replace("<script>", "<script>window.__PHOTOS=" + json.dumps(photo_map) + ";</script>\n<script>", 1)
html = re.sub(r'assets/photos/\$\{([^}]+)\}\.jpg', r'${window.__PHOTOS[\1]}', html)
refs = sorted(set(re.findall(r'assets/[\w./-]+\.(?:jpg|png)', html)))
for ref in refs:
    p = HUB / ref
    if p.exists():
        html = html.replace(ref, data_uri(p, 700 if "safe-zones" in ref else 720, 68))
    else:
        print("missing ref", ref)
html = re.sub(r'<link rel="(?:icon|shortcut icon|apple-touch-icon)"[^>]*>', '', html)
OUT.write_text(html)
print(OUT, round(OUT.stat().st_size/1024), "KB, images inlined:", len(refs))
