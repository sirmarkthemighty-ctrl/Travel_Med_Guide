#!/usr/bin/env node
// Unit, Clinical & Bedside UI Verification Suite for Travel Med Guide
// Usage: node .claude/test-travel-medicine.js  (or node .claude/build-travel.js --test)
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'travel-src');

console.log('--- Running Travel Med Guide Test Suite ---');

// 1. Bundle & Artifact sanity checks (Bedside UI spec)
const bundlePath = path.join(ROOT, 'travel-medicine.html');
const artifactPath = path.join(ROOT, 'travel-medicine.artifact.html');

[bundlePath, artifactPath].forEach((p) => {
  assert(fs.existsSync(p), `Required bundle missing: ${p}`);
  const html = fs.readFileSync(p, 'utf8');
  assert(html.length > 150000, `Bundle size should include React + Tailwind + app (${p}: ${html.length} bytes)`);
  assert(html.includes('IBM Plex Sans'), 'Must load IBM Plex Sans');
  assert(html.includes('dark-theme-layer'), 'Must include shared Bedside UI runtime dark-theme-layer');
  assert(html.includes('react.production.min.js'), 'Must inline React 18 UMD');
  assert(html.includes('travel-medicine-theme'), 'Must persist theme under travel-medicine-theme');
  assert(html.includes('Made by Warodom Phaenthong, M.D.'), 'Must include Bronchodilator credit header');
  const scripts = html.match(/<script[\s\S]*?<\/script>/gi) || [];
  assert(scripts.length >= 5, `Expected >=5 script blocks, got ${scripts.length}`);
});
assert(fs.readFileSync(artifactPath, 'utf8').includes('claude:viewport-fit-sides'), 'Artifact copy must include Claude viewport-fit-sides meta');

// Check Bedside UI typography & contrast rules in app.jsx (outside injected dark-theme dictionary)
const appAll = fs.readFileSync(path.join(SRC, 'app.jsx'), 'utf8').split('// </bedside-dark>').pop();
// the shared donate block (shared/donate/Donate.jsx) carries its own dark: styles
assert(/\/\/ <donate>[\s\S]*data-donate-btn[\s\S]*data-donate-qr[\s\S]*\/\/ <\/donate>/.test(appAll), 'Donate block missing');
assert(appAll.includes("<DonateButton isTh={lang === 'th'} />"), 'Donate button must be in the header');
const appUi = appAll.replace(/\/\/ <donate>[\s\S]*?\/\/ <\/donate>/, '');
assert(!appUi.includes('text-[9px]'), 'Smallest text in Bedside UI is 10px (never 9px)');
assert(!appUi.includes('text-slate-400'), 'Secondary text must be slate-500 or darker');
assert(!appUi.includes('hover:text-slate-800'), 'hover:text-slate-800 is unmapped in dark-theme-layer (use hover:text-slate-700)');
assert(appUi.includes('requestAnimationFrame') && appUi.includes('openMapLayer'), 'Map shortcut must defer scroll until map mounts');
assert(appUi.includes('filteredSet.has(n)') && appUi.includes('prevByCountry'), 'Map render loop must use memoized filteredSet & prevByCountry');

// Verify every Tailwind color utility used in app.jsx is either invariant or mapped by dark-theme-layer
const darkSafe = new Set(['bg-indigo-600','border-indigo-600','text-white','bg-emerald-500','border-rose-500','bg-slate-800','hover:bg-slate-700','bg-slate-900/70',
  'bg-white','bg-slate-50','bg-slate-50/50','bg-slate-100','bg-slate-100/95','bg-slate-200','text-slate-900','text-slate-800','text-slate-700','text-slate-600','text-slate-500','text-slate-400','text-slate-300','text-slate-200',
  'border-slate-100','border-slate-200','border-slate-200/50','border-slate-300','hover:bg-white','hover:bg-slate-50','hover:bg-slate-100','hover:bg-slate-300','hover:text-slate-600','hover:text-slate-700']);
