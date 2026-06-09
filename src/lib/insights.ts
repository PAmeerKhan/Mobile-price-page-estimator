import type { EstimateConfig, Phone, PriceBreakdown } from "@/types";
import { formatINRPlain } from "./format";

export function generateInsights(
  phone: Phone | null,
  config: EstimateConfig,
  breakdown: PriceBreakdown | null
): string[] {
  if (!phone || !breakdown) {
    return ["Select a phone to see personalised savings tips."];
  }

  const tips: string[] = [];

  if (config.festivalPreset === "none" && breakdown.platformDiscount < phone.mrp * 0.05) {
    tips.push(
      `Waiting for the next sale (Diwali/Prime Day) could save ₹3,000–8,000 on ${phone.model}.`
    );
  }

  if (config.exchangeEnabled && breakdown.exchangeValue > 0 && config.bankOfferValue > 0) {
    tips.push(
      "Exchange + bank offer stack usually saves more than applying a coupon alone."
    );
  } else if (!config.exchangeEnabled && phone.mrp > 20000) {
    tips.push("Enable exchange if you have an old phone — trade-in can cut ₹5,000+ off.");
  }

  if (config.emiType === "nocost" && config.emiTenure > 0) {
    tips.push(
      `${config.emiTenure}-month no-cost EMI ≈ ${formatINRPlain(breakdown.emiMonthly)}/month.`
    );
  } else if (breakdown.effectivePrice > 15000 && config.emiType === "none") {
    tips.push("No-cost EMI can spread cost without extra interest — worth checking.");
  }

  if (config.upiEnabled && breakdown.upiCashback > 0) {
    tips.push(`UPI cashback of ${formatINRPlain(breakdown.upiCashback)} applies at checkout.`);
  }

  if (breakdown.totalSavings > 5000) {
    tips.push(
      `You're saving ${formatINRPlain(breakdown.totalSavings)} vs MRP — strong deal stack.`
    );
  }

  if (tips.length === 0) {
    tips.push("Compare with 2–3 variants before buying — storage upgrades affect resale value.");
  }

  return tips.slice(0, 3);
}
