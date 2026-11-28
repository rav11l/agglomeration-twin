"""Update the data pin in the maintained Tilda map and its page snapshot."""
import argparse
import hashlib
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def build(data_ref):
    if not re.fullmatch(r'[0-9a-f]{40}', data_ref):
        raise ValueError('Use an immutable 40-character Git commit SHA.')
    module_path = ROOT / 'site/republic_embed.html'
    page_path = ROOT / 'site/agglomeration-twin_page.html'
    module = module_path.read_text(encoding='utf-8').strip()
    page = page_path.read_text(encoding='utf-8')
    if page.count(module) != 1:
        raise ValueError('The page and module must be from the same release.')
    data = (ROOT / 'outputs/republic/enrichment.json.gz').read_bytes()
    digest = hashlib.sha256(data).hexdigest()
    url = f'https://raw.githubusercontent.com/rav11l/agglomeration-twin/{data_ref}/outputs/republic/enrichment.json.gz'
    updated, sizes = re.subn(r'const total=\d+;', f'const total={len(data)};', module)
    updated, pins = re.subn(r'const DATA_URL="[^"]+",DATA_SHA256="[0-9a-f]{64}"',
                            f'const DATA_URL="{url}",DATA_SHA256="{digest}"', updated)
    if sizes != 1 or pins != 1:
        raise ValueError('Release byte count or data reference missing.')
    module_path.write_text(updated + '\n', encoding='utf-8')
    page_path.write_text(page.replace(module, updated), encoding='utf-8')
    print(json.dumps({'data_ref': data_ref, 'bytes': len(data), 'sha256': digest}))


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--data-ref', required=True)
    build(parser.parse_args().data_ref)
