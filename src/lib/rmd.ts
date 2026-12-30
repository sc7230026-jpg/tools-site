/**
 * Pure required minimum distribution (RMD) engine.
 *
 * No React, no imports — unit-testable with `node --test`.
 *
 * Rules modeled (also disclosed in the UI):
 * - RMD for a year = account balance on December 31 of the prior year ÷
 *   the distribution period from the IRS Uniform Lifetime Table for the
 *   age you reach on your birthday in the distribution year.
 * - The Uniform Lifetime Table below is Table III of IRS Publication
 *   590-B (26 CFR §1.401(a)(9)-9(c)), in force for distribution years
 *   beginning on or after January 1, 2022. Ages 120 and over use 2.0.
 * - Start age (SECURE 2.0): 73 if born 1951–1959, 75 if born in 1960 or
 *   later. People born in 1950 or earlier already reached their start age
 *   under earlier law (72, or 70½ if born before July 1, 1949); the engine
 *   reports 72 for them, which only affects the "first RMD year" display.
 * - The first RMD may be delayed until April 1 of the year after the year
 *   you reach the start age; every later RMD is due by December 31. A
 *   delayed first RMD means two taxable distributions in one year.
 * - Not modeled: the still-working delay for a current employer's plan,
 *   the Joint and Last Survivor Table (sole beneficiary spouse more than
 *   10 years younger — it gives a larger distribution period and a smaller
 *   RMD), inherited accounts (Single Life Table), Roth 401(k) money (no
 *   lifetime RMDs), and after-tax basis. Each 401(k) plan's RMD must be
 *   taken from that plan; IRA RMDs may be aggregated across IRAs.
 */

export interface UniformLifetimeRow {
  age: number;
  distributionPeriod: number;
}

/**
 * IRS Uniform Lifetime Table (Publication 590-B, Table III), ages 72–120.
 * In force since the 2022 distribution year.
 */
export const UNIFORM_LIFETIME_TABLE: ReadonlyArray<UniformLifetimeRow> = [
  { age: 72, distributionPeriod: 27.4 },
  { age: 73, distributionPeriod: 26.5 },
  { age: 74, distributionPeriod: 25.5 },
  { age: 75, distributionPeriod: 24.6 },
  { age: 76, distributionPeriod: 23.7 },
  { age: 77, distributionPeriod: 22.9 },
  { age: 78, distributionPeriod: 22.0 },
  { age: 79, distributionPeriod: 21.1 },
  { age: 80, distributionPeriod: 20.2 },
  { age: 81, distributionPeriod: 19.4 },
  { age: 82, distributionPeriod: 18.5 },
  { age: 83, distributionPeriod: 17.7 },
  { age: 84, distributionPeriod: 16.8 },
  { age: 85, distributionPeriod: 16.0 },
  { age: 86, distributionPeriod: 15.2 },
  { age: 87, distributionPeriod: 14.4 },
  { age: 88, distributionPeriod: 13.7 },
  { age: 89, distributionPeriod: 12.9 },
  { age: 90, distributionPeriod: 12.2 },
  { age: 91, distributionPeriod: 11.5 },
  { age: 92, distributionPeriod: 10.8 },
  { age: 93, distributionPeriod: 10.1 },
  { age: 94, distributionPeriod: 9.5 },
  { age: 95, distributionPeriod: 8.9 },
  { age: 96, distributionPeriod: 8.4 },
  { age: 97, distributionPeriod: 7.8 },
  { age: 98, distributionPeriod: 7.3 },
  { age: 99, distributionPeriod: 6.8 },
  { age: 100, distributionPeriod: 6.4 },
  { age: 101, distributionPeriod: 6.0 },
  { age: 102, distributionPeriod: 5.6 },
  { age: 103, distributionPeriod: 5.2 },
  { age: 104, distributionPeriod: 4.9 },
  { age: 105, distributionPeriod: 4.6 },
  { age: 106, distributionPeriod: 4.3 },
  { age: 107, distributionPeriod: 4.1 },
  { age: 108, distributionPeriod: 3.9 },
  { age: 109, distributionPeriod: 3.7 },
  { age: 110, distributionPeriod: 3.5 },
  { age: 111, distributionPeriod: 3.4 },
  { age: 112, distributionPeriod: 3.3 },
  { age: 113, distributionPeriod: 3.1 },
  { age: 114, distributionPeriod: 3.0 },
  { age: 115, distributionPeriod: 2.9 },
  { age: 116, distributionPeriod: 2.8 },
  { age: 117, distributionPeriod: 2.7 },
  { age: 118, distributionPeriod: 2.5 },
  { age: 119, distributionPeriod: 2.3 },
  { age: 120, distributionPeriod: 2.0 },
];

