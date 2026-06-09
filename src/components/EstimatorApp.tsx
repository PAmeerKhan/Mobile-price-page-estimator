"use client";

import { useEffect, useMemo } from "react";
import { PHONES } from "@/data/phones";
import { EXCHANGE_PHONES } from "@/data/exchange";
import {
  calculateBreakdown,
  getActivePhone,
} from "@/lib/calculator";
import { generateInsights } from "@/lib/insights";
import { useEstimatorStore } from "@/store/useEstimatorStore";
import { Hero } from "./Hero";
import { PhonePicker } from "./PhonePicker";
import { Configurator } from "./Configurator";
import { PriceBreakdownPanel } from "./PriceBreakdownPanel";
import { CompareSection } from "./CompareSection";
import { InsightsCard } from "./InsightsCard";
import { DepreciationChart } from "./DepreciationChart";
import { ActionBar } from "./ActionBar";
import { SavedEstimates } from "./SavedEstimates";

export function EstimatorApp() {
  const { config, darkMode, hindiLabels, loadFromUrl } = useEstimatorStore();

  useEffect(() => {
    if (typeof window !== "undefined") {
      loadFromUrl(new URLSearchParams(window.location.search));
    }
  }, [loadFromUrl]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  const phone = useMemo(
    () => getActivePhone(config, PHONES),
    [config]
  );

  const exchangePhone = useMemo(
    () => EXCHANGE_PHONES.find((e) => e.id === config.exchangePhoneId) ?? null,
    [config.exchangePhoneId]
  );

  const breakdown = useMemo(
    () => calculateBreakdown(config, phone, exchangePhone),
    [config, phone, exchangePhone]
  );

  const tips = useMemo(
    () => generateInsights(phone, config, breakdown),
    [phone, config, breakdown]
  );

  return (
    <div className="app-shell">
      <div className="mx-auto max-w-6xl space-y-4 px-4 py-4 pb-24 sm:px-6 sm:py-6">
        <Hero />
        <ActionBar />

        <div className="grid gap-4 lg:grid-cols-[1fr_340px]">
          <div className="space-y-4">
            <PhonePicker />
            <Configurator />
            <CompareSection />
            <InsightsCard tips={tips} hindiLabels={hindiLabels} />
            {phone && <DepreciationChart mrp={phone.mrp} hindiLabels={hindiLabels} />}
            <SavedEstimates />
          </div>

          <div className="lg:sticky lg:top-4 lg:self-start">
            <PriceBreakdownPanel
              breakdown={breakdown}
              hindiLabels={hindiLabels}
              emiType={config.emiType}
              emiTenure={config.emiTenure}
            />
          </div>
        </div>

        <footer className="text-center text-xs text-gray-500 pb-4">
          Estimates only. Actual prices vary by seller, stock, and offers.
          <br />
          PricePulse India · All amounts in ₹ (INR)
        </footer>
      </div>
    </div>
  );
}
