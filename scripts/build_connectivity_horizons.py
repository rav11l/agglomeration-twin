"""Write the horizon scenarios and the bilingual website component."""

import argparse
import json
import math
from collections import defaultdict
from pathlib import Path

import build_connectivity_forecast as baseline


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
SITE = ROOT / "site"
MEASURES = ("total", "manufacturing", "tourism_gva")


def series(cases, inputs, growth):
    phases = inputs["phases"]
    fixed_growth = inputs["real_grp_growth_2025_2029"]
    weights = dict.fromkeys(MEASURES, 0.0)
    scale = 1.0
    rows = []
    for year in range(inputs["base_year"] + 1, phases[-1]["end"] + 1):
        scale *= 1 + fixed_growth.get(str(year), growth)
        if year < phases[0]["start"]:
            continue
        adoption = [
            max(0, min(1, (year - phase["start"] + 1) / (phase["end"] - phase["start"] + 1)))
            for phase in phases
        ]
        row = {"year": year, "real_scale": scale, "adoption": adoption}
        for field in MEASURES:
            values = [case[field] for case in cases]
            increments = [values[0], *(b - a for a, b in zip(values, values[1:]))]
            row[field] = math.fsum(w * d for w, d in zip(adoption, increments)) * scale
            weights[field] += row[field]
            row[f"cumulative_{field}"] = weights[field]
        rows.append(row)
    return rows


def tag_check(parameters, cases, decay):
    zones = baseline.read_csv(DATA / "districts_input.csv")
    matrix = {row["from_oktmo"]: row for row in baseline.read_csv(DATA / "osrm_minutes.csv")}
    regions = baseline.read_json(DATA / "agglomerations.json")
    areas = [(regions["cores"][name], set(rings["ring1"]), set(rings["ring2"]))
             for name, rings in regions["aggs"].items()]
    nearby_jobs = defaultdict(list)
    total_jobs = sum(int(zone["employees_2024"]) for zone in zones)
    weights = {zone["id"]: int(zone["employees_2024"]) / total_jobs for zone in zones}
    for origin in zones:
        for destination in zones:
            a, b = origin["id"], destination["id"]
            x, y = origin["oktmo"], destination["oktmo"]
            if a == b:
                minutes, kind = parameters["local_minutes"], None
            else:
                minutes = (int(matrix[x][y]) + int(matrix[y][x])) / 2
                kind = baseline.classify_pair(a, b, minutes, areas, parameters)
            nearby_jobs[a].append((int(destination["employees_2024"]), minutes, kind))

    def access(legs, cuts, alpha):
        return math.fsum(jobs * (t * (1 - cuts[k] if k is not None else 1)) ** -alpha
                         for jobs, t, k in legs)

    sectors = parameters["sectors"]
    share = math.fsum(s["share"] for s in sectors)
    variant = []
    for case in cases:
        effects = {}
        for s in sectors:
            beta = s["elasticity"]
            if beta is None:
                continue
            alpha = decay[s["code"]]
            gains = []
            for zone, legs in nearby_jobs.items():
                base = access(legs, (0, 0, 0), alpha)
                change = access(legs, case["time"], alpha) / base
                gains.append(weights[zone] * (change ** beta - 1))
            effects[s["code"]] = parameters["grp"] * s["share"] / share * math.fsum(gains)
        variant.append({
            "id": case["id"],
            "total": math.fsum(effects.values()) + case["tourism_gva"],
            "manufacturing": effects["C"],
            "tourism_gva": case["tourism_gva"],
        })
    return variant


def build():
    inputs = baseline.read_json(DATA / "connectivity_horizon_inputs.json")
    parameters = baseline.read_json(DATA / "connectivity_scenarios.json")
    original = baseline.build()
    cases = [
        {"id": case["id"], "total": case["total"], "manufacturing": case["sectors"][2],
         "tourism_gva": case["tourism_gva"], "changed_pairs": case["changed_pairs"]}
        for case in original["cases"]
    ]
    assert [case["id"] for case in cases] == [phase["case"] for phase in inputs["phases"]]
    growth = inputs["long_run"]
    paths = {k: series(cases, inputs, v) for k, v in growth.items()}
    tag_cases = tag_check(parameters, original["cases"], inputs["tag_distance_decay"])
    prices = [model["prices"][1] for model in original["models"]]
    assert len(prices) == 31
    price_range = (min(prices), max(prices))
    annual_2027 = paths["central"][0]["total"]
    bounds = [r["total"] for r in paths["central"] if r["year"] in (2030, 2050)]
    assert all(math.isclose(v, e, abs_tol=1e-9) for v, e in
               zip(bounds, (9.56285533291501, 25.25668011895715)))
    assert [round(case["total"], 2) for case in tag_cases] == [2.51, 9.23, 17.09]
    assert all(r["cumulative_total"] >= r["total"] for r in paths["central"])
    return {
        "version": inputs["version"], "units": "RUB bn at 2024 prices",
        "inputs": inputs, "base_scenarios": cases, "paths": paths,
        "tag_style_check": {"base_scenarios": tag_cases,
                            "central_path": series(tag_cases, inputs, growth["central"])},
        "cpi_2027": {
            "count": len(prices), "price_factor": price_range,
            "corridors_at_full_effect": [x * cases[1]["total"] for x in price_range],
            "phased_2027": [x * annual_2027 for x in price_range],
        },
    }


def summary(data):
    result = {}
    for name, rows in data["paths"].items():
        result[name] = {str(row["year"]): row for row in rows if row["year"] in (2030, 2050)}
    return {"paths": result, "tag": data["tag_style_check"]["base_scenarios"],
            "cpi": data["cpi_2027"], "sources": data["inputs"]["sources"]}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", type=Path, required=True)
    parser.add_argument("--javascript", type=Path, required=True)
    args = parser.parse_args()
    data = build()
    args.json.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    template = (SITE / "connectivity-horizons.template.js").read_text(encoding="utf-8")
    assert template.count("__HORIZON_DATA__") == 1
    raw = json.dumps(summary(data), ensure_ascii=False, separators=(",", ":"), allow_nan=False)
    args.javascript.write_text(template.replace("__HORIZON_DATA__", raw), encoding="utf-8")
    for row in summary(data)["paths"]["central"].values():
        print(f'{row["year"]}: {row["total"]:.2f} annual, {row["cumulative_total"]:.2f} cumulative')


if __name__ == "__main__":
    main()
