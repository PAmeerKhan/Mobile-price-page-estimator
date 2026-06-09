import type {
  EstimateConfig,
  Phone,
  ExchangePhone,
  PriceBreakdown,
  FestivalPreset,
} from "@/types";

const FESTIVAL_DISCOUNTS: Record<FestivalPreset, number> = {
  none: 0,
  diwali: 8,
  republic: 5,
  prime: 12,
};

const CONDITION_MULTIPLIER = {
  excellent: 1,
  good: 0.85,
  fair: 0.65,
};

export function getFestivalDiscountPercent(preset: FestivalPreset): number {
  return FESTIVAL_DISCOUNTS[preset];
}

export function getActivePhone(
  config: EstimateConfig,
  phones: Phone[]
): Phone | null {
  if (config.useCustom && config.customPhone) {
    return {
      id: "custom",
      brand: config.customPhone.brand,
      model: config.customPhone.model,
      variant: "Custom",
      mrp: config.customPhone.mrp,
      launchYear: new Date().getFullYear(),
      category: config.customPhone.mrp < 15000 ? "budget" : config.customPhone.mrp < 35000 ? "mid" : "flagship",
      specsScore: 50,
    };
  }
  if (!config.phoneId) return null;
  return phones.find((p) => p.id === config.phoneId) ?? null;
}

export function calculateBankOffer(
  mrp: number,
  type: "flat" | "percent",
  value: number,
  maxCap: number
): number {
  if (type === "flat") return Math.min(value, mrp);
  const percentOff = Math.round((mrp * value) / 100);
  return maxCap > 0 ? Math.min(percentOff, maxCap) : percentOff;
}

export function calculateExchangeValue(
  exchangePhone: ExchangePhone | null,
  condition: keyof typeof CONDITION_MULTIPLIER
): number {
  if (!exchangePhone) return 0;
  return Math.round(exchangePhone.baseValue * CONDITION_MULTIPLIER[condition]);
}

export function calculateCreditEmi(
  principal: number,
  annualRate: number,
  months: number
): { monthly: number; totalInterest: number; totalPayable: number } {
  if (principal <= 0 || months <= 0) {
    return { monthly: 0, totalInterest: 0, totalPayable: 0 };
  }
  const monthlyRate = annualRate / 12 / 100;
  if (monthlyRate === 0) {
    const monthly = principal / months;
    return { monthly, totalInterest: 0, totalPayable: principal };
  }
  const monthly =
    (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);
  const totalPayable = monthly * months;
  return {
    monthly,
    totalInterest: totalPayable - principal,
    totalPayable,
  };
}

export function calculateResaleValue(mrp: number, months: number = 12): number {
  const year1Drop = 0.15;
  const year2Drop = 0.1;
  if (months <= 12) {
    return Math.round(mrp * (1 - (year1Drop * months) / 12));
  }
  const afterYear1 = mrp * (1 - year1Drop);
  const extraMonths = months - 12;
  return Math.round(afterYear1 * (1 - (year2Drop * extraMonths) / 12));
}

export function calculateBreakdown(
  config: EstimateConfig,
  phone: Phone | null,
  exchangePhone: ExchangePhone | null
): PriceBreakdown | null {
  if (!phone || phone.mrp <= 0) return null;

  const mrp = phone.mrp;
  const festivalPercent = getFestivalDiscountPercent(config.festivalPreset);
  const festivalDiscount =
    config.festivalPreset !== "none"
      ? Math.round((mrp * festivalPercent) / 100)
      : 0;

  const platformDiscount = Math.min(
    config.platformDiscount + festivalDiscount,
    mrp
  );
  const bankOffer = calculateBankOffer(
    mrp,
    config.bankOfferType,
    config.bankOfferValue,
    config.bankOfferMaxCap
  );
  const couponAmount = Math.min(config.couponAmount, mrp);
  const supercoins = Math.min(config.supercoins, mrp);
  const upiCashback = config.upiEnabled
    ? Math.min(config.upiCashback, mrp)
    : 0;
  const exchangeValue = config.exchangeEnabled
    ? calculateExchangeValue(exchangePhone, config.exchangeCondition)
    : 0;
  const exchangeBonus = config.exchangeEnabled
    ? Math.min(config.exchangeBonus, mrp)
    : 0;
  const deliveryCharges = config.deliveryCharges;
  const stateSubsidy = Math.min(config.stateSubsidy, mrp);

  const deductions =
    platformDiscount +
    bankOffer +
    couponAmount +
    supercoins +
    upiCashback +
    exchangeValue +
    exchangeBonus +
    stateSubsidy;

  const effectivePrice = Math.max(
    0,
    mrp - deductions + deliveryCharges
  );

  const totalSavings = mrp - effectivePrice + exchangeValue;

  let emiMonthly = 0;
  let emiTotalInterest = 0;
  let emiTotalPayable = effectivePrice;

  if (config.emiType === "nocost" && config.emiTenure > 0) {
    emiMonthly = effectivePrice / config.emiTenure;
    emiTotalPayable = effectivePrice;
  } else if (config.emiType === "credit" && config.emiTenure > 0) {
    const emi = calculateCreditEmi(
      effectivePrice,
      config.creditInterestRate,
      config.emiTenure
    );
    emiMonthly = emi.monthly;
    emiTotalInterest = emi.totalInterest;
    emiTotalPayable = emi.totalPayable;
  }

  const resaleValue12m = calculateResaleValue(mrp, 12);
  const valueScore =
    phone.specsScore > 0
      ? Math.round((phone.specsScore / effectivePrice) * 100000) / 100
      : 0;

  return {
    mrp,
    platformDiscount,
    bankOffer,
    couponAmount,
    supercoins,
    upiCashback,
    exchangeValue,
    exchangeBonus,
    deliveryCharges,
    stateSubsidy,
    effectivePrice,
    totalSavings,
    emiMonthly,
    emiTotalInterest,
    emiTotalPayable,
    resaleValue12m,
    valueScore,
  };
}
