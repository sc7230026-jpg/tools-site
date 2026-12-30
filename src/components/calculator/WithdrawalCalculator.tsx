"use client";

import React, { useMemo, useState } from "react";
import { DollarSign, Info, RefreshCcw, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import {
  calculateWithdrawal,
  compareLoan,
  type PenaltyException,
} from "@/lib/withdrawal";

const fmt = (val: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(val);

/* ─── Number Input (same styles as Calculator.tsx) ─────── */
function NumberField({
  label,
  value,
  onChange,
  min,
  max,
  step,
  prefix,
  suffix,
  tooltip,
}: {
  label: string;
  value: number | string;
  onChange: (v: number | string) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: React.ReactNode;
  suffix?: string;
  tooltip?: string;
}) {
  const id = React.useId();
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1.5">
        <label htmlFor={id} className="text-[11px] font-black uppercase tracking-widest text-muted-foreground block">
          {label}
        </label>
        {tooltip && (
          <span title={tooltip} className="cursor-help text-slate-300 hover:text-slate-400 transition-colors">
            <Info className="h-3.5 w-3.5" />
          </span>
        )}
      </div>
      <div className="relative">
        {prefix && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground/60 pointer-events-none">
            {prefix}
          </div>
        )}
        <input
          id={id}
          type="number"
          value={value}
          min={min}
          max={max}
          step={step ?? 1}
          onChange={(e) => {
            const val = e.target.value;
            onChange(val === "" ? "" : Number(val));
          }}
          className={cn(
            "w-full h-12 rounded-xl border border-slate-200 bg-slate-50 font-bold text-primary text-base",
            "focus:border-accent focus:bg-white focus:outline-none transition-all",
            prefix ? "pl-8 pr-4" : "px-4",
            suffix ? "pr-10" : ""
          )}
          aria-label={label}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-bold text-muted-foreground/60 pointer-events-none">
            {suffix}
          </span>
        )}
      </div>
    </div>
  );
}

/* ─── Stat Card (same styles as Calculator.tsx) ────────── */
function StatCard({
  label,
  value,
  accent,
  sub,
}: {
  label: string;
  value: string;
  accent?: boolean;
  sub?: string;
}) {
  return (
    <div className="p-5 bg-slate-50 rounded-2xl border border-slate-100 space-y-1">
      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{label}</p>
      <p className={cn("text-xl font-black tabular-nums", accent ? "text-accent" : "text-primary")}>{value}</p>
      {sub && <p className="text-[11px] text-muted-foreground font-medium">{sub}</p>}
    </div>
  );
}

const EXCEPTION_OPTIONS: Array<{ value: PenaltyException; label: string }> = [
  { value: "none", label: "No exception — under 59½" },
  { value: "age-59-half", label: "Age 59½ or older" },
  { value: "rule-of-55", label: "Rule of 55 (left job in/after year I turned 55)" },
  { value: "disability", label: "Total and permanent disability" },
  { value: "sepp", label: "SEPP / 72(t) substantially equal periodic payments" },
  { value: "emergency", label: "Emergency personal expense (up to $1,000 exempt)" },
  { value: "birth-adoption", label: "Qualified birth or adoption (up to $5,000 exempt)" },
];

const num = (val: number | string, fallback: number) => {
  if (val === "") return fallback;
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
};

