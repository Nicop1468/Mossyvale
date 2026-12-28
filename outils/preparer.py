"""Prepare une publication : nouvelle version et empreintes pour le cache du navigateur."""
import hashlib, pathlib, re, secrets
racine = pathlib.Path(__file__).resolve().parent.parent
page = racine / "index.html"
t = page.read_bytes().decode()
def empreinte(m):
    return m[1] + "?h=" + hashlib.sha256((racine / m[1]).read_bytes()).hexdigest()[:10]
t = re.sub(r"((?:lib|jeu|style)/[a-z0-9]+\.(?:js|css|webp))\?h=[0-9a-f]+", empreinte, t)
t = re.sub(r'(<meta name="mossy-build" content=")[a-f0-9]{16}"', lambda m: m[1] + secrets.token_hex(8) + '"', t, count=1)
page.write_bytes(t.encode())
