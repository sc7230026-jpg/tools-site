"use client";

import React, { useMemo, useState } from "react";
import { Calendar, DollarSign, Info, RefreshCcw, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { calculateRmd } from "@/lib/rmd";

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
  tooltip,
}: {
  label: string;
  value: number | string;
  onChange: (v: number | string) => void;
  min?: number;
  max?: number;
  step?: number;
  prefix?: React.ReactNode;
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
            prefix ? "pl-8 pr-4" : "px-4"
          )}
          aria-label={label}
        />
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

const num = (val: number | string, fallback: number) => {
  if (val === "") return fallback;
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
};

export function RmdCalculator() {
  const currentYear = new Date().getFullYear();
  const [inputMode, setInputMode] = useState<"birth-year" | "age">("birth-year");
  const [birthYear, setBirthYear] = useState<number | string>(1951);
  const [ageThisYear, setAgeThisYear] = useState<number | string>(75);
  const [distributionYear, setDistributionYear] = useState<number | string>(currentYear);
  const [balance, setBalance] = useState<number | string>(500000);

  const year = num(distributionYear, currentYear);
  const effectiveBirthYear =
    inputMode === "birth-year" ? num(birthYear, 1951) : year - num(ageThisYear, 75);

  const result = useMemo(
    () =>
      calculateRmd({
        birthYear: effectiveBirthYear,
        distributionYear: year,
        priorDec31Balance: num(balance, 0),
      }),
    [effectiveBirthYear, year, balance],
  );

  return (
    <div className="space-y-8" id="rmd-calculator-tool">
      {/* Top summary bar */}
      <div className="bg-primary rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">
            {result.isRequired
              ? `Your ${result.distributionYear} Required Minimum Distribution`
              : "No RMD Required Yet"}
          </p>
          <p className="text-4xl font-black text-white tracking-tighter tabular-nums">
            {result.isRequired ? fmt(result.rmdAmount) : fmt(0)}
          </p>
          <p className="text-xs text-white/50 font-medium mt-1">
            {result.isRequired && result.distributionPeriod !== null
              ? `${fmt(result.priorDec31Balance)} (December 31, ${result.distributionYear - 1} balance) ÷ ${result.distributionPeriod.toFixed(1)} (Uniform Lifetime Table, age ${result.ageReached}) = ${fmt(result.rmdAmount)}, about ${result.percentOfBalance.toFixed(2)}% of the balance.`
              : `Born in ${result.birthYear}, your RMDs begin at age ${result.startAge} — your first RMD year is ${result.firstRmdYear}. On this same balance, that first RMD would be about ${fmt(result.firstYearRmdOnThisBalance ?? 0)}.`}
          </p>
        </div>
        <div className="flex flex-col sm:items-end gap-1">
          <div className="flex items-center gap-2 text-sm font-bold text-accent">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            <span>
              {result.isRequired
                ? `Due by December 31, ${result.distributionYear}`
                : `First RMD year: ${result.firstRmdYear}`}
            </span>
          </div>
          <p className="text-xs text-white/40 font-medium">
            {result.isRequired
              ? `About ${fmt(result.monthlyEquivalent)} a month if spread evenly.`
              : `First RMD may be delayed to April 1, ${result.firstRmdYear + 1}.`}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* ─── LEFT: Inputs ─── */}
        <aside className="lg:col-span-5 space-y-6" aria-label="RMD calculator inputs">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-soft">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
                <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
                Your Details
              </h2>
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setInputMode("birth-year")}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
                    inputMode === "birth-year" ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-primary"
                  )}
                  aria-pressed={inputMode === "birth-year"}
                >
                  Birth Year
                </button>
                <button
                  onClick={() => setInputMode("age")}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
                    inputMode === "age" ? "bg-accent text-white shadow-sm" : "text-muted-foreground hover:text-primary"
                  )}
                  aria-pressed={inputMode === "age"}
                >
                  Age
                </button>
              </div>
            </div>

            {inputMode === "birth-year" ? (
              <NumberField
                label="Year of Birth"
                value={birthYear}
                onChange={setBirthYear}
                min={1900}
                max={2100}
                tooltip="Your start age depends on it: 73 if born 1951–1959, 75 if born in 1960 or later"
              />
            ) : (
              <NumberField
                label={`Age You Reach in ${year}`}
                value={ageThisYear}
                onChange={setAgeThisYear}
                min={0}
                max={120}
                tooltip="The IRS uses the age you reach on your birthday in the distribution year, even if the birthday is in December"
              />
            )}

            <NumberField
              label="Distribution Year"
              value={distributionYear}
              onChange={setDistributionYear}
              min={2000}
              max={2200}
              tooltip="The calendar year this RMD is for"
            />
            <NumberField
              label={`Balance on December 31, ${year - 1}`}
              value={balance}
              onChange={setBalance}
              min={0}
              max={100000000}
              step={1000}
              prefix={<DollarSign className="h-4 w-4" />}
              tooltip="The account balance at the end of last year — not today's balance. For a 401(k), use each plan's own balance separately"
            />
            <p className="text-xs text-muted-foreground leading-relaxed">
              RMDs start at age 73 if you were born from 1951 to 1959, or age 75 if you were
              born in 1960 or later. Roth 401(k) money has no lifetime RMDs. If your sole
              beneficiary is a spouse more than 10 years younger, a different IRS table (Joint
              and Last Survivor) applies and gives a smaller RMD — this calculator uses the
              Uniform Lifetime Table that applies to almost everyone else.
            </p>
          </div>

          <button
            onClick={() => {
              setInputMode("birth-year");
              setBirthYear(1951);
              setAgeThisYear(75);
              setDistributionYear(currentYear);
              setBalance(500000);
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
            <StatCard
              label="RMD Amount"
              value={fmt(result.rmdAmount)}
              accent
              sub={result.isRequired ? `For ${result.distributionYear}` : "Not required yet"}
            />
            <StatCard
              label="Distribution Period"
              value={result.distributionPeriod !== null ? result.distributionPeriod.toFixed(1) : "—"}
              sub={`Uniform Lifetime Table, age ${result.ageReached}`}
            />
            <StatCard
              label="Share of Balance"
              value={`${result.percentOfBalance.toFixed(2)}%`}
              sub="Of prior Dec 31 balance"
            />
            <StatCard
              label="Monthly Equivalent"
              value={fmt(result.monthlyEquivalent)}
              sub="If spread over 12 months"
            />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
            <h2 className="font-black text-primary text-base mb-1">How This RMD Is Calculated</h2>
            <p className="text-xs text-muted-foreground mb-5">
              The IRS formula is one division: prior December 31 balance ÷ distribution
              period for the age you reach this year.
            </p>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground font-medium">Born</dt>
                <dd className="font-bold text-primary tabular-nums">{result.birthYear}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground font-medium">RMD start age</dt>
                <dd className="font-bold text-primary tabular-nums">
                  {result.startAge} (first RMD year {result.firstRmdYear})
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground font-medium">
                  Age reached in {result.distributionYear}
                </dt>
                <dd className="font-bold text-primary tabular-nums">{result.ageReached}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted-foreground font-medium">
                  Balance on December 31, {result.distributionYear - 1}
                </dt>
                <dd className="font-bold text-primary tabular-nums">{fmt(result.priorDec31Balance)}</dd>
              </div>
              <div className="flex justify-between gap-4 border-t border-slate-100 pt-3">
                <dt className="text-muted-foreground font-medium">
                  {result.isRequired && result.distributionPeriod !== null
                    ? `${fmt(result.priorDec31Balance)} ÷ ${result.distributionPeriod.toFixed(1)}`
                    : "Required amount this year"}
                </dt>
                <dd className="font-black text-accent tabular-nums">{fmt(result.rmdAmount)}</dd>
              </div>
            </dl>
            {!result.isRequired && (
              <p className="text-xs text-muted-foreground leading-relaxed mt-4">
                No RMD is due for {result.distributionYear}. Your first RMD is for{" "}
                {result.firstRmdYear} (the year you reach {result.startAge}); it may be delayed
                until April 1, {result.firstRmdYear + 1}, but delaying means two taxable RMDs
                in {result.firstRmdYear + 1}. Withdrawals taken before your first RMD year do
                not count toward a later RMD.
              </p>
            )}
          </div>

          <div
            role="alert"
            className="bg-amber-50 border border-amber-200 rounded-2xl px-6 py-5 space-y-2"
          >
            <p className="text-xs font-black uppercase tracking-widest text-amber-800">
              Missing an RMD is expensive
            </p>
            <p className="text-sm text-amber-900 leading-relaxed">
              The amount you should have withdrawn but did not is hit with a 25% excise tax,
              reduced to 10% if you correct the shortfall promptly (generally within two
              years). Each 401(k) plan&apos;s RMD must be taken from that plan — unlike IRAs,
              401(k) RMDs cannot be aggregated and taken from one account.
            </p>
          </div>

          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Assumptions: Uniform Lifetime Table (IRS Publication 590-B, Table III, in force
            since 2022), Traditional pre-tax money, and no still-working delay, younger-spouse
            Joint Life table, or inherited-account rules. This is an educational estimate, not
            tax advice — your plan administrator calculates the official figure for a 401(k).
          </p>
        </div>
      </div>
    </div>
  );
}
