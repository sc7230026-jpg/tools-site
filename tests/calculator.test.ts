import { test } from "node:test";
import assert from "node:assert/strict";
import {
  electiveDeferralLimit,
  project401k,
  sanitizeInputs,
  type CalculatorInputs,
} from "../src/lib/calculator.ts";

const defaults: CalculatorInputs = {
  currentAge: 30,
  retirementAge: 65,
  currentSavings: 25_000,
  monthlyContribution: 800,
  annualSalary: 95_000,
  employerMatchRate: 50,
  employerMatchLimitPercent: 6,
  expectedReturnPercent: 7,
  inflationPercent: 2.5,
  salaryGrowthPercent: 3,
  isRoth: false,
  retirementTaxRatePercent: 22,
};

const near = (actual: number, expected: number, tolerance = 1) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `expected ${actual} to be within ${tolerance} of ${expected}`,
  );

test("off-by-one: headline total equals final chart point, years counted once", () => {
  const r = project401k(defaults);
  assert.equal(r.isValid, true);
  assert.equal(r.years, 35);
  // Today (age 30) plus one point per year through retirement (age 65).
  assert.equal(r.data.length, 36);
  assert.equal(r.data[0].age, 30);
  assert.equal(r.data[35].age, 65);
  assert.equal(r.totalBalance, r.data[35].balance);
  assert.equal(r.totalContributed, r.data[35].contributions);
  // Known value for the default inputs (pre-tax, year-end contributions).
  near(r.totalBalance, 2_119_569, 1);
});

test("2026 elective deferral limits by age", () => {
  assert.equal(electiveDeferralLimit(30), 24_500);
  assert.equal(electiveDeferralLimit(49), 24_500);
  assert.equal(electiveDeferralLimit(50), 32_500);
  assert.equal(electiveDeferralLimit(59), 32_500);
  assert.equal(electiveDeferralLimit(60), 35_750);
  assert.equal(electiveDeferralLimit(63), 35_750);
  assert.equal(electiveDeferralLimit(64), 32_500);
});

test("contribution above the limit is capped under age 50, with a warning", () => {
  const r = project401k({
    ...defaults,
    monthlyContribution: 5_000, // $60,000/year entered
    annualSalary: 300_000,
    employerMatchRate: 0,
  });
  assert.equal(r.firstYearEmployeeContribution, 24_500);
  assert.ok(r.warnings.some((w) => w.kind === "elective-deferral"));
});

test("catch-up limit applies from age 50 and the higher limit at 60-63", () => {
  const at55 = project401k({
    ...defaults,
    currentAge: 55,
    monthlyContribution: 5_000,
    annualSalary: 300_000,
    employerMatchRate: 0,
  });
  assert.equal(at55.firstYearEmployeeContribution, 32_500);

  const at61 = project401k({
    ...defaults,
    currentAge: 61,
    retirementAge: 65,
    monthlyContribution: 5_000,
    annualSalary: 300_000,
    employerMatchRate: 0,
  });
  assert.equal(at61.firstYearEmployeeContribution, 35_750);
});

test("contribution cannot exceed salary", () => {
  const r = project401k({
    ...defaults,
    monthlyContribution: 2_000, // $24,000/year
    annualSalary: 20_000,
    employerMatchRate: 0,
  });
  assert.equal(r.firstYearEmployeeContribution, 20_000);
  assert.ok(r.warnings.some((w) => w.kind === "salary"));

  const zeroSalary = project401k({
    ...defaults,
    monthlyContribution: 800,
    annualSalary: 0,
    employerMatchRate: 0,
  });
  assert.equal(zeroSalary.firstYearEmployeeContribution, 0);
});

test("employer match formula and compensation cap", () => {
  // 50% match on up to 6% of $95,000 = 50% of $5,700 = $2,850.
  const r = project401k(defaults);
  assert.equal(r.firstYearEmployerMatch, 2_850);

  // Salary above the $360,000 compensation cap: 100% match on 10% of
  // capped compensation = $36,000, not 10% of $500,000.
  const capped = project401k({
    ...defaults,
    annualSalary: 500_000,
    monthlyContribution: 2_000, // $24,000, under the deferral limit
    employerMatchRate: 100,
    employerMatchLimitPercent: 10,
  });
  // Match base is the smaller of the employee contribution ($24,000)
  // and 10% of capped compensation ($36,000), so match = $24,000.
  assert.equal(capped.firstYearEmployerMatch, 24_000);
  assert.ok(capped.warnings.some((w) => w.kind === "compensation-cap"));
});

test("annual additions cap limits employer contributions", () => {
  // Employee $24,500 (non-catch-up) + employer would exceed $72,000,
  // so employer is capped at $72,000 - $24,500 = $47,500.
  const r = project401k({
    ...defaults,
    annualSalary: 360_000,
    monthlyContribution: 5_000,
    employerMatchRate: 200,
    employerMatchLimitPercent: 100,
  });
  assert.equal(r.firstYearEmployeeContribution, 24_500);
  assert.equal(r.firstYearEmployerMatch, 47_500);
  assert.ok(r.warnings.some((w) => w.kind === "annual-additions"));
});

test("Roth vs Traditional changes the after-tax result", () => {
  const traditional = project401k({ ...defaults, isRoth: false });
  const roth = project401k({ ...defaults, isRoth: true });

  // Same pre-tax account balance...
  assert.equal(traditional.totalBalance, roth.totalBalance);
  // ...but Traditional is reduced by the 22% retirement tax rate.
  near(traditional.afterTaxBalance, traditional.totalBalance * 0.78, 0.01);
  assert.equal(roth.afterTaxBalance, roth.totalBalance);
  assert.ok(roth.monthlyIncome > traditional.monthlyIncome);
  near(roth.monthlyIncome, 2_977, 1);
  near(traditional.monthlyIncome, 2_322, 1);
});

test("retirement age at or before current age is invalid, not NaN", () => {
  for (const [currentAge, retirementAge] of [
    [65, 65],
    [70, 65],
  ]) {
    const r = project401k({ ...defaults, currentAge, retirementAge });
    assert.equal(r.isValid, false);
    assert.equal(r.data.length, 0);
    assert.equal(r.totalBalance, 0);
    assert.ok(Number.isFinite(r.monthlyIncome));
  }
});

test("inputs are clamped to sane ranges", () => {
  const s = sanitizeInputs({
    ...defaults,
    currentAge: -5,
    retirementAge: 500,
    employerMatchRate: 10_000,
    expectedReturnPercent: 500,
    retirementTaxRatePercent: 90,
    annualSalary: Number.NaN,
  });
  assert.equal(s.currentAge, 0);
  assert.equal(s.retirementAge, 120);
  assert.equal(s.employerMatchRate, 200);
  assert.equal(s.expectedReturnPercent, 30);
  assert.equal(s.retirementTaxRatePercent, 50);
  assert.equal(s.annualSalary, 0);
});