['amber','blue','cyan','emerald','fuchsia','green','indigo','lime','orange','pink','purple','red','rose','sky','stone','teal','violet','yellow'].forEach((f) => {
  ['50','100'].forEach((s) => { darkSafe.add(`bg-${f}-${s}`); darkSafe.add(`hover:bg-${f}-${s}`); [10,50,80].forEach((o) => darkSafe.add(`bg-${f}-${s}/${o}`)); });
  ['500','600','700','800','900'].forEach((s) => darkSafe.add(`text-${f}-${s}`));
  ['500','600'].forEach((s) => darkSafe.add(`hover:text-${f}-${s}`));
  ['100','200','300'].forEach((s) => { darkSafe.add(`border-${f}-${s}`); darkSafe.add(`hover:border-${f}-${s}`); });
});
for (const m of appUi.matchAll(/\b(?:hover:)?(?:bg|text|border)-(?:slate|amber|blue|cyan|emerald|fuchsia|green|indigo|lime|orange|pink|purple|red|rose|sky|stone|teal|violet|yellow|white|black)(?:-\d{2,3})?(?:\/\d{1,3})?\b/g)) {
  assert(darkSafe.has(m[0]), `Unmapped dark-theme-layer class in app.jsx: ${m[0]}`);
}
console.log('✓ Bedside UI bundle, dark-theme-layer, and typography checks passed');

// 2. Load world-paths.js + world-countries.js + who-gho.js + data.js clinical engine
const ctx = { window: {} };
vm.createContext(ctx);
['world-paths.js', 'world-countries.js', 'who-gho.js', 'data.js'].forEach((f) => {
  vm.runInContext(fs.readFileSync(path.join(SRC, f), 'utf8'), ctx);
});
const DATA = ctx.window.TRAVEL_DATA;
const WORLD_PATHS = ctx.window.WORLD_PATHS;
const WHO_GHO = ctx.window.WHO_GHO;
assert(DATA && DATA.APP_VERSION === 'v1.0.1', 'TRAVEL_DATA v1.0.1 must load');
assert(WHO_GHO && WHO_GHO.TH && WHO_GHO.GH && WHO_GHO.IN, 'WHO_GHO surveillance dataset must load');

// 3. Bilingual EN / TH parity & Bedside UI content rules
DATA.CHANGELOG.forEach((entry) => {
  const th = DATA.CHANGELOG_TH[entry.version];
  assert(th, `Missing Thai changelog for ${entry.version}`);
  assert.strictEqual(entry.features.length, th.features.length, 'EN and TH changelog feature counts must match');
  assert.strictEqual(entry.bugs.length, th.bugs.length, 'EN and TH changelog bug counts must match');
});
assert.deepStrictEqual(Object.keys(DATA.TEXT.en).sort(), Object.keys(DATA.TEXT.th).sort(), 'TEXT.en and TEXT.th top-level keys must match');

const baseTrip = (over = {}) => Object.assign({ days: 14, rural: false, rainy: false, elev: 0, prior: 'none', animals: false, outdoor: false, remote: false, fast: false }, over);
const basePt = (over = {}) => Object.assign({ age: 30, depart: 21, pregnant: false, immuno: false, psych: false, seizure: false, cardiac: false, renal: false }, over);
const findVx = (list, id) => list.find((v) => v.id === id);

const thVx = DATA.vaccines(DATA.COUNTRIES['Thailand'], baseTrip({ rural: true, rainy: true }), basePt(), 'th');
assert(findVx(thVx, 'je').name.includes('Japanese Encephalitis'), 'Disease main name must stay English in TH mode');
const thMal = DATA.malaria(DATA.COUNTRIES['Kenya'], baseTrip(), basePt(), 'th');
assert(thMal.options[0].name.includes('Atovaquone-proguanil'), 'Drug generic/brand names must stay English in TH mode');
console.log('✓ Bilingual EN/TH changelog & naming rules passed');

// 4. Clinical decision verification
const ghanaVx = DATA.vaccines(DATA.COUNTRIES['Ghana'], baseTrip(), basePt({ immuno: true, depart: 5, age: 65 }));
assert.strictEqual(findVx(ghanaVx, 'yf').level, 'required');
assert(findVx(ghanaVx, 'yf').why.includes('contraindicated when immunocompromised'));
assert(findVx(ghanaVx, 'yf').why.includes('Age ≥60'));
assert(findVx(ghanaVx, 'yf').why.includes('10 days'));
assert.strictEqual(findVx(ghanaVx, 'meningo').level, 'recommended', 'African meningitis belt dry-season trip recommends MenACWY');

