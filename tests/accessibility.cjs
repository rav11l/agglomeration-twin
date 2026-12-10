
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const access = require('../site/accessibility/model.js');

const html = fs.readFileSync(process.argv[2] || 'outputs/twin-transport-and-flows.html','utf8');
const embedded = html.match(/<script id="ta-data" type="application\/json">([\s\S]*?)<\/script>/);
assert.ok(embedded, 'page contains the transport data');
const {transport, baseline} = JSON.parse(embedded[1]);
for (const body of html.matchAll(/<script(?:\s[^>]*?)?>([\s\S]*?)<\/script>/g)) {
  if (!body[0].startsWith('<script id="ta-data"')) new vm.Script(body[1]);
}
const network = access.prepare(transport);
const time = access.parseTime;
const defaultJourney = access.roundTrip(network,'nurlaty','kazan-pass',time('05:50'),time('09:00'),time('13:00'),60);
assert.equal(defaultJourney.status,'round-trip');
assert.equal(defaultJourney.outward.arrival,time('08:36'));
assert.equal(defaultJourney.back.arrival,time('17:00'));
assert.deepEqual(defaultJourney.outward.path.map(leg=>leg.mode),['bus','walk','rail']);
assert.equal(access.roundTrip(network,'nurlaty','kazan-pass',time('05:50'),time('09:00'),time('18:00'),60).status,'return-missing');
assert.equal(access.roundTrip(network,'nurlaty','kazan-pass',time('05:50'),time('08:30'),time('13:00'),60).status,'late');
assert.equal(access.roundTrip(network,'nurlaty','kazan-pass',time('05:50'),time('09:00'),time('13:00'),60,{allowEstimates:false}).status,'outward-missing');
assert.equal(access.earliest(network,'zeleny-dol',time('07:00'),{allowEstimates:false}).get('kazan-pass').arrival,time('08:36'));
assert.equal(access.earliest(network,'zeleny-dol',time('07:30')).get('kazan-pass').arrival,time('09:44'));

const original = access.parseZones(baseline,network.nodes);
assert.equal(original.flows.get('зеленодольский').get('казань'),19489);
assert.equal(original.flows.get('казань').get('зеленодольский'),15704);
assert.equal(original.zones.get('казань').jobs,null);
const dataset = {
  schema:'twin-zones-v1',period:'2026-01',geography:'QA',unit:'work trips/day',definition:'QA only',
  source:'https://example.org/',
  zones:[
    {id:'a',name:'A',residents:0,jobs:15,stop:'kazan-pass',walk_minutes:5},
    {id:'b',name:'B',residents:10,jobs:null,stop:'kazan-pass',walk_minutes:9},
    {id:'c',name:'C',residents:null,jobs:20,stop:null,walk_minutes:null}
  ],
  flows:[{from:'a',to:'b',trips:0},{from:'b',to:'a',trips:null}]
};
const normalized = access.parseZones(dataset,network.nodes);
assert.equal(normalized.flows.get('a').get('b'),0);
assert.equal(normalized.flows.get('b').get('a'),null);
assert.equal(normalized.flows.get('c').get('a'),undefined);
assert.throws(()=>access.parseZones({...dataset,flows:dataset.flows.concat(dataset.flows)},network.nodes));
const arrivals = access.earliest(network,'zeleny-dol',time('09:30'));
assert.deepEqual(access.jobAccess(normalized,'zeleny-dol',arrivals,time('09:30'),45),{jobs:0,reached:0,unknownJobs:0,unmapped:1});
assert.deepEqual(access.jobAccess(normalized,'zeleny-dol',arrivals,time('09:30'),60),{jobs:15,reached:2,unknownJobs:1,unmapped:1});
console.log('Transport, time windows, source selection, OD and jobs checks passed.');
