"""Build annual municipal series and the 2030 scenario map from public inputs."""

import argparse
import hashlib
import importlib.util
import json
import sys
from pathlib import Path

import numpy as np
import pandas as pd


ROOT = Path(__file__).resolve().parents[1]
ORIGIN = pd.Period("2026Q3", freq="Q")
YEARS = range(2023, 2031)
CASES = {"weak": -2.0, "base": 0.0, "strong": 2.0}
CBR_INFLATION = {2026: .0625, 2027: .0545, 2028: .04, 2029: .04, 2030: .04}
SPENDING_TREND = {2025: .032, 2026: .066, 2027: .026, 2028: .0275, 2029: .0275, 2030: .02}
WAGE_TREND = .024
LOCAL_WEIGHT, LOCAL_CAP, LOCAL_DECAY = .25, .02, .5
SPENDING_GAP, WAGE_GAP = .65, .40
SPENDING_ZIP_SHA256 = "e9a389e57dad7ec723ac58470fda2b2f870062a330efa979cb3952dd7513416d"
NAMESAKES = {"алексеевский": 265475, "спасский": 28797}


def read_source(path):
    return json.loads((ROOT / path).read_text(encoding="utf-8"))


def annual_prices(actual, seasonal, quarters, annualized):
    """Convert annualized log CPI forecasts to ratios of annual mean price levels."""
    period = pd.period_range(actual.index[0], quarters[-1].asfreq("M", "end"), freq="M")
    ratios = actual.reindex(period)
    for quarter, forecast in zip(quarters, annualized, strict=True):
        months = pd.period_range(quarter.asfreq("M", "start"), periods=3, freq="M")
        ratios.loc[months] = np.exp((forecast + seasonal.loc[quarter.quarter]) / 1200)
    assert ratios.notna().all()
    price = ratios.cumprod()
    annual = price.groupby(price.index.year).mean()
    return annual.pct_change()


def macro_paths(source):
    spec = importlib.util.spec_from_file_location("del_macro_run", source / "run.py")
    runner = importlib.util.module_from_spec(spec)
    sys.path.insert(0, str(source))
    try:
        spec.loader.exec_module(runner)
        import models
    finally:
        sys.path.pop(0)

    panel, seasonal, _, _ = runner.load_quarters()
    assert panel.index[-1] == ORIGIN
    quarters = pd.period_range(ORIGIN + 1, "2030Q4", freq="Q")
    published, state, arima, var = runner.estimate_at(panel, seasonal, len(panel) - 1, len(quarters))
    h = len(quarters)
    qpm = models.qpm_path(state[-1], h)
    paths = {
        "ARIMA": models.arima_path(state[:, 1], arima, h),
        "VAR": models.var_path(state, var, h)[:, 1],
        "DSGE": models.dsge_path(state[-1], h)[:, 1],
        "QPM-A": qpm[:, 1],
    }
    frozen = {m["id"]: m["rates"] for m in read_source("data/connectivity_inflation_2026q3.json")["models"]
              if m.get("id") in paths}
    for name, path in paths.items():
        assert np.allclose(published[name][:8] / 100, frozen[name], atol=1e-10, rtol=0), name
        assert np.isfinite(path).all(), name

    prices = pd.read_csv(source / "data/cpi_monthly.csv")
    prices.index = pd.PeriodIndex(prices.month, freq="M")
    actual = prices.index_prev_100.loc[:"2026-09"] / 100
    annual_models = {name: annual_prices(actual, seasonal, quarters, path) for name, path in paths.items()}
    base_qpm_cpi = annual_models["QPM-A"]
    annual = {}
    for case, impulse in CASES.items():
        start = qpm[0].copy()
        start[0] += impulse
        alternative = np.vstack((qpm[0], models.qpm_path(start, h - 1)))
        scenario_cpi = annual_prices(actual, seasonal, quarters, alternative[:, 1])
        for year in YEARS:
            model_cpi = {name: float(values[year]) for name, values in annual_models.items()}
            gap = float(np.mean((alternative - qpm)[quarters.year == year, 0])) if year >= 2026 else 0.0
            delta_cpi = float(scenario_cpi[year] - base_qpm_cpi[year]) if year >= 2027 else 0.0
            cbr = CBR_INFLATION.get(year)
            blend = (np.median(list(model_cpi.values())) + cbr) / 2 if cbr is not None else model_cpi["ARIMA"]
            annual[case, year] = {
                "year": year, "scenario": case, "cpi": float(blend + delta_cpi),
                "cbr_anchor": cbr, "gap_pp": gap, "cpi_scenario_delta": delta_cpi, **model_cpi,
            }
    for case in CASES:
        deflator = 1.0
        for year in range(2024, 2031):
            row = annual[case, year]
            deflator = deflator * (1 + row["cpi"]) if year > 2024 else 1.0
            row["deflator_2024"] = deflator
        annual[case, 2023]["deflator_2024"] = 1 / (1 + annual[case, 2024]["cpi"])
    return annual


