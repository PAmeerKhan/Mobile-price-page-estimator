# PricePulse India

Mobile price page estimator for the Indian market. Estimate final smartphone prices in ₹ with discounts, UPI cashback, exchange, EMI, and more.

## Features

- 52+ popular Indian phones catalog
- Live MRP → final price breakdown
- Platform, bank, coupon, UPI & exchange stacking
- Festival presets (Diwali, Republic Day, Prime Day)
- No-cost & credit EMI calculator
- Compare up to 3 phones
- Depreciation / resale chart
- WhatsApp share, print/PDF, save estimates
- Dark mode & Hindi labels
- Shareable deep links

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Add new phones

Edit `src/data/phones.ts`:

```ts
{
  id: "p53",
  brand: "Brand",
  model: "Model",
  variant: "8/256GB",
  mrp: 29999,
  launchYear: 2025,
  category: "mid",
  specsScore: 75,
}
```

## Project structure

```
src/
  data/phones.ts      # Phone catalog
  data/exchange.ts    # Exchange values
  lib/calculator.ts   # Price logic
  store/              # Zustand state
  components/         # UI
```

## Disclaimer

Estimates only. Actual prices vary by seller, stock, and offers.
