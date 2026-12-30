/**
 * Pure 401(k) withdrawal + plan-loan engine.
 *
 * No React, no imports — unit-testable with `node --test`.
 *
 * Model assumptions (also disclosed in the UI):
 * - The gross amount is a fully taxable Traditional 401(k) distribution
 *   paid to the participant (not rolled over). Roth money, after-tax basis
 *   and state tax are not modeled.
 * - Federal income tax is one flat rate the user enters (their marginal or
 *   effective rate on this withdrawal), applied to the whole gross amount.
 *   In reality the withdrawal stacks on other income through the brackets.
 * - The 10% additional tax on early distributions (IRC §72(t)) applies to
 *   the taxable amount above any exempt portion. Age 59½+, Rule of 55,
 *   disability and SEPP exempt the whole amount; the emergency personal
 *   expense exception exempts up to $1,000 and the qualified birth or
 *   adoption exception up to $5,000, with the 10% applying above the cap.
 * - Withholding is a prepayment, not the tax itself: an eligible rollover
 *   distribution paid to the participant has a mandatory 20% federal
 *   withholding (it cannot be waived or reduced, only increased). The
 *   result compares that withholding with the estimated tax + penalty
 *   actually owed, giving an additional amount due or a refund at filing.
 * - Plan loan cap (IRC §72(p)): the lesser of $50,000 or the greater of
 *   $10,000 or 50% of the vested balance, and never more than the vested
 *   balance itself. Plans may set a lower limit, may not offer the $10,000
 *   floor, and the $50,000 is reduced by recent loan balances — none of
 *   that is modeled. Repayment is level monthly payments over at most
 *   5 years (longer terms for a principal-residence loan are not modeled).
 * - "Lost growth" compares, at the end of the loan term, the borrowed
 *   amount left invested at the assumed return versus the stream of loan
 *   repayments (principal + interest paid to yourself) reinvested monthly
 *   at the same assumed return as they come back.
 */

export type PenaltyException =
  | "none"
  | "age-59-half"
  | "rule-of-55"
  | "disability"
  | "sepp"
  | "emergency"
  | "birth-adoption";

/** Dollar cap on the penalty-exempt portion, where the exception has one. */
export const EXEMPTION_CAPS: Partial<Record<PenaltyException, number>> = {
  emergency: 1_000,
  "birth-adoption": 5_000,
};

export const EARLY_PENALTY_RATE_PERCENT = 10;
export const MANDATORY_WITHHOLDING_RATE_PERCENT = 20;
export const LOAN_DOLLAR_CAP = 50_000;
export const LOAN_FLOOR = 10_000;
export const LOAN_MAX_TERM_YEARS = 5;

const clamp = (value: number, min: number, max: number): number => {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
};

export interface WithdrawalInputs {
  /** Gross distribution paid to the participant, dollars. */
  grossAmount: number;
  /** Flat federal rate applied to the withdrawal, percent (22 = 22%). */
  federalTaxRatePercent: number;
  /** Which §72(t) exception, if any, covers this distribution. */
  exception: PenaltyException;
  /**
   * Federal withholding rate applied when the money is paid out, percent.
   * 20 for an eligible rollover distribution paid to the participant
   * (mandatory); 0 models a payment type with no mandatory withholding.
   */
  withholdingRatePercent: number;
}

export interface WithdrawalResult {
  grossAmount: number;
  federalIncomeTax: number;
  /** Portion of the distribution exempt from the 10% additional tax. */
  exemptAmount: number;
  /** Portion the 10% additional tax is charged on. */
  penaltyBase: number;
  earlyPenalty: number;
  /** Estimated federal income tax + 10% additional tax actually owed. */
  totalTaxOwed: number;
  /** Amount withheld when the distribution is paid. */
  withholding: number;
  /** Cash actually received at payout: gross − withholding. */
  netReceivedNow: number;
  /** Extra tax still to pay at filing (0 if withholding covered it). */
  additionalDue: number;
  /** Withholding refunded at filing (0 if more tax is due). */
  refund: number;
  /** What you keep once the tax bill is settled: gross − total owed. */
  netAfterTax: number;
  /** Total owed as a percent of the gross amount. */
  effectiveRatePercent: number;
}

export function sanitizeWithdrawalInputs(
  inputs: WithdrawalInputs,
): WithdrawalInputs {
  const exceptions: PenaltyException[] = [
    "none",
    "age-59-half",
    "rule-of-55",
    "disability",
    "sepp",
    "emergency",
    "birth-adoption",
  ];
  return {
    grossAmount: clamp(inputs.grossAmount, 0, 10_000_000),
    federalTaxRatePercent: clamp(inputs.federalTaxRatePercent, 0, 50),
    exception: exceptions.includes(inputs.exception)
      ? inputs.exception
      : "none",
    withholdingRatePercent: clamp(inputs.withholdingRatePercent, 0, 100),
  };
}

