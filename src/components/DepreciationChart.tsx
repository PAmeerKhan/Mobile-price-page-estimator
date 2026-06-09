"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { calculateResaleValue } from "@/lib/calculator";
import { formatINRPlain } from "@/lib/format";

interface Props {
  mrp: number;
  hindiLabels: boolean;
}

export function DepreciationChart({ mrp, hindiLabels }: Props) {
  if (mrp <= 0) return null;

  const data = [0, 3, 6, 9, 12, 18, 24].map((month) => ({
    month: month === 0 ? "Now" : `${month}m`,
    value: month === 0 ? mrp : calculateResaleValue(mrp, month),
  }));

  const resale12 = calculateResaleValue(mrp, 12);

  return (
    <section className="card">
      <h2 className="section-title">
        {hindiLabels ? "मूल्य घटाव" : "Depreciation & Resale"}
      </h2>
      <p className="mb-3 text-sm text-gray-600 dark:text-gray-400">
        Est. resale in 12 months:{" "}
        <strong className="text-indigo-700 dark:text-teal-300">
          {formatINRPlain(resale12)}
        </strong>
      </p>
      <div className="h-48 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="dep" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#14B8A6" stopOpacity={0.4} />
                <stop offset="100%" stopColor="#14B8A6" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis
              tick={{ fontSize: 11 }}
              tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              formatter={(v) => formatINRPlain(Number(v))}
              contentStyle={{ borderRadius: 8, fontSize: 12 }}
            />
            <Area
              type="monotone"
              dataKey="value"
              stroke="#14B8A6"
              fill="url(#dep)"
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-xs text-gray-500">
        Assumes ~15% drop year 1, ~10% year 2. Editable assumptions in calculator.
      </p>
    </section>
  );
}
