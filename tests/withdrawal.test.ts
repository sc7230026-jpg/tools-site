import { test } from "node:test";
import assert from "node:assert/strict";
import {
  calculateWithdrawal,
  compareLoan,
  maxLoanAmount,
  sanitizeLoanInputs,
  sanitizeWithdrawalInputs,
  type WithdrawalInputs,
} from "../src/lib/withdrawal.ts";

const defaults: WithdrawalInputs = {
  grossAmount: 20_000,
  federalTaxRatePercent: 22,
  exception: "none",
  withholdingRatePercent: 20,
};

const near = (actual: number, expected: number, tolerance = 0.01) =>
  assert.ok(
    Math.abs(actual - expected) <= tolerance,
    `expected ${actual} to be within ${tolerance} of ${expected}`,
  );

test("worked example: $20,000 at 22% under 59.5, no exception", () => {
  const r = calculateWithdrawal(defaults);
  assert.equal(r.federalIncomeTax, 4_400);
  assert.equal(r.exemptAmount, 0);
  assert.equal(r.penaltyBase, 20_000);
  assert.equal(r.earlyPenalty, 2_000);
  assert.equal(r.totalTaxOwed, 6_400);
  assert.equal(r.withholding, 4_000);
  assert.equal(r.netReceivedNow, 16_000);
  assert.equal(r.additionalDue, 2_400);
  assert.equal(r.refund, 0);
  assert.equal(r.netAfterTax, 13_600);
  assert.equal(r.effectiveRatePercent, 32);
});

test("full exceptions remove the penalty but not the income tax", () => {
  for (const exception of [
    "age-59-half",
    "rule-of-55",
    "disability",
    "sepp",
  ] as const) {
    const r = calculateWithdrawal({ ...defaults, exception });
    assert.equal(r.exemptAmount, 20_000, exception);
    assert.equal(r.penaltyBase, 0, exception);
    assert.equal(r.earlyPenalty, 0, exception);
    assert.equal(r.federalIncomeTax, 4_400, exception);
    assert.equal(r.totalTaxOwed, 4_400, exception);
    // 20% withheld ($4,000) vs $4,400 owed: $400 still due.
    assert.equal(r.additionalDue, 400, exception);
    assert.equal(r.netAfterTax, 15_600, exception);
  }
});

test("capped exceptions: penalty applies only above the exempt portion", () => {
  const emergency = calculateWithdrawal({ ...defaults, exception: "emergency" });
  assert.equal(emergency.exemptAmount, 1_000);
  assert.equal(emergency.penaltyBase, 19_000);
  assert.equal(emergency.earlyPenalty, 1_900);

  const birth = calculateWithdrawal({
    ...defaults,
    exception: "birth-adoption",
  });
  assert.equal(birth.exemptAmount, 5_000);
  assert.equal(birth.penaltyBase, 15_000);
  assert.equal(birth.earlyPenalty, 1_500);

  // Withdrawal below the cap is fully exempt.
  const small = calculateWithdrawal({
    ...defaults,
    grossAmount: 800,
    exception: "emergency",
  });
  assert.equal(small.exemptAmount, 800);
  assert.equal(small.earlyPenalty, 0);
});

test("withholding above tax owed comes back as a refund", () => {
  // 12% rate, age 59.5+: owed $2,400, withheld $4,000 -> $1,600 refund.
  const r = calculateWithdrawal({
    ...defaults,
    federalTaxRatePercent: 12,
    exception: "age-59-half",
  });
  assert.equal(r.totalTaxOwed, 2_400);
  assert.equal(r.withholding, 4_000);
  assert.equal(r.refund, 1_600);
  assert.equal(r.additionalDue, 0);
  assert.equal(r.netReceivedNow, 16_000);
  assert.equal(r.netAfterTax, 17_600);
});

test("no mandatory withholding: full gross received, all tax due at filing", () => {
  const r = calculateWithdrawal({ ...defaults, withholdingRatePercent: 0 });
  assert.equal(r.withholding, 0);
  assert.equal(r.netReceivedNow, 20_000);
  assert.equal(r.additionalDue, 6_400);
  assert.equal(r.refund, 0);
});

test("FAQ example: $10,000 at 22% and at 12%", () => {
  const at22 = calculateWithdrawal({ ...defaults, grossAmount: 10_000 });
  assert.equal(at22.totalTaxOwed, 3_200);
  assert.equal(at22.netAfterTax, 6_800);
  assert.equal(at22.netReceivedNow, 8_000);
  assert.equal(at22.additionalDue, 1_200);

  const at12 = calculateWithdrawal({
    ...defaults,
    grossAmount: 10_000,
    federalTaxRatePercent: 12,
  });
  assert.equal(at12.totalTaxOwed, 2_200);
  assert.equal(at12.netAfterTax, 7_800);
});

