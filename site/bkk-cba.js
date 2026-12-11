/* Discounted lifecycle appraisal. Currency values in the series are real RUB billion. */
const bkkLifecycle = (() => {
  "use strict";
  const billion = 1e9;

  function acceptedTrips(daily, low, high, fare) {
    if (high === low) return {count: fare <= high ? daily : 0, gross: 0};
    const cutoff = Math.max(fare, low);
    const count = daily * Math.max(0, high - cutoff) / (high - low);
    return {count, gross: count * (cutoff + high) / 2};
  }

  function tripBenefits(stage) {
    const saving = stage.minutes * stage.timePrice / 60 + stage.kilometers * stage.kmPrice;
    const induced = stage.daily * stage.inducedShare / 100;
    const existing = acceptedTrips(stage.daily - induced, saving / 2, saving * 1.5, stage.fare);
    const generated = saving > 0 ? acceptedTrips(induced, 0, saving, stage.fare) : {count: 0, gross: 0};
    const daily = existing.count + generated.count;
    const revenue = daily * stage.fare;
    return {
      daily,
      existing: existing.count,
      generated: generated.count,
      users: existing.gross + generated.gross - revenue,
      revenue,
      external: daily * stage.external
    };
  }

  function summarize(series, rates) {
    let benefits = 0, costs = 0, cash = 0, userBenefits = 0, receipts = 0, external = 0;
    for (const row of series) {
      const lag = row.year - rates.valuationYear;
      const social = (1 + rates.socialRate / 100) ** -lag;
      const financial = (1 + rates.financialRate / 100) ** -lag;
      const outlays = row.capital + row.maintenance + row.renewal;
      const gross = row.users + row.revenue + row.external;
      benefits += gross * social;
      costs += outlays * social;
      cash += (row.revenue - outlays) * financial;
      userBenefits += row.users * social;
      receipts += row.revenue * financial;
      external += row.external * social;
    }
    return {benefits, costs, npv: benefits - costs, bcr: costs > 0 ? benefits / costs : null,
            cash, userBenefits, receipts, external};
  }

  function evaluate(stage, rates) {
    const trips = tripBenefits(stage);
    const firstYear = stage.opening - stage.construction.length;
    const series = [];
    for (let year = firstYear; year < stage.opening + stage.life; year++) {
      const operating = year - stage.opening;
      const row = {year, daily: 0, users: 0, revenue: 0, external: 0, capital: 0, maintenance: 0, renewal: 0};
      if (operating < 0) {
        row.capital = stage.capital * stage.construction[year - firstYear];
      } else {
        const ramp = rates.adoption[operating] ?? 1;
        const growth = (1 + stage.growth / 100) ** Math.min(operating, rates.growthYears);
        const days = 365 * ramp * growth;
        row.daily = trips.daily * ramp * growth;
        row.users = trips.users * days / billion;
        row.revenue = trips.revenue * days / billion;
        row.external = trips.external * days / billion;
        row.maintenance = stage.fixedMaintenance + stage.capital * stage.maintenancePct / 100;
        if ((operating + 1) % stage.renewalPeriod === 0 && operating + 1 < stage.life) {
          row.renewal = stage.capital * stage.renewalPct / 100;
        }
      }
      series.push(row);
    }
    const summary = summarize(series, rates);
    return {
      ...summary, series, trips, opening: stage.opening,
      trafficThreshold: summary.benefits > 0 ? stage.daily * summary.costs / summary.benefits : null
    };
  }

  function combine(first, second, rates) {
    if (second.opening <= first.opening) {
      throw new RangeError("The second bridge must open after the first bridge.");
    }
    const series = new Map(first.series.map(row => [row.year, {...row}]));
    for (const row of second.series) {
      const other = series.get(row.year);
      if (!other) {
        series.set(row.year, {...row});
        continue;
      }
      for (const key of Object.keys(row)) {
        if (key !== "year") other[key] += row[key];
      }
    }
    return summarize([...series.values()].sort((a, b) => a.year - b.year), rates);
  }

  function sensitivity(stage, rates) {
    return [
      evaluate({...stage, daily: stage.daily * 0.7}, rates).npv,
      evaluate({...stage, capital: stage.capital * 1.25}, rates).npv,
      evaluate({...stage, opening: stage.opening + 5}, rates).npv,
      evaluate(stage, {...rates, socialRate: 3}).npv,
      evaluate(stage, {...rates, socialRate: 8}).npv
    ];
  }

  return {evaluate, combine, sensitivity, tripBenefits};
})();

if (typeof module !== "undefined" && module.exports) module.exports = bkkLifecycle;
