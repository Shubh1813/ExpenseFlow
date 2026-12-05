<div align="center">
  <img src="expenseflow-free-logo-reference.png" alt="ExpenseFlow logo" width="120" />
  <h1>ExpenseFlow</h1>
  <p><strong>Personal finance, built around student life.</strong></p>
  <p>A student-focused expense management web app, independently developed by a college student.</p>
  <p><img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" /> <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" /> <img alt="Supabase" src="https://img.shields.io/badge/Supabase-3FCF8E?logo=supabase&logoColor=white" /> <img alt="PWA" src="https://img.shields.io/badge/PWA-installable-7454C8" /></p>
</div>

## About

ExpenseFlow started as a personal expense tracker and grew into a web app designed around everyday student spending, shared expenses and metro commutes. It combines budgeting tools, visual spending insights and an installable mobile-friendly experience in one place.

## Features

| Feature | What it does |
| --- | --- |
| Expense tracking | Log income and expenses, view balances, and explore monthly spending by category. |
| PG Mode | Organise living expenses separately and schedule recurring rent entries. |
| Metro Corner | Plan metro journeys, track estimated card balances and open official operator resources for ticketing and recharges. |
| ExpenseSplit | Organise group expenses and settlements. |
| Event Collection | Track money collected for events and export collection reports. |
| Whimsy Mode | Personalise the experience with playful visuals and themes. |
| ExpenseFlow+ | Subscription interface for premium tools, integrated with Razorpay Checkout. |
| PWA | Installable experience with responsive layouts and service-worker app-shell caching. |

Metro card balances, journey times and fares are estimates where provided; the app does not directly process metro ticket purchases.

## Technology stack

- **Frontend:** HTML, CSS and vanilla JavaScript
- **Backend integration:** Supabase Auth, Postgres Data API and Edge Functions
- **Payments integration:** Razorpay Checkout and Subscriptions
- **Hosting:** Netlify (production deployment)
- **Web app:** Web App Manifest and Service Worker
- **Export:** html2canvas and jsPDF

## Repository scope

This repository is a public frontend source snapshot. Production configuration, private deployment and database setup files, and internal release documents are deliberately excluded. It contains no production database export. The complete backend schema and Edge Function implementations are not included, so this repository is not a turnkey self-hosted deployment.

## View locally

With Python installed, run the following in the repository folder:

```bash
python -m http.server 8000
```

Open `http://localhost:8000` in your browser. Internet access is required for the CDN dependencies. The frontend is configured with non-production placeholders, so sign-in, database operations and payments will not work as supplied.

For independent backend development, replace `SUPABASE_URL` and `SUPABASE_PUBLISHABLE_KEY` in `index.html` with your own development project values, implement the required backend schema, policies and server-side payment functions, and test using a separate test environment. Never put service-role credentials, payment secrets or other private keys in frontend code.

## Project structure

```text
ExpenseFlow/
├── index.html       # Application UI, styles and client-side logic
├── manifest.json    # Installable web app metadata
├── sw.js            # Service worker and app-shell caching
├── *.png / *.jpg    # Branding and interface assets
├── README.md
├── CHANGELOG.md
├── SECURITY.md
└── .gitignore
```

## Development

See [CHANGELOG.md](CHANGELOG.md) for the initial public source snapshot. For security concerns, see [SECURITY.md](SECURITY.md).

## Developer

Created and independently developed by **Shubh Srivastava**.

## License

No open-source license is granted by this repository. Third-party dependencies remain subject to their respective licenses.
