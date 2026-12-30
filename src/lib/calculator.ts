/**
 * Pure 401(k) projection engine.
 *
 * No React, no imports — unit-testable with `node --test`.
 *
 * Model assumptions (also disclosed in the UI):
 * - 2026 IRS limits are held constant for every projection year.
 * - Contributions are added at year-end, so they earn no return in the
 *   year they are made. The starting balance earns a full year of return.
 * - The monthly contribution stays fixed in dollar terms; salary growth
 *   raises the salary (and therefore the employer-match cap and the
 *   salary cap on contributions) each year.
 * - Chart/table points are the account balance BEFORE withdrawal tax.
 *   The after-tax figure applies the retirement tax rate to the whole
 *   Traditional balance; Roth withdrawals are modelled as tax-free.
 */

export const IRS_2026 = {
  /** Employee elective deferral limit, under age 50. */
  electiveDeferral: 24_500,
  /** Additional catch-up contribution, age 50+. */
  catchUp50: 8_000,
  /** Additional catch-up contribution, ages 60–63 (SECURE 2.0). */
  catchUp60to63: 11_250,
  /** Annual additions limit: employee (non-catch-up) + employer. */
  annualAdditions: 72_000,
  /** Compensation cap used for employer match calculations. */
  compensationCap: 360_000,
} as const;

/** Elective deferral limit for a saver of the given age (2026 figures). */
export function electiveDeferralLimit(age: number): number {
  if (age >= 60 && age <= 63) {
    return IRS_2026.electiveDeferral + IRS_2026.catchUp60to63; // $35,750
  }
  if (age >= 50) {
    return IRS_2026.electiveDeferral + IRS_2026.catchUp50; // $32,500
  }
  return IRS_2026.electiveDeferral; // $24,500
}

export interface CalculatorInputs {
  currentAge: number;
  retirementAge: number;
  currentSavings: number;
  monthlyContribution: number;
  annualSalary: number;
  /** Employer match rate, percent (50 = employer adds 50¢ per $1). */
  employerMatchRate: number;
  /** Match applies to contributions up to this percent of salary. */
  employerMatchLimitPercent: number;
  /** Expected nominal annual return, percent. */
  expectedReturnPercent: number;
  inflationPercent: number;
  salaryGrowthPercent: number;
  isRoth: boolean;
  /** Tax rate applied to Traditional withdrawals, percent. */
  retirementTaxRatePercent: number;
}

export interface ProjectionPoint {
  /** Years from now (0 = today). */
  year: number;
  age: number;
  /** Account balance before withdrawal tax. */
  balance: number;
  /** Starting savings + all employee and employer contributions so far. */
  contributions: number;
}

export type CapKind =
  | "elective-deferral"
  | "salary"
  | "annual-additions"
  | "compensation-cap";

export interface CapWarning {
  kind: CapKind;
  /** First age at which this cap reduced a contribution. */
  age: number;
  /** Human-readable explanation naming the limit that applied. */
  message: string;
}

export interface CalculatorResult {
  isValid: boolean;
  years: number;
  data: ProjectionPoint[];
  /** Pre-tax balance at retirement; equals the final chart/table point. */
  totalBalance: number;
  /** Balance after withdrawal tax (Traditional) or tax-free (Roth). */
  afterTaxBalance: number;
  /** Starting savings + employee + employer contributions. */
  totalContributed: number;
  /** totalBalance − totalContributed (can be negative). */
  growth: number;
  /** afterTaxBalance expressed in today's dollars. */
  inflationAdjusted: number;
  /** 4% rule on the inflation-adjusted after-tax balance, per month. */
  monthlyIncome: number;
  /** Employer match actually added in the first projection year. */
  firstYearEmployerMatch: number;
  /** Employee contribution actually allowed in the first year. */
  firstYearEmployeeContribution: number;
  warnings: CapWarning[];
}

const MAX_PROJECTION_YEARS = 100;
const MAX_SAFE_FINANCIAL = 1e15;

function clamp(value: number, min: number, max: number, fallback: number): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.min(max, Math.max(min, num));
}

/** Clamp every input to a sane range. Used by the UI and the engine. */
export function sanitizeInputs(inputs: CalculatorInputs): CalculatorInputs {
  return {
    currentAge: Math.round(clamp(inputs.currentAge, 0, 120, 30)),
    retirementAge: Math.round(clamp(inputs.retirementAge, 0, 120, 65)),
    currentSavings: clamp(inputs.currentSavings, 0, 1e9, 0),
    monthlyContribution: clamp(inputs.monthlyContribution, 0, 100_000, 0),
    annualSalary: clamp(inputs.annualSalary, 0, 10_000_000, 0),
    employerMatchRate: clamp(inputs.employerMatchRate, 0, 200, 0),
    employerMatchLimitPercent: clamp(inputs.employerMatchLimitPercent, 0, 100, 0),
    expectedReturnPercent: clamp(inputs.expectedReturnPercent, -20, 30, 7),
    inflationPercent: clamp(inputs.inflationPercent, -5, 20, 2.5),
    salaryGrowthPercent: clamp(inputs.salaryGrowthPercent, -10, 20, 3),
    isRoth: Boolean(inputs.isRoth),
    retirementTaxRatePercent: clamp(inputs.retirementTaxRatePercent, 0, 50, 22),
  };
}

