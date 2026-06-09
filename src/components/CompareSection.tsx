"use client";

import { PHONES } from "@/data/phones";
import { calculateBreakdown, getActivePhone } from "@/lib/calculator";
import { formatINR } from "@/lib/format";
import { useEstimatorStore } from "@/store/useEstimatorStore";

export function CompareSection() {
  const { compareSlots, config, hindiLabels, setCompareSlot } =
    useEstimatorStore();

  const results = compareSlots.map((slot) => {
    const slotConfig = {
      ...config,
      phoneId: slot.phoneId,
      customPhone: slot.customPhone,
      useCustom: slot.useCustom,
    };
    const phone = getActivePhone(slotConfig, PHONES);
    const breakdown = calculateBreakdown(slotConfig, phone, null);
    return { phone, breakdown, slotConfig };
  });

  const valid = results.filter((r) => r.breakdown);
  const bestId =
    valid.length > 0
      ? valid.reduce((a, b) =>
          (a.breakdown!.effectivePrice < b.breakdown!.effectivePrice ? a : b)
        ).phone?.id
      : null;

  return (
    <section className="card">
      <h2 className="section-title">
        {hindiLabels ? "तुलना" : "Compare up to 3"}
      </h2>
      <div className="grid gap-3 md:grid-cols-3">
        {compareSlots.map((slot, i) => {
          const result = results[i];
          const phone = result.phone;
          const bd = result.breakdown;
          const isBest = phone && phone.id === bestId && valid.length > 1;

          return (
            <div
              key={i}
              className={`rounded-xl border p-3 ${
                isBest
                  ? "border-teal-400 bg-teal-50/50 dark:bg-teal-950/30"
                  : "border-gray-200 dark:border-gray-700"
              }`}
            >
              <select
                className="input mb-2 text-sm"
                value={slot.phoneId ?? ""}
                onChange={(e) =>
                  setCompareSlot(i, {
                    phoneId: e.target.value,
                    useCustom: false,
                  })
                }
              >
                {PHONES.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.brand} {p.model}
                  </option>
                ))}
              </select>
              {phone && bd ? (
                <>
                  {isBest && (
                    <span className="mb-1 inline-block rounded-full bg-teal-600 px-2 py-0.5 text-xs text-white">
                      Best value
                    </span>
                  )}
                  <p className="text-xs text-gray-500">{phone.variant}</p>
                  <p className="mt-2 text-xl font-bold tabular-nums">
                    {formatINR(bd.effectivePrice)}
                  </p>
                  <p className="text-xs text-emerald-600">
                    Save {formatINR(bd.totalSavings)}
                  </p>
                  {bd.emiMonthly > 0 && config.emiType !== "none" && (
                    <p className="text-xs text-gray-500">
                      EMI {formatINR(bd.emiMonthly)}/mo
                    </p>
                  )}
                  <p className="text-xs text-gray-500">
                    Value score: {bd.valueScore}
                  </p>
                </>
              ) : (
                <p className="text-sm text-gray-500">—</p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