assert.strictEqual(findVx(DATA.vaccines(DATA.COUNTRIES['Saudi Arabia'], baseTrip({ pilgrim: false }), basePt()), 'meningo').level, 'consider');
const hajjVx = DATA.vaccines(DATA.COUNTRIES['Saudi Arabia'], baseTrip({ pilgrim: true }), basePt({ depart: 7 }));
assert.strictEqual(findVx(hajjVx, 'meningo').level, 'required');
assert(findVx(hajjVx, 'meningo').why.includes('10 days'));

const pakVx = DATA.vaccines(DATA.COUNTRIES['Pakistan'], baseTrip(), basePt());
assert.strictEqual(findVx(pakVx, 'typhoid').level, 'recommended');
assert(findVx(pakVx, 'typhoid').why.includes('XDR'));

const swissVx = DATA.vaccines(DATA.COUNTRIES['Switzerland'], baseTrip(), basePt());
assert.strictEqual(findVx(swissVx, 'hepa').level, 'consider');
assert(!findVx(swissVx, 'typhoid'));
assert.strictEqual(DATA.malaria(DATA.COUNTRIES['Switzerland'], baseTrip({ rural: true }), basePt()).need, false);

assert.strictEqual(findVx(DATA.vaccines(DATA.COUNTRIES['Thailand'], baseTrip(), basePt()), 'je').level, 'not needed');
assert.strictEqual(findVx(DATA.vaccines(DATA.COUNTRIES['Thailand'], baseTrip({ rural: true, rainy: true }), basePt()), 'je').level, 'recommended');
assert.strictEqual(findVx(DATA.vaccines(DATA.COUNTRIES['Japan'], baseTrip({ days: 45 }), basePt()), 'je').level, 'recommended');
assert.strictEqual(findVx(DATA.vaccines(DATA.COUNTRIES['India'], baseTrip({ animals: true }), basePt()), 'rabies').level, 'recommended');

// Malaria resistance, duration & contraindications
assert.strictEqual(DATA.malaria(DATA.COUNTRIES['Thailand'], baseTrip({ rural: false }), basePt()).need, false);
const thaiRural = DATA.malaria(DATA.COUNTRIES['Thailand'], baseTrip({ rural: true }), basePt());
assert.strictEqual(thaiRural.need, true);
assert(!thaiRural.options.some((o) => o.key === 'mef'), 'Mefloquine must be excluded in MEFR zones');
assert.strictEqual(thaiRural.options[0].key, 'ap');

const indiaPreg = DATA.malaria(DATA.COUNTRIES['India'], baseTrip(), basePt({ pregnant: true }));
assert.strictEqual(indiaPreg.options[0].key, 'mef');
assert.strictEqual(indiaPreg.options[0].no.length, 0);

const thaiPreg = DATA.malaria(DATA.COUNTRIES['Thailand'], baseTrip({ rural: true }), basePt({ pregnant: true }));
assert(thaiPreg.options.every((o) => o.no.length > 0));
assert(thaiPreg.msg.includes('specialist'));

const nomad = DATA.malaria(DATA.COUNTRIES['Kenya'], baseTrip({ days: 90 }), basePt({ psych: true, renal: true }));
assert.strictEqual(nomad.options[0].key, 'doxy');
assert(DATA.malaria(DATA.COUNTRIES['Haiti'], baseTrip(), basePt()).options.some((o) => o.key === 'cq'));

// Traveler's diarrhea & Altitude sickness
const tdMild = DATA.td({ sev: 'mild', asia: true, blood: false, fever: false, dehydr: false, persist: false, pregnant: false });
assert(tdMild.steps.some((s) => s.includes('No antibiotic needed')));
const tdDysentery = DATA.td({ sev: 'moderate', asia: false, blood: true, fever: true, dehydr: true, persist: false, pregnant: false });
assert(tdDysentery.steps.some((s) => s.includes('Azithromycin')));
assert(tdDysentery.steps.some((s) => s.includes('Do NOT use loperamide')));
assert(tdDysentery.alert.includes('Seek medical care'));

assert.strictEqual(DATA.altitudeRisk(baseTrip({ elev: 2000 })), null);
assert.strictEqual(DATA.altitudeRisk(baseTrip({ elev: 3400, fast: true })), 'moderate');
assert.strictEqual(DATA.altitudeRisk(baseTrip({ elev: 4200, fast: true })), 'high');
const hace = DATA.ams({ ataxia: true, breath: false, headache: true, sev: 'severe', worse: false });
assert(hace.alert[0].includes('DESCEND IMMEDIATELY') && hace.alert[0].includes('Dexamethasone 8 mg'));