const usd = (v: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(v);

export function project401k(rawInputs: CalculatorInputs): CalculatorResult {
  const inputs = sanitizeInputs(rawInputs);
  const years = Math.min(
    inputs.retirementAge - inputs.currentAge,
    MAX_PROJECTION_YEARS,
  );

  if (years <= 0) {
    return {
      isValid: false,
      years: 0,
      data: [],
      totalBalance: 0,
      afterTaxBalance: 0,
      totalContributed: 0,
      growth: 0,
      inflationAdjusted: 0,
      monthlyIncome: 0,
      firstYearEmployerMatch: 0,
      firstYearEmployeeContribution: 0,
      warnings: [],
    };
  }

  const data: ProjectionPoint[] = [
    { year: 0, age: inputs.currentAge, balance: inputs.currentSavings, contributions: inputs.currentSavings },
  ];
  const warnings: CapWarning[] = [];
  const warned = new Set<CapKind>();
  const warn = (kind: CapKind, age: number, message: string) => {
    if (!warned.has(kind)) {
      warned.add(kind);
      warnings.push({ kind, age, message });
    }
  };

  let balance = inputs.currentSavings;
  let totalContributed = inputs.currentSavings;
  let salary = inputs.annualSalary;
  let firstYearEmployerMatch = 0;
  let firstYearEmployeeContribution = 0;

  for (let i = 0; i < years; i++) {
    const age = inputs.currentAge + i;
    const desiredEmployee = inputs.monthlyContribution * 12;

    // Cap 1: IRS elective deferral limit for this age.
    const deferralLimit = electiveDeferralLimit(age);
    let employee = Math.min(desiredEmployee, deferralLimit);
    if (desiredEmployee > deferralLimit) {
      warn(
        "elective-deferral",
        age,
        `Your contribution is capped at the 2026 IRS elective deferral limit of ${usd(deferralLimit)}/year at age ${age} (you entered ${usd(desiredEmployee)}/year). The limit rises to $32,500 from age 50 and $35,750 at ages 60–63.`,
      );
    }

    // Cap 2: you cannot defer more than you earn.
    if (employee > salary) {
      warn(
        "salary",
        age,
        `Your contribution is capped at your salary (${usd(salary)}/year at age ${age}) — you cannot defer more than you earn.`,
      );
      employee = salary;
    }

    // Employer match on compensation capped at $360,000.
    const matchCompensation = Math.min(salary, IRS_2026.compensationCap);
    if (salary > IRS_2026.compensationCap && inputs.employerMatchLimitPercent > 0) {
      warn(
        "compensation-cap",
        age,
        `Employer match is calculated on compensation capped at the 2026 IRS limit of ${usd(IRS_2026.compensationCap)}, even though the salary entered is higher.`,
      );
    }
    const matchBase = Math.min(
      employee,
      matchCompensation * (inputs.employerMatchLimitPercent / 100),
    );
    let employer = matchBase * (inputs.employerMatchRate / 100);

    // Cap 3: annual additions — employee non-catch-up portion + employer.
    const nonCatchUpEmployee = Math.min(employee, IRS_2026.electiveDeferral);
    const maxEmployer = Math.max(0, IRS_2026.annualAdditions - nonCatchUpEmployee);
    if (employer > maxEmployer) {
      warn(
        "annual-additions",
        age,
        `Employer contributions are capped so employee (non-catch-up) + employer stays within the 2026 IRS annual additions limit of ${usd(IRS_2026.annualAdditions)}/year.`,
      );
      employer = maxEmployer;
    }

    if (i === 0) {
      firstYearEmployeeContribution = employee;
      firstYearEmployerMatch = employer;
    }

    // Year-end contributions: existing balance grows, then contributions land.
    balance = balance * (1 + inputs.expectedReturnPercent / 100) + employee + employer;
    totalContributed += employee + employer;
    salary *= 1 + inputs.salaryGrowthPercent / 100;

    balance = Math.min(balance, MAX_SAFE_FINANCIAL);
    totalContributed = Math.min(totalContributed, MAX_SAFE_FINANCIAL);
    salary = Math.min(salary, MAX_SAFE_FINANCIAL);

    data.push({
      year: i + 1,
      age: age + 1,
      balance,
      contributions: totalContributed,
    });
  }

  const finalPoint = data[data.length - 1];
  const totalBalance = finalPoint.balance;
  const afterTaxBalance = inputs.isRoth
    ? totalBalance
    : totalBalance * (1 - inputs.retirementTaxRatePercent / 100);
  const inflationFactor = Math.pow(1 + inputs.inflationPercent / 100, years);
  const inflationAdjusted =
    inflationFactor > 0 ? afterTaxBalance / inflationFactor : afterTaxBalance;

  return {
    isValid: true,
    years,
    data,
    totalBalance,
    afterTaxBalance,
    totalContributed: finalPoint.contributions,
    growth: totalBalance - finalPoint.contributions,
    inflationAdjusted,
    monthlyIncome: (inflationAdjusted * 0.04) / 12,
    firstYearEmployerMatch,
    firstYearEmployeeContribution,
    warnings,
  };
}
