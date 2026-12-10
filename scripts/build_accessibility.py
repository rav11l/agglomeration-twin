
"""Build the transport and flow section, optionally inserting it in a twin release page."""
import argparse
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MODULE = ROOT / "site" / "accessibility"
CORRIDOR = ROOT / "data" / "accessibility_corridor_2026-12-10.json"
START = "<!-- twin-accessibility:start -->"
END = "<!-- twin-accessibility:end -->"
OD_SOURCE = "https://github.com/rav11l/agglomeration-twin/blob/main/data/od_ipp_2022.csv"
ZONE_NAMES = {
    "высокогорский": ("Высокогорский район", "Vysokogorsky District"),
    "пестречинский": ("Пестречинский район", "Pestrechinsky District"),
    "зеленодольский": ("Зеленодольский район", "Zelenodolsky District"),
    "лаишевский": ("Лаишевский район", "Laishevsky District"),
    "верхнеуслонский": ("Верхнеуслонский район", "Verkhneuslonsky District"),
    "казань": ("Казань", "Kazan"),
}


def read(path):
    return path.read_text(encoding="utf-8-sig")


def timed_baseline(path):
    with path.open(encoding="utf-8-sig", newline="") as input_file:
        pairs = csv.reader(input_file)
        _, *columns = next(pairs)
        rows = {}
        for origin, *values in pairs:
            if origin in rows or len(values) != len(columns):
                raise ValueError("Invalid OD row")
            rows[origin] = values
    if len(columns) != len(ZONE_NAMES) or set(rows) != set(columns) or set(columns) != set(ZONE_NAMES):
        raise ValueError("Expected all six municipalities in the IPP 2022 matrix")
    with (ROOT / "data/districts_input.csv").open(encoding="utf-8-sig", newline="") as input_file:
        municipal = {row["id"]: row for row in csv.DictReader(input_file)}
    zones = [
        dict(id=key, name=name, en=english, residents=int(municipal[key]["population_2024"]), jobs=None,
             employees=int(municipal[key]["employees_2024"]), stop=None, walk_minutes=None)
        for key, (name, english) in ZONE_NAMES.items()
    ]
    flows = [
        dict(from_=origin, to=target, trips=int(value))
        for origin, values in rows.items()
        for target, value in zip(columns, values)
    ]
    for row in flows:
        row["from"] = row.pop("from_")
    return dict(schema="twin-zones-v1", period="2022", geography="ИПП РТ / IPP RT",
                unit="человек в день / people per day", definition="Матрица ИПП РТ / IPP RT OD matrix",
                source=OD_SOURCE, zones=zones, flows=flows)


def time_minute(value):
    hour, minute = map(int, value.split(":"))
    if not 0 <= hour < 48 or not 0 <= minute < 60:
        raise ValueError(f"Invalid time {value}")
    return hour * 60 + minute


def transport_data():
    transport = json.loads(read(CORRIDOR))
    trips = []
    for entry in transport.pop("rail"):
        for route, dep, arr in entry["runs"]:
            trips.append({"from": entry["from"], "to": entry["to"], "mode": "rail",
                          "route": route, "dep": dep, "arr": arr, "source": entry["source"],
                          "estimated": False})
    for entry in transport["boards"]:
        if entry["minutes"] is None:
            continue
        for dep in entry["departures"]:
            hour, minute = divmod(time_minute(dep) + entry["minutes"], 60)
            trips.append({"from": entry["from"], "to": entry["to"], "mode": "bus",
                          "route": entry["route"], "dep": dep, "arr": f"{hour:02d}:{minute:02d}",
                          "source": entry["source"], "estimated": True})
    transport["trips"] = trips
    return transport


def module_html(transport_file=None):
    transport = json.loads(read(transport_file)) if transport_file else transport_data()
    sample = {
        "schema": "twin-zones-v1", "period": "YYYY-MM", "geography": "Перечень зон",
        "unit": "Поездки за период", "definition": "Описание охвата и назначения поездок",
        "source": "https://example.org/",
        "zones": [{"id": "zone-a", "name": "Зона A", "residents": None, "jobs": None,
                   "stop": transport["stops"][0]["id"], "walk_minutes": 5}],
        "flows": [{"from": "zone-a", "to": "zone-a", "trips": None}],
    }
    data = json.dumps(dict(transport=transport, baseline=timed_baseline(ROOT / "data/od_ipp_2022.csv"),
                           sample=sample), ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c")
    html = read(MODULE / "section.html").replace(
        "</section>", '<script id="ta-data" type="application/json">' + data + "</script></section>", 1
    )
    return html + "\n<script>\n" + read(MODULE / "model.js") + "\n" + read(MODULE / "view.js") + "\n</script>\n"


def insert(page, module):
    anchor = '<section id="tw-s-lvl" class="panel">'
    nav = '<a href="#tw-s-lvl" data-t="tw-s-lvl">'
    block = START + "\n" + module + END + "\n"
    if START in page or END in page:
        if page.count(START) != 1 or page.count(END) != 1 or page.index(START) > page.index(END):
            raise ValueError("Invalid accessibility section boundaries")
        return page[:page.index(START)] + block.rstrip("\n") + page[page.index(END) + len(END):]
    if 'id="tw-access"' in page or page.count(anchor) != 1 or page.count(nav) != 1:
        raise ValueError("Expected a single layer section and navigation entry in the twin page")
    return page.replace(anchor, block + anchor, 1).replace(
        nav, '<a href="#tw-access" data-t="tw-access"><span data-ru>Транспорт и потоки</span>'
             '<span data-en>Transport and flows</span></a>' + nav, 1
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("output", type=Path)
    parser.add_argument("--page", type=Path, help="Twin HTML or Tilda page source")
    parser.add_argument("--transport", type=Path, help="Compiled transport dataset")
    args = parser.parse_args()
    module = module_html(args.transport)
    html = insert(read(args.page), module) if args.page else (
        '<!doctype html><html lang="ru"><meta charset="utf-8">'
        '<meta name="viewport" content="width=device-width,initial-scale=1">'
        '<title>Транспорт и потоки | Digital Economy Lab</title>'
        '<style>body{font:16px/1.5 system-ui,sans-serif;background:#fbfaf7;margin:clamp(12px,4vw,48px) auto;'
        'padding:0 clamp(12px,2vw,30px);max-width:1040px}h2{font-size:clamp(1.8rem,5vw,2.6rem)}</style>'
        '<main>' + module + '</main></html>'
    )
    args.output.write_text(html, encoding="utf-8")


if __name__ == "__main__":
    main()
