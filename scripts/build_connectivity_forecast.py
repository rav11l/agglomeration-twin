"""Compute and bundle the twin's transport and price scenarios from frozen inputs."""

import argparse
import csv
import json
import math
from collections import defaultdict
from itertools import accumulate
from pathlib import Path
from statistics import mean


ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / 'data'


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'))


def read_csv(path):
    with path.open(encoding='utf-8-sig', newline='') as stream:
        return list(csv.DictReader(stream))


def classify_pair(origin, dest, minutes, areas, parameters):
    if minutes <= parameters['inner_limit']:
        for core, ring1, _ in areas:
            if origin in ring1 and dest in ring1:
                return 0 if core in (origin, dest) else 1
    if minutes <= parameters['outer_limit']:
        for _, ring1, ring2 in areas:
            if (origin in ring1 and dest in ring2) or (dest in ring1 and origin in ring2):
                return 2
    return None


def transport(parameters):
    zones = read_csv(DATA / 'districts_input.csv')
    roads = {row['from_oktmo']: row for row in read_csv(DATA / 'osrm_minutes.csv')}
    records = read_json(DATA / 'agglomerations.json')
    by_id = {zone['id']: zone['oktmo'] for zone in zones}
    groups = [(area, records['cores'][area], set(rings['ring1']), set(rings['ring2']))
              for area, rings in records['aggs'].items()]
    areas = [(core, ring1, ring2) for _, core, ring1, ring2 in groups]
    jobs = {zone['id']: int(zone['employees_2024']) for zone in zones}
    if len(zones) != 45 or len(roads) != 45 or set(roads) != set(by_id.values()):
        raise ValueError('Expected the paired road matrix and 45 unique municipalities')
    if sum(jobs.values()) != 958116:
        raise ValueError('Unexpected employment base for 2024')

    def duration(a, b):
        x, y = by_id[a], by_id[b]
        return (int(roads[x][y]) + int(roads[y][x])) / 2

    group_by_zone = {}
    pairs = defaultdict(list)
    for a in jobs:
        member = [(duration(a, core), area) for area, core, ring1, ring2 in groups if a in ring1 | ring2]
        group_by_zone[a] = min(member)[1] if member else 'Вне поясов'
        for b in jobs:
            if a == b:
                pairs[a].append((jobs[b], parameters['local_minutes'], None))
                continue
            minutes = duration(a, b)
            if minutes <= 0:
                raise ValueError(f'Missing travel time for {a} and {b}')
            pairs[a].append((jobs[b], minutes, classify_pair(a, b, minutes, areas, parameters)))

    def access(origin, reductions):
        return sum(workers * math.exp(-minutes * (1 - (reductions[kind] if kind is not None else 0))
                                      / parameters['decay_minutes']) for workers, minutes, kind in pairs[origin])

    base = {origin: access(origin, (0, 0, 0)) for origin in jobs}
    sectors = parameters['sectors']
    share_total = sum(s['share'] for s in sectors)
    if not math.isclose(share_total, 1.0, abs_tol=0.002):
        raise ValueError('Sector shares do not reconcile to GRP')
    totals = []
    for case in parameters['cases']:
        cuts = case['time']
        gains = {origin: jobs[origin] / sum(jobs.values()) * math.log(access(origin, cuts) / base[origin]) for origin in jobs}
        weighted_gain = sum(gains.values())
        values = [parameters['grp'] * s['share'] / share_total * s['elasticity'] * weighted_gain
                  if s['elasticity'] is not None else None for s in sectors]
        productivity = sum(v for v in values if v is not None)
        spatial = defaultdict(float)
        for origin, change in gains.items():
            spatial[group_by_zone[origin]] += change
        if weighted_gain:
            spatial = {group: weight * productivity / weighted_gain for group, weight in spatial.items()}
        spending = parameters['tourism_spending'] * math.prod(case['tourism'])
        tourism = spending * parameters['tourism_value_added_share']
        changed = sum(1 for legs in pairs.values() for _, _, kind in legs if kind is not None and cuts[kind] > 0)
        total = productivity + tourism
        sensitivity = [productivity * p + tourism * t for p, t in
                       zip(parameters['elasticity_sensitivity'], parameters['tourism_sensitivity'])]
        totals.append(dict(case, total=total, grp_share=total / parameters['grp'], sectors=values,
                           tourism_gva=tourism, tourism_spending=spending, group_gva=spatial,
                           accessibility=math.expm1(weighted_gain), changed_pairs=changed // 2,
                           sensitivity=sensitivity))
    return totals


