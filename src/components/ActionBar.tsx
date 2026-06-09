"use client";

import { useCallback } from "react";
import { PHONES } from "@/data/phones";
import { EXCHANGE_PHONES } from "@/data/exchange";
import {
  calculateBreakdown,
  getActivePhone,
} from "@/lib/calculator";
import { buildPrintHtml, buildShareText } from "@/lib/share";
import { useEstimatorStore } from "@/store/useEstimatorStore";
import type { SavedEstimate } from "@/types";

export function ActionBar() {
  const { config, addSavedEstimate } = useEstimatorStore();

  const getResult = useCallback(() => {
    const phone = getActivePhone(config, PHONES);
    const exchangePhone =
      EXCHANGE_PHONES.find((e) => e.id === config.exchangePhoneId) ?? null;
    const breakdown = calculateBreakdown(config, phone, exchangePhone);
    return { phone, breakdown };
  }, [config]);

  const handleShare = async () => {
    const { phone, breakdown } = getResult();
    if (!phone || !breakdown) return;
    const text = buildShareText(phone, breakdown, config);
    try {
      await navigator.clipboard.writeText(text);
      alert("Copied! Paste in WhatsApp to share.");
    } catch {
      prompt("Copy this estimate:", text);
    }
  };

  const handlePrint = () => {
    const { phone, breakdown } = getResult();
    if (!phone || !breakdown) return;
    const html = buildPrintHtml(phone, breakdown);
    const w = window.open("", "_blank");
    if (w) {
      w.document.write(html);
      w.document.close();
      w.print();
    }
  };

  const handleSave = () => {
    const { phone, breakdown } = getResult();
    if (!phone || !breakdown) return;
    const estimate: SavedEstimate = {
      id: crypto.randomUUID(),
      label: `${phone.brand} ${phone.model}`,
      config: { ...config },
      breakdown,
      savedAt: new Date().toISOString(),
    };
    addSavedEstimate(estimate);
  };

  const handleCopyLink = () => {
    const params = new URLSearchParams();
    if (config.phoneId) params.set("phone", config.phoneId);
    params.set("platform", config.platform);
    params.set("emi", String(config.emiTenure));
    const url = `${window.location.origin}${window.location.pathname}?${params}`;
    navigator.clipboard.writeText(url);
    alert("Link copied!");
  };

  return (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={handleShare} className="btn-primary">
        Share (WhatsApp)
      </button>
      <button type="button" onClick={handlePrint} className="btn-secondary">
        Print / PDF
      </button>
      <button type="button" onClick={handleSave} className="btn-secondary">
        Save estimate
      </button>
      <button type="button" onClick={handleCopyLink} className="btn-secondary">
        Copy link
      </button>
    </div>
  );
}