export function WithdrawalCalculator() {
  const [grossAmount, setGrossAmount] = useState<number | string>(20000);
  const [taxRate, setTaxRate] = useState<number | string>(22);
  const [exception, setException] = useState<PenaltyException>("none");
  const [withholdingApplies, setWithholdingApplies] = useState(true);
  const [showLoan, setShowLoan] = useState(false);
  const [vestedBalance, setVestedBalance] = useState<number | string>(80000);
  const [loanAmount, setLoanAmount] = useState<number | string>(20000);
  const [loanRate, setLoanRate] = useState<number | string>(9);
  const [loanTerm, setLoanTerm] = useState<number | string>(5);
  const [expectedReturn, setExpectedReturn] = useState<number | string>(7);

  const result = useMemo(
    () =>
      calculateWithdrawal({
        grossAmount: num(grossAmount, 0),
        federalTaxRatePercent: num(taxRate, 22),
        exception,
        withholdingRatePercent: withholdingApplies ? 20 : 0,
      }),
    [grossAmount, taxRate, exception, withholdingApplies],
  );

  const loan = useMemo(
    () =>
      compareLoan({
        vestedBalance: num(vestedBalance, 0),
        loanAmount: num(loanAmount, 0),
        annualRatePercent: num(loanRate, 0),
        termYears: num(loanTerm, 5),
        expectedReturnPercent: num(expectedReturn, 7),
      }),
    [vestedBalance, loanAmount, loanRate, loanTerm, expectedReturn],
  );

  const selectClass =
    "w-full h-12 rounded-xl border border-slate-200 bg-slate-50 font-bold text-primary text-base px-4 focus:border-accent focus:bg-white focus:outline-none transition-all";

  return (
    <div className="space-y-8" id="withdrawal-calculator-tool">
      {/* Top summary bar */}
      <div className="bg-primary rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">
            You Keep After Federal Tax{result.earlyPenalty > 0 ? " and 10% Penalty" : ""}
          </p>
          <p className="text-4xl font-black text-white tracking-tighter tabular-nums">
            {fmt(result.netAfterTax)}
          </p>
          <p className="text-xs text-white/50 font-medium mt-1">
            From a {fmt(result.grossAmount)} gross withdrawal: {fmt(result.federalIncomeTax)} federal
            income tax
            {result.earlyPenalty > 0
              ? ` + ${fmt(result.earlyPenalty)} early-withdrawal penalty`
              : " and no 10% penalty"}{" "}
            = {fmt(result.totalTaxOwed)} owed ({result.effectiveRatePercent.toFixed(1)}% of the
            withdrawal). State tax is not included.
          </p>
        </div>
        <div className="flex flex-col sm:items-end gap-1">
          <div className="flex items-center gap-2 text-sm font-bold text-accent">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            <span>You receive {fmt(result.netReceivedNow)} at payout</span>
          </div>
          <p className="text-xs text-white/40 font-medium">
            {result.additionalDue > 0
              ? `Then about ${fmt(result.additionalDue)} more is due when you file.`
              : result.refund > 0
                ? `Then about ${fmt(result.refund)} of withholding comes back as a refund.`
                : "Withholding exactly covers the estimated tax."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ─── LEFT: Inputs ─── */}
        <aside className="lg:col-span-5 space-y-6" aria-label="Withdrawal calculator inputs">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-soft">
            <h2 className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-accent" aria-hidden="true" />
              Your Withdrawal
            </h2>
            <NumberField
              label="Gross Withdrawal Amount"
              value={grossAmount}
              onChange={setGrossAmount}
              min={0}
              max={10000000}
              step={500}
              prefix={<DollarSign className="h-4 w-4" />}
              tooltip="The full amount leaving the 401(k) before any tax or withholding — Traditional (pre-tax) money paid to you, not rolled over"
            />
            <NumberField
              label="Federal Tax Rate on This Withdrawal"
              value={taxRate}
              onChange={setTaxRate}
              min={0}
              max={50}
              step={1}
              suffix="%"
              tooltip="Your marginal or effective federal rate on this money. The withdrawal stacks on your other income, so a large cash-out can span two brackets — use the blended rate if so"
            />
            <div className="space-y-2">
              <label
                htmlFor="penalty-exception"
                className="text-[11px] font-black uppercase tracking-widest text-muted-foreground block"
              >
                10% Penalty Exception
              </label>
              <select
                id="penalty-exception"
                value={exception}
                onChange={(e) => setException(e.target.value as PenaltyException)}
                className={selectClass}
              >
                {EXCEPTION_OPTIONS.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Exceptions remove the 10% additional tax only — federal income tax still
                applies. A hardship withdrawal is not an exception.
              </p>
            </div>
            <div>
              <p className="text-[11px] font-black uppercase tracking-widest text-muted-foreground mb-2">
                20% Mandatory Withholding
              </p>
              <div className="flex bg-slate-100 p-1 rounded-xl w-fit">
                <button
                  onClick={() => setWithholdingApplies(true)}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
                    withholdingApplies ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-primary"
                  )}
                  aria-pressed={withholdingApplies}
                >
                  Applies (20%)
                </button>
                <button
                  onClick={() => setWithholdingApplies(false)}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
                    !withholdingApplies ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-primary"
                  )}
                  aria-pressed={!withholdingApplies}
                >
                  Does not apply
                </button>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed mt-2">
                An eligible rollover distribution paid to you instead of rolled over directly
                must have 20% withheld for federal tax — it cannot be waived or reduced.
                Hardship, emergency-expense, birth/adoption and required minimum distributions
                are not eligible rollover distributions, so the mandatory 20% does not apply
                to them (a default 10% withholding usually applies instead unless you elect
                otherwise).
              </p>
            </div>
          </div>

          <button
            onClick={() => {
              setGrossAmount(20000);
              setTaxRate(22);
              setException("none");
              setWithholdingApplies(true);
              setVestedBalance(80000);
              setLoanAmount(20000);
              setLoanRate(9);
              setLoanTerm(5);
              setExpectedReturn(7);
            }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 text-xs font-bold text-muted-foreground hover:text-primary hover:border-slate-300 transition-all"
          >
            <RefreshCcw className="h-4 w-4" aria-hidden="true" />
            Reset to Defaults
          </button>
        </aside>

        {/* ─── RIGHT: Results ─── */}
        <div className="lg:col-span-7 space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <StatCard label="Federal Income Tax" value={fmt(result.federalIncomeTax)} sub={`At ${num(taxRate, 22)}% of gross`} />
            <StatCard
              label="10% Early Penalty"
              value={fmt(result.earlyPenalty)}
              sub={
                result.penaltyBase > 0
                  ? `On ${fmt(result.penaltyBase)} not exempt`
                  : "Fully exempt"
              }
            />
            <StatCard label="Withheld at Payout" value={fmt(result.withholding)} sub={withholdingApplies ? "Mandatory 20%" : "No mandatory withholding"} />
            <StatCard
              label={result.additionalDue > 0 ? "Still Due at Filing" : "Refund at Filing"}
              value={fmt(result.additionalDue > 0 ? result.additionalDue : result.refund)}
              accent
              sub="Withholding vs. tax owed"
            />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
            <h2 className="font-black text-primary text-base mb-1">Where the Money Goes</h2>
            <p className="text-xs text-muted-foreground mb-5">
              Withholding is a prepayment toward the bill, not the bill itself — the
              difference is settled on your tax return.
            </p>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground font-medium">Gross withdrawal</dt>
                <dd className="font-black text-primary tabular-nums">{fmt(result.grossAmount)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground font-medium">Federal income tax owed</dt>
                <dd className="font-bold text-primary tabular-nums">−{fmt(result.federalIncomeTax)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground font-medium">
                  10% additional tax{result.exemptAmount > 0 ? ` (${fmt(result.exemptAmount)} exempt)` : ""}
                </dt>
                <dd className="font-bold text-primary tabular-nums">−{fmt(result.earlyPenalty)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-slate-100 pt-3">
                <dt className="text-muted-foreground font-medium">You keep after federal tax</dt>
                <dd className="font-black text-accent tabular-nums">{fmt(result.netAfterTax)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground font-medium">Cash received at payout (after withholding)</dt>
                <dd className="font-bold text-primary tabular-nums">{fmt(result.netReceivedNow)}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground font-medium">
                  {result.additionalDue > 0 ? "Additional tax due when you file" : "Withholding refunded when you file"}
                </dt>
                <dd className="font-bold text-primary tabular-nums">
                  {fmt(result.additionalDue > 0 ? result.additionalDue : result.refund)}
                </dd>
              </div>
            </dl>
          </div>

          {/* ─── Loan comparison toggle ─── */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft space-y-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="font-black text-primary text-base">Compare a 401(k) Loan Instead</h2>
                <p className="text-xs text-muted-foreground mt-0.5">
                  A repaid plan loan has no income tax and no 10% penalty — but it must be
                  repaid, usually within 5 years, and your plan must offer loans.
                </p>
              </div>
              <div className="flex bg-slate-100 p-1 rounded-xl flex-shrink-0">
                <button
                  onClick={() => setShowLoan(false)}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
                    !showLoan ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-primary"
                  )}
                  aria-pressed={!showLoan}
                >
                  Withdrawal
                </button>
                <button
                  onClick={() => setShowLoan(true)}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
                    showLoan ? "bg-accent text-white shadow-sm" : "text-muted-foreground hover:text-primary"
                  )}
                  aria-pressed={showLoan}
                >
                  Loan
                </button>
              </div>
            </div>

            {showLoan && (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <NumberField
                    label="Vested Balance"
                    value={vestedBalance}
                    onChange={setVestedBalance}
                    min={0}
                    max={100000000}
                    step={1000}
                    prefix={<DollarSign className="h-4 w-4" />}
                    tooltip="Your vested account balance — the loan cap is based on this"
                  />
                  <NumberField
                    label="Loan Amount"
                    value={loanAmount}
                    onChange={setLoanAmount}
                    min={0}
                    max={50000}
                    step={500}
                    prefix={<DollarSign className="h-4 w-4" />}
                  />
                  <NumberField
                    label="Loan Interest Rate"
                    value={loanRate}
                    onChange={setLoanRate}
                    min={0}
                    max={30}
                    step={0.25}
                    suffix="%"
                    tooltip="Interest is paid back into your own account"
                  />
                  <div className="space-y-2">
                    <label
                      htmlFor="loan-term"
                      className="text-[11px] font-black uppercase tracking-widest text-muted-foreground block"
                    >
                      Repayment Term
                    </label>
                    <select
                      id="loan-term"
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(Number(e.target.value))}
                      className={selectClass}
                    >
                      {[1, 2, 3, 4, 5].map((years) => (
                        <option key={years} value={years}>
                          {years} year{years > 1 ? "s" : ""}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <NumberField
                  label="Expected Investment Return While Borrowed"
                  value={expectedReturn}
                  onChange={setExpectedReturn}
                  min={0}
                  max={15}
                  step={0.5}
                  suffix="%"
                  tooltip="Assumed annual return the borrowed money would have earned if left invested — an assumption, not a guarantee"
                />

                {loan.wasCapped && (
                  <div role="alert" className="bg-amber-50 border border-amber-200 rounded-2xl px-5 py-4">
                    <p className="text-sm text-amber-900 leading-relaxed">
                      The IRS maximum loan on a {fmt(num(vestedBalance, 0))} vested balance is{" "}
                      {fmt(loan.maxLoan)} — the lesser of $50,000 or the greater of $10,000 or
                      50% of the vested balance. Your plan may set a lower limit and is not
                      required to offer the $10,000 floor.
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <StatCard label="Maximum Loan" value={fmt(loan.maxLoan)} sub="IRS limit on this balance" />
                  <StatCard label="Monthly Payment" value={fmt(loan.monthlyPayment)} sub={`${loan.termMonths} payments`} />
                  <StatCard label="Interest Paid to Yourself" value={fmt(loan.totalInterestToSelf)} sub="Back into your account" />
                  <StatCard
                    label="Est. Lost Growth"
                    value={fmt(loan.estimatedLostGrowth)}
                    accent
                    sub={
                      loan.estimatedLostGrowth < 0
                        ? "Negative: loan interest to yourself beats the assumed return"
                        : "Vs. staying invested"
                    }
                  />
                </div>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Borrowing {fmt(loan.loanAmount)} gives you the full {fmt(loan.loanAmount)} now
                  with no tax or penalty, repaid at {fmt(loan.monthlyPayment)} a month. The
                  trade-off: if you leave your job, the repayment window can shorten sharply,
                  and an unpaid balance can be treated as a taxable distribution — with the 10%
                  penalty if you are under 59½ and no exception applies. Lost growth compares
                  the borrowed amount left invested at {num(expectedReturn, 7)}% against your
                  repayments reinvested at the same return as they come back.
                </p>
              </>
            )}
          </div>

          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Assumptions: fully taxable Traditional 401(k) money paid to you, one flat federal
            rate you enter, no state tax, no after-tax basis, and the 10% additional tax
            charged on the amount above any exempt portion. This is an educational estimate,
            not tax advice — your plan document and tax return decide the actual figures.
          </p>
        </div>
      </div>
    </div>
  );
}
