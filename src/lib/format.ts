export function formatINR(amount: number): string {
  const rounded = Math.round(Math.max(0, amount));
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(rounded);
}

export function formatINRPlain(amount: number): string {
  const rounded = Math.round(Math.max(0, amount));
  return `₹${new Intl.NumberFormat("en-IN").format(rounded)}`;
}

export function formatNumber(amount: number): string {
  return new Intl.NumberFormat("en-IN").format(Math.round(amount));
}