// 5. All 205 countries/territories: polygon/pin coverage, climate zones, Hawaii & French Guiana split
const names = Object.keys(DATA.COUNTRIES);
assert.strictEqual(names.length, 205, `Expected 205 destinations, got ${names.length}`);
assert.strictEqual(DATA.COUNTRIES['Thailand'].zone, 'tropical');
assert.strictEqual(DATA.COUNTRIES['Egypt'].zone, 'subtropical');
assert.strictEqual(DATA.COUNTRIES['Japan'].zone, 'temperate');
assert.strictEqual(DATA.COUNTRIES['Iceland'].zone, 'subarctic');
assert.strictEqual(DATA.COUNTRIES['Hawaii (US)'].zone, 'tropical');
assert(DATA.COUNTRIES['Hawaii (US)'].altitude.en.includes('Mauna Kea'));
assert.strictEqual(DATA.COUNTRIES['French Guiana'].zone, 'tropical');
assert.strictEqual(DATA.COUNTRIES['French Guiana'].yf, 'required');
assert.strictEqual(DATA.COUNTRIES['France'].zone, 'temperate');
assert(WORLD_PATHS['GF'] && WORLD_PATHS['FR'], 'French Guiana must have its own polygon separate from France');

let polyCount = 0, pinCount = 0;
names.forEach((n) => {
  const c = DATA.COUNTRIES[n];
  assert(c.iso && c.th && c.reg && DATA.REGION_VIEWBOX[c.reg], `${n} must have iso, Thai name, and valid region`);
  assert(DATA.CLIMATE_ZONES[c.zone], `${n} must map to a valid climate zone`);
  if (WORLD_PATHS[c.iso]) polyCount += 1;
  else { assert(c.pin === 1, `${n} without polygon must be flagged as clickable pin`); pinCount += 1; }
  const [x, y] = DATA.proj(c.ll);
  assert(x >= 0 && x <= 720 && y >= 0 && y <= 360, `${n} must project inside world coordinates`);
});
assert.strictEqual(polyCount, 174);
assert.strictEqual(pinCount, 31);
assert.strictEqual(DATA.nearestCountry(-35, 50), null);

// 6. Primary-source WHO GHO disease prevalence & clinical audit regression checks
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Ghana'], 'yf').tier, 'high');
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Brazil'], 'yf').tier, 'mod');
assert(DATA.diseasePrevalence(DATA.COUNTRIES['Brazil'], 'yf').label.includes('WHO'));
assert(DATA.diseasePrevalence(DATA.COUNTRIES['Canada'], 'yf').label.includes('imported'), 'Non-endemic YF WHO case must be labeled imported');
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Thailand'], 'yf').tier, 'low');
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Japan'], 'yf').tier, 'none');
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Pakistan'], 'typhoid').tier, 'high');
assert(DATA.diseasePrevalence(DATA.COUNTRIES['Pakistan'], 'typhoid').label.includes('CDC/WHO'));
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Hawaii (US)'], 'rabies').tier, 'none');
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Ghana'], 'malaria').tier, 'high');
assert(DATA.diseasePrevalence(DATA.COUNTRIES['Ghana'], 'malaria').label.includes('/1,000 at risk (WHO'));
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Thailand'], 'malaria').tier, 'mod');
assert(DATA.diseasePrevalence(DATA.COUNTRIES['India'], 'je').label.includes('WHO'));
assert(findVx(DATA.vaccines(DATA.COUNTRIES['Ghana'], baseTrip(), basePt()), 'yf').prev.tier === 'high');

