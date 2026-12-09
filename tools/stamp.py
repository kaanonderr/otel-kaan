#!/usr/bin/env python3
"""Yayından önce çalıştır: index.html'deki CSS/JS adreslerine içerik özeti ekler.
Böylece telefonlar eski ve yeni dosyaları karıştırmaz."""
import hashlib, pathlib, re
root = pathlib.Path(__file__).resolve().parent.parent
h = lambda p: hashlib.sha1(p.read_bytes()).hexdigest()[:8]
assets = sorted((root / "assets").glob("*.js"))
idx = root / "index.html"
s = idx.read_text(encoding="utf-8")
s = re.sub(r'assets/app\.css(\?v=\w+)?', f'assets/app.css?v={h(root / "assets/app.css")}', s)
imap = ",".join(f'"./assets/{p.name}":"./assets/{p.name}?v={h(p)}"' for p in assets if p.name != "app.js")
block = f'<!--importmap--><script type="importmap">{{"imports":{{{imap}}}}}</script><!--/importmap-->'
if "<!--importmap-->" in s:
    s = re.sub(r'<!--importmap-->.*?<!--/importmap-->', block, s, flags=re.S)
else:
    s = s.replace('<script type="module" src="assets/app.js', block + '\n<script type="module" src="assets/app.js', 1)
s = re.sub(r'<script type="module" src="assets/app\.js(\?v=\w+)?">', f'<script type="module" src="assets/app.js?v={h(root / "assets/app.js")}">', s)
idx.write_text(s, encoding="utf-8")
print("damgalandı:", len(assets), "js")
