# Relio — Market Basket Intelligence

**Relio** is an interactive **Market Basket Analysis & NLP Intelligence** dashboard built with **Next.js 15** and **React 19**. It analyzes natural-language shopping transactions, extracts catalog product entities, classifies shopper intent, explores Apriori-style association rules, and simulates real-time cross-sell recommendations in a multi-currency retail storefront UI.

---

## Architecture Overview

- **Frontend:** Next.js 15 (App Router), React 19, Lucide Icons (`lucide-react`), and custom CSS design tokens in [`app/globals.css`](app/globals.css).
- **Backend / ML Logic:** Currently runs **100% client-side** with no separate backend server or API routes (`app/api/` is not present). All NLP tokenization/intent classification, 3,000 generated association rules, product catalog lookup (647 items across 22 categories), multi-currency conversion, cart simulation, and session state (`localStorage`) execute in the browser and are ready to be wired to an external Python/FastAPI or Node.js ML service.

---

## Key Features

- **Overview Dashboard:** KPI metric cards, top product association rules table, latest NLP classification summary, interactive basket analyzer, and instant recommendations.
- **Interactive NLP Basket Playground (`Basket Analysis`):** Step-by-step visual pipeline showing Transaction Input → Extracted Product Entities → Intent Classification + Confidence Breakdown Modal → Matched Association Rules & Related Products.
- **Shopper Intent & Product Insights (`Insights`):** Intent distribution breakdown across analyzed transaction segments and trending co-purchased items.
- **Association Rule Mining Explorer (`Associations`):** Filter 3,000 generated association rules by minimum support, minimum confidence, and product search, with pagination (50 rules/page) and a modal to add custom rules.
- **Cart Builder & Full Catalog (`Recommendations`):** Browse and filter 647 retail/quick-commerce products across 22 categories, load preset baskets, manage a live cart drawer, sync cart items back into the NLP analyzer, and simulate checkout with projected cross-sell lift.
- **Store & Multi-Currency Settings (`Settings`):** Switch between 7 currencies (`USD`, `EUR`, `GBP`, `JPY`, `INR`, `CAD`, `AUD`), regional store branches, NLP precision modes, and rule thresholds (persisted in `localStorage`).
- **Authentication UI (`/login`):** Sign-in / sign-up and simulated Google SSO flow backed by `localStorage` (`relio_user_session`).

---

## Tech Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js `15.5.2` (App Router) |
| UI Library | React `19.1.1` & `react-dom` `19.1.1` |
| Icons | `lucide-react` `^0.468.0` |
| Styling | Vanilla CSS (`app/globals.css`) + Google Fonts (`Inter`, `Lora`) |

---

## Project Structure

```text
Relio/
├── app/
│   ├── globals.css        # Theme variables, dashboard layout, cards, tables & responsive styles
│   ├── layout.js          # Root HTML layout, metadata, and Inter/Lora font loading
│   ├── page.js            # Main dashboard, NLP engine, 647-item catalog, 3,000 rules & cart drawer
│   └── login/
│       └── page.js        # Login / Sign-up view with localStorage session handling
├── next.config.mjs        # Next.js configuration
├── package.json           # Project scripts and dependencies
└── README.md
```

---

## Getting Started

### Prerequisites

- Node.js 18.18+ (or Node.js 20+)
- npm

### Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```