assert.strictEqual(DATA.malaria(DATA.COUNTRIES['Suriname'], baseTrip({ rural: true }), basePt()).need, false, 'Suriname WHO malaria-free 2025');
assert.strictEqual(DATA.malaria(DATA.COUNTRIES['Timor-Leste'], baseTrip({ rural: true }), basePt()).need, false, 'Timor-Leste WHO malaria-free 2025');
assert.strictEqual(DATA.malaria(DATA.COUNTRIES['North Korea'], baseTrip({ rural: true }), basePt()).res, 'cqs', 'North Korea southern CQS malaria');
assert.strictEqual(DATA.malaria(DATA.COUNTRIES['Bhutan'], baseTrip({ rural: false }), basePt()).need, false, 'Bhutan urban/highland needs no routine chemoprophylaxis');
assert(tdMild.steps.some((s) => s.includes('8 mg/day OTC')), 'Loperamide OTC 8 mg/day cap must be stated');
assert.strictEqual(DATA.altitudeRisk(baseTrip({ elev: 2750, fast: true })), 'moderate');
assert.strictEqual(DATA.altitudeRisk(baseTrip({ elev: 3450, fast: true })), 'high');
assert(findVx(hajjVx, 'meningo').why.includes('age ≥1 yr') && findVx(hajjVx, 'meningo').why.includes('3 yr'));
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Mexico'], 'rabies').tier, 'none', 'Mexico WHO dog-rabies free');
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Poland'], 'rabies').tier, 'none', 'EU Poland dog-rabies free');
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Argentina'], 'rabies').tier, 'none', 'Argentina CDC low-risk dog rabies');
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Taiwan'], 'rabies').tier, 'none', 'Taiwan canine rabies-free');
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['United Arab Emirates'], 'rabies').tier, 'high', 'UAE on CDC high-risk dog rabies list');
assert.strictEqual(DATA.diseasePrevalence(DATA.COUNTRIES['Thailand'], 'rabies').tier, 'high');
const beltCount = Object.values(DATA.COUNTRIES).filter((c) => c.meningo === 'belt').length;
assert.strictEqual(beltCount, 26, `WHO African Meningitis Belt must have 26 countries, got ${beltCount}`);
assert.strictEqual(DATA.malaria(DATA.COUNTRIES['Haiti'], baseTrip({ days: 90 }), basePt({ pregnant: true })).options[0].key, 'cq', 'Chloroquine must be first choice for long/pregnant CQS stays');
assert.strictEqual(DATA.malaria(DATA.COUNTRIES['Iran'], baseTrip({ rural: false }), basePt()).need, false, 'Tehran/urban Iran needs no malaria prophylaxis');

