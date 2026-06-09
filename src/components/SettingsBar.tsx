"use client";

import { useEstimatorStore } from "@/store/useEstimatorStore";

const labels = {
  dark: { en: "Dark", hi: "डार्क" },
  hindi: { en: "हिंदी", hi: "हिंदी" },
};

export function SettingsBar() {
  const { darkMode, hindiLabels, toggleDarkMode, toggleHindi } =
    useEstimatorStore();

  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={toggleDarkMode}
        className="rounded-full border border-indigo-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-indigo-900 backdrop-blur transition hover:bg-white dark:border-indigo-700 dark:bg-indigo-950/80 dark:text-indigo-100"
        aria-label="Toggle dark mode"
      >
        {darkMode ? "☀️ Light" : "🌙 " + labels.dark[hindiLabels ? "hi" : "en"]}
      </button>
      <button
        type="button"
        onClick={toggleHindi}
        className="rounded-full border border-teal-200 bg-white/80 px-3 py-1.5 text-xs font-medium text-teal-900 backdrop-blur transition hover:bg-white dark:border-teal-700 dark:bg-teal-950/80 dark:text-teal-100"
      >
        {hindiLabels ? "EN" : labels.hindi.en}
      </button>
    </div>
  );
}
