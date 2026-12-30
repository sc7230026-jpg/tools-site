import { test } from "node:test";
import assert from "node:assert/strict";
import {
  calculateRmd,
  distributionPeriod,
  rmdStartAge,
  sanitizeRmdInputs,
  UNIFORM_LIFETIME_TABLE,
} from "../src/lib/rmd.ts";

const near = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `expected ${actual} to be within ${tolerance} of ${expected}`,
  );

test("Uniform Lifetime Table spot values (2022+ table)", () => {
  assert.equal(distributionPeriod(72), 27.4);
  assert.equal(distributionPeriod(73), 26.5);
  assert.equal(distributionPeriod(74), 25.5);
  assert.equal(distributionPeriod(75), 24.6);
  assert.equal(distributionPeriod(80), 20.2);
  assert.equal(distributionPeriod(85), 16.0);
  assert.equal(distributionPeriod(90), 12.2);
  assert.equal(distributionPeriod(100), 6.4);
  assert.equal(distributionPeriod(120), 2.0);
  assert.equal(distributionPeriod(125), 2.0); // 120 and over
  assert.equal(distributionPeriod(71), null); // below the table
});

test("table covers ages 72-120 once each, periods strictly decreasing", () => {
  assert.equal(UNIFORM_LIFETIME_TABLE.length, 49);
  UNIFORM_LIFETIME_TABLE.forEach((row, i) => {
    assert.equal(row.age, 72 + i);
    if (i > 0) {
      assert.ok(
        row.distributionPeriod <
          UNIFORM_LIFETIME_TABLE[i - 1].distributionPeriod,
        `period at ${row.age} should be below the previous age`,
      );
    }
  });
});

test("start age by birth year (SECURE 2.0)", () => {
  assert.equal(rmdStartAge(1951), 73);
  assert.equal(rmdStartAge(1959), 73);
  assert.equal(rmdStartAge(1960), 75);
  assert.equal(rmdStartAge(1975), 75);
  assert.equal(rmdStartAge(1950), 72); // already started under earlier law
});

test("worked example: born 1951, age 75 in 2026, $500,000 prior balance", () => {
  const r = calculateRmd({
    birthYear: 1951,
    distributionYear: 2026,
    priorDec31Balance: 500_000,
  });
  assert.equal(r.ageReached, 75);
  assert.equal(r.startAge, 73);
  assert.equal(r.firstRmdYear, 2024);
  assert.equal(r.isRequired, true);
  assert.equal(r.distributionPeriod, 24.6);
  near(r.rmdAmount, 20_325.2, 0.01);
  near(r.percentOfBalance, 4.07, 0.01);
  near(r.monthlyEquivalent, 1_693.77, 0.01);
  assert.equal(r.firstYearRmdOnThisBalance, null);
});

test("same balance at 73 and 80 (page figures)", () => {
  const at73 = calculateRmd({
    birthYear: 1953,
    distributionYear: 2026,
    priorDec31Balance: 500_000,
  });
  assert.equal(at73.ageReached, 73);
  near(at73.rmdAmount, 18_867.92, 0.01);

  const at80 = calculateRmd({
    birthYear: 1946,
    distributionYear: 2026,
    priorDec31Balance: 500_000,
  });
  assert.equal(at80.ageReached, 80);
  near(at80.rmdAmount, 24_752.48, 0.01);
});

test("not yet required: born 1960 waits until 75 in 2035", () => {
  const r = calculateRmd({
    birthYear: 1960,
    distributionYear: 2026,
    priorDec31Balance: 500_000,
  });
  assert.equal(r.ageReached, 66);
  assert.equal(r.startAge, 75);
  assert.equal(r.firstRmdYear, 2035);
  assert.equal(r.isRequired, false);
  assert.equal(r.rmdAmount, 0);
  assert.equal(r.percentOfBalance, 0);
  // First RMD preview uses the age-75 period on the same balance.
  near(r.firstYearRmdOnThisBalance ?? 0, 500_000 / 24.6, 0.01);
});

test("born 1959 starts at 73 in 2032, not 75", () => {
  const r = calculateRmd({
    birthYear: 1959,
    distributionYear: 2032,
    priorDec31Balance: 265_000,
  });
  assert.equal(r.ageReached, 73);
  assert.equal(r.isRequired, true);
  assert.equal(r.distributionPeriod, 26.5);
  near(r.rmdAmount, 10_000, 0.01);
});

test("inputs are clamped, never NaN", () => {
  const s = sanitizeRmdInputs({
    birthYear: Number.NaN,
    distributionYear: 99_999,
    priorDec31Balance: -50_000,
  });
  assert.equal(s.birthYear, 1900);
  assert.equal(s.distributionYear, 2200);
  assert.equal(s.priorDec31Balance, 0);

  const r = calculateRmd({
    birthYear: 1951,
    distributionYear: 2026,
    priorDec31Balance: Number.NaN,
  });
  assert.equal(r.rmdAmount, 0);
  assert.ok(Number.isFinite(r.percentOfBalance));
  assert.ok(Number.isFinite(r.monthlyEquivalent));
});
