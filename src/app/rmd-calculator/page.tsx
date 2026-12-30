import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { RmdCalculator } from "@/components/calculator/RmdCalculator";
import { UNIFORM_LIFETIME_TABLE } from "@/lib/rmd";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "RMD Calculator — Required Minimum Distribution & IRS Table",
  description:
    "Calculate your required minimum distribution from a 401(k) or IRA: prior December 31 balance divided by the IRS Uniform Lifetime Table period. Start ages 73 and 75, full table, deadlines and the 25% missed-RMD penalty.",
  path: "/rmd-calculator",
});

const faqs = [
  {
    q: "At what age do I have to take RMDs from my 401(k)?",
    a: "You must start required minimum distributions at age 73 if you were born from 1951 to 1959, or at age 75 if you were born in 1960 or later, under the SECURE 2.0 Act. Your first RMD is for the year you reach that age, though it may be delayed until April 1 of the following year; every RMD after the first is due by December 31. If you are still working, your current employer's plan may let you delay RMDs from that plan until you retire, unless you own more than 5% of the business. Roth 401(k) money has no lifetime RMDs.",
  },
  {
    q: "How is an RMD calculated?",
    a: "An RMD is calculated by dividing your account balance on December 31 of the prior year by the distribution period from the IRS Uniform Lifetime Table for the age you reach on your birthday this year. For example, at age 75 the distribution period is 24.6, so a $500,000 balance on the prior December 31 means an RMD of $500,000 ÷ 24.6 = $20,325, about 4.07% of the balance. The table is Table III of IRS Publication 590-B, in force since 2022, and the full table is reproduced below.",
  },
  {
    q: "What is the RMD distribution period at age 73, 75 and 80?",
    a: "The IRS Uniform Lifetime Table distribution period is 26.5 at age 73, 24.6 at age 75 and 20.2 at age 80, so the required withdrawal is about 3.77% of the prior December 31 balance at 73, 4.07% at 75 and 4.95% at 80. The period shrinks every year — 16.0 at 85, 12.2 at 90, 6.4 at 100 and 2.0 at 120 and over — so the required share of the balance rises with age whether the account grows or not.",
  },
  {
    q: "What happens if I miss an RMD?",
    a: "Missing an RMD triggers a 25% excise tax on the amount you should have withdrawn but did not, reduced to 10% if you correct the shortfall promptly, generally within two years, according to the IRS. On a missed $20,325 RMD that is a $5,081 penalty at 25%, or $2,033 at the reduced 10% rate — on top of the income tax still due when you take the money out. You report it on Form 5329, and the IRS may waive the penalty for a reasonable error if you take corrective steps.",
  },
  {
    q: "Do Roth 401(k)s have required minimum distributions?",
    a: "No — Roth 401(k) balances have no lifetime RMDs, a change made by SECURE 2.0 for distribution years from 2024, matching the long-standing rule for Roth IRAs. Traditional (pre-tax) 401(k) money is still subject to RMDs from age 73 or 75 depending on your birth year, so if your account holds both, the RMD is figured on the pre-tax portion. Beneficiaries who inherit a Roth 401(k) are subject to RMD rules after your death.",
  },
  {
    q: "Can I delay my first RMD until April 1?",
    a: "Yes, your first RMD — and only the first — may be delayed until April 1 of the year after the year you reach your start age of 73 or 75, but your second RMD is still due by December 31 of that same year, so delaying means two taxable distributions in one year. That bunching can push you into a higher tax bracket and raise income-based Medicare premiums, which is why many people take the first RMD in the year it is for. Withdrawals taken before your first RMD year never count toward a later RMD.",
  },
  {
    q: "I'm still working at 73 — can I delay my 401(k) RMD?",
    a: "Often yes: if you are still employed by the company that sponsors the 401(k) and you do not own more than 5% of the business, the plan may allow you to delay RMDs from that plan until April 1 after the year you retire, per the IRS RMD rules. The delay applies only to your current employer's plan — RMDs from IRAs and from former employers' 401(k)s must still begin at 73 or 75 — and the plan document can require distributions anyway, so check with your plan administrator.",
  },
  {
    q: "I have two 401(k)s — can I take both RMDs from one account?",
    a: "No — each 401(k) plan's RMD must be calculated separately and taken from that plan; 401(k) RMDs cannot be aggregated. IRAs are the opposite: you calculate the RMD for each IRA but may take the total from any one or combination of your own IRAs. A 401(k) withdrawal also cannot satisfy an IRA RMD, or the other way around. Rolling old 401(k)s into one account before RMDs begin is the usual way to simplify this.",
  },
  {
    q: "My spouse is more than 10 years younger — which RMD table do I use?",
    a: "If your sole beneficiary for the entire year is a spouse more than 10 years younger than you, you use the IRS Joint and Last Survivor Table (Table II of Publication 590-B) instead of the Uniform Lifetime Table, which gives a larger distribution period and therefore a smaller RMD. Everyone else — single or married — uses the Uniform Lifetime Table reproduced on this page, which already assumes a beneficiary exactly 10 years younger. This calculator uses the Uniform Lifetime Table; if the younger-spouse exception applies to you, your actual RMD will be lower than the figure shown.",
  },
];

