import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { WithdrawalCalculator } from "@/components/calculator/WithdrawalCalculator";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "401(k) Withdrawal Calculator — Tax, 10% Penalty & Net Payout",
  description:
    "See what you actually keep from a 401(k) withdrawal: federal income tax, the 10% early-withdrawal penalty and its exceptions, 20% mandatory withholding vs. tax owed, and a 401(k) loan comparison.",
  path: "/401k-withdrawal-calculator",
});

const faqs = [
  {
    q: "How much tax will I pay if I withdraw $10,000 from my 401(k)?",
    a: "At a 22% federal rate with no penalty exception, withdrawing $10,000 before age 59½ costs $3,200 in federal tax — $2,200 of income tax plus the $1,000 (10%) early-withdrawal penalty — so you keep $6,800 before any state tax. The plan must withhold 20% ($2,000) at payout, so you receive $8,000 and owe about $1,200 more when you file. In the 12% bracket the same withdrawal costs $2,200 total ($1,200 tax + $1,000 penalty) and you keep $7,800. Enter your own amount and rate in the calculator above for your exact figures.",
  },
  {
    q: "What is the penalty for withdrawing from a 401(k) early?",
    a: "The federal early-withdrawal penalty is a 10% additional tax on the taxable amount you take out before age 59½, charged on top of regular income tax, according to IRS Topic No. 558. On a $20,000 withdrawal that is a $2,000 penalty before income tax is even counted. It is reported on Form 5329 and Schedule 2 of Form 1040, and exceptions — age 59½, the Rule of 55, disability, SEPP payments and a few capped ones — can remove some or all of it.",
  },
  {
    q: "How can I avoid the 10% early withdrawal penalty?",
    a: "You avoid the 10% penalty if an IRS exception covers your distribution: reaching age 59½, leaving your job in or after the year you turn 55 (Rule of 55), total and permanent disability, or a series of substantially equal periodic payments (SEPP/72(t)) each exempt the full amount, while an emergency personal expense distribution exempts up to $1,000 and a qualified birth or adoption distribution up to $5,000, with the 10% applying above those caps. No exception removes the regular income tax. Rolling the money directly to an IRA or another plan also avoids both tax and penalty, because a rollover is not a taxable distribution.",
  },
  {
    q: "Why is 20% withheld from my 401(k) withdrawal?",
    a: "Federal law requires 20% withholding when an eligible rollover distribution from a 401(k) is paid to you instead of rolled over directly, and you cannot waive it or choose a lower rate — only a higher one. Withholding is a prepayment, not your final tax: if your income tax plus any 10% penalty comes to less than 20% of the withdrawal, the difference is refunded when you file; if it comes to more, you owe the rest. A direct trustee-to-trustee rollover avoids the withholding entirely, which is why cashing out a check made payable to you is the expensive route.",
  },
  {
    q: "Is a hardship withdrawal penalty-free?",
    a: "No — a hardship withdrawal is not an exception to the 10% early-withdrawal penalty, so if you are under 59½ the 10% additional tax still applies on top of income tax, per IRS Topic No. 558. Hardship rules only decide whether your plan may let you take money out while still employed; they do not change the tax treatment. Hardship distributions are also not eligible rollover distributions, so the mandatory 20% withholding does not apply — a default 10% withholding usually applies instead unless you elect otherwise.",
  },
  {
    q: "What is the Rule of 55 for 401(k) withdrawals?",
    a: "The Rule of 55 lets you withdraw from your current employer's 401(k) penalty-free if you leave that job in or after the calendar year you turn 55 — income tax still applies, but the 10% penalty does not. It applies only to the plan of the employer you left: it does not apply to IRAs or to 401(k)s from earlier jobs, and rolling the money into an IRA before withdrawing gives the exception up. Qualified public safety employees in governmental plans can use it from age 50.",
  },
  {
    q: "Can I borrow from my 401(k) instead of withdrawing?",
    a: "Yes, if your plan offers loans: the IRS maximum is the lesser of $50,000 or the greater of $10,000 or 50% of your vested balance, generally repaid within 5 years, and a repaid loan has no income tax and no 10% penalty. On an $80,000 vested balance the maximum loan is $40,000; on a $120,000 balance it is capped at $50,000. Your plan may set a lower limit, is not required to offer the $10,000 floor, and the interest you pay goes back into your own account. Use the loan comparison in the calculator above to see the payment and estimated lost growth.",
  },
  {
    q: "What happens to a 401(k) loan if I leave my job?",
    a: "Leaving your job can make the outstanding loan balance due much sooner than the original 5-year term, and any amount not repaid or rolled over is treated as a taxable distribution — with the 10% early-withdrawal penalty if you are under 59½ and no exception applies. You generally have until your tax return due date (including extensions) for the year of the offset to roll the offset amount into an IRA or another plan and avoid the tax, but that requires finding the cash from elsewhere. This job-change risk is the main reason a 401(k) loan is usually a last resort.",
  },
];

