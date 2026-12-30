# RetireSmart — 401(k) Retirement Calculator

A free, educational 401(k) calculator and guide library built with
Next.js 16, React 19, and Tailwind CSS v4. All calculations run in the
visitor's browser; no financial data is sent to a server.

## What it does

- Projects a 401(k) balance to retirement with employer match, salary
  growth, inflation adjustment, and a 4%-rule monthly income estimate.
- Applies the **2026 IRS limits** every projection year: $24,500
  elective deferral under 50, $32,500 from age 50, $35,750 at ages
  60–63, $72,000 annual additions, and the $360,000 compensation cap
  for employer match. When a limit caps an entered contribution, the
  UI says so.
- Compares **Roth vs Traditional** after tax, using an adjustable
  retirement tax rate for Traditional withdrawals.
- Publishes four plain-English guides (employer match, Roth vs
  Traditional, the 4% rule, vesting schedules) under `/blog`.

The projection engine is a pure, unit-tested module:
[`src/lib/calculator.ts`](src/lib/calculator.ts). Assumptions (2026
limits held constant, year-end contributions, fixed monthly dollar
contribution) are disclosed in the UI next to the results.

This is an educational tool, not financial advice.

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000
npm test        # engine unit tests (node:test)
npm run lint
npm run build
```

## Environment variables

Set these before deploying (see `src/lib/site.ts`):

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Real production domain, e.g. `https://www.yourdomain.com`. Used for canonical URLs, Open Graph, schema, sitemap, and robots. Falls back to `http://localhost:3000` until set. |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Inbox for the contact form (opens the visitor's email app via `mailto:`). Until set, the form honestly tells visitors email contact isn't configured yet. |

## IndexNow (Bing/Copilot freshness)

Key file: `public/b28ccd1f83d886f653b45129d17e377c.txt` (served at
`https://401k-retirement-savings-calculator.vercel.app/b28ccd1f83d886f653b45129d17e377c.txt`).
After publishing new/changed pages, ping IndexNow (owner/publish step —
do not ping before the key file is live):

- Single URL (GET):
  `https://api.indexnow.org/indexnow?url=https://401k-retirement-savings-calculator.vercel.app/PAGE&key=b28ccd1f83d886f653b45129d17e377c`
- Multiple URLs (POST JSON to `https://api.indexnow.org/indexnow`):
  `{"host":"401k-retirement-savings-calculator.vercel.app","key":"b28ccd1f83d886f653b45129d17e377c","keyLocation":"https://401k-retirement-savings-calculator.vercel.app/b28ccd1f83d886f653b45129d17e377c.txt","urlList":["https://401k-retirement-savings-calculator.vercel.app/","https://401k-retirement-savings-calculator.vercel.app/calculator"]}`

Google, ChatGPT, and Perplexity do not participate in IndexNow; this is
the Bing/Copilot freshness path only.
