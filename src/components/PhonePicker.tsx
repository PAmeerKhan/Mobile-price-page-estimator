"use client";

import { useMemo } from "react";
import { PHONES, CATEGORY_CHIPS } from "@/data/phones";
import { useEstimatorStore } from "@/store/useEstimatorStore";
import { formatINR } from "@/lib/format";

export function PhonePicker() {
  const {
    config,
    searchQuery,
    categoryFilter,
    hindiLabels,
    setConfig,
    setSearchQuery,
    setCategoryFilter,
  } = useEstimatorStore();

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    const chip = CATEGORY_CHIPS.find((c) => c.id === categoryFilter) ?? CATEGORY_CHIPS[0];
    return PHONES.filter((p) => {
      const matchChip = chip.filter(p);
      if (!matchChip) return false;
      if (!q) return true;
      const hay = `${p.brand} ${p.model} ${p.variant}`.toLowerCase();
      return hay.includes(q) || q.split(" ").every((w) => hay.includes(w));
    });
  }, [searchQuery, categoryFilter]);

  return (
    <section className="card">
      <h2 className="section-title">
        {hindiLabels ? "फ़ोन चुनें" : "Select Phone"}
      </h2>

      <div className="mb-3 flex flex-wrap gap-2">
        {CATEGORY_CHIPS.map((chip) => (
          <button
            key={chip.id}
            type="button"
            onClick={() => setCategoryFilter(chip.id)}
            className={`chip ${categoryFilter === chip.id ? "chip-active" : ""}`}
          >
            {chip.label}
          </button>
        ))}
      </div>

      <input
        type="search"
        placeholder={hindiLabels ? "मॉडल खोजें..." : "Search model..."}
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="input mb-3"
      />

      <label className="mb-2 flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          checked={config.useCustom}
          onChange={(e) => setConfig({ useCustom: e.target.checked })}
          className="accent-teal-600"
        />
        {hindiLabels ? "कस्टम फ़ोन" : "Custom phone"}
      </label>

      {config.useCustom ? (
        <div className="grid gap-2 sm:grid-cols-3">
          <input
            className="input"
            placeholder="Brand"
            value={config.customPhone?.brand ?? ""}
            onChange={(e) =>
              setConfig({
                customPhone: {
                  brand: e.target.value,
                  model: config.customPhone?.model ?? "",
                  mrp: config.customPhone?.mrp ?? 0,
                },
              })
            }
          />
          <input
            className="input"
            placeholder="Model"
            value={config.customPhone?.model ?? ""}
            onChange={(e) =>
              setConfig({
                customPhone: {
                  brand: config.customPhone?.brand ?? "",
                  model: e.target.value,
                  mrp: config.customPhone?.mrp ?? 0,
                },
              })
            }
          />
          <input
            className="input"
            type="number"
            placeholder="MRP ₹"
            value={config.customPhone?.mrp || ""}
            onChange={(e) =>
              setConfig({
                customPhone: {
                  brand: config.customPhone?.brand ?? "",
                  model: config.customPhone?.model ?? "",
                  mrp: Number(e.target.value) || 0,
                },
              })
            }
          />
        </div>
      ) : (
        <div className="max-h-64 space-y-2 overflow-y-auto pr-1">
          {filtered.length === 0 && (
            <p className="text-sm text-gray-500">No phones found.</p>
          )}
          {filtered.map((phone) => (
            <button
              key={phone.id}
              type="button"
              onClick={() => setConfig({ phoneId: phone.id, useCustom: false })}
              className={`phone-item ${config.phoneId === phone.id ? "phone-item-active" : ""}`}
            >
              <div className="text-left">
                <p className="font-medium">
                  {phone.brand} {phone.model}
                </p>
                <p className="text-xs text-gray-500">{phone.variant}</p>
              </div>
              <span className="text-sm font-semibold text-indigo-700 dark:text-teal-300">
                {formatINR(phone.mrp)}
              </span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
