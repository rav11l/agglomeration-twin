"""Reproduce the Kazan Ring screening scenarios and their Tilda section."""

import argparse
import json
from html import escape
from math import exp, log, prod
from pathlib import Path

from build_connectivity_forecast import DATA, ROOT, read_csv, read_json


CASES = ("ferry", "one_bridge", "two_bridges")
VARIANTS = ("slow", "central", "fast")
KAZAN, USLON, ZELENODOLSK = "92701000", "92620000", "92628000"
HORIZONS = (2030, 2050)


def load_network():
    jobs = {row["oktmo"]: int(row["employees_2024"])
            for row in read_csv(DATA / "districts_input.csv")}
    raw = {row["from_oktmo"]: row for row in read_csv(DATA / "osrm_minutes.csv")}
    if len(jobs) != 45 or jobs.keys() != raw.keys() or sum(jobs.values()) != 958116:
        raise ValueError("The twin inputs must cover the same 45 municipalities and 958,116 jobs.")
    minutes = {(a, b): (int(raw[a][b]) + int(raw[b][a])) / 2
               for a in jobs for b in jobs}
    if any(t <= 0 for (a, b), t in minutes.items() if a != b):
        raise ValueError("An intermunicipal link is missing.")
    return jobs, minutes


def job_access(jobs, minutes, parameters, *, bridges=(), ferry_share=0, ferry_saving=0):
    access = {}
    for start in jobs:
        reach = 0.0
        for end, employment in jobs.items():
            travel_time = minutes[start, end]
            for a, b, link in bridges:
                travel_time = min(travel_time, minutes[start, a] + link + minutes[b, end],
                                  minutes[start, b] + link + minutes[a, end])
            time = parameters["local_minutes"] if start == end else travel_time
            weight = exp(-time / parameters["decay_minutes"])
            if {start, end} == {KAZAN, USLON} and ferry_share:
                weight = (1 - ferry_share) * weight + ferry_share * exp(
                    -(time - ferry_saving) / parameters["decay_minutes"])
            reach += employment * weight
        access[start] = reach
    return access


def effect(access, original, jobs, parameters, tourism_factors):
    jobs_total = sum(jobs.values())
    change = sum(jobs[zone] / jobs_total * log(access[zone] / original[zone])
                 for zone in jobs)
    shares = sum(sector["share"] for sector in parameters["sectors"])
    sectors = {s["code"]: parameters["grp"] * s["share"] / shares * s["elasticity"] * change
               for s in parameters["sectors"] if s["elasticity"] is not None}
    tourism = (parameters["tourism_spending"] * prod(tourism_factors)
               * parameters["tourism_value_added_share"])
    productivity = sum(sectors.values())
    return {"total": productivity + tourism, "productivity": productivity,
            "tourism": tourism, "sectors": sectors}


def yearly(effects, schedule, macro, delay=0):
    start_years = (schedule["ferry"], schedule["first_bridge"] + delay,
                   schedule["second_bridge"] + delay)
    deltas = [effect - previous for effect, previous in zip(effects, [0, *effects])]
    scale = 1.0
    cumulative = 0.0
    rows = {}
    for year in range(macro["base_year"] + 1, HORIZONS[-1] + 1):
        growth = macro["real_grp_growth_2025_2029"].get(str(year), macro["long_run"]["central"])
        scale *= 1 + growth
        uptake = [min(1, max(0, (year - start + 1) / schedule["ramp_years"]))
                  for start in start_years]
        annual = sum(delta * share for delta, share in zip(deltas, uptake)) * scale
        cumulative += annual
        if year >= schedule["ferry"]:
            rows[str(year)] = {"annual": annual, "cumulative": cumulative, "scale": scale}
    return rows


def construction_costs(inputs):
    capital = inputs["capital"]
    reported = inputs["reported"]
    length = reported["tikhoretskaya_km"][0]
    return {
        "ferry": capital["ferry_billion"],
        "one_bridge": [
            length * bridge + approach * road
            for bridge, road, approach in zip(capital["bridge_billion_per_km"],
                                             capital["road_billion_per_km"],
                                             capital["one_bridge_approach_km"])],
        "two_bridges": [
            (length + reported["yudino_km"]) * bridge + approach * road
            for bridge, road, approach in zip(capital["bridge_billion_per_km"],
                                             capital["road_billion_per_km"],
                                             capital["two_bridge_approach_km"])]
    }