def municipal_inputs(spending_path, wages_path):
    districts = pd.read_csv(ROOT / "data/districts_input.csv", dtype={"oktmo": str}).set_index("id")
    sber_names = {mo: f"{mo} муниципальный район" for mo in districts.index}
    sber_names.update({mo: f"городской округ город {mo}" for mo in ("казань", "набережные челны")})
    reverse_names = {name: mo for mo, name in sber_names.items()}
    if hashlib.sha256(spending_path.read_bytes()).hexdigest() != SPENDING_ZIP_SHA256:
        raise ValueError("The fixed namesake rows apply only to the SberIndex archive of 25 November 2025.")
    spending = pd.read_csv(spending_path, sep=";")
    spending = spending.loc[spending.category_15.eq("Все категории")].copy()
    spending["id"] = spending.mo.str.lower().map(reverse_names)
    spending = spending.dropna(subset=["id"]).copy()
    for mo, start in NAMESAKES.items():
        keep = spending.loc[start:start + 23]
        assert len(keep) == 24 and keep.id.eq(mo).all()
        spending = spending.loc[spending.id.ne(mo) | spending.index.isin(keep.index)]
    assert len(spending) == 1058 and not spending.duplicated(["id", "period"]).any()
    assert spending.obs_status.eq("A").all() and spending.unit_measure.eq("руб.").all()
    assert spending.unit_mult.eq(0).all() and spending.value.gt(0).all()
    months = pd.period_range("2023-01", "2024-12", freq="M")
    spending["month"] = pd.PeriodIndex(spending.period, freq="M")
    panel = spending.pivot(index="id", columns="month", values="value").reindex(columns=months)
    counts = panel.count(axis=1)
    assert counts[counts.ne(24)].to_dict() == {"рыбно-слободский": 23, "тукаевский": 3}
    assert panel.loc["тукаевский"].dropna().index.equals(months[:3])
    annual = panel.T.groupby(months.year).mean().T.rename(columns={2023: "spend_2023", 2024: "spend_2024"})
    kama = read_source("data/agglomerations.json")["aggs"]["Камская"]["ring1"]
    peers = [mo for mo in kama if mo != "тукаевский"]
    peer_season = annual.loc[peers, "spend_2023"] / panel.loc[peers, months[:3]].mean(axis=1)
    annual.loc["тукаевский", "spend_2023"] *= peer_season.median()
    annual.loc["тукаевский", "spend_2024"] = 25540  # Frozen baseline of the twin.

    wages = pd.read_csv(wages_path)
    wages = wages.loc[wages.region.eq("РТ") & wages.year.eq(2024)].copy()
    wages["id"] = wages.mo.str.lower().map(reverse_names)
    assert len(wages) == 45 and wages.id.notna().all() and wages.id.is_unique
    cesi = pd.read_csv(ROOT / "data/municipal_wages_cesi_2025_2026.csv").set_index("id")
    assert len(cesi) == 45 and cesi.index.is_unique and cesi.gt(0).all().all()
    merged = districts.join([annual, wages.set_index("id").wage.rename("wage_2024"), cesi])
    assert len(merged) == 45 and merged.iloc[:, -7:].notna().all().all()
    return merged


def local_signal(observed):
    shift = np.log(observed)
    return (LOCAL_WEIGHT * (shift - shift.median())).clip(-LOCAL_CAP, LOCAL_CAP)


def spending_status(mo, year):
    if year <= 2024:
        if mo == "тукаевский":
            return "estimate"
        if year == 2023 and mo == "рыбно-слободский":
            return "partial"
        if mo in NAMESAKES:
            return "matched"
        return "actual"
    return "estimate" if year <= 2026 else "scenario"


