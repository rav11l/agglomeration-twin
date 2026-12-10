"""Generate the full bilingual offline page, using the same map as Tilda."""
import gzip
import json
import re
from pathlib import Path
from build_accessibility import insert, module_html

ROOT = Path(__file__).resolve().parents[1]


def build_offline():
    site = ROOT / 'site'
    version = json.loads((ROOT / 'release_manifest.json').read_text(encoding='utf-8'))['version']
    page = (site / 'agglomeration-twin_page.html').read_text(encoding='utf-8')
    if '<!-- twin-accessibility:start -->' in page:
        page = insert(page, module_html())
    module = (site / 'republic_embed.html').read_text(encoding='utf-8').strip()
    if page.count(module) != 1:
        raise ValueError('The site snapshot must include the current map exactly once.')
    with gzip.open(ROOT / 'outputs/republic/enrichment.json.gz', 'rt', encoding='utf-8') as f:
        data = json.load(f)
    if len(data['profiles']) != 45:
        raise ValueError('Expected 45 municipalities')
    inline = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    start = module.index('      if(!window.DecompressionStream)')
    end = module.index('      if(D.version', start)
    local_data = "      const D=JSON.parse(document.getElementById('twin-data').textContent);\n"
    page = page.replace(module, module[:start] + local_data + module[end:])
    research = {lang: (site / f'order-map/research/research-embed-{lang}.html').read_text(encoding='utf-8') for lang in ['ru', 'en']}
    research_cache = json.dumps(research, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
    if page.count('cache={};') != 1:
        raise ValueError('Expected exactly one bilingual research cache')
    page = page.replace('cache={};', 'cache=' + research_cache + ';')
    page = re.sub(r'<link\b[^>]*href="https://fonts\.[^"]*"[^>]*>', '', page)
    fonts = (site / 'republic_fonts.css').read_text(encoding='utf-8')
    fonts += (site / 'fonts/publication.css').read_text(encoding='utf-8')
    twin = (site / 'twin_data.html').read_text(encoding='utf-8')
    title = json.loads((site / 'tilda_metadata.json').read_text(encoding='utf-8'))['ru']['title']
    html = (f'<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" '
            f'content="width=device-width,initial-scale=1"><title>{title}</title><style>{fonts}</style></head>'
            f'<body><script type="application/json" id="twin-data">{inline}</script>{twin}{page}</body></html>')
    target = site / f'tatarstan-twin-v{version}.html'
    target.write_text(html, encoding='utf-8')
    return target


if __name__ == '__main__':
    print(build_offline())
