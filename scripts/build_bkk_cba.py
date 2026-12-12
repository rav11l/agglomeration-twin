"""Build the standalone lifecycle appraisal block for Tilda."""

import argparse
import json
from pathlib import Path

from build_bkk_scenarios import construction_costs
from build_connectivity_forecast import DATA, ROOT, read_json


def appraisal_inputs():
    project = read_json(DATA / "bkk_scenarios.json")
    assumptions = read_json(DATA / "bkk_cba.json")
    costs = construction_costs(project)
    schedule = project["schedule"]
    assumptions["stages"]["ferry"].update(capital=costs["ferry"][1], opening=schedule["ferry"])
    assumptions["stages"]["first"].update(capital=costs["one_bridge"][1], opening=schedule["first_bridge"])
    assumptions["stages"]["second"].update(
        capital=round(costs["two_bridges"][1] - costs["one_bridge"][1], 8),
        opening=schedule["second_bridge"])
    for name, stage in assumptions["stages"].items():
        if abs(sum(stage["construction"]) - 1) > 1e-9:
            raise ValueError(f"Invalid construction allocation for {name}")
        if stage["opening"] - len(stage["construction"]) < assumptions["valuationYear"]:
            raise ValueError(f"Construction precedes the valuation year for {name}")
    for name in ("ferry", "first", "second"):
        if assumptions["stages"][name]["capital"] <= 0:
            raise ValueError(f"Capital costs are missing for {name}")
    return assumptions


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--html", type=Path, required=True)
    args = parser.parse_args()
    assumptions = appraisal_inputs()
    template = (ROOT / "site/bkk-cba.template.html").read_text(encoding="utf-8")
    engine = (ROOT / "site/bkk-cba.js").read_text(encoding="utf-8")
    prepared = json.dumps(assumptions, ensure_ascii=False, separators=(",", ":"), allow_nan=False)
    mobile_styles = (ROOT / "site/bkk-mobile.css").read_text(encoding="utf-8")
    for marker, content in (("__BKK_CBA_ENGINE__", engine), ("__BKK_CBA_INPUTS__", prepared),
                            ("__BKK_MOBILE_STYLES__", mobile_styles)):
        if template.count(marker) != 1:
            raise ValueError(f"Missing or repeated {marker}")
        template = template.replace(marker, content)
    args.html.write_text(template, encoding="utf-8")


if __name__ == "__main__":
    main()