const quickAnswers = [
  ["Early-withdrawal penalty", "10% additional tax on the taxable amount taken before 59½, unless an exception applies (IRS Topic No. 558)"],
  ["Mandatory withholding", "20% federal withholding on an eligible rollover distribution paid to you — it cannot be waived or reduced"],
  ["$20,000 cash-out at 22%, under 59½", "$4,400 income tax + $2,000 penalty = $6,400 owed; you keep $13,600 (before state tax)"],
  ["Cash received at payout", "$16,000 after the $4,000 withheld — then about $2,400 more is due when you file"],
  ["Maximum 401(k) loan", "Lesser of $50,000 or the greater of $10,000 or 50% of your vested balance, repaid within 5 years"],
];

const exceptions = [
  ["Age 59½ or older", "Whole amount", "The standard penalty-free age for 401(k) withdrawals. Income tax still applies."],
  ["Rule of 55", "Whole amount", "You left the job in or after the year you turned 55. Only that employer's plan — not IRAs or old plans. Age 50 for qualified public safety employees."],
  ["Total and permanent disability", "Whole amount", "You are unable to engage in substantial gainful activity due to a condition expected to last indefinitely or result in death."],
  ["SEPP / 72(t) payments", "Whole amount", "Substantially equal periodic payments over your life expectancy. Changing the series early (before 5 years or 59½, whichever is later) triggers the penalty retroactively."],
  ["Emergency personal expense", "Up to $1,000", "One distribution per year for unforeseeable or immediate financial needs, capped at the lesser of $1,000 or your vested balance above $1,000. The 10% applies above $1,000. May be repaid within 3 years."],
  ["Qualified birth or adoption", "Up to $5,000", "Within one year of a birth or finalized adoption, per child. The 10% applies above $5,000. May be repaid to an eligible plan."],
];