const quickAnswers = [
  ["RMD start age", "73 if born 1951–1959; 75 if born in 1960 or later (SECURE 2.0)"],
  ["RMD formula", "Prior December 31 balance ÷ Uniform Lifetime Table distribution period for the age you reach this year"],
  ["Distribution periods", "26.5 at age 73 · 24.6 at age 75 · 20.2 at age 80 · 16.0 at age 85 (IRS Publication 590-B, Table III)"],
  ["Example", "Age 75 with $500,000 on December 31: $500,000 ÷ 24.6 = $20,325 RMD (4.07% of the balance)"],
  ["Deadlines & penalty", "First RMD by April 1 after your start-age year, then every December 31; a missed RMD costs a 25% excise tax, 10% if corrected promptly"],
];

export default function RmdCalculatorPage() {
  // Full Uniform Lifetime Table in three side-by-side age bands (72–88,
  // 89–105, 106–120), rendered from the same data the calculator uses.
  const bands = [
    UNIFORM_LIFETIME_TABLE.slice(0, 17),
    UNIFORM_LIFETIME_TABLE.slice(17, 34),
    UNIFORM_LIFETIME_TABLE.slice(34),
  ];
  const rowCount = Math.max(...bands.map((band) => band.length));

  return (
    <div className="min-h-screen bg-background">
      {/* ── Schema Markup ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "RetireSmart RMD Calculator",
            operatingSystem: "All",
            applicationCategory: "FinanceApplication",
            description:
              "Free required minimum distribution calculator using the IRS Uniform Lifetime Table: start ages 73 and 75 by birth year, prior December 31 balance, full distribution-period table, deadlines and missed-RMD penalty.",
            url: absoluteUrl("/rmd-calculator"),
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@id": absoluteUrl("/#organization") },
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
              {
                "@type": "ListItem",
                position: 2,
                name: "RMD Calculator",
                item: absoluteUrl("/rmd-calculator"),
              },
            ],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: { "@type": "Answer", text: faq.a },
            })),
          }),
        }}
      />

      <section className="pt-24 pb-20 relative overflow-hidden" aria-labelledby="rmd-heading">
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-accent/5 blur-[140px] -z-10 pointer-events-none"
        />
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex items-center gap-2 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="text-accent">RMD Calculator</span>
          </nav>

          <div className="mb-12 max-w-3xl">
            <h1
              id="rmd-heading"
              className="text-4xl sm:text-5xl font-black text-primary leading-[1.1] tracking-tight mb-5"
            >
              RMD Calculator:{" "}
              <span className="text-accent">Required Minimum Distribution</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
              Your required minimum distribution is your account balance on December 31 of last
              year divided by an IRS life-expectancy factor: at age 75 the factor is 24.6, so a
              $500,000 balance means a $20,325 RMD — about 4.07% of the balance. RMDs begin at
              age 73 if you were born from 1951 to 1959, or age 75 if you were born in 1960 or
              later, and missing one costs a 25% excise tax on the shortfall (10% if corrected
              promptly), according to the IRS. This free RetireSmart calculator applies the IRS
              Uniform Lifetime Table to your birth year and balance, and reproduces the full
              table below — everything runs in your browser, and no data is sent anywhere.
            </p>
          </div>

          {/* ── Quick answers ── */}
          <div className="mb-12 max-w-3xl">
            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              Quick Answers: RMD Ages, Formula and Penalty
            </h2>
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <tbody className="divide-y divide-slate-100">
                    {quickAnswers.map(([label, value]) => (
                      <tr key={label} className="hover:bg-slate-50/50 transition-colors">
                        <th scope="row" className="px-6 py-4 font-bold text-primary align-top w-1/3">
                          {label}
                        </th>
                        <td className="px-6 py-4 text-muted-foreground font-medium">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          <div id="calculator">
            <RmdCalculator />
          </div>

          <div className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              How an RMD Is Calculated
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              The IRS formula has exactly two ingredients. The first is your{" "}
              <strong className="text-primary">account balance on December 31 of the prior
              year</strong> — not today&apos;s balance, and not an average — adjusted for any
              outstanding rollovers or transfers. The second is the{" "}
              <strong className="text-primary">distribution period</strong> from the Uniform
              Lifetime Table for the age you reach on your birthday in the distribution year,
              even if that birthday falls in December. Divide the first by the second and you
              have the minimum you must withdraw that year; you may always take more. The
              distribution period is a joint life expectancy — yours and a hypothetical
              beneficiary exactly 10 years younger — which is why one table serves almost
              everyone, married or single. Because the period shrinks every year (26.5 at 73,
              24.6 at 75, 20.2 at 80, 16.0 at 85), the required share of the balance climbs
              from about 3.77% at 73 to 6.25% at 85 whether the account grows or not.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              <strong className="text-primary">Worked example.</strong> Born in 1951, you reach
              age 75 in 2026, and your Traditional 401(k) held $500,000 on December 31, 2025.
              The Uniform Lifetime Table period at 75 is 24.6, so your 2026 RMD is $500,000 ÷
              24.6 = $20,325.20 — about $20,325, or 4.07% of the balance, taxed as ordinary
              income when withdrawn. Spread evenly that is roughly $1,694 a month, though the
              IRS only checks that the full amount has left the account by December 31, 2026.
              At 73 the same $500,000 balance would have required $500,000 ÷ 26.5 = $18,868;
              at 80, $500,000 ÷ 20.2 = $24,752.
            </p>

            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              When RMDs Start, and the Deadlines That Matter
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              Under SECURE 2.0, RMDs begin at{" "}
              <strong className="text-primary">age 73 if you were born from 1951 to 1959</strong>,
              and at <strong className="text-primary">age 75 if you were born in 1960 or
              later</strong> — the first age-75 cohort reaches it in 2035. People born in 1950
              or earlier already started under the earlier ages (72, or 70½ if born before July
              1, 1949), which is why the table below still begins at 72. Your first RMD is for
              the year you reach your start age but may be taken as late as April 1 of the
              following year; every later RMD is due by December 31, so using the April 1 delay
              puts two taxable RMDs into one year. If you are still working for the employer
              that sponsors the plan and own no more than 5% of the business, that plan may let
              you delay its RMDs until you retire — but IRA RMDs and old employers&apos; plan
              RMDs cannot be delayed that way. Roth 401(k) money has no lifetime RMDs at all.
              And each 401(k) plan&apos;s RMD must come out of that plan: unlike IRAs, whose
              RMDs can be totalled and taken from any one IRA, 401(k) RMDs cannot be
              aggregated. Because an RMD is ordinary income, it can also increase how much of
              your Social Security benefit is taxable and push income-based Medicare premiums
              (IRMAA) higher — another reason the April 1 delay, which bunches two RMDs into
              one tax year, deserves care.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              One exception changes the table itself: if your sole beneficiary for the entire
              year is a spouse more than 10 years younger than you, the IRS Joint and Last
              Survivor Table applies instead, with a larger distribution period and a smaller
              RMD. Inherited accounts use yet another table (Single Life) and their own rules.
              This calculator uses the Uniform Lifetime Table and does not model the
              younger-spouse, still-working, or inherited-account cases — it says so in the
              results so the figure is never mistaken for the official one your plan
              administrator calculates.
            </p>

            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              IRS Uniform Lifetime Table (Ages 72–120)
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              The full Uniform Lifetime Table — Table III of IRS Publication 590-B, in force
              for distribution years beginning on or after January 1, 2022. Find the age you
              reach this year, then divide your prior December 31 balance by the distribution
              period. Tables printed before 2022 show smaller periods and larger RMDs; they no
              longer apply.
            </p>
          </div>

          <div className="max-w-3xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-6 py-4 font-bold text-primary">Age</th>
                    <th className="px-6 py-4 font-bold text-primary text-right">Distribution Period</th>
                    <th className="px-6 py-4 font-bold text-primary">Age</th>
                    <th className="px-6 py-4 font-bold text-primary text-right">Distribution Period</th>
                    <th className="px-6 py-4 font-bold text-primary">Age</th>
                    <th className="px-6 py-4 font-bold text-primary text-right">Distribution Period</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {Array.from({ length: rowCount }, (_, i) => (
                    <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                      {bands.map((band, bandIndex) => {
                        const row = band[i];
                        return (
                          <React.Fragment key={bandIndex}>
                            <td className="px-6 py-3 text-primary font-bold tabular-nums">
                              {row ? (row.age === 120 ? "120+" : row.age) : ""}
                            </td>
                            <td className="px-6 py-3 text-right text-muted-foreground font-medium tabular-nums">
                              {row ? row.distributionPeriod.toFixed(1) : ""}
                            </td>
                          </React.Fragment>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              What This Calculator Assumes
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              Traditional pre-tax money, the Uniform Lifetime Table, and the SECURE 2.0 start
              ages — no still-working delay, younger-spouse Joint Life table, inherited-account
              rules, after-tax basis, or outstanding-rollover adjustments. The result is the
              minimum for one account: run it separately for each 401(k) plan, since each
              plan&apos;s RMD must come from that plan. For the tax cost of taking more than
              the minimum — or of cashing out early — see the{" "}
              <Link href="/401k-withdrawal-calculator" className="font-bold text-accent hover:underline">
                401(k) withdrawal calculator
              </Link>
              ; for how the balance got here and what continued contributions could build, see
              the{" "}
              <Link href="/calculator" className="font-bold text-accent hover:underline">
                401(k) calculator with employer match
              </Link>{" "}
              and our guide to the{" "}
              <Link href="/blog/safe-withdrawal-4-percent-rule" className="font-bold text-accent hover:underline">
                4% withdrawal rule
              </Link>
              , which puts the RMD percentages above in spending context.
            </p>
          </div>

          {/* ── FAQ ── */}
          <section id="faq" className="mt-12 max-w-3xl" aria-labelledby="rmd-faq-heading">
            <h2 id="rmd-faq-heading" className="text-2xl font-black text-primary mb-2 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-muted-foreground mb-10 max-w-xl">
              The questions people ask most about RMD ages, the IRS table, deadlines and the
              missed-RMD penalty.
            </p>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details
                  key={faq.q}
                  className="group border border-slate-200 rounded-2xl bg-white overflow-hidden"
                >
                  <summary className="flex items-start justify-between gap-4 p-6 cursor-pointer font-bold text-primary list-none hover:bg-slate-50/50 transition-colors">
                    <span className="leading-snug">{faq.q}</span>
                    <span
                      className="flex-shrink-0 mt-0.5 text-muted-foreground group-open:text-accent transition-transform group-open:rotate-180"
                      aria-hidden="true"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="18"
                        height="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="m5 9 7 7 7-7" />
                      </svg>
                    </span>
                  </summary>
                  <div className="px-6 pb-6 text-sm text-muted-foreground leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </section>

          <div className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">Sources</h2>
            <ul className="space-y-2 text-base text-muted-foreground leading-relaxed list-disc pl-5">
              <li>
                IRS,{" "}
                <a
                  href="https://www.irs.gov/retirement-plans/plan-participant-employee/retirement-topics-required-minimum-distributions-rmds"
                  className="font-bold text-accent hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Retirement topics — Required minimum distributions (RMDs)
                </a>{" "}
                — start ages, the December 31 balance formula, deadlines and the 25%/10% excise
                tax.
              </li>
              <li>
                IRS,{" "}
                <a
                  href="https://www.irs.gov/retirement-plans/retirement-plan-and-ira-required-minimum-distributions-faqs"
                  className="font-bold text-accent hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Retirement plan and IRA required minimum distributions FAQs
                </a>{" "}
                — still-working delay, Roth accounts, and the Publication 590-B tables.
              </li>
              <li>
                IRS,{" "}
                <a
                  href="https://www.irs.gov/retirement-plans/rmd-comparison-chart-iras-vs-defined-contribution-plans"
                  className="font-bold text-accent hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  RMD comparison chart (IRAs vs. defined contribution plans)
                </a>{" "}
                — per-plan 401(k) RMDs versus IRA aggregation.
              </li>
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              Last updated December 30, 2026. This page is an educational estimate, not tax
              advice. More from RetireSmart: the{" "}
              <Link href="/" className="font-bold text-accent hover:underline">
                401(k) calculator
              </Link>
              , the{" "}
              <Link href="/401k-withdrawal-calculator" className="font-bold text-accent hover:underline">
                401(k) withdrawal calculator
              </Link>
              , and our{" "}
              <Link href="/blog" className="font-bold text-accent hover:underline">
                401(k) guides
              </Link>
              , including{" "}
              <Link href="/blog/traditional-vs-roth-tax-bracket" className="font-bold text-accent hover:underline">
                Traditional vs. Roth 401(k) contributions
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
