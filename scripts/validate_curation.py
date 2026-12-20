"""Read-only structural checks for the twin's checked-in data; not empirical validation.
Run: python scripts/validate_curation.py --root . --report curation/validation-results.json
Python 3.10+, standard library. Does not fetch live sources or change inputs.
"""
import argparse
import csv
import json
import math
from collections import Counter
from pathlib import Path


def verify(root):
    def table(path, delimiter=","):
        with (root / path).open(encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f, delimiter=delimiter)
            rows = list(reader)
        assert all(None not in row and None not in row.values() for row in rows), path
        return rows

    def obj(path):
        return json.loads((root / path).read_text(encoding="utf-8-sig"))

    def unique(rows, field):
        return {row[field] for row in rows}

    def total(rows, field):
        return sum(int(row[field]) for row in rows)

    def dec(value):
        return float(value.replace(",", "."))

    checks = []
    def check(name, condition, evidence):
        checks.append({"id": name, "status": "pass" if condition else "fail", "evidence": evidence})

    d = table("data/districts_input.csv")
    codes = unique(d, "oktmo")
    slugs = unique(d, "id")
    pop, jobs = total(d, "population_2024"), total(d, "employees_2024")
    check("municipality_scope", len(d) == len(codes) == len(slugs) == 45 and pop == 4003016 and jobs == 958116,
          {"rows": len(d), "unique_oktmo": len(codes), "population_2024": pop, "employees_2024": jobs})
    osrm = table("data/osrm_minutes.csv")
    check("road_matrix", len(osrm) == 45 and unique(osrm, "from_oktmo") == codes and
          all(set(row) == codes | {"from_oktmo"} and all(math.isfinite(float(row[c])) and float(row[c]) >= 0 for c in codes)
              and float(row[row["from_oktmo"]]) == 0 for row in osrm),
          {"origins": len(osrm), "destinations": len(codes), "cells": len(osrm) * len(codes)})
    h = table("data/eisgs_rt_under_construction_2026-10-27.csv")
    e = table("outputs/republic/municipalities_enriched.csv")
    check("housing_reconciliation", len(h) == len(unique(h, "objId")) == total(e, "housing_buildings_in_snapshot") == 314
          and total(h, "flats") == total(e, "housing_flats_in_snapshot") == 67291,
          {"unique_housing_objects": len(unique(h, "objId")), "flats": total(h, "flats"),
           "mapped_objects": total(e, "housing_buildings_in_snapshot"), "mapped_flats": total(e, "housing_flats_in_snapshot")})
    v = obj("outputs/republic/validation.json")
    a = v["vacancy_audit"]
    check("vacancy_aggregate_reconciliation", unique(e, "oktmo") == codes and len(e) == 45 and
          total(e, "vacancy_postings_mapped") == a["assigned"] == 10302 and
          a["unmatched"] + a["multi_municipality"] == v["vacancy_unassigned"] == 99 and
          sum(a.values()) == v["vacancy_unique_collected"] == v["vacancy_portal_total"] == 10401,
          {"mapped_total": total(e, "vacancy_postings_mapped"), "portal_audit": a, "portal_unique": v["vacancy_unique_collected"],
           "scope": "aggregate reconciliation only; not a new raw posting audit"})
    sample = table("data/hedonic_sample.csv")
    check("hedonic_input", len(sample) == len(unique(sample, "oid")) == 129 and
          len(unique(sample, "zk")) == 86 and all(float(r["p"]) > 0 and math.isclose(float(r["lp"]), math.log(float(r["p"])), abs_tol=1e-9)
          for r in sample), {"houses": len(sample), "clusters": len(unique(sample, "zk"))})
    cad = table("data/nspd_line2_cadastre_aggregates.csv")
    cad_totals = {k: sum(int(r["count"]) for r in cad if r["object"] == k) for k in unique(cad, "object")}
    check("cadastre_aggregates", cad_totals == {"land": 951, "building": 382} and
          all(int(r["count"]) >= 0 and float(r["area_m2"]) >= 0 and float(r["cadastral_value_rub"]) >= 0 for r in cad),
          {"rows": len(cad), "objects_by_type": cad_totals, "scope": "grid sample; not exhaustive"})
    metro = table("data/metro_stations.csv")
    rails = table("data/rail_to_kazan_by_0930.csv")
    check("metro_rail_schema", len(metro) == 15 and len(rails) == 9 and
          all(-90 <= float(r["lat"]) <= 90 and -180 <= float(r["lon"]) <= 180 for r in metro)
          and all(int(r["trains_arriving_by_0930"]) >= 0 for r in rails),
          {"metro_rows": len(metro), "rail_rows": len(rails), "rail_snapshot": "2026-10-29"})
    c = table("data/culture_facilities_2026-11-28.csv")
    ca = table("outputs/republic/culture_access_60min.csv")
    check("culture_pilot", len(c) == len(unique(c, "id")) == 20 and len(ca) == 45 and unique(ca, "oktmo") == codes and
          all(r["municipality_slug"] in slugs and r["source_url"].startswith("https://") and -90 <= float(r["latitude"]) <= 90
          and -180 <= float(r["longitude"]) <= 180 for r in c),
          {"points": len(c), "municipal_access_rows": len(ca), "types": dict(Counter(r["kind"] for r in c))})
    s = obj("data/settlement_routes_2026-12-02.json")
    n = len(s["nodes"])
    check("settlement_matrix", n == 36 and len(s["minutes"]) == n and
          all(len(r) == n and all(isinstance(x, (int,float)) and math.isfinite(x) and x >= 0 for x in r) for r in s["minutes"]),
          {"nodes": n, "cells": sum(map(len, s["minutes"])), "snapshot": s["date"]})
    w = table("data/municipal_wages_bdmo_2024.csv")
    wc = table("data/municipal_wages_cesi_2025_2026.csv")
    check("wage_inputs", len(w) == len(wc) == 45 and unique(wc, "id") == slugs and
          all(float(r["wage"]) > 0 for r in w) and len(unique(w, "mo")) == 45,
          {"rosstat_2024_rows": len(w), "cesi_rows": len(wc)})
    m = table("site/municipal-macro/Tatarstan-Municipal-Series-2030.csv", ";")
    keys = {(r["oktmo"], r["scenario"], int(r["year"])) for r in m}
    expected = {(c, s, y) for c in codes for s in ("weak", "base", "strong") for y in range(2023, 2031)}
    def statuses(r):
        y = int(r["year"])
        if y >= 2027:
            return r["spending_status"] == r["wage_status"] == "scenario"
        if y == 2023:
            return r["wage_status"] == "missing" and not r["wage_rub_month"] and not r["wage_rub_2024_month"]
        return r["spending_status"] != "scenario" and r["wage_status"] != "scenario"
    check("municipal_macro_panel", len(m) == len(keys) == len(expected) == 1080 and keys == expected and
          all(statuses(r) for r in m) and all(dec(r[k]) > 0 for r in m for k in
          ("spending_rub_month", "spending_rub_2024_month", "wage_rub_month", "wage_rub_2024_month") if r[k]),
          {"rows": len(m), "unique_keys": len(keys), "spending_status": dict(Counter(r["spending_status"] for r in m)),
           "wage_status": dict(Counter(r["wage_status"] for r in m))})
    f = obj("outputs/connectivity-horizons.json")
    path = f["paths"]["central"]
    running = 0.0
    exact = True
    for row in path:
        running += row["total"]
        exact = exact and math.isclose(row["cumulative_total"], running, rel_tol=1e-10)
    horizons = {str(r["year"]): {"annual_bn_rub_2024": round(r["total"], 2),
        "cumulative_bn_rub_2024": round(r["cumulative_total"], 2)} for r in path if r["year"] in (2030, 2050)}
    check("scenario_horizon_accounting", exact and [r["year"] for r in path] == list(range(2027, 2051)) and
          horizons == {"2030": {"annual_bn_rub_2024": 9.56, "cumulative_bn_rub_2024": 22.99},
                       "2050": {"annual_bn_rub_2024": 25.26, "cumulative_bn_rub_2024": 362.76}},
          {"central_scenario": horizons, "cumulative_sum_reconciled": exact, "scope": "scenario, not causal/observed impact"})
    return {"checks": checks, "passed": sum(c["status"] == "pass" for c in checks), "total": len(checks)}


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path(__file__).resolve().parents[1])
    parser.add_argument("--report", type=Path)
    args = parser.parse_args()
    report = verify(args.root)
    result = json.dumps(report, ensure_ascii=False, indent=2) + "\n"
    if args.report:
        args.report.parent.mkdir(parents=True, exist_ok=True)
        args.report.write_text(result, encoding="utf-8")
    print(result)
    raise SystemExit(0 if report["passed"] == report["total"] else 1)
