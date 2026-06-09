"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  CompareSlot,
  EstimateConfig,
  SavedEstimate,
} from "@/types";

export const defaultConfig = (): EstimateConfig => ({
  phoneId: "p1",
  customPhone: null,
  useCustom: false,
  platform: "flipkart",
  platformDiscount: 3000,
  bankOfferType: "flat",
  bankOfferValue: 2000,
  bankOfferMaxCap: 5000,
  couponAmount: 500,
  supercoins: 200,
  upiCashback: 1000,
  upiEnabled: true,
  exchangeEnabled: false,
  exchangePhoneId: null,
  exchangeCondition: "good",
  exchangeBonus: 3000,
  deliveryCharges: 0,
  state: "Maharashtra",
  stateSubsidy: 0,
  festivalPreset: "none",
  emiType: "nocost",
  emiTenure: 6,
  creditInterestRate: 15,
});

interface EstimatorState {
  config: EstimateConfig;
  compareSlots: CompareSlot[];
  savedEstimates: SavedEstimate[];
  darkMode: boolean;
  hindiLabels: boolean;
  searchQuery: string;
  categoryFilter: string;
  setConfig: (partial: Partial<EstimateConfig>) => void;
  resetConfig: () => void;
  setCompareSlot: (index: number, slot: Partial<CompareSlot>) => void;
  addSavedEstimate: (estimate: SavedEstimate) => void;
  removeSavedEstimate: (id: string) => void;
  toggleDarkMode: () => void;
  toggleHindi: () => void;
  setSearchQuery: (q: string) => void;
  setCategoryFilter: (f: string) => void;
  loadFromUrl: (params: URLSearchParams) => void;
}

export const useEstimatorStore = create<EstimatorState>()(
  persist(
    (set, get) => ({
      config: defaultConfig(),
      compareSlots: [
        { phoneId: "p1", customPhone: null, useCustom: false },
        { phoneId: "p9", customPhone: null, useCustom: false },
        { phoneId: "p12", customPhone: null, useCustom: false },
      ],
      savedEstimates: [],
      darkMode: false,
      hindiLabels: false,
      searchQuery: "",
      categoryFilter: "all",

      setConfig: (partial) =>
        set({ config: { ...get().config, ...partial } }),

      resetConfig: () => set({ config: defaultConfig() }),

      setCompareSlot: (index, slot) => {
        const slots = [...get().compareSlots];
        slots[index] = { ...slots[index], ...slot };
        set({ compareSlots: slots });
      },

      addSavedEstimate: (estimate) => {
        const list = [estimate, ...get().savedEstimates].slice(0, 5);
        set({ savedEstimates: list });
      },

      removeSavedEstimate: (id) =>
        set({
          savedEstimates: get().savedEstimates.filter((e) => e.id !== id),
        }),

      toggleDarkMode: () => set({ darkMode: !get().darkMode }),
      toggleHindi: () => set({ hindiLabels: !get().hindiLabels }),
      setSearchQuery: (q) => set({ searchQuery: q }),
      setCategoryFilter: (f) => set({ categoryFilter: f }),

      loadFromUrl: (params) => {
        const phoneId = params.get("phone");
        const platform = params.get("platform") as EstimateConfig["platform"] | null;
        const emi = params.get("emi");
        const partial: Partial<EstimateConfig> = {};
        if (phoneId) partial.phoneId = phoneId;
        if (platform) partial.platform = platform;
        if (emi) partial.emiTenure = Number(emi);
        if (Object.keys(partial).length > 0) {
          set({ config: { ...get().config, ...partial, useCustom: false } });
        }
      },
    }),
    {
      name: "pricepulse-storage",
      partialize: (state) => ({
        savedEstimates: state.savedEstimates,
        darkMode: state.darkMode,
        hindiLabels: state.hindiLabels,
      }),
    }
  )
);