def price_models(prices):
    actual_2025 = list(accumulate(prices['hist2025'], lambda a, b: a * b))
    actual_2026 = list(accumulate([actual_2025[-1], *prices['hist2026']], lambda a, b: a * b))[1:]
    anchor = mean(actual_2025) / prices['mean2025']
    if (len(actual_2025), len(actual_2026), len(prices['months'])) != (12, 9, 8):
        raise ValueError('Incorrect coverage in frozen inflation inputs')
    models = []
    for row in prices['models']:
        if len(row['rates']) != 8 or not all(i > -1 for i in row['rates']):
            raise ValueError(f'Invalid inflation path {row["name"]}')
        levels = [*actual_2025, *actual_2026]
        for rate in row['rates']:
            level_end = levels[-10] * (1 + rate)
            start = levels[-1]
            levels.extend(start * (level_end / start) ** (step / 3) for step in (1, 2, 3))
        years = [mean(levels[a:b]) / anchor for a, b in ((12, 24), (24, 36), (36, 45))]
        for key, actual in zip(('factor26', 'factor27', 'factor28'), years):
            if key in row and not math.isclose(actual, row[key], abs_tol=1e-10):
                raise ValueError(f'Price index check failed for {row["name"]} ({key})')
        models.append({'ru': row['name'], 'en': english_model(row['name']), 'group': row['group'],
                       'rates': row['rates'], 'prices': years})
    return models


def english_model(name):
    words = {
        'КПМ асимметричная':'Asymmetric QPM', 'КПМ линейная':'Linear QPM', 'Наивный ориентир':'Naive benchmark',
        'Brent, база':'Brent, baseline', 'Нейтральная ставка':'Neutral rate', 'Вес инфляции':'Inflation weight',
        'Продолжение динамики разрыва':'Carry over the output gap trend', 'Нулевой начальный разрыв':'Zero initial output gap',
        'п. п.':'pp', 'ρ=0,':'ρ=0.', ' 7,5%':' 7.5%', ' 8,5%':' 8.5%', ' 0,35':' 0.35', ' 0,75':' 0.75',
    }
    for source, target in words.items():
        name = name.replace(source, target)
    return name


def build():
    parameters = read_json(DATA / 'connectivity_scenarios.json')
    inflation = read_json(DATA / 'connectivity_inflation_2026q3.json')
    cases = transport(parameters)
    expected = [(16, 2.53827381553738), (55, 8.50895325813472), (122, 15.12381585298938)]
    for case, (count, total) in zip(cases, expected):
        if case['changed_pairs'] != count or not math.isclose(case['total'], total, abs_tol=1e-9):
            raise ValueError(f'Release control failed for {case["id"]}')
    return {'version': parameters['version'], 'sources': parameters['sources'], 'cases': cases,
            'sectors': parameters['sectors'], 'models': price_models(inflation), 'periods': inflation['months']}


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--javascript', type=Path)
    parser.add_argument('--json', type=Path)
    args = parser.parse_args()
    payload = build()
    raw = json.dumps(payload, ensure_ascii=False, separators=(',', ':'), allow_nan=False)
    if args.json:
        args.json.write_text(raw + '\n', encoding='utf-8')
    if args.javascript:
        template = (ROOT / 'site/connectivity-forecast.template.js').read_text(encoding='utf-8')
        if template.count('__CONNECTIVITY_FORECAST_DATA__') != 1:
            raise ValueError('The release template requires exactly one data marker')
        args.javascript.write_text(template.replace('__CONNECTIVITY_FORECAST_DATA__', raw), encoding='utf-8')
    for case in payload['cases']:
        print(f"{case['id']}: {case['total']:.2f} billion RUB, {case['changed_pairs']} pairs")


if __name__ == '__main__':
    main()