def build():
    inputs = read_json(DATA / "bkk_scenarios.json")
    parameters = read_json(DATA / "connectivity_scenarios.json")
    macro = read_json(DATA / "connectivity_horizon_inputs.json")
    jobs, minutes = load_network()
    original = job_access(jobs, minutes, parameters)
    schedule = inputs["schedule"]
    capital = construction_costs(inputs)
    results = {}
    for name in VARIANTS:
        settings = inputs["network_variants"][name]
        args = jobs, minutes, parameters
        crossing = (KAZAN, USLON, settings["one_bridge_minutes"])
        western = (ZELENODOLSK, USLON, settings["second_bridge_minutes"])
        network = [
            job_access(*args, ferry_share=settings["ferry_share"],
                       ferry_saving=settings["ferry_minutes_saved"]),
            job_access(*args, bridges=(crossing,)),
            job_access(*args, bridges=(crossing, western))
        ]
        complete = [effect(access, original, jobs, parameters, tourism)
                    for access, tourism in zip(network, settings["tourism"])]
        totals = [row["total"] for row in complete]
        results[name] = {
            case: {"full_2024_base": full, "years": yearly(totals[:i + 1], schedule, macro)}
            for i, (case, full) in enumerate(zip(CASES, complete))
        }

    central = results["central"]
    central_totals = [central[case]["full_2024_base"]["total"] for case in CASES]
    central_2050_scale = central["two_bridges"]["years"]["2050"]["scale"]
    full = central["two_bridges"]["full_2024_base"]
    finance = inputs["finance"]
    hourly = inputs["reported"]["hourly_vehicles"]
    saved_minutes = minutes[KAZAN, USLON] - inputs["network_variants"]["central"]["one_bridge_minutes"]
    paid_crossings = finance["daily_crossings"] * 365
    time_saved = paid_crossings * saved_minutes / 60
    rate = finance["real_discount_rate"]
    annuity = rate / (1 - (1 + rate) ** -finance["years_of_operation"])
    required_revenue = capital["one_bridge"][1] * (annuity + finance["annual_maintenance_share"])
    toll_minutes = 60 * finance["toll_rub"] / finance["vehicle_hour_rub"]
    paid_access = job_access(
        jobs, minutes, parameters,
        bridges=((KAZAN, USLON, minutes[KAZAN, USLON] - saved_minutes + toll_minutes),))
    paid_productivity = effect(paid_access, original, jobs, parameters, (0,))["productivity"]
    return {
        "as_of": inputs["as_of"], "price_year": macro["base_year"], "schedule": schedule,
        "reported": inputs["reported"], "sources": inputs["sources"], "costs": capital,
        "results": results,
        "baseline_minutes": {"kazan_uslon": minutes[KAZAN, USLON],
                             "zelenodolsk_uslon": minutes[ZELENODOLSK, USLON]},
        "two_bridges_2050": {"manufacturing": full["sectors"]["C"] * central_2050_scale,
                             "transport": full["sectors"]["H"] * central_2050_scale,
                             "tourism": full["tourism"] * central_2050_scale},
        "delayed_cumulative_2050": yearly(central_totals, schedule, macro,
                                          schedule["delay_years"])["2050"]["cumulative"],
        "finance": {
            **finance,
            "conditional_daily_range": [n * h for n, h in zip(hourly, finance["equivalent_hours_per_day"])],
            "saved_minutes": saved_minutes, "time_saved_hours": time_saved,
            "time_value_billion": time_saved * finance["vehicle_hour_rub"] / 1e9,
            "gross_toll_billion": paid_crossings * finance["toll_rub"] / 1e9,
            "annual_cost_billion": required_revenue,
            "implied_toll_at_fixed_volume": required_revenue * 1e9 / paid_crossings,
            "effective_toll_minutes": toll_minutes,
            "one_bridge_accessibility_gva_2050_free": central["one_bridge"]["full_2024_base"]["productivity"]
            * central_2050_scale,
            "one_bridge_accessibility_gva_2050_at_toll": paid_productivity * central_2050_scale
        }
    }


