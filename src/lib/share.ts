import type { EstimateConfig, Phone, PriceBreakdown } from "@/types";
import { formatINRPlain } from "./format";

export function buildShareText(
  phone: Phone,
  breakdown: PriceBreakdown,
  config: EstimateConfig
): string {
  const lines = [
    "📱 PricePulse India — Mobile Price Estimate",
    "",
    `${phone.brand} ${phone.model} (${phone.variant})`,
    `MRP: ${formatINRPlain(breakdown.mrp)}`,
    `Platform: ${config.platform}`,
    "",
    "💰 Breakdown:",
    `• Discounts: ${formatINRPlain(breakdown.platformDiscount + breakdown.bankOffer + breakdown.couponAmount)}`,
  ];

  if (breakdown.exchangeValue > 0) {
    lines.push(`• Exchange: ${formatINRPlain(breakdown.exchangeValue)}`);
  }
  if (breakdown.upiCashback > 0) {
    lines.push(`• UPI Cashback: ${formatINRPlain(breakdown.upiCashback)}`);
  }

  lines.push(
    "",
    `✅ Final Price: ${formatINRPlain(breakdown.effectivePrice)}`,
    `💚 Total Savings: ${formatINRPlain(breakdown.totalSavings)}`
  );

  if (config.emiType !== "none" && breakdown.emiMonthly > 0) {
    lines.push(
      `📆 EMI: ${formatINRPlain(breakdown.emiMonthly)}/mo (${config.emiTenure} months)`
    );
  }

  lines.push("", "Estimates only. Actual prices vary by seller & offers.");
  return lines.join("\n");
}

export function buildPrintHtml(
  phone: Phone,
  breakdown: PriceBreakdown
): string {
  const rows = [
    ["MRP", breakdown.mrp],
    ["Platform Discount", -breakdown.platformDiscount],
    ["Bank Offer", -breakdown.bankOffer],
    ["Coupon", -breakdown.couponAmount],
    ["Supercoins", -breakdown.supercoins],
    ["UPI Cashback", -breakdown.upiCashback],
    ["Exchange Value", -breakdown.exchangeValue],
    ["Exchange Bonus", -breakdown.exchangeBonus],
    ["Delivery", breakdown.deliveryCharges],
    ["State Subsidy", -breakdown.stateSubsidy],
    ["Effective Price", breakdown.effectivePrice],
    ["Total Savings", breakdown.totalSavings],
  ];

  const tableRows = rows
    .map(
      ([label, val]) =>
        `<tr><td>${label}</td><td style="text-align:right">${formatINRPlain(Math.abs(val as number))}${(val as number) < 0 ? " (off)" : ""}</td></tr>`
    )
    .join("");

  return `<!DOCTYPE html><html><head><title>PricePulse Estimate</title>
<style>body{font-family:sans-serif;padding:24px}table{width:100%;border-collapse:collapse}td,th{border:1px solid #ddd;padding:8px}h1{color:#1E1B4B}</style></head>
<body><h1>PricePulse India</h1><h2>${phone.brand} ${phone.model}</h2>
<table>${tableRows}</table><p><small>Estimates only.</small></p></body></html>`;
}