const dataSrc = fs.readFileSync(path.join(SRC, 'data.js'), 'utf8');
const curBlock = dataSrc.slice(dataSrc.indexOf('const CURATED = {'), dataSrc.indexOf('function climateZone'));
const curKeys = [...curBlock.matchAll(/^\s{4}(?:'([^']+)'|"([^"]+)"):\s*\{/gm)].map((m) => m[1] || m[2]);
curKeys.forEach((k) => assert(DATA.COUNTRIES[k] && DATA.COUNTRIES[k].curated, `Orphan CURATED key not matched in WORLD_BASE: ${k}`));
assert.strictEqual(DATA.malaria(DATA.COUNTRIES['Myanmar (Burma)'], baseTrip(), basePt()).need, true, 'CDC: all areas of Myanmar');
const jePreg = findVx(DATA.vaccines(DATA.COUNTRIES['Thailand'], baseTrip({ rural: true, rainy: true }), basePt({ pregnant: true, depart: 10 })), 'je');
assert(jePreg.why.includes('contraindicated') && !jePreg.why.includes('single-dose live CD-JEV'), 'Live JE vaccine must be flagged contraindicated in pregnancy');
const altPreg = DATA.altitudeAdvice('moderate', 'en', basePt({ pregnant: true }));
const altRenal = DATA.altitudeAdvice('high', 'en', basePt({ renal: true }));
assert(altPreg.includes('avoid acetazolamide') && altRenal.includes('metabolic acidosis'), 'Altitude advice must warn for pregnancy and severe renal impairment');
const tdMod = DATA.td({ sev: 'moderate', asia: true, blood: false, fever: false, dehydr: false, persist: false, pregnant: false });
const tdSev = DATA.td({ sev: 'severe', asia: false, blood: false, fever: false, dehydr: false, persist: false, pregnant: false });
assert(!tdMod.steps.some((s) => s.includes('as above')) && tdMod.steps.some((s) => s.includes('8 mg/day OTC')), 'TD moderate must state full loperamide dosing');
assert(tdSev.steps.some((s) => s.includes('8 mg/day OTC')), 'TD severe non-invasive must state full loperamide dosing');

const clampVb = ([x, y, w, h]) => {
  const ar = 720 / 295, W = Math.min(720, Math.max(48, w, (h || 0) * ar)), H = W / ar;
  const cx = x + w / 2, cy = y + (h || H) / 2;
  return [Math.max(0, Math.min(720 - W, cx - W / 2)), Math.max(15, Math.min(310 - H, cy - H / 2)), W, H];
};
names.forEach((n) => {
  const c = DATA.COUNTRIES[n];
  if (c.reg === 'oc' && c.ll[0] < -100) return;
  const vb = clampVb(DATA.REGION_VIEWBOX[c.reg]);
  const [x, y] = DATA.proj(c.ll);
  assert(x >= vb[0] && x <= vb[0] + vb[2] && y >= vb[1] && y <= vb[1] + vb[3], `${n} (${c.reg}) falls outside REGION_VIEWBOX`);
});
assert.strictEqual(findVx(DATA.vaccines(DATA.COUNTRIES['Saudi Arabia'], baseTrip({ pilgrim: true }), basePt({ age: 0.5 })), 'meningo').level, 'not needed', 'Infants <1 yr are exempt from Saudi Hajj MenACWY mandate');
assert(DATA.diseasePrevalence(DATA.COUNTRIES['Cambodia'], 'malaria').label.includes('<0.1/1,000'), 'Endemic malaria with WHO 0/1,000 must display <0.1/1,000');
assert(DATA.diseasePrevalence(DATA.COUNTRIES['Vietnam'], 'malaria').label.includes('<0.1/1,000'), 'Endemic malaria Vietnam must display <0.1/1,000');
// 7. Patient-factor safety regressions (audit of 2026-11-28)
const steps = (o, l) => DATA.td(Object.assign({ sev: 'moderate', asia: false, blood: false, fever: false, dehydr: false, persist: false }, o), l).steps.join(' ');
['en', 'th'].forEach((l) => {
  assert(!/ciprofloxacin/i.test(steps({ pregnant: true }, l)), 'No ciprofloxacin in pregnancy');
  assert(!/bismuth/i.test(steps({ pregnant: true, sev: 'mild' }, l) + steps({ age: 8, sev: 'mild' }, l) + steps({ age: 15, sev: 'mild' }, l) + steps({ renal: true, sev: 'mild' }, l)), 'No bismuth in pregnancy, children or renal impairment');
  ['mild', 'moderate', 'severe'].forEach((sev) => {
    const kid = steps({ age: 1, sev }, l);
    assert(!/ciprofloxacin|rifaximin|4 mg|1 g/i.test(kid), `No adult regimen for a 1-year-old (${l} ${sev}): ${kid}`);
  });
  assert(steps({ age: 8 }, l).includes('10 mg/kg'), 'Child azithromycin is weight-based');
});
assert(/ciprofloxacin/i.test(steps({ age: 30 })), 'Adult non-Asia options unchanged');
const am = (s, p) => { const r = DATA.ams(Object.assign({ ataxia: false, breath: false, headache: true, sev: 'severe', worse: false }, s), 'en', p); return r.alert.concat(r.steps).join(' '); };
assert(!/250 mg twice daily|4 mg every/.test(am({}, { age: 8 })) && am({}, { age: 8 }).includes('2.5 mg/kg'), 'Child AMS dosing');
assert(!/250 mg|4 mg every/.test(am({}, { pregnant: true })) && !/ibuprofen for/i.test(am({ sev: 'mild' }, { pregnant: true })), 'Pregnancy AMS');
assert(am({ sev: 'mild' }, { renal: true }).includes('Avoid acetazolamide'), 'Renal AMS');
assert(!/Dexamethasone 8 mg/.test(am({ ataxia: true }, { age: 8 })) && !/30 mg/.test(am({ breath: true }, { age: 8 })), 'No adult rescue doses for a child');
assert(am({ ataxia: true }, { age: 30 }).includes('Dexamethasone 8 mg'));
assert(DATA.altitudeAdvice('moderate', 'en', { age: 8 }).includes('1.25 mg/kg'));
assert(!DATA.altitudeAdvice('high', 'en', { renal: true }).includes('125 mg'), 'No acetazolamide regimen in renal impairment');
assert.strictEqual(DATA.altitudeRisk(baseTrip({ elev: 3000, fast: true, prior: 'ams' })), 'high');
assert.strictEqual(DATA.altitudeRisk(baseTrip({ elev: 2700, prior: 'ams' })), 'moderate');

const rab = (p) => findVx(DATA.vaccines(DATA.COUNTRIES['India'], baseTrip(), basePt(p)), 'rabies').why;
assert(rab({}).includes('no RIG') && rab({}).includes('completed series') && rab({}).includes('3 years'));
assert(!rab({ immuno: true }).includes('no RIG') && rab({ immuno: true }).includes('including RIG'));
assert(rab({ depart: 3 }).includes('do not count as pre-immunised'));

['outdoor', 'remote'].forEach((k) => assert.strictEqual(DATA.malaria(DATA.COUNTRIES['South Africa'], baseTrip({ [k]: true }), basePt()).need, true, k + ' counts as rural exposure'));
DATA.malaria(DATA.COUNTRIES['Kenya'], baseTrip(), basePt({ age: 3 })).options.forEach((o) => assert(/^Child/.test(o.dose), 'Child malaria dose: ' + o.name));
['Saudi Arabia', 'Russia', 'Brunei'].forEach((n) => assert.strictEqual(DATA.COUNTRIES[n].typhoid, 'mod', n + ' typhoid'));
const baby = DATA.vaccines(DATA.COUNTRIES['Ghana'], baseTrip(), basePt({ age: 0.1 }));
['hepa', 'yf', 'typhoid', 'meningo'].forEach((id) => assert.strictEqual(findVx(baby, id).level, 'underage', id + ' underage'));
assert.strictEqual(findVx(DATA.vaccines(DATA.COUNTRIES['Thailand'], baseTrip({ days: 20 }), basePt()), 'je').level, 'consider');
assert(!findVx(DATA.vaccines(DATA.COUNTRIES['India'], baseTrip({ days: 45 }), basePt({ age: 8 })), 'je').why.includes('7–28'));
['en', 'th'].forEach((l) => {
  Object.values(DATA.TEXT[l].destVals).forEach((x) => assert(x));
  DATA.REF_GROUPS.forEach((g) => g.keys.forEach((k) => assert(DATA.REFERENCES.some((r) => r.key === k) && DATA.TEXT[l].refUsed[k], 'reference ' + k)));
});
assert.strictEqual(DATA.REFERENCES.length, DATA.REF_GROUPS.reduce((n, g) => n + g.keys.length, 0));
// CDC country data (checked 2026-11-28)
['Burkina Faso', 'Benin', 'South Sudan'].forEach((n) => assert.strictEqual(DATA.COUNTRIES[n].yf, 'required', n));
['Nigeria', 'Liberia'].forEach((n) => assert(DATA.COUNTRIES[n].yf === 'recommended' && DATA.COUNTRIES[n].yfNote && DATA.COUNTRIES[n].yfFromRisk, n));
['Cambodia', 'Zambia', 'Albania'].forEach((n) => assert(DATA.COUNTRIES[n].yfFromRisk, n + ' certificate'));
['Laos', 'Bhutan', 'Tunisia', 'Afghanistan'].forEach((n) => assert(!DATA.COUNTRIES[n].yfFromRisk, n + ' no certificate'));
assert(DATA.COUNTRIES['Brunei'].rabies && DATA.COUNTRIES['Russia'].je && DATA.COUNTRIES['Singapore'].je);
['Dominican Republic', 'Ethiopia', 'Zimbabwe'].forEach((n) => assert.strictEqual(DATA.malaria(DATA.COUNTRIES[n], baseTrip(), basePt()).need, true, n + ' cities/resorts at risk'));
assert.strictEqual(DATA.malaria(DATA.COUNTRIES['Bhutan'], baseTrip({ rural: true }), basePt()).need, false, 'Bhutan avoidance only');
Object.entries(DATA.COUNTRIES).forEach(([n, c]) => {
  if (c.malaria) assert(!/verify|check the CDC/i.test(c.malaria.where.en) && c.malaria.where.th, n + ' needs named malaria areas');
  ['en', 'th'].forEach((l) => { DATA.vaccines(c, baseTrip({ rural: true }), basePt(), l).forEach((v) => assert(v.why && !v.why.includes('undefined'), n + ' ' + v.id)); DATA.malaria(c, baseTrip({ rural: true }), basePt(), l); });
});
assert(am({ ataxia: true }, { age: 8 }).includes('0.15 mg/kg'));
assert(rab({}).includes('days 0 and 3') && rab({}).includes('within 6 months'));
assert(rab({ immuno: true }).includes('intramuscular') && rab({ immuno: true }).includes('Thai DDC 2021'));
assert(rab({ pregnant: true }).includes('not a contraindication'));
console.log('✓ Patient-factor safety regressions passed');
console.log(`✓ Clinical algorithms, WHO GHO prevalence layers & all audit checks passed (${polyCount} polygons + ${pinCount} island pins = ${names.length})`);
