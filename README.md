# Lokal360 landing page

Sales page for Lokal360, in English and French. React, TypeScript and Vite. The page is one long shop counter seen from above: the visitor's order prints, then its three copies travel down the page as they scroll.

```bash
npm install
npm run dev
```

| To change | File |
| --- | --- |
| WhatsApp number and email for messages | `src/contact.ts` |
| All text of the main page, English and French | `src/content.ts` |
| Text of the About, Privacy and Terms pages | `src/pages/content.ts` |
| Company details for the legal pages. Empty ones show as yellow gaps | `src/company.ts` |
| Prices, users per plan, plan features, text after the price (`PRICE_PERIOD`) | `src/plans.ts` |
| Sample dishes, products and their prices | `src/counter/data.ts` |
| Drawings | `src/counter/art.ts` (food, products), `src/counter/objects.ts` (everything else) |
| Where things lie on the counter | `src/counter/markup.ts` |
| Movement and taps | `src/counter/engine.ts` |
| Colours and styles | `src/styles.css` |