def render(data):
    cases = {
        "ru": ("Переправа и автобусы к причалам", "Мост с Тихорецкой и подходы",
               "Два моста и правобережная связка"),
        "en": ("Ferry and feeder buses", "Tikhoretskaya bridge and approaches",
               "Two bridges and the right-bank link")
    }
    columns = {
        "ru": ("Сценарий", "Капитальные затраты", "За 2030 год", "Накоплено к 2030",
               "За 2050 год", "Накоплено к 2050"),
        "en": ("Option", "Capital cost", "2030 annual gain", "By 2030",
               "2050 annual gain", "By 2050")
    }
    groups = data["results"]
    cumulative = {case: groups["central"][case]["years"]["2050"]["cumulative"] for case in CASES}
    costs = {case: data["costs"][case][1] for case in CASES}
    conclusion = {
        "FERRY_GAIN": (cumulative["ferry"], 1),
        "FERRY_COST": (costs["ferry"], 1),
        "ONE_GAIN": (cumulative["one_bridge"], 1),
        "ONE_COST": (costs["one_bridge"], 1),
        "TWO_GAIN": (cumulative["two_bridges"], 1),
        "TWO_COST": (costs["two_bridges"], 1),
        "EXTRA_GAIN": (cumulative["two_bridges"] - cumulative["one_bridge"], 2),
        "EXTRA_COST": (costs["two_bridges"] - costs["one_bridge"], 0)
    }
    markup = (ROOT / "site/bkk-scenarios.template.html").read_text(encoding="utf-8")
    mobile_styles = (ROOT / "site/bkk-mobile.css").read_text(encoding="utf-8")
    markup = markup.replace("__BKK_MOBILE_STYLES__", mobile_styles)
    for language, names in cases.items():
        headings = columns[language]
        def number(value, places=2):
            result = f"{value:.{places}f}"
            return result.replace(".", ",") if language == "ru" else result

        rows = []
        for case, label in zip(CASES, names):
            digits = 1 if case == "ferry" else 0
            cost = " / ".join(number(n, digits) for n in data["costs"][case])
            central = groups["central"][case]["years"]
            annual_range = "–".join(number(groups[v][case]["years"]["2050"]["annual"])
                                    for v in ("slow", "fast"))
            values = (cost, number(central["2030"]["annual"], 3),
                      number(central["2030"]["cumulative"], 3),
                      f'{number(central["2050"]["annual"])} ({annual_range})',
                      number(central["2050"]["cumulative"], 1))
            rows.append('<tr role="row"><th role="rowheader" scope="row">' + escape(label) + "</th>"
                        + "".join(f'<td role="cell" data-label="{escape(title)}">{escape(value)}</td>'
                                  for title, value in zip(headings[1:], values)) + "</tr>")
        header = "".join(f'<th role="columnheader" scope="col">{escape(title)}</th>' for title in headings)
        markup = markup.replace(f"__HEAD_{language.upper()}__", header)
        marker = f"__TABLE_{language.upper()}__"
        if markup.count(marker) != 1:
            raise ValueError(f"Missing or repeated template marker {marker}")
        markup = markup.replace(marker, "\n".join(rows))
        for key, (value, digits) in conclusion.items():
            marker = f"__{key}_{language.upper()}__"
            if markup.count(marker) != 1:
                raise ValueError(f"Missing or repeated template marker {marker}")
            markup = markup.replace(marker, number(value, digits))
    raw = json.dumps(data["finance"], ensure_ascii=False, separators=(",", ":"), allow_nan=False)
    if markup.count("__FINANCE_DATA__") != 1:
        raise ValueError("Missing or repeated finance data marker")
    return markup.replace("__FINANCE_DATA__", raw)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--json", type=Path, required=True)
    parser.add_argument("--html", type=Path, required=True)
    args = parser.parse_args()
    data = build()
    args.json.write_text(json.dumps(data, ensure_ascii=False, indent=2, allow_nan=False) + "\n",
                         encoding="utf-8")
    args.html.write_text(render(data), encoding="utf-8")


if __name__ == "__main__":
    main()
