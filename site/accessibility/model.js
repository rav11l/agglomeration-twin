
const TwinAccess = (() => {
  const parseTime = value => {
    if (typeof value !== 'string' || !/^\d{2}:[0-5]\d$/.test(value)) return NaN;
    const [hours, minutes] = value.split(':').map(Number);
    return hours * 60 + minutes;
  };
  const clock = minutes => [Math.floor(minutes / 60) % 24, minutes % 60]
    .map(value => String(value).padStart(2, '0')).join(':') + (minutes >= 1440 ? ' +1' : '');
  const fail = message => { throw new Error(message); };
  function prepare(data) {
    const stops = new Map();
    for (const stop of data.stops) {
      if (!stop.id || !stop.ru || !stop.en || stops.has(stop.id)) fail('stops.id');
      stops.set(stop.id, stop);
    }
    const nodes = new Map([...stops].map(([id]) => [id, []]));
    for (const walk of data.walks) {
      const {from, to, minutes, source, estimated} = walk;
      if (!nodes.has(from) || !nodes.has(to) || from === to ||
          !Number.isInteger(minutes) || minutes < 1 || !source || typeof estimated !== 'boolean') fail('walks');
      nodes.get(from).push({...walk, mode: 'walk'});
    }
    for (const trip of data.trips) {
      const {from, to, dep, arr, route, mode, source, estimated} = trip;
      const start = parseTime(dep), end = parseTime(arr);
      if (!nodes.has(from) || !nodes.has(to) || from === to ||
          !Number.isFinite(start) || !Number.isFinite(end) || start >= end || end >= 2880 ||
          !route || !['bus', 'rail'].includes(mode) || !source || typeof estimated !== 'boolean') fail('trips');
      nodes.get(from).push({...trip, start, end});
    }
    return {stops, nodes};
  }

  // A network label records when a traveller can continue from a node. A
  // boarding allowance is charged before each boarding, including after a walk.
  function earliest(network, from, start, {allowEstimates = true, mode = 'all', boarding = 3} = {}) {
    const results = new Map();
    if (!network.nodes.has(from) || !Number.isFinite(start)) return results;
    const pending = new Map([[from, {arrival: start, path: []}]]);
    while (pending.size) {
      const [id, best] = [...pending].reduce((a, b) => a[1].arrival <= b[1].arrival ? a : b);
      pending.delete(id);
      results.set(id, best);
      for (const edge of network.nodes.get(id)) {
        if (results.has(edge.to) || (!allowEstimates && edge.estimated)) continue;
        const walking = edge.mode === 'walk';
        if (!walking && ((mode !== 'all' && edge.mode !== mode) || edge.start < best.arrival + boarding)) continue;
        const arrival = walking ? best.arrival + edge.minutes : edge.end;
        if (arrival >= (pending.get(edge.to)?.arrival ?? Infinity)) continue;
        pending.set(edge.to, {arrival, path: [...best.path, {...edge,
          departAt: walking ? best.arrival : edge.start, arriveAt: arrival}]});
      }
    }
    return results;
  }

  function roundTrip(network, from, to, start, deadline, returnAfter, stay, options) {
    const outward = earliest(network, from, start, options).get(to);
    if (!outward) return {status:'outward-missing'};
    if (outward.arrival > deadline) return {status:'late', outward};
    const backStart = Math.max(returnAfter, outward.arrival + stay);
    const back = earliest(network, to, backStart, options).get(from);
    if (!back || back.arrival >= 1440) return {status:'return-missing', outward, backStart};
    return {status:'round-trip', outward, back, backStart};
  }

  function parseZones(data, nodes) {
    const metric = value => value === null || (Number.isSafeInteger(value) && value >= 0);
    const hasText = value => typeof value === 'string' && value.trim().length > 0;
    const hasSource = value => typeof value === 'string' && /^https?:\/\/[^\s]+$/i.test(value);
    if (data?.schema !== 'twin-zones-v1' || !hasText(data.period) || !hasText(data.geography) ||
        !hasText(data.unit) || !hasText(data.definition) || !hasSource(data.source) ||
        !Array.isArray(data.zones) || !data.zones.length || !Array.isArray(data.flows)) fail('twin-zones-v1');
    const zones = new Map(), flows = new Map();
    for (const zone of data.zones) {
      if (!hasText(zone.id) || !hasText(zone.name) || zones.has(zone.id) ||
          !metric(zone.residents) || !metric(zone.jobs) || (zone.stop !== null && !nodes.has(zone.stop)) ||
          (zone.stop !== null && (!Number.isInteger(zone.walk_minutes) || zone.walk_minutes < 0 || zone.walk_minutes > 180)) ||
          (zone.stop === null && zone.walk_minutes !== null)) fail('zones');
      zones.set(zone.id, zone);
      flows.set(zone.id, new Map());
    }
    for (const row of data.flows) {
      if (!zones.has(row.from) || !zones.has(row.to) || !metric(row.trips) ||
          flows.get(row.from).has(row.to)) fail('flows');
      flows.get(row.from).set(row.to,row.trips);
    }
    return {...data, zones, flows};
  }

  function jobAccess(dataset, from, times, start, horizon) {
    const result = {jobs: 0, reached: 0, unknownJobs: 0, unmapped: 0};
    for (const zone of dataset.zones.values()) {
      if (zone.stop === null) { result.unmapped++; continue; }
      const arrival = zone.stop === from ? start : times.get(zone.stop)?.arrival;
      if (arrival === undefined || arrival + zone.walk_minutes - start > horizon) continue;
      result.reached++;
      if (zone.jobs === null) result.unknownJobs++;
      else result.jobs += zone.jobs;
    }
    return result;
  }

  return {parseTime, clock, prepare, earliest, roundTrip, parseZones, jobAccess};
})();
if (typeof module !== 'undefined') module.exports = TwinAccess;
