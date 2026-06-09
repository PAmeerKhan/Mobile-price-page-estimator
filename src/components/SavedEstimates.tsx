"use client";

import { formatINR } from "@/lib/format";
import { useEstimatorStore } from "@/store/useEstimatorStore";

export function SavedEstimates() {
  const { savedEstimates, removeSavedEstimate, setConfig, hindiLabels } =
    useEstimatorStore();

  if (savedEstimates.length === 0) return null;

  return (
    <section className="card">
      <h2 className="section-title">
        {hindiLabels ? "सहेजे गए अनुमान" : "Saved Estimates"}
      </h2>
      <ul className="space-y-2">
        {savedEstimates.map((est) => (
          <li
            key={est.id}
            className="flex items-center justify-between gap-2 rounded-lg border border-gray-200 px-3 py-2 dark:border-gray-700"
          >
            <button
              type="button"
              className="text-left text-sm"
              onClick={() => setConfig(est.config)}
            >
              <p className="font-medium">{est.label}</p>
              <p className="text-xs text-gray-500">
                {new Date(est.savedAt).toLocaleString("en-IN")} ·{" "}
                {formatINR(est.breakdown.effectivePrice)}
              </p>
            </button>
            <button
              type="button"
              onClick={() => removeSavedEstimate(est.id)}
              className="text-xs text-red-500 hover:underline"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
