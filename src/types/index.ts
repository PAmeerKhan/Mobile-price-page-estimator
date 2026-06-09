export type PhoneCategory = "budget" | "mid" | "flagship";
export type PhoneCondition = "excellent" | "good" | "fair";
export type FestivalPreset = "none" | "diwali" | "republic" | "prime";
export type Platform = "flipkart" | "amazon" | "brand";
export type EmiType = "none" | "nocost" | "credit";

export interface Phone {
  id: string;
  brand: string;
  model: string;
  variant: string;
  mrp: number;
  launchYear: number;
  category: PhoneCategory;
  specsScore: number;
}

export interface ExchangePhone {
  id: string;
  brand: string;
  model: string;
  baseValue: number;
}

export interface CustomPhone {
  brand: string;
  model: string;
  mrp: number;
}

export interface EstimateConfig {
  phoneId: string | null;
  customPhone: CustomPhone | null;
  useCustom: boolean;
  platform: Platform;
  platformDiscount: number;
  bankOfferType: "flat" | "percent";
  bankOfferValue: number;
  bankOfferMaxCap: number;
  couponAmount: number;
  supercoins: number;
  upiCashback: number;
  upiEnabled: boolean;
  exchangeEnabled: boolean;
  exchangePhoneId: string | null;
  exchangeCondition: PhoneCondition;
  exchangeBonus: number;
  deliveryCharges: number;
  state: string;
  stateSubsidy: number;
  festivalPreset: FestivalPreset;
  emiType: EmiType;
  emiTenure: number;
  creditInterestRate: number;
}

export interface PriceBreakdown {
  mrp: number;
  platformDiscount: number;
  bankOffer: number;
  couponAmount: number;
  supercoins: number;
  upiCashback: number;
  exchangeValue: number;
  exchangeBonus: number;
  deliveryCharges: number;
  stateSubsidy: number;
  effectivePrice: number;
  totalSavings: number;
  emiMonthly: number;
  emiTotalInterest: number;
  emiTotalPayable: number;
  resaleValue12m: number;
  valueScore: number;
}

export interface SavedEstimate {
  id: string;
  label: string;
  config: EstimateConfig;
  breakdown: PriceBreakdown;
  savedAt: string;
}

export interface CompareSlot {
  phoneId: string | null;
  customPhone: CustomPhone | null;
  useCustom: boolean;
}
