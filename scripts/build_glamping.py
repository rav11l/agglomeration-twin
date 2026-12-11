import argparse
import json
import re
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
COORDINATES = re.compile(r'(-?[\d.]+),(-?[\d.]+)')


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('embed', type=Path)
    parser.add_argument('--preview', type=Path)
    parser.add_argument('--javascript', type=Path)
    args = parser.parse_args()
    places = json.loads((ROOT / 'data/glamping_tatarstan.json').read_text(encoding='utf-8'))
    boundaries = json.loads((ROOT / 'data/republic/boundaries.json').read_text(encoding='utf-8'))
    contours = [COORDINATES.sub(lambda match: ','.join(str(round(float(v))) for v in match.groups()), row['path'])
                for row in boundaries]
    points = [(float(x), float(y)) for contour in contours for x, y in COORDINATES.findall(contour)]
    bounds = [min(x for x, _ in points), min(y for _, y in points), max(x for x, _ in points), max(y for _, y in points)]
    assert len({row['id'] for row in places}) == len(places)
    assert len(boundaries) == 45
    assert {row['area'] for row in places} == {'west', 'kama', 'south'}
    assert all(54 <= row['lat'] <= 57 and 47 <= row['lon'] <= 55 for row in places)
    payload = json.dumps({'places': places, 'contours': contours, 'bounds': bounds}, ensure_ascii=False, separators=(',', ':'))
    template = (ROOT / 'site/glamping.template.html').read_text(encoding='utf-8')
    embed = template.replace('__TG_DATA__', payload.replace('<', '\\u003c'))
    args.embed.write_text(embed, encoding='utf-8')
    if args.javascript:
        markup, code = embed.rsplit('  <script>\n', 1)
        markup += '</section>'
        setup = """    const markup = document.createElement('template');
    markup.innerHTML = __MAP_MARKUP__;
    const section = markup.content.firstElementChild;
    const fallback = document.getElementById('cf-glamping-fallback');
    if (document.getElementById('twin-glamping')) return;
    if (fallback) fallback.replaceWith(section);
    else document.body.append(section);"""
        source = code.split('  </script>', 1)[0].replace(
            "    const script = document.currentScript;\n    const section = script.closest('#twin-glamping');",
            setup.replace('__MAP_MARKUP__', json.dumps(markup, ensure_ascii=False)), 1)
        args.javascript.write_text(source, encoding='utf-8')
    if args.preview:
        prelude = '<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Глэмпинги Татарстана</title><body style="margin:0;background:#fbfaf7">'
        args.preview.write_text(prelude + embed + '</body></html>', encoding='utf-8')


if __name__ == '__main__':
    main()