def project(inputs, macro, membership):
    output = []
    spend_signal = local_signal(inputs.spend_2024 / inputs.spend_2023)
    spend_signal.loc["тукаевский"] = 0.0
    wage_signal = local_signal(inputs.wage_jan_aug_2026_yoy_pct / 100)
    for case in CASES:
        for mo, source in inputs.iterrows():
            spend = source.spend_2024
            wage = source.wage_2025_rub * source.wage_jan_aug_2026_yoy_pct / 100
            for year in YEARS:
                parameters = macro[case, year]
                inflation = 1 + parameters["cpi"]
                gap = parameters["gap_pp"] / 100
                if year > 2024:
                    spend *= inflation * (1 + SPENDING_TREND[year]) * np.exp(
                        spend_signal[mo] * LOCAL_DECAY ** (year - 2025) + SPENDING_GAP * gap)
                if year > 2026:
                    wage *= inflation * (1 + WAGE_TREND) * np.exp(
                        wage_signal[mo] * LOCAL_DECAY ** (year - 2027) + WAGE_GAP * gap)
                recorded_spend = source.spend_2023 if year == 2023 else spend
                recorded_wage = {2023: None, 2024: source.wage_2024, 2025: source.wage_2025_rub}.get(year, wage)
                deflator = parameters["deflator_2024"]
                output.append({
                    "oktmo": source.oktmo, "id": mo, "municipality": source["name"],
                    "kazan_belt": membership["Казанская"].get(mo, "outside"),
                    "kama_belt": membership["Камская"].get(mo, "outside"),
                    "almetyevsk_belt": membership["Альметьевская"].get(mo, "outside"),
                    "scenario": case, "year": year,
                    "spending_status": spending_status(mo, year),
                    "wage_status": "missing" if year == 2023 else "actual" if year <= 2025
                    else "estimate" if year == 2026 else "scenario",
                    "spending_rub_month": recorded_spend,
                    "spending_rub_2024_month": recorded_spend / deflator,
                    "wage_rub_month": recorded_wage,
                    "wage_rub_2024_month": recorded_wage / deflator if recorded_wage is not None else None,
                })
    return pd.DataFrame(output)


def write_outputs(series, inputs, macro, membership, destination):
    value_columns = ["spending_rub_month", "spending_rub_2024_month", "wage_rub_month", "wage_rub_2024_month"]
    assert len(series) == 45 * len(CASES) * len(YEARS)
    assert not series.duplicated(["oktmo", "year", "scenario"]).any()
    assert series[value_columns[:2]].gt(0).all().all()
    assert series.loc[series.year.gt(2023), value_columns[2:]].gt(0).all().all()
    assert series.loc[series.year.eq(2023), value_columns[2:]].isna().all().all()
    assert series.loc[series.year.le(2026)].groupby(["oktmo", "year"])[value_columns].nunique().le(1).all().all()
    series = series.round({column: 2 for column in value_columns})
    csv_path = destination / "Tatarstan-Municipal-Series-2030.csv"
    series.to_csv(csv_path, index=False, encoding="utf-8-sig", sep=";", decimal=",", lineterminator="\n")
    geometry = read_source("data/republic/boundaries.json")
    assert len(geometry) == 45 and {zone["id"] for zone in geometry} == set(inputs.index)
    zones = []
    for zone in geometry:
        mo = zone["id"]
        records = series.loc[series.id.eq(mo)]
        variants = {
            case: json.loads(records.loc[records.scenario.eq(case), value_columns].to_json(orient="values"))
            for case in CASES
        }
        zones.append({
            **zone, "name": inputs.loc[mo, "name"], "oktmo": inputs.loc[mo, "oktmo"],
            "series": variants,
            "spendingStatus": [spending_status(mo, year) for year in YEARS],
            "wageYtd": round(float(inputs.loc[mo, "wage_jan_aug_2026_rub"]), 1),
            "wageYtdYoY": round(float(inputs.loc[mo, "wage_jan_aug_2026_yoy_pct"]) - 100, 1),
        })
    payload = {"zones": zones, "membership": membership,
               "macro": {case: [macro[case, y] for y in YEARS] for case in CASES}}
    html = (ROOT / "site/municipal-macro-2030.template.html").read_text(encoding="utf-8")
    data = json.dumps(payload, ensure_ascii=False, allow_nan=False, separators=(",", ":")).replace("<", "\\u003c")
    assert html.count("__MUNICIPAL_DATA__") == 1
    (destination / "Tatarstan-Municipal-Macro-2030.html").write_text(
        html.replace("__MUNICIPAL_DATA__", data), encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--del-macro", type=Path, required=True)
    parser.add_argument("--spending", type=Path, required=True)
    parser.add_argument("--wages-2024", type=Path, default=ROOT / "data/municipal_wages_bdmo_2024.csv")
    parser.add_argument("--out", type=Path, default=ROOT / "site" / "municipal-macro")
    args = parser.parse_args()
    inputs = municipal_inputs(args.spending, args.wages_2024)
    agglomerations = read_source("data/agglomerations.json")
    membership = {}
    for name, belts in agglomerations["aggs"].items():
        assert set(belts["ring1"]).isdisjoint(belts["ring2"])
        assert agglomerations["cores"][name] in belts["ring1"]
        assert set(belts["ring1"] + belts["ring2"]) <= set(inputs.index)
        membership[name] = {mo: belt for belt, members in belts.items() for mo in members}
        membership[name][agglomerations["cores"][name]] = "core"
    macro = macro_paths(args.del_macro.resolve())
    series = project(inputs, macro, membership)
    args.out.mkdir(parents=True, exist_ok=True)
    write_outputs(series, inputs, macro, membership, args.out)
    print(f"{len(inputs)} municipalities, {len(series)} rows, {min(YEARS)}–{max(YEARS)}")


if __name__ == "__main__":
    main()
