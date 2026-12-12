"""Build a map of the Kazan Ring options from the twin's scenario outputs."""

import argparse
import json
from pathlib import Path

from build_bkk_cba import appraisal_inputs
from build_bkk_scenarios import build
from build_connectivity_forecast import DATA, ROOT, read_json


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--html", type=Path, required=True)
    parser.add_argument("--javascript", type=Path)
    args = parser.parse_args()
    scenario = build()
    geography = read_json(DATA / "bkk_map.json")
    data = {
        "map": geography,
        "appraisal": appraisal_inputs(),
        "costs": scenario["costs"],
        "reported": scenario["reported"],
        "years": {name: item["years"] for name, item in scenario["results"]["central"].items()}
    }
    content = (ROOT / "site/bkk-map.template.html").read_text(encoding="utf-8")
    engine = (ROOT / "site/bkk-cba.js").read_text(encoding="utf-8")
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
    for marker, value in (("__BKK_MAP_DATA__", payload), ("__BKK_MAP_ENGINE__", engine)):
        if content.count(marker) != 1:
            raise ValueError(f"Missing or repeated {marker}")
        content = content.replace(marker, value)
    args.html.write_text(content, encoding="utf-8")
    if args.javascript:
        markup, separator, script = content.partition("<script>")
        if not separator or not script.rstrip().endswith("</script>"):
            raise ValueError("Expected a standalone map with one script")
        insert = "document.currentScript.insertAdjacentHTML('beforebegin', " + json.dumps(
            markup, ensure_ascii=False, allow_nan=False) + ");\n"
        args.javascript.write_text(insert + script.rstrip()[:-len("</script>")] + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
