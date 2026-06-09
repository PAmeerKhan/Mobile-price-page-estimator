"use client";

import { AnimatedAmount } from "./AnimatedAmount";
import { formatINR } from "@/lib/format";
import type { PriceBreakdown } from "@/types";

interface Row {
  label: string;
  value: number;
  negative?: boolean;
  highlight?: boolean;
}

interface Props {
  breakdown: PriceBreakdown | null;
  hindiLabels: boolean;
  emiType: string;
  emiTenure: number;
}

export function PriceBreakdownPanel({
  breakdown,
  hindiLabels,
  emiType,
  emiTenure,
}: Props) {
  if (!breakdown) {
    return (
      <section className="card sticky-panel">
        <p className="text-sm text-gray-500">
          {hindiLabels ? "फ़ोन चुनें" : "Select a phone to see breakdown"}
        </p>
      </section>
    );
  }

  const rows: Row[] = [
    { label: hindiLabels ? "एमआरपी" : "MRP", value: breakdown.mrp },
    { label: "Platform discount", value: breakdown.platformDiscount, negative: true },
    { label: "Bank offer", value: breakdown.bankOffer, negative: true },
    { label: "Coupon", value: breakdown.couponAmount, negative: true },
    { label: "Supercoins", value: breakdown.supercoins, negative: true },
    { label: "UPI cashback", value: breakdown.upiCashback, negative: true },
    { label: "Exchange value", value: breakdown.exchangeValue, negative: true },
    { label: "Exchange bonus", value: breakdown.exchangeBonus, negative: true },
    { label: "Delivery", value: breakdown.deliveryCharges },
    { label: "State subsidy", value: breakdown.stateSubsidy, negative: true },
  ];

  return (
    <section className="card sticky-panel border-2 border-teal-200 dark:border-teal-800">
      <h2 className="section-title">
        {hindiLabels ? "मूल्य विवरण" : "Price Breakdown"}
      </h2>

      <ul className="space-y-2 text-sm">
        {rows.map((row) =>
          row.value > 0 || row.label.includes("MRP") || row.label.includes("एमआरपी") ? (
            <li key={row.label} className="flex justify-between gap-2">
              <span className="text-gray-600 dark:text-gray-400">{row.label}</span>
              <span
                className={`tabular-nums font-medium ${
                  row.negative ? "text-emerald-600 dark:text-emerald-400" : ""
                }`}
              >
                {row.negative && row.value > 0 ? "−" : ""}
                {formatINR(row.value)}
              </span>
            </li>
          ) : null
        )}
      </ul>

      <div className="my-4 border-t border-dashed border-gray-200 dark:border-gray-700" />

      <div className="flex justify-between items-center">
        <span className="text-sm font-medium text-gray-600">
          {hindiLabels ? "कुल बचत" : "Total savings"}
        </span>
        <span className="text-lg font-bold text-emerald-600 dark:text-emerald-400 tabular-nums">
          {formatINR(breakdown.totalSavings)}
        </span>
      </div>

      <div className="mt-4 rounded-xl bg-indigo-950 p-4 text-white">
        <p className="text-xs uppercase tracking-wide text-teal-300">
          {hindiLabels ? "अंतिम कीमत" : "Final payable"}
        </p>
        <AnimatedAmount value={breakdown.effectivePrice} large className="text-white" />
        <p className="mt-1 text-xs text-indigo-200">
          GST (18%) included in MRP
        </p>
      </div>

      {emiType !== "none" && breakdown.emiMonthly > 0 && (
        <div className="mt-3 rounded-lg bg-teal-50 p-3 dark:bg-teal-950/40">
          <p className="text-xs text-gray-600 dark:text-gray-400">
            {emiType === "nocost" ? "No-cost EMI" : "Credit EMI"} · {emiTenure} mo
          </p>
          <p className="text-lg font-bold tabular-nums text-teal-800 dark:text-teal-200">
            {formatINR(breakdown.emiMonthly)}/mo
          </p>
          {breakdown.emiTotalInterest > 0 && (
            <p className="text-xs text-gray-500">
              Total interest: {formatINR(breakdown.emiTotalInterest)}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
