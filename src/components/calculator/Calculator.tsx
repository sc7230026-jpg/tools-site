"use client";

import React, { useState, useMemo, useCallback, useEffect } from "react";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import {
  TrendingUp,
  Info,
  RefreshCcw,
  Table as TableIcon,
  BarChart3,
  DollarSign,
  Percent,
  Calendar,
} from "lucide-react";
import { BreakdownTable } from "./BreakdownTable";
import { cn } from "@/lib/utils";
import {
  project401k,
  sanitizeInputs,
  type ProjectionPoint,
} from "@/lib/calculator";

/* ─── Labelled Slider ──────────────────────────────────── */
function SliderField({
  label,
  value,
  displayValue,
  min,
  max,
  step,
  onChange,
  tooltip,
}: {
  label: string;
  value: number | string;
  displayValue: string;
  min: number;
  max: number;
  step: number;
  onChange: (v: number | string) => void;
  tooltip?: string;
}) {
  const id = React.useId();
  return (
    <div className="space-y-2.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <label htmlFor={id} className="text-[11px] font-black uppercase tracking-widest text-muted-foreground">
            {label}
          </label>
          {tooltip && (
            <span title={tooltip} className="cursor-help text-slate-300 hover:text-slate-400 transition-colors">
              <Info className="h-3.5 w-3.5" />
            </span>
          )}
        </div>
        <span className="text-sm font-black text-primary tabular-nums">{displayValue}</span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => {
          const val = e.target.value;
          onChange(val === "" ? "" : Number(val));
        }}
        className="w-full"
        aria-label={label}
      />
      <div className="flex justify-between text-[10px] font-bold text-muted-foreground/50 tabular-nums">
        <span>{min.toLocaleString()}</span>
        <span>{max.toLocaleString()}</span>
      </div>
    </div>
  );
}

/* ─── Number Input ─────────────────────────────────────── */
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

/* ─── Stat Card ────────────────────────────────────────── */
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

/* ─── Custom Tooltip ───────────────────────────────────── */
function ChartTooltip({ active, payload, label }: { active?: boolean; payload?: Array<{ value: number }>; label?: string }) {
  if (!active || !payload?.length) return null;
  const fmt = (v: number) =>
    new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(v);
  return (
    <div className="bg-white border border-slate-100 rounded-xl shadow-premium p-3 min-w-[160px]">
      <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-2">Age {label}</p>
      <div className="space-y-1.5">
        <div className="flex justify-between gap-4">
          <span className="text-[11px] font-bold text-slate-500">Balance</span>
          <span className="text-[11px] font-black text-primary">{fmt(payload[0].value)}</span>
        </div>
        {payload[1] && (
          <div className="flex justify-between gap-4">
            <span className="text-[11px] font-bold text-slate-500">Contributions</span>
            <span className="text-[11px] font-black text-accent">{fmt(payload[1].value)}</span>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── Memoized Chart Panel (isolated from raw input re-renders) ─── */
const ChartPanel = React.memo(function ChartPanel({
  data,
  isValid,
  showTable,
  setShowTable,
}: {
  data: ProjectionPoint[];
  isValid: boolean;
  showTable: boolean;
  setShowTable: (v: boolean) => void;
}) {
  return (
    <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-soft">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="font-black text-primary text-base">Growth Trajectory</h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Projected 401(k) account balance over time (before withdrawal tax)
          </p>
        </div>
        <button
          onClick={() => setShowTable(!showTable)}
          className="flex items-center gap-2 px-3 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 transition-colors text-xs font-bold text-primary"
          title={showTable ? "View chart" : "View year-by-year table"}
        >
          {showTable ? (
            <><BarChart3 className="h-4 w-4" /> Chart</>
          ) : (
            <><TableIcon className="h-4 w-4" /> Table</>
          )}
        </button>
      </div>

      {showTable ? (
        <div className="h-[400px] overflow-auto rounded-xl border border-slate-100">
          {!isValid ? (
            <div className="flex items-center justify-center h-full p-6 text-center text-sm font-bold text-slate-400">
              Please enter valid parameters to view the year-by-year breakdown.
            </div>
          ) : (
            <BreakdownTable data={data} />
          )}
        </div>
      ) : (
        <>
          {!isValid ? (
            <div className="flex items-center justify-center h-[300px] border border-dashed border-slate-200 rounded-xl text-sm font-bold text-slate-400">
              Retirement age must be greater than current age to view projections.
            </div>
          ) : (
            <>
              <div className="w-full" style={{ height: 300, minHeight: 300 }}>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                    <defs>
                      <linearGradient id="gradBalance" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#10B981" stopOpacity={0.18} />
                        <stop offset="95%" stopColor="#10B981" stopOpacity={0}    />
                      </linearGradient>
                      <linearGradient id="gradContrib" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%"  stopColor="#1D4ED8" stopOpacity={0.10} />
                        <stop offset="95%" stopColor="#1D4ED8" stopOpacity={0}    />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis
                      dataKey="age"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: "#94a3b8", fontWeight: 700 }}
                      dy={10}
                    />
                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 11, fill: "#94a3b8", fontWeight: 700 }}
                      tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                      width={52}
                    />
                    <Tooltip content={<ChartTooltip />} />
                    <Area
                      type="monotone"
                      dataKey="balance"
                      stroke="#10B981"
                      strokeWidth={2.5}
                      fill="url(#gradBalance)"
                      isAnimationActive={false}
                    />
                    <Area
                      type="monotone"
                      dataKey="contributions"
                      stroke="#1D4ED8"
                      strokeWidth={2}
                      strokeDasharray="5 5"
                      fill="url(#gradContrib)"
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              {/* Legend */}
              <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-100">
                <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                  <span className="w-3 h-3 rounded-full bg-accent" />
                  Total Balance
                </div>
                <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground">
                  <span className="w-4 h-0.5 bg-finance-blue" style={{ borderTop: "2px dashed #1D4ED8" }} />
                  Total Contributions
                </div>
              </div>
            </>
          )}
        </>
      )}
    </div>
  );
});