export default function WithdrawalCalculatorPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* ── Schema Markup ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "RetireSmart 401(k) Withdrawal Calculator",
            operatingSystem: "All",
            applicationCategory: "FinanceApplication",
            description:
              "Free 401(k) withdrawal calculator: federal income tax, 10% early-withdrawal penalty with exceptions, 20% mandatory withholding vs. tax owed, net payout, and a 401(k) loan comparison.",
            url: absoluteUrl("/401k-withdrawal-calculator"),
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
                name: "401(k) Withdrawal Calculator",
                item: absoluteUrl("/401k-withdrawal-calculator"),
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

      <section className="pt-24 pb-20 relative overflow-hidden" aria-labelledby="withdrawal-heading">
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
            <span className="text-accent">401(k) Withdrawal Calculator</span>
          </nav>

          <div className="mb-12 max-w-3xl">
            <h1
              id="withdrawal-heading"
              className="text-4xl sm:text-5xl font-black text-primary leading-[1.1] tracking-tight mb-5"
            >
              401(k) Withdrawal Calculator:{" "}
              <span className="text-accent">Tax, Penalty &amp; What You Keep</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
              Cashing out $20,000 from a Traditional 401(k) before age 59½ at a 22% federal
              rate costs $6,400 in federal tax — $4,400 of income tax plus the $2,000 (10%)
              early-withdrawal penalty — so you keep $13,600 before any state tax, according
              to the IRS rules in Topic No. 558. The plan must withhold 20% ($4,000) at payout,
              so you receive $16,000 now and owe about $2,400 more when you file. This free
              RetireSmart calculator works out the tax, penalty, withholding and net payout for
              your amount, and compares borrowing from the plan instead — everything runs in
              your browser, and no data is sent anywhere.
            </p>
          </div>

          {/* ── Quick answers ── */}
          <div className="mb-12 max-w-3xl">
            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              Quick Answers: 401(k) Withdrawal Tax and Penalty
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
            <WithdrawalCalculator />
          </div>

          <div className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              How the Withdrawal Tax Is Calculated
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              Three separate charges can apply to a 401(k) cash-out, and they are often
              confused with each other. First,{" "}
              <strong className="text-primary">federal income tax</strong>: Traditional 401(k)
              money was never taxed going in, so the taxable amount you withdraw is added to
              your income for the year and taxed at your rates — a large withdrawal stacks on
              top of your salary and can push part of the money into a higher bracket, which is
              why this calculator asks for the rate that applies to this withdrawal rather
              than guessing your bracket. Second, the{" "}
              <strong className="text-primary">10% additional tax</strong> on early
              distributions (Internal Revenue Code §72(t)): if you are under 59½ and no
              exception covers you, it adds 10% of the taxable amount on top of the income
              tax. Third, <strong className="text-primary">withholding</strong>: an eligible
              rollover distribution paid to you must have 20% withheld for federal tax. That
              20% is only a prepayment — your actual bill is the income tax plus any penalty,
              and the difference is settled as an amount due or a refund on your return. State
              income tax, where it applies, comes on top of all of this and is not included
              here.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              <strong className="text-primary">Worked example.</strong> You withdraw $20,000 at
              age 45, your federal rate on the money is 22%, and no exception applies. Income
              tax is 22% × $20,000 = $4,400. The early-withdrawal penalty is 10% × $20,000 =
              $2,000. Total owed is $6,400 — 32% of the withdrawal — so you keep $13,600. The
              plan withholds 20% × $20,000 = $4,000 and sends you $16,000; because $4,000
              withheld is less than the $6,400 owed, about $2,400 more is due when you file.
              If instead you qualified for the Rule of 55, the penalty would be $0, the total
              owed $4,400, and the $4,000 withheld would leave only about $400 due.
            </p>

            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              Exceptions to the 10% Penalty
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              The exceptions below remove the 10% additional tax only — federal income tax
              still applies to the whole taxable amount. Two of them are capped: the penalty
              still applies to any amount above the cap, which is exactly how the calculator
              treats them. This is the short list the calculator models; the IRS list also
              covers death, qualified domestic relations orders, certain medical expenses,
              IRS levies, qualified reservist and disaster distributions, and domestic-abuse
              victim distributions, among others — see IRS Topic No. 558 for the full list
              before relying on an exception.
            </p>
          </div>

          <div className="max-w-3xl overflow-hidden rounded-xl border border-slate-200 bg-white shadow-soft">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="px-6 py-4 font-bold text-primary">Exception</th>
                    <th className="px-6 py-4 font-bold text-primary">Penalty-Free Amount</th>
                    <th className="px-6 py-4 font-bold text-primary">Key Conditions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {exceptions.map(([name, amount, conditions]) => (
                    <tr key={name} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4 text-primary font-bold align-top">{name}</td>
                      <td className="px-6 py-4 text-accent font-bold align-top whitespace-nowrap">{amount}</td>
                      <td className="px-6 py-4 text-muted-foreground font-medium">{conditions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              Withdrawing vs. Borrowing From Your 401(k)
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              A plan loan avoids both charges: borrow $20,000 from an $80,000 vested balance
              (the IRS maximum there is $40,000 — the lesser of $50,000 or the greater of
              $10,000 or 50% of the vested balance) at 9% over 5 years and you receive the
              full $20,000 with no tax and no penalty, repaid at about $415 a month, with
              about $4,910 of interest paid back into your own account. The costs are
              different rather than absent: the borrowed money is out of the market while the
              loan is outstanding (the calculator estimates the growth given up versus staying
              invested), repayments come from after-tax pay, and leaving your job can make the
              balance due quickly, turning an unpaid loan into the taxable, possibly
              penalized distribution you were trying to avoid. Toggle the loan comparison in
              the calculator above to run your own balance, amount, rate and term. And if the
              goal is simply to move the money — to an IRA or a new employer&apos;s plan — a
              direct rollover avoids tax, penalty and the 20% withholding altogether; our{" "}
              <Link href="/blog/vesting-schedules-explained" className="font-bold text-accent hover:underline">
                guide to vesting schedules
              </Link>{" "}
              covers how much of the balance is yours to move when you change jobs.
            </p>

            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              What This Calculator Assumes
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              The model assumes fully taxable Traditional 401(k) money paid to you, one flat
              federal rate that you enter, and no state tax, after-tax basis, or Roth money
              (qualified Roth withdrawals are tax-free, and non-qualified ones follow different
              ordering rules). The 10% additional tax is charged on the amount above any
              exempt portion. Loan figures assume your plan offers loans at the IRS maximum,
              level monthly payments over at most 5 years (a longer term is allowed for a
              principal-residence loan), and no reduction of the $50,000 cap for recent loan
              balances. Lost growth compares the borrowed amount left invested at your assumed
              return with your repayments reinvested at the same return as they arrive — an
              illustration, not a prediction. To see the other side of the ledger — what
              leaving the money invested could build — use the{" "}
              <Link href="/calculator" className="font-bold text-accent hover:underline">
                401(k) calculator with employer match
              </Link>
              , and if you are at the age where withdrawals become mandatory, the{" "}
              <Link href="/rmd-calculator" className="font-bold text-accent hover:underline">
                RMD calculator
              </Link>{" "}
              works out the minimum you must take each year.
            </p>
          </div>

          {/* ── FAQ ── */}
          <section id="faq" className="mt-12 max-w-3xl" aria-labelledby="withdrawal-faq-heading">
            <h2 id="withdrawal-faq-heading" className="text-2xl font-black text-primary mb-2 tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-muted-foreground mb-10 max-w-xl">
              The questions people ask most about 401(k) withdrawal tax, the 10% penalty,
              withholding and plan loans.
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
                  href="https://www.irs.gov/taxtopics/tc558"
                  className="font-bold text-accent hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Topic No. 558, Additional tax on early distributions from retirement plans
                  other than IRAs
                </a>{" "}
                — the 10% additional tax and its exceptions.
              </li>
              <li>
                IRS,{" "}
                <a
                  href="https://www.irs.gov/pub/irs-drop/n-24-55.pdf"
                  className="font-bold text-accent hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Notice 2024-55
                </a>{" "}
                — guidance on the emergency personal expense and domestic abuse exceptions
                added by SECURE 2.0.
              </li>
              <li>
                IRS,{" "}
                <a
                  href="https://www.irs.gov/retirement-plans/retirement-plans-faqs-regarding-loans"
                  className="font-bold text-accent hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Retirement plans FAQs regarding loans
                </a>{" "}
                — the maximum loan (lesser of $50,000 or the greater of $10,000 or 50% of the
                vested balance) and the 5-year repayment rule.
              </li>
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              Last updated December 30, 2026. This page is an educational estimate, not tax
              advice. More from RetireSmart: the{" "}
              <Link href="/" className="font-bold text-accent hover:underline">
                401(k) calculator
              </Link>
              , the{" "}
              <Link href="/rmd-calculator" className="font-bold text-accent hover:underline">
                RMD calculator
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
