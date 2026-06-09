"use client";

import { EXCHANGE_PHONES } from "@/data/exchange";
import { INDIAN_STATES } from "@/data/states";
import { useEstimatorStore } from "@/store/useEstimatorStore";
import type { FestivalPreset, Platform } from "@/types";

const PLATFORMS: { id: Platform; label: string }[] = [
  { id: "flipkart", label: "Flipkart" },
  { id: "amazon", label: "Amazon" },
  { id: "brand", label: "Brand Store" },
];

const FESTIVALS: { id: FestivalPreset; label: string; hint: string }[] = [
  { id: "none", label: "No preset", hint: "" },
  { id: "diwali", label: "Diwali Sale", hint: "~8% off" },
  { id: "republic", label: "Republic Day", hint: "~5% off" },
  { id: "prime", label: "Prime Day", hint: "~12% off" },
];

export function Configurator() {
  const { config, hindiLabels, setConfig } = useEstimatorStore();

  return (
    <section className="card space-y-4">
      <h2 className="section-title">
        {hindiLabels ? "विकल्प सेट करें" : "Configure Offers"}
      </h2>

      <div>
        <label className="label">Platform</label>
        <div className="flex flex-wrap gap-2">
          {PLATFORMS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setConfig({ platform: p.id })}
              className={`chip ${config.platform === p.id ? "chip-active" : ""}`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="label">Festival preset</label>
        <div className="flex flex-wrap gap-2">
          {FESTIVALS.map((f) => (
            <button
              key={f.id}
              type="button"
              onClick={() => setConfig({ festivalPreset: f.id })}
              className={`chip ${config.festivalPreset === f.id ? "chip-active" : ""}`}
            >
              {f.label}
              {f.hint && <span className="ml-1 text-xs opacity-70">{f.hint}</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label">Platform discount (₹)</label>
          <input
            type="number"
            className="input"
            value={config.platformDiscount}
            onChange={(e) =>
              setConfig({ platformDiscount: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div>
          <label className="label">Coupon (₹)</label>
          <input
            type="number"
            className="input"
            value={config.couponAmount}
            onChange={(e) =>
              setConfig({ couponAmount: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div>
          <label className="label">Supercoins (₹)</label>
          <input
            type="number"
            className="input"
            value={config.supercoins}
            onChange={(e) =>
              setConfig({ supercoins: Number(e.target.value) || 0 })
            }
          />
        </div>
        <div>
          <label className="label">Delivery (₹)</label>
          <select
            className="input"
            value={config.deliveryCharges}
            onChange={(e) =>
              setConfig({ deliveryCharges: Number(e.target.value) })
            }
          >
            <option value={0}>Free (₹0)</option>
            <option value={40}>Standard (₹40)</option>
            <option value={99}>Express (₹99)</option>
          </select>
        </div>
      </div>

      <div className="rounded-xl border border-indigo-100 bg-indigo-50/50 p-3 dark:border-indigo-800 dark:bg-indigo-950/30">
        <p className="label mb-2">Bank / Card offer</p>
        <div className="grid gap-2 sm:grid-cols-3">
          <select
            className="input"
            value={config.bankOfferType}
            onChange={(e) =>
              setConfig({
                bankOfferType: e.target.value as "flat" | "percent",
              })
            }
          >
            <option value="flat">Flat ₹</option>
            <option value="percent">Percent %</option>
          </select>
          <input
            type="number"
            className="input"
            value={config.bankOfferValue}
            onChange={(e) =>
              setConfig({ bankOfferValue: Number(e.target.value) || 0 })
            }
          />
          {config.bankOfferType === "percent" && (
            <input
              type="number"
              className="input"
              placeholder="Max cap ₹"
              value={config.bankOfferMaxCap}
              onChange={(e) =>
                setConfig({ bankOfferMaxCap: Number(e.target.value) || 0 })
              }
            />
          )}
        </div>
      </div>

      <div className="rounded-xl border border-teal-100 bg-teal-50/50 p-3 dark:border-teal-800 dark:bg-teal-950/30">
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={config.upiEnabled}
            onChange={(e) => setConfig({ upiEnabled: e.target.checked })}
            className="accent-teal-600"
          />
          UPI cashback (PhonePe / GPay)
        </label>
        {config.upiEnabled && (
          <input
            type="number"
            className="input mt-2"
            value={config.upiCashback}
            onChange={(e) =>
              setConfig({ upiCashback: Number(e.target.value) || 0 })
            }
          />
        )}
      </div>

      <div className="rounded-xl border border-amber-100 bg-amber-50/50 p-3 dark:border-amber-800 dark:bg-amber-950/20">
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            type="checkbox"
            checked={config.exchangeEnabled}
            onChange={(e) => setConfig({ exchangeEnabled: e.target.checked })}
            className="accent-amber-600"
          />
          Exchange old phone
        </label>
        {config.exchangeEnabled && (
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            <select
              className="input"
              value={config.exchangePhoneId ?? ""}
              onChange={(e) =>
                setConfig({ exchangePhoneId: e.target.value || null })
              }
            >
              <option value="">Select old phone</option>
              {EXCHANGE_PHONES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.brand} {p.model}
                </option>
              ))}
            </select>
            <select
              className="input"
              value={config.exchangeCondition}
              onChange={(e) =>
                setConfig({
                  exchangeCondition: e.target.value as typeof config.exchangeCondition,
                })
              }
            >
              <option value="excellent">Excellent</option>
              <option value="good">Good</option>
              <option value="fair">Fair</option>
            </select>
            <input
              type="number"
              className="input sm:col-span-2"
              placeholder="Exchange bonus ₹"
              value={config.exchangeBonus}
              onChange={(e) =>
                setConfig({ exchangeBonus: Number(e.target.value) || 0 })
              }
            />
          </div>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="label">State</label>
          <select
            className="input"
            value={config.state}
            onChange={(e) => setConfig({ state: e.target.value })}
          >
            {INDIAN_STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs text-gray-500" title="MRP usually includes 18% GST">
            MRP includes GST. Price may vary by seller & state.
          </p>
        </div>
        <div>
          <label className="label">State subsidy (₹)</label>
          <input
            type="number"
            className="input"
            value={config.stateSubsidy}
            onChange={(e) =>
              setConfig({ stateSubsidy: Number(e.target.value) || 0 })
            }
          />
        </div>
      </div>

      <div>
        <label className="label">EMI</label>
        <div className="flex flex-wrap gap-2 mb-2">
          {(["none", "nocost", "credit"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setConfig({ emiType: t })}
              className={`chip ${config.emiType === t ? "chip-active" : ""}`}
            >
              {t === "none" ? "Full payment" : t === "nocost" ? "No-cost EMI" : "Credit EMI"}
            </button>
          ))}
        </div>
        {config.emiType !== "none" && (
          <div className="grid gap-2 sm:grid-cols-2">
            <select
              className="input"
              value={config.emiTenure}
              onChange={(e) =>
                setConfig({ emiTenure: Number(e.target.value) })
              }
            >
              {[3, 6, 9, 12].map((m) => (
                <option key={m} value={m}>
                  {m} months
                </option>
              ))}
            </select>
            {config.emiType === "credit" && (
              <input
                type="number"
                className="input"
                placeholder="Interest % p.a."
                value={config.creditInterestRate}
                onChange={(e) =>
                  setConfig({
                    creditInterestRate: Number(e.target.value) || 0,
                  })
                }
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