/* ─── Main Component ───────────────────────────────────── */
export function Calculator() {
  const [currentAge,        setCurrentAge]        = useState<number | string>(30);
  const [retirementAge,     setRetirementAge]     = useState<number | string>(65);
  const [currentSavings,    setCurrentSavings]    = useState<number | string>(25000);
  const [monthlyContrib,    setMonthlyContrib]    = useState<number | string>(800);
  const [annualSalary,      setAnnualSalary]      = useState<number | string>(95000);
  const [employerMatch,     setEmployerMatch]     = useState<number | string>(50);
  const [employerMatchLimit,setEmployerMatchLimit]= useState<number | string>(6);
  const [expectedReturn,    setExpectedReturn]    = useState<number | string>(7);
  const [inflationRate,     setInflationRate]     = useState<number | string>(2.5);
  const [salaryIncrease,    setSalaryIncrease]    = useState<number | string>(3);
  const [isRoth,            setIsRoth]            = useState(false);
  const [retirementTaxRate, setRetirementTaxRate] = useState<number | string>(22);
  const [showTable,         setShowTable]         = useState(false);

  // Debounced state to completely isolate heavy calculations from rapid UI typing
  const [calcValues, setCalcValues] = useState({
    currentAge: 30, retirementAge: 65, currentSavings: 25000, 
    monthlyContrib: 800, annualSalary: 95000, employerMatch: 50,
    employerMatchLimit: 6, expectedReturn: 7, inflationRate: 2.5, salaryIncrease: 3,
    isRoth: false, retirementTaxRate: 22
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      const parse = (val: string | number, fallback: number) => {
        if (val === "") return fallback;
        const num = Number(val);
        return Number.isFinite(num) ? num : fallback;
      };
      // Clamp every input to a sane range at the barrier — typed values
      // bypass the min/max attributes, so nothing unsafe reaches the engine.
      const clean = sanitizeInputs({
        currentAge: parse(currentAge, 30),
        retirementAge: parse(retirementAge, 65),
        currentSavings: parse(currentSavings, 0),
        monthlyContribution: parse(monthlyContrib, 0),
        annualSalary: parse(annualSalary, 0),
        employerMatchRate: parse(employerMatch, 0),
        employerMatchLimitPercent: parse(employerMatchLimit, 0),
        expectedReturnPercent: parse(expectedReturn, 7),
        inflationPercent: parse(inflationRate, 2.5),
        salaryGrowthPercent: parse(salaryIncrease, 3),
        isRoth,
        retirementTaxRatePercent: parse(retirementTaxRate, 22),
      });
      setCalcValues({
        currentAge: clean.currentAge,
        retirementAge: clean.retirementAge,
        currentSavings: clean.currentSavings,
        monthlyContrib: clean.monthlyContribution,
        annualSalary: clean.annualSalary,
        employerMatch: clean.employerMatchRate,
        employerMatchLimit: clean.employerMatchLimitPercent,
        expectedReturn: clean.expectedReturnPercent,
        inflationRate: clean.inflationPercent,
        salaryIncrease: clean.salaryGrowthPercent,
        isRoth: clean.isRoth,
        retirementTaxRate: clean.retirementTaxRatePercent,
      });
    }, 300); // 300ms calculation barrier
    return () => clearTimeout(timer);
  }, [currentAge, retirementAge, currentSavings, monthlyContrib, annualSalary,
      employerMatch, employerMatchLimit, expectedReturn, inflationRate, salaryIncrease,
      isRoth, retirementTaxRate]);

  const fmt = useCallback(
    (val: number) =>
      new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(val),
    []
  );

  const results = useMemo(
    () =>
      project401k({
        currentAge: calcValues.currentAge,
        retirementAge: calcValues.retirementAge,
        currentSavings: calcValues.currentSavings,
        monthlyContribution: calcValues.monthlyContrib,
        annualSalary: calcValues.annualSalary,
        employerMatchRate: calcValues.employerMatch,
        employerMatchLimitPercent: calcValues.employerMatchLimit,
        expectedReturnPercent: calcValues.expectedReturn,
        inflationPercent: calcValues.inflationRate,
        salaryGrowthPercent: calcValues.salaryIncrease,
        isRoth: calcValues.isRoth,
        retirementTaxRatePercent: calcValues.retirementTaxRate,
      }),
    [calcValues]
  );

  return (
    <div className="space-y-8" id="calculator-tool">

      {/* Top summary bar */}
      <div className="bg-primary rounded-2xl px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-1">
            Estimated Balance at Retirement (After Tax)
          </p>
          <p className="text-4xl font-black text-white tracking-tighter tabular-nums">
            {fmt(results.afterTaxBalance)}
          </p>
          <p className="text-xs text-white/50 font-medium mt-1">
            {calcValues.isRoth
              ? "Roth: qualified withdrawals are tax-free, so this is the full account balance."
              : `Account balance before tax: ${fmt(results.totalBalance)} · after ${calcValues.retirementTaxRate}% withdrawal tax: ${fmt(results.afterTaxBalance)}`}
          </p>
        </div>
        <div className="flex flex-col sm:items-end gap-1">
          <div className="flex items-center gap-2 text-sm font-bold text-accent">
            <TrendingUp className="h-4 w-4" aria-hidden="true" />
            <span>In {Math.max(0, calcValues.retirementAge - calcValues.currentAge)} years · Age {calcValues.retirementAge}</span>
          </div>
          <p className="text-xs text-white/40 font-medium">
            {calcValues.isRoth ? "Roth 401(k) — Tax-Free Withdrawals" : `Traditional 401(k) — Withdrawals Taxed at ${calcValues.retirementTaxRate}%`}
          </p>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

        {/* ─── LEFT: Inputs ─── */}
        <aside className="lg:col-span-5 space-y-6" aria-label="Calculator inputs">

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-soft">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black uppercase tracking-widest text-primary">Account Type</h2>
              <div className="flex bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setIsRoth(false)}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
                    !isRoth ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-primary"
                  )}
                  aria-pressed={!isRoth}
                >
                  Traditional
                </button>
                <button
                  onClick={() => setIsRoth(true)}
                  className={cn(
                    "px-4 py-1.5 text-xs font-bold rounded-lg transition-all",
                    isRoth ? "bg-accent text-white shadow-sm" : "text-muted-foreground hover:text-primary"
                  )}
                  aria-pressed={isRoth}
                >
                  Roth
                </button>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {isRoth
                ? "Roth 401(k): You pay taxes now and enjoy tax-free withdrawals in retirement."
                : "Traditional 401(k): Contributions reduce taxable income today; withdrawals are taxed later."}
            </p>
            {!isRoth && (
              <NumberField
                label="Retirement Tax Rate"
                value={retirementTaxRate}
                onChange={setRetirementTaxRate}
                min={0}
                max={50}
                suffix="%"
                tooltip="Estimated tax rate on Traditional 401(k) withdrawals in retirement"
              />
            )}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-soft">
            <h2 className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
              <Calendar className="h-4 w-4 text-accent" aria-hidden="true" />
              Your Details
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <NumberField label="Current Age"    value={currentAge}      onChange={setCurrentAge}      min={18}  max={80} />
              <NumberField label="Retirement Age" value={retirementAge}   onChange={setRetirementAge}   min={50}  max={90} />
            </div>
            <NumberField
              label="Annual Salary"
              value={annualSalary}
              onChange={setAnnualSalary}
              min={0}
              max={1000000}
              step={1000}
              prefix={<DollarSign className="h-4 w-4" />}
            />
            <SliderField
              label="Current Savings"
              value={currentSavings}
              displayValue={fmt(Number(currentSavings) || 0)}
              min={0}
              max={500000}
              step={1000}
              onChange={setCurrentSavings}
              tooltip="Your existing 401(k) balance today"
            />
            <SliderField
              label="Monthly Contribution"
              value={monthlyContrib}
              displayValue={fmt(Number(monthlyContrib) || 0)}
              min={0}
              max={5000}
              step={50}
              onChange={setMonthlyContrib}
              tooltip="How much you contribute to your 401(k) each month"
            />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-soft">
            <h2 className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
              <DollarSign className="h-4 w-4 text-accent" aria-hidden="true" />
              Employer Match
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <NumberField
                label="Match Rate"
                value={employerMatch}
                onChange={setEmployerMatch}
                min={0}
                max={100}
                suffix="%"
                tooltip="Your employer matches this % of your contribution"
              />
              <NumberField
                label="Up to % of Salary"
                value={employerMatchLimit}
                onChange={setEmployerMatchLimit}
                min={0}
                max={20}
                suffix="%"
                tooltip="Match applies up to this % of your salary"
              />
            </div>
            <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 text-xs font-bold text-accent">
              ✓ At these settings your employer adds {fmt(results.firstYearEmployerMatch)} in
              matching contributions in the first year (after IRS limits).
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-5 shadow-soft">
            <h2 className="text-sm font-black uppercase tracking-widest text-primary flex items-center gap-2">
              <Percent className="h-4 w-4 text-accent" aria-hidden="true" />
              Growth Assumptions
            </h2>
            <SliderField
              label="Expected Annual Return"
              value={expectedReturn}
              displayValue={`${expectedReturn}%`}
              min={1}
              max={15}
              step={0.5}
              onChange={setExpectedReturn}
              tooltip="Assumed nominal return before inflation and fees — not a guarantee"
            />
            <SliderField
              label="Inflation Rate"
              value={inflationRate}
              displayValue={`${inflationRate}%`}
              min={0}
              max={10}
              step={0.5}
              onChange={setInflationRate}
              tooltip="Used to show what your savings are worth in today's dollars"
            />
            <SliderField
              label="Annual Salary Growth"
              value={salaryIncrease}
              displayValue={`${salaryIncrease}%`}
              min={0}
              max={10}
              step={0.5}
              onChange={setSalaryIncrease}
              tooltip="Expected annual salary raise percentage"
            />
          </div>

          <button
            onClick={() => {
              setCurrentAge(30); setRetirementAge(65); setCurrentSavings(25000);
              setMonthlyContrib(800); setAnnualSalary(95000); setEmployerMatch(50);
              setEmployerMatchLimit(6); setExpectedReturn(7); setInflationRate(2.5);
              setSalaryIncrease(3); setIsRoth(false); setRetirementTaxRate(22);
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
              label="After-Tax Balance"
              value={fmt(results.afterTaxBalance)}
              sub={calcValues.isRoth ? "Tax-free (Roth)" : `Before tax: ${fmt(results.totalBalance)}`}
            />
            <StatCard label="In Today's Dollars" value={fmt(results.inflationAdjusted)} sub="After tax, inflation-adjusted" />
            <StatCard label="Total Contributed"  value={fmt(results.totalContributed)} sub="Incl. starting balance & employer match" />
            <StatCard label="Compound Growth"    value={fmt(results.growth)}  accent  />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 px-6 py-5 shadow-soft flex items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">
                Estimated Monthly Retirement Income
              </p>
              <p className="text-2xl font-black text-primary tabular-nums">
                {fmt(results.monthlyIncome)}
                <span className="text-sm font-bold text-muted-foreground"> / month</span>
              </p>
              <p className="text-[11px] text-muted-foreground mt-1">
                4% withdrawal rule on the after-tax balance, in today&apos;s dollars
              </p>
            </div>
            <div className="hidden sm:flex w-14 h-14 bg-emerald-50 rounded-2xl items-center justify-center text-accent flex-shrink-0">
              <TrendingUp className="h-7 w-7" aria-hidden="true" />
            </div>
          </div>

          <ChartPanel
            data={results.data}
            isValid={results.isValid}
            showTable={showTable}
            setShowTable={setShowTable}
          />

          {results.warnings.length > 0 && (
            <div
              role="alert"
              className="bg-amber-50 border border-amber-200 rounded-2xl px-6 py-5 space-y-2"
            >
              <p className="text-xs font-black uppercase tracking-widest text-amber-800">
                IRS limits applied to your inputs
              </p>
              {results.warnings.map((warning) => (
                <p key={warning.kind} className="text-sm text-amber-900 leading-relaxed">
                  {warning.message}
                </p>
              ))}
            </div>
          )}

          <p className="text-[11px] text-muted-foreground leading-relaxed">
            Assumptions: 2026 IRS limits ($24,500 elective deferral under 50;
            $32,500 from age 50; $35,750 at ages 60–63; $72,000 annual
            additions; $360,000 compensation cap) are held constant for every
            projection year. Contributions are added at year-end and earn no
            return in the year they are made. Your monthly contribution stays
            fixed in dollar terms; salary growth raises your salary and the
            employer-match cap each year. The chart shows the account balance
            before withdrawal tax. Returns are hypothetical, before fees, and
            not guaranteed. This is an educational estimate, not financial advice.
          </p>
        </div>
      </div>
    </div>
  );
}
