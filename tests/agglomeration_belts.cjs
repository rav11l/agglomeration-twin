/* Exercise the shipped SVG renderer against the pinned municipal profiles. */
const assert = require('node:assert/strict');
const fs = require('node:fs');
const zlib = require('node:zlib');
const moduleHtml = fs.readFileSync('site/republic_embed.html','utf8');
const D = JSON.parse(zlib.gunzipSync(fs.readFileSync('outputs/republic/enrichment.json.gz')));
const { aggs } = JSON.parse(fs.readFileSync('data/agglomerations.json','utf8'));
const part = (start,end) => moduleHtml.slice(moduleHtml.indexOf(start), moduleHtml.indexOf(end,moduleHtml.indexOf(start)));
const shipped = part('const agglomerationNames =','function computeModel') + part('function drawCultureGroups(','function selectCenter');
const inspect = new Function('D', "const geometry = Object.fromEntries(D.geometry.map(g => [g.id, g]));\nconst marks=[];\nconst controls=new Map();\nfunction control(id) {\n  if (!controls.has(id)) controls.set(id,{parentElement:{querySelector(s){if(s!=='.gradient')throw Error(s);return {style:{}};}},setAttribute(){},replaceChildren(){if(id===\'map\')marks.length=0;},append(n){marks.push(n);},querySelectorAll(){return [];}});\n  return controls.get(id);\n}\nconst $=control, geoById=geometry, selected=0, focusMap=false, layer='employees', L=(ru,en)=>ru;\nconst LAYERS=[{id:layer,get:p=>p.employees??1,unit:'',date:''}];\nconst fmt=String, color=()=>'', svgEl=(tag,attrs={})=>({tag,attrs,append(){},addEventListener(){},getAttribute(k){return this.attrs[k];}});\nlet scope='all';\n" + shipped + "\nreturn function inspect(value){\n scope=value;drawMap();\n return {shown:visibleIndices().map(i=>D.profiles[i].slug),borders:marks.filter(m=>m.tag==='path'&&m.attrs['stroke-width']===3.1).map(m=>m.attrs.d),tag:p=>territoryLabel(p)};\n};")(D);
for (const [name, belts] of Object.entries(aggs)) {
  const first = inspect(name);
  const second = inspect(name+'|2');
  assert.deepEqual(first.shown.sort(), [...belts.ring1].sort());
  assert.deepEqual(second.shown.sort(), [...belts.ring2].sort());
  const covered = belts.ring1.filter(id => !(name==='Камская' && id==='мамадышский'));
  assert.deepEqual(first.borders.sort(), D.geometry.filter(g=>covered.includes(g.id)).map(g=>g.path).sort());
  assert.equal(second.borders.length, 0);
}
assert.equal(inspect('all').shown.length,45);
assert.equal(inspect('outside').borders.length,0);
assert.match(inspect('Камская').tag(D.profiles.find(p=>p.slug==='мамадышский')),/часть района/);
assert.match(inspect('Казанская|2').tag(D.profiles.find(p=>p.slug==='арский')),/Второй пояс для сравнения/);
console.log('45 municipalities: first-belt filters, SVG outlines, comparison belts and partial district verified.');
