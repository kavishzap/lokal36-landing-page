# Lokal360 landing page

Sales page for Lokal360, in English and French. React, TypeScript, Vite and Motion.

```bash
npm install
npm run dev
```

| To change | File |
| --- | --- |
| WhatsApp number and email for demo requests | `src/contact.ts` |
| All text, English and French | `src/content.ts` |
| Dishes and prices on the sample till | `src/order.tsx` |
| Colours and layout | `src/styles.css` |

## Prices and plans

Prices, plan features and the text after the price (`PRICE_PERIOD`) are in `src/plans.ts`. Sample products for each type of business are in `src/order.tsx`.
The 3D counter is in `src/components/Counter3D.tsx`; it loads only near its section and falls back to a flat drawing without WebGL.
