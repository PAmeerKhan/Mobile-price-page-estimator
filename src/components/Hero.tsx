"use client";

import { SettingsBar } from "./SettingsBar";
import { useEstimatorStore } from "@/store/useEstimatorStore";

export function Hero() {
  const hindiLabels = useEstimatorStore((s) => s.hindiLabels);

  return (
    <header className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-950 via-indigo-900 to-teal-800 p-6 text-white shadow-xl">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-teal-400/20 blur-2xl" />
      <div className="relative flex items-start justify-between gap-4">
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-teal-300">
            {hindiLabels ? "भारत का मोबाइल मूल्य अनुमानक" : "India's mobile price estimator"}
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            PricePulse India
          </h1>
          <p className="mt-2 max-w-md text-sm text-indigo-100">
            {hindiLabels
              ? "खरीदने से पहले अपनी असली लागत जानें"
              : "Know your real mobile cost before you swipe"}
          </p>
        </div>
        <SettingsBar />
      </div>
    </header>
  );
}
