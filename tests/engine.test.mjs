import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const code = readFileSync(new URL("../js/outbreak.js", import.meta.url), "utf8");
const context = {
  console,
  Math,
  Date,
  Number,
  String,
  Object,
  Set,
  Array,
  JSON,
  parseInt
};
context.globalThis = context;
vm.createContext(context);
vm.runInContext(code, context);
const P = context.PathogenTF;
assert.ok(P, "PathogenTF should load without a document");

const DOMAINS = ["hair", "skin", "face", "skeletal", "hormonal", "voice", "neuro", "reproductive"];

const a = P.simulate(0x1a2b3c, "Male", 28, "East Asian");
const b = P.simulate(0x1a2b3c, "Male", 28, "East Asian");
assert.deepEqual(a.stages.map((stage) => stage.domain), b.stages.map((stage) => stage.domain));
assert.equal(a.fi.hair.color, b.fi.hair.color);
assert.equal(a.fi.bra, b.fi.bra);
assert.equal(a.fi.retention, b.fi.retention);
assert.equal(a.fi.ethnicity.label, "East Asian");

const other = P.simulate(0x1a2b3d, "Male", 28, "East Asian");
const sameStory = a.fi.hair.color === other.fi.hair.color
  && a.stages.map((stage) => stage.primary).join() === other.stages.map((stage) => stage.primary).join();
assert.equal(sameStory, false, "a different seed should be allowed to tell a different case");

for (let seed = 1; seed <= 60; seed++) {
  const sex = seed % 2 ? "Male" : "Female";
  const { fi, stages } = P.simulate(seed, sex, 18 + (seed % 40), seed % 5 === 0 ? "Korean" : "");
  assert.ok(stages.length >= 8 && stages.length <= 12, `seed ${seed} length ${stages.length}`);
  const seen = new Set(stages.map((stage) => stage.domain));
  for (const domain of DOMAINS) assert.ok(seen.has(domain), `seed ${seed} missing ${domain}`);
  for (const stage of stages) {
    assert.ok(stage.primary && stage.primary.length > 40, stage.domain);
    assert.ok(stage.secondary);
    assert.ok(stage.psych);
    if (fi.isMonster && stage.tier >= 3) assert.ok(stage.anomaly);
    if (!fi.isMonster) assert.equal(stage.anomaly, "");
  }
  assert.ok(fi.apparentAge >= 18 && fi.apparentAge <= 50);
  if (fi.targetGender === "Female") assert.match(fi.bra, /^\d{2}(AA|A|B|C|D|DD|E|F|G|H)$/);
  if (seed % 5 === 0) {
    assert.equal(fi.ethnicity.label, "Korean");
    assert.equal(fi.ethnicity.skinHint, "cool ivory to warm beige");
    assert.ok(fi.hair.color === "jet black" || fi.hair.color === "deep brown");
    assert.equal(fi.eye, "dark brown");
  }
}

assert.equal(P.calculateBraSize(90, 64), "30DD");
assert.equal(P.calculateBraSize(86, 66), "30D");
assert.equal(P.escapeHtml(`<img src=x onerror=alert(1)>`), "&lt;img src=x onerror=alert(1)&gt;");
assert.equal(P.validateIntake("", 28).field, "name");
assert.equal(P.validateIntake("Alex", 12).field, "age");
assert.equal(P.validateIntake("Alex", 17).field, "age");
assert.equal(P.validateIntake("Alex", 61).field, "age");
assert.equal(P.validateIntake("Alex", 18), null);
assert.equal(P.validateIntake("Alex", 60), null);

let monsters = 0;
for (let seed = 1; seed <= 80; seed++) {
  if (P.simulate(seed, "Female", 30, "").fi.isMonster) monsters += 1;
}
assert.ok(monsters > 0 && monsters < 40, `monster rate out of band: ${monsters}/80`);

console.log("engine tests passed");
