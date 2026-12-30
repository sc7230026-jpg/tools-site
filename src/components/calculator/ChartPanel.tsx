"use client";

import React from "react";
import dynamic from "next/dynamic";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area,
} from "recharts";
import { Table as TableIcon, BarChart3 } from "lucide-react";
import type { ProjectionPoint } from "@/lib/calculator";

// Breakdown table is only needed after the Table toggle: load it on demand.
// The placeholder matches the fixed-height container, so no layout shift.
const BreakdownTable = dynamic(
  () => import("./BreakdownTable").then((m) => m.BreakdownTable),
  {
    ssr: false,
    loading: () => <div className="h-[400px]" aria-hidden="true" />,
  }
);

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
export const ChartPanel = React.memo(function ChartPanel({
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