export function calculateWithdrawal(
  rawInputs: WithdrawalInputs,
): WithdrawalResult {
  const inputs = sanitizeWithdrawalInputs(rawInputs);
  const gross = inputs.grossAmount;

  const federalIncomeTax = gross * (inputs.federalTaxRatePercent / 100);

  const cap = EXEMPTION_CAPS[inputs.exception];
  const exemptAmount =
    inputs.exception === "none"
      ? 0
      : cap === undefined
        ? gross
        : Math.min(gross, cap);
  const penaltyBase = Math.max(0, gross - exemptAmount);
  const earlyPenalty = penaltyBase * (EARLY_PENALTY_RATE_PERCENT / 100);

  const totalTaxOwed = federalIncomeTax + earlyPenalty;
  const withholding = gross * (inputs.withholdingRatePercent / 100);
  const settlement = withholding - totalTaxOwed;

  return {
    grossAmount: gross,
    federalIncomeTax,
    exemptAmount,
    penaltyBase,
    earlyPenalty,
    totalTaxOwed,
    withholding,
    netReceivedNow: gross - withholding,
    additionalDue: settlement < 0 ? -settlement : 0,
    refund: settlement > 0 ? settlement : 0,
    netAfterTax: gross - totalTaxOwed,
    effectiveRatePercent: gross > 0 ? (totalTaxOwed / gross) * 100 : 0,
  };
}

/**
 * Maximum plan loan under IRC §72(p): the lesser of $50,000 or the greater
 * of $10,000 or 50% of the vested balance — capped at the vested balance,
 * since you cannot borrow more than the account holds. A plan may set a
 * lower limit and is not required to offer the $10,000 floor.
 */
export function maxLoanAmount(vestedBalance: number): number {
  const vested = clamp(vestedBalance, 0, 100_000_000);
  return Math.min(
    vested,
    LOAN_DOLLAR_CAP,
    Math.max(LOAN_FLOOR, vested * 0.5),
  );
}

export interface LoanInputs {
  /** Vested account balance, dollars. */
  vestedBalance: number;
  /** Amount to borrow, dollars (clamped to the maximum loan). */
  loanAmount: number;
  /** Loan interest rate, percent per year (paid to your own account). */
  annualRatePercent: number;
  /** Repayment term in years, 1–5. */
  termYears: number;
  /** Assumed investment return while the money is out, percent per year. */
  expectedReturnPercent: number;
}

export interface LoanResult {
  maxLoan: number;
  /** Loan amount after clamping to the maximum. */
  loanAmount: number;
  /** True when the requested amount exceeded the maximum loan. */
  wasCapped: boolean;
  termMonths: number;
  monthlyPayment: number;
  totalRepaid: number;
  /** Interest repaid into your own account over the term. */
  totalInterestToSelf: number;
  /** Value at term end if the borrowed amount had stayed invested. */
  valueIfStayedInvested: number;
  /** Value at term end of the repayments, reinvested as they arrive. */
  valueOfRepaymentsReinvested: number;
  /**
   * Estimated growth given up versus staying invested. Can be negative
   * when the loan rate paid to yourself beats the assumed market return.
   */
  estimatedLostGrowth: number;
}

export function sanitizeLoanInputs(inputs: LoanInputs): LoanInputs {
  return {
    vestedBalance: clamp(inputs.vestedBalance, 0, 100_000_000),
    loanAmount: clamp(inputs.loanAmount, 0, LOAN_DOLLAR_CAP),
    annualRatePercent: clamp(inputs.annualRatePercent, 0, 30),
    termYears: clamp(Math.round(inputs.termYears), 1, LOAN_MAX_TERM_YEARS),
    expectedReturnPercent: clamp(inputs.expectedReturnPercent, -5, 30),
  };
}

export function compareLoan(rawInputs: LoanInputs): LoanResult {
  const inputs = sanitizeLoanInputs(rawInputs);
  const maxLoan = maxLoanAmount(inputs.vestedBalance);
  const loanAmount = Math.min(inputs.loanAmount, maxLoan);
  const termMonths = inputs.termYears * 12;

  const monthlyRate = inputs.annualRatePercent / 100 / 12;
  const monthlyPayment =
    loanAmount === 0
      ? 0
      : monthlyRate === 0
        ? loanAmount / termMonths
        : (loanAmount * monthlyRate) /
          (1 - Math.pow(1 + monthlyRate, -termMonths));
  const totalRepaid = monthlyPayment * termMonths;

  const monthlyReturn = inputs.expectedReturnPercent / 100 / 12;
  const valueIfStayedInvested =
    loanAmount * Math.pow(1 + monthlyReturn, termMonths);
  const valueOfRepaymentsReinvested =
    monthlyReturn === 0
      ? totalRepaid
      : monthlyPayment *
        ((Math.pow(1 + monthlyReturn, termMonths) - 1) / monthlyReturn);

  return {
    maxLoan,
    loanAmount,
    wasCapped: inputs.loanAmount > maxLoan,
    termMonths,
    monthlyPayment,
    totalRepaid,
    totalInterestToSelf: totalRepaid - loanAmount,
    valueIfStayedInvested,
    valueOfRepaymentsReinvested,
    estimatedLostGrowth: valueIfStayedInvested - valueOfRepaymentsReinvested,
  };
}