const clamp = (value: number, min: number, max: number): number => {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
};

/**
 * Distribution period for the age reached in the distribution year.
 * Returns null below age 72 (the table's first row); ages 120 and over
 * use the terminal period of 2.0.
 */
export function distributionPeriod(age: number): number | null {
  if (!Number.isFinite(age)) return null;
  const wholeAge = Math.floor(age);
  if (wholeAge < 72) return null;
  if (wholeAge >= 120) return 2.0;
  const row = UNIFORM_LIFETIME_TABLE[wholeAge - 72];
  return row ? row.distributionPeriod : null;
}

/**
 * Age at which RMDs must begin, by birth year (SECURE 2.0):
 * 73 for those born 1951–1959, 75 for those born in 1960 or later.
 * Born in 1950 or earlier: already in RMD territory under earlier law;
 * reported as 72 (70½ applied if born before July 1, 1949).
 */
export function rmdStartAge(birthYear: number): number {
  const year = clamp(Math.round(birthYear), 1900, 2100);
  if (year >= 1960) return 75;
  if (year >= 1951) return 73;
  return 72;
}

export interface RmdInputs {
  /** Year of birth, e.g. 1951. */
  birthYear: number;
  /** Calendar year the distribution is for, e.g. 2026. */
  distributionYear: number;
  /** Account balance on December 31 of the year before, dollars. */
  priorDec31Balance: number;
}

export interface RmdResult {
  birthYear: number;
  distributionYear: number;
  /** Age reached on the birthday in the distribution year. */
  ageReached: number;
  startAge: number;
  /** First calendar year an RMD is required. */
  firstRmdYear: number;
  /** Whether an RMD is required for the distribution year. */
  isRequired: boolean;
  /** Uniform Lifetime Table period for the age reached, if in the table. */
  distributionPeriod: number | null;
  priorDec31Balance: number;
  /** Required amount for the distribution year (0 if not yet required). */
  rmdAmount: number;
  /** RMD as a percent of the prior December 31 balance. */
  percentOfBalance: number;
  /** RMD spread evenly over 12 months, for budgeting only. */
  monthlyEquivalent: number;
  /**
   * What the RMD would be at the start age on this same balance — shown
   * when no RMD is due yet, so the first required amount is not a surprise.
   * Null once RMDs have begun.
   */
  firstYearRmdOnThisBalance: number | null;
}

export function sanitizeRmdInputs(inputs: RmdInputs): RmdInputs {
  return {
    birthYear: clamp(Math.round(inputs.birthYear), 1900, 2100),
    distributionYear: clamp(Math.round(inputs.distributionYear), 2000, 2200),
    priorDec31Balance: clamp(inputs.priorDec31Balance, 0, 100_000_000),
  };
}

export function calculateRmd(rawInputs: RmdInputs): RmdResult {
  const inputs = sanitizeRmdInputs(rawInputs);
  const ageReached = inputs.distributionYear - inputs.birthYear;
  const startAge = rmdStartAge(inputs.birthYear);
  const firstRmdYear = inputs.birthYear + startAge;
  const isRequired = ageReached >= startAge;
  const period = distributionPeriod(ageReached);

  const rmdAmount =
    isRequired && period !== null
      ? inputs.priorDec31Balance / period
      : 0;

  const firstPeriod = distributionPeriod(startAge);
  const firstYearRmdOnThisBalance =
    !isRequired && firstPeriod !== null
      ? inputs.priorDec31Balance / firstPeriod
      : null;

  return {
    birthYear: inputs.birthYear,
    distributionYear: inputs.distributionYear,
    ageReached,
    startAge,
    firstRmdYear,
    isRequired,
    distributionPeriod: period,
    priorDec31Balance: inputs.priorDec31Balance,
    rmdAmount,
    percentOfBalance:
      inputs.priorDec31Balance > 0
        ? (rmdAmount / inputs.priorDec31Balance) * 100
        : 0,
    monthlyEquivalent: rmdAmount / 12,
    firstYearRmdOnThisBalance,
  };
}