test("loan cap: 50% branch, $50,000 branch, and the $10,000 floor", () => {
  assert.equal(maxLoanAmount(80_000), 40_000); // 50% of vested
  assert.equal(maxLoanAmount(40_000), 20_000); // IRS FAQ example
  assert.equal(maxLoanAmount(120_000), 50_000); // dollar cap
  assert.equal(maxLoanAmount(15_000), 10_000); // floor: 50% is only $7,500
  assert.equal(maxLoanAmount(20_000), 10_000); // 50% equals the floor
  assert.equal(maxLoanAmount(8_000), 8_000); // never more than the balance
  assert.equal(maxLoanAmount(0), 0);
});

test("loan payment amortization and interest paid to self", () => {
  const loan = compareLoan({
    vestedBalance: 80_000,
    loanAmount: 20_000,
    annualRatePercent: 9,
    termYears: 5,
    expectedReturnPercent: 7,
  });
  assert.equal(loan.maxLoan, 40_000);
  assert.equal(loan.wasCapped, false);
  assert.equal(loan.termMonths, 60);
  near(loan.monthlyPayment, 415.17, 0.01);
  near(loan.totalRepaid, 24_910.03, 0.05);
  near(loan.totalInterestToSelf, 4_910.03, 0.05);
  // 9% paid to yourself beats the 7% assumed return, so the estimated
  // "lost growth" is negative under this model.
  near(loan.valueIfStayedInvested, 28_352.51, 0.05);
  near(loan.valueOfRepaymentsReinvested, 29_723.02, 0.05);
  near(loan.estimatedLostGrowth, -1_370.51, 0.05);
});

test("lost growth is positive when the market return beats the loan rate", () => {
  const loan = compareLoan({
    vestedBalance: 80_000,
    loanAmount: 20_000,
    annualRatePercent: 5,
    termYears: 5,
    expectedReturnPercent: 10,
  });
  assert.ok(loan.estimatedLostGrowth > 0);
  assert.ok(loan.valueIfStayedInvested > loan.valueOfRepaymentsReinvested);
});

test("loan amount above the cap is clamped and flagged", () => {
  const loan = compareLoan({
    vestedBalance: 30_000,
    loanAmount: 50_000,
    annualRatePercent: 9,
    termYears: 5,
    expectedReturnPercent: 7,
  });
  assert.equal(loan.maxLoan, 15_000);
  assert.equal(loan.loanAmount, 15_000);
  assert.equal(loan.wasCapped, true);
});

test("zero-rate loan divides evenly; zero loan is all zeros", () => {
  const loan = compareLoan({
    vestedBalance: 80_000,
    loanAmount: 12_000,
    annualRatePercent: 0,
    termYears: 1,
    expectedReturnPercent: 0,
  });
  assert.equal(loan.monthlyPayment, 1_000);
  assert.equal(loan.totalInterestToSelf, 0);
  assert.equal(loan.estimatedLostGrowth, 0);

  const none = compareLoan({
    vestedBalance: 0,
    loanAmount: 20_000,
    annualRatePercent: 9,
    termYears: 5,
    expectedReturnPercent: 7,
  });
  assert.equal(none.loanAmount, 0);
  assert.equal(none.monthlyPayment, 0);
  assert.ok(Number.isFinite(none.estimatedLostGrowth));
});

test("inputs are clamped, never NaN", () => {
  const w = sanitizeWithdrawalInputs({
    grossAmount: -5_000,
    federalTaxRatePercent: 500,
    exception: "bogus" as WithdrawalInputs["exception"],
    withholdingRatePercent: Number.NaN,
  });
  assert.equal(w.grossAmount, 0);
  assert.equal(w.federalTaxRatePercent, 50);
  assert.equal(w.exception, "none");
  assert.equal(w.withholdingRatePercent, 0);

  const r = calculateWithdrawal({
    grossAmount: Number.NaN,
    federalTaxRatePercent: Number.POSITIVE_INFINITY,
    exception: "none",
    withholdingRatePercent: 20,
  });
  assert.equal(r.grossAmount, 0);
  assert.equal(r.netAfterTax, 0);
  assert.equal(r.effectiveRatePercent, 0);

  const l = sanitizeLoanInputs({
    vestedBalance: -1,
    loanAmount: 999_999,
    annualRatePercent: 500,
    termYears: 30,
    expectedReturnPercent: Number.NaN,
  });
  assert.equal(l.vestedBalance, 0);
  assert.equal(l.loanAmount, 50_000);
  assert.equal(l.annualRatePercent, 30);
  assert.equal(l.termYears, 5);
  assert.equal(l.expectedReturnPercent, -5);
});
