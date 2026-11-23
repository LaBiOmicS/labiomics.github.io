#!/usr/bin/env python3
"""Gera as versões traduzidas do site (en/, es/, tlh/) a partir do index.html em português.

O index.html da raiz é a fonte. Para cada idioma:
  i18n/pt.txt      trechos do HTML em português, cada um com um id (## id)
  i18n/<code>.txt  a tradução de cada trecho, com o mesmo id
  i18n/<code>.json metadados do idioma e os textos do app.js (ui), categorias e projetos

Os trechos casam com o HTML ignorando diferenças de espaço e quebra de linha.
Um trecho que não existe mais no index.html interrompe o build: atualize o pt.txt e as traduções.

Uso: python3 scripts/build-i18n.py   (o scripts/bump-assets.sh já chama este script)
"""
import html.parser
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
I18N = ROOT / "i18n"
LANGS = ["en", "es", "tlh"]
SITE = "https://labiomics.github.io/"


def parse_txt(path):
    out, cur, buf = {}, None, []
    for line in path.read_text(encoding="utf-8").splitlines():
        if line.startswith("## "):
            if cur is not None:
                out[cur] = "\n".join(buf).strip()
            cur, buf = line[3:].strip(), []
            if cur in out:
                sys.exit(f"{path.name}: id repetido: {cur}")
        elif line.startswith("#!"):
            continue
        elif cur is not None:
            buf.append(line)
    if cur is not None:
        out[cur] = "\n".join(buf).strip()
    return out


def deep_merge(base, over):
    out = dict(base)
    for k, v in over.items():
        out[k] = deep_merge(out[k], v) if isinstance(v, dict) and isinstance(out.get(k), dict) else v
    return out


def load(code):
    cfg = json.loads((I18N / f"{code}.json").read_text(encoding="utf-8"))
    tr = parse_txt(I18N / f"{code}.txt")
    fb = cfg.get("fallback")
    if fb:
        base_cfg, base_tr = load(fb)
        tr = {**base_tr, **tr}
        for k in ("ui", "categories", "projects"):
            cfg[k] = deep_merge(base_cfg.get(k, {}), cfg.get(k, {}))
    return cfg, tr


def pattern(fragment):
    return r"\s+".join(re.escape(w) for w in fragment.split())


class Text(html.parser.HTMLParser):
    def __init__(self):
        super().__init__()
        self.items, self.skip = [], 0

    def handle_starttag(self, tag, attrs):
        if tag in ("script", "style", "svg"):
            self.skip += 1
        for k, v in attrs:
            if k in ("alt", "title", "placeholder", "aria-label", "content") and v:
                self.items.append(v.strip())

    def handle_endtag(self, tag):
        if tag in ("script", "style", "svg"):
            self.skip -= 1

    def handle_data(self, data):
        if not self.skip and data.strip():
            self.items.append(" ".join(data.split()))


def texts(src):
    p = Text()
    p.feed(src)
    return p.items


# Nomes próprios, endereço e contatos que ficam iguais em todos os idiomas.
KEEP = {"#DiadaBioinformática", "Av. Dr. Cândido Xavier de Almeida Souza, 200", "NIB | NPT · Universidade de Mogi das Cruzes",
        "NIB | NPT · Universidade de Mogi das Cruzes, Mogi das Cruzes, SP", "Português", "github.com/LaBiOmicS",
        "labiomics@bioinformatica.com.br", "Brycon Soluções Biotecnológicas"}
PT_HINT = re.compile(r"[ãõçáéíóúâêô]|\b(de|da|do|para|com|que|não|uma|os|as)\b", re.I)


def build(code, src, keys):
    cfg, tr = load(code)
    unknown = sorted(set(tr) - set(keys))
    if unknown:
        sys.exit(f"{code}: ids sem trecho em pt.txt: {', '.join(unknown)}")
    missing = [k for k in keys if k not in tr]
    order = sorted((k for k in keys if k in tr), key=lambda k: -len(keys[k]))
    for k in order:
        if not re.search(pattern(keys[k]), src):
            sys.exit(f"pt.txt: o trecho '{k}' não está mais no index.html")
    rx = re.compile("|".join(f"(?P<k{i}>{pattern(keys[k])})" for i, k in enumerate(order)))
    used = set()

    def sub(m):
        k = order[int(m.lastgroup[1:])]
        used.add(k)
        return tr[k]

    out = rx.sub(sub, src)
    for k in order:
        if k not in used:
            sys.exit(f"{code}: o trecho '{k}' não foi substituído (sobreposto por outro trecho?)")

    # Idioma, caminhos relativos e URL da página.
    out = out.replace('<html lang="pt-BR">', f'<html lang="{cfg["lang"]}">', 1)
    out = re.sub(r'(?<=["\s,])(images|assets)/', r"../\1/", out)
    out = out.replace(f'content="{SITE}"', f'content="{SITE}{code}/"', 1)
    out = out.replace('<link rel="alternate" hreflang="x-default"', f'<link rel="canonical" href="{SITE}{code}/">\n  <link rel="alternate" hreflang="x-default"', 1)

    # Seletor de idioma.
    out = out.replace('<a href="./" hreflang="pt-BR" lang="pt-BR" aria-current="page">', '<a href="../" hreflang="pt-BR" lang="pt-BR">', 1)
    for c in LANGS:
        cur = ' aria-current="page"' if c == code else ""
        out = re.sub(rf'<a href="{c}/" (hreflang="[^"]+" lang="[^"]+")>', rf'<a href="../{c}/" \1{cur}>', out, count=1)
    out = out.replace('<summary aria-label="Idioma: Português">', f'<summary aria-label="{cfg["langAria"]}">', 1)
    out = out.replace('<span class="lang-code">PT</span>', f'<span class="lang-code">{cfg["short"]}</span>', 1)

    # Textos do app.js, categorias e projetos, antes dos scripts do site.
    data = {k: cfg[k] for k in ("ui", "categories", "projects") if cfg.get(k)}
    blob = json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")
    tag = '  <script src="../assets/projects.js'
    if out.count(tag) != 1:
        sys.exit("não achei a tag do projects.js")
    out = out.replace(tag, f"  <script>window.I18N = {blob};</script>\n{tag}", 1)

    dest = ROOT / code / "index.html"
    dest.parent.mkdir(exist_ok=True)
    dest.write_text(out, encoding="utf-8")

    # Aviso: textos idênticos ao português que parecem português.
    pt_texts = set(texts(src))
    left = sorted({x for x in texts(out) if x in pt_texts and len(x) > 3 and PT_HINT.search(x)} - KEEP - set(cfg.get("keepPt", [])))
    msg = f"{code}/index.html: {len(used)} trechos traduzidos"
    if missing:
        msg += f"; {len(missing)} sem tradução: {', '.join(missing)}"
    print(msg)
    for x in left:
        print(f"  ainda em português? {x[:90]}")


def main():
    src = (ROOT / "index.html").read_text(encoding="utf-8")
    keys = parse_txt(I18N / "pt.txt")
    for code in sys.argv[1:] or LANGS:
        build(code, src, keys)


if __name__ == "__main__":
    main()
