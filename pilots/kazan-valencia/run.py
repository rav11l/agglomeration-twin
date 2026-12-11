import argparse
import csv
import itertools
import json
import statistics
from pathlib import Path


def read_rows(path):
    with path.open(encoding="utf-8-sig", newline="") as stream:
        return list(csv.DictReader(stream))


def series(path, value):
    values = {}
    for row in read_rows(path):
        dates = values.setdefault(row["place"], {})
        key = row["period"]
        if key in dates:
            raise ValueError(f"Duplicate month for {row['place']}: {key}")
        dates[key] = float(row[value])
    return values


def between(dates, start, end):
    return sorted(month for month in dates if start <= month <= end)


def ranks(values):
    result = [0.] * len(values)
    ordered = sorted(enumerate(values), key=lambda item: item[1])
    position = 0
    for _, block in itertools.groupby(ordered, key=lambda item: item[1]):
        group = list(block)
        rank = position + (len(group) + 1) / 2
        for index, _ in group:
            result[index] = rank
        position += len(group)
    return result


def spearman(xs, ys):
    return statistics.correlation(ranks(xs), ranks(ys))


def exact_permutation(xs, ys):
    rx, ry = ranks(xs), ranks(ys)
    observed = statistics.correlation(rx, ry)
    possible = set(itertools.permutations(ry))
    extreme = sum(abs(statistics.correlation(rx, p)) >= abs(observed) - 1e-12
                  for p in possible)
    return {"rho": observed, "random_labels_fraction": extreme / len(possible),
            "allocations": len(possible)}


def valencia(root):
    data = series(root / "valencia_monthly_yoy.csv", "growth_pct")
    flow = {row["place"]: int(row["flow_band"])
            for row in read_rows(root / "valencia_flow_bands_emt.csv")}
    windows = {"pre_dana": ("2023-01", "2024-09"),
               "year_2024": ("2024-01", "2024-12")}
    core, national = "Valencia", "España"
    by_city, tests = [], {}
    for name, (start, end) in windows.items():
        months = between(data[core], start, end)
        ref = [data[core][m] for m in months]
        baseline = [data[national][m] for m in months]
        ref_residual = [x - y for x, y in zip(ref, baseline)]
        rows = []
        for city, observations in data.items():
            if city in (core, national):
                continue
            growth = [observations[m] for m in months]
            city_residual = [x - y for x, y in zip(growth, baseline)]
            rows.append({
                "window": name, "months": len(months), "place": city,
                "pearson_raw": statistics.correlation(growth, ref),
                "pearson_excess_vs_spain": statistics.correlation(city_residual, ref_residual),
                "flow_band": flow.get(city),
            })
        cohort = [row for row in rows if row["flow_band"] is not None]
        tests[name] = {
            metric: exact_permutation([r[metric] for r in cohort],
                                      [r["flow_band"] for r in cohort])
            for metric in ("pearson_raw", "pearson_excess_vs_spain")
        }
        by_city.extend(rows)
    return by_city, tests


def growth_panel(panel, months, shift):
    return {
        place: [values[month] / values[months[i - shift]] - 1
                for i, month in enumerate(months) if i >= shift]
        for place, values in panel.items()
    }


def kazan(root):
    panel = series(root / "kazan_monthly_card_rub.csv", "value")
    core = "Казань"
    months = between(panel[core], "2023-01", "2024-09")
    mom = growth_panel(panel, months, 1)
    yoy = growth_panel(panel, months, 12)
    with (root / "kazan_od_ipp_2022.csv").open(encoding="utf-8-sig", newline="") as stream:
        matrix = list(csv.reader(stream))
    names = {label.title(): index for index, label in enumerate(matrix[0][1:])}
    od = {row[0].title(): [int(value) for value in row[1:]] for row in matrix[1:]}
    rows = []
    for place in panel:
        if place == core:
            continue
        to_core = od[place][names[core]]
        rows.append({
            "place": place,
            "pearson_mom": statistics.correlation(mom[place], mom[core]),
            "pearson_yoy": statistics.correlation(yoy[place], yoy[core]),
            "to_core": to_core,
            "from_core": od[core][names[place]],
            "share_to_core_within_od": to_core / sum(od[place]),
        })
    by_volume = [r["to_core"] + r["from_core"] for r in rows]
    by_share = [r["share_to_core_within_od"] for r in rows]
    tests = {
        metric: {"two_way_volume": spearman([r[metric] for r in rows], by_volume),
                 "outbound_share": spearman([r[metric] for r in rows], by_share)}
        for metric in ("pearson_mom", "pearson_yoy")
    }
    return rows, tests


def dana(root):
    data = {row["date"]: row for row in read_rows(root / "valencia_dana_daily.csv")}
    event = "2024-10-30"
    baseline_dates = ("2024-10-16", "2024-10-23")
    rows = []
    for direction in ("trips_to_valencia", "trips_from_valencia"):
        baseline = statistics.mean(float(data[d][direction]) for d in baseline_dates)
        actual = float(data[event][direction])
        rows.append({"direction": direction, "date": event, "baseline": baseline,
                     "actual": actual, "change_pct": 100 * (actual / baseline - 1)})
    return rows


def write_csv(path, rows):
    with path.open("w", encoding="utf-8-sig", newline="") as out:
        writer = csv.DictWriter(out, fieldnames=list(rows[0]))
        writer.writeheader()
        writer.writerows(rows)


def main():
    home = Path(__file__).resolve().parent
    parser = argparse.ArgumentParser()
    parser.add_argument("--inputs", type=Path, default=home / "inputs")
    parser.add_argument("--out", type=Path, default=home / "results")
    args = parser.parse_args()
    args.out.mkdir(parents=True, exist_ok=True)
    valencia_rows, valencia_tests = valencia(args.inputs)
    kazan_rows, kazan_tests = kazan(args.inputs)
    dana_rows = dana(args.inputs)
    write_csv(args.out / "valencia_comparison.csv", valencia_rows)
    write_csv(args.out / "kazan_comparison.csv", kazan_rows)
    write_csv(args.out / "valencia_dana_comparison.csv", dana_rows)
    tests = {"valencia": valencia_tests, "kazan": kazan_tests}
    (args.out / "summary.json").write_text(json.dumps(tests, indent=2) + "\n",
                                          encoding="utf-8")


if __name__ == "__main__":
    main()
