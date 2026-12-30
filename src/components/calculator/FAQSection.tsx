import React from "react";

const faqs = [
  {
    q: "How much should I contribute to my 401(k)?",
    a: "Start by contributing at least enough to receive your full employer match — that is money you would otherwise leave behind. From there, Fidelity's guideline is to save 15% of your income including any employer match, so if your employer adds 3%, you would aim to contribute about 12% yourself. If that feels like too much right now, even starting at 3%–5% and increasing by 1% each year will make a meaningful difference over time.",
  },
  {
    q: "What is the 401(k) contribution limit for 2026 and 2027?",
    a: "For 2026, employees can contribute up to $24,500, plus an $8,000 catch-up at age 50 or older ($32,500 total), or an $11,250 catch-up at ages 60–63 ($35,750 total). For 2027, the IRS has announced a $25,500 limit, with an $8,500 catch-up at 50+ ($34,000 total) and an $11,750 catch-up at ages 60–63 ($37,250 total). This calculator applies the 2026 limits to every projected year.",
  },
  {
    q: "Does the employer match count toward the $24,500 limit?",
    a: "No. The $24,500 limit for 2026 applies only to your own elective deferrals. Employer matching contributions count toward the separate overall annual additions limit of $72,000 (or 100% of your compensation, if less), which covers your contributions plus your employer's, excluding catch-up contributions. For 2027 that overall limit rises to $75,000.",
  },
  {
    q: "Roth vs. Traditional 401(k): which is better?",
    a: "It mainly depends on your tax rate now versus in retirement. Traditional contributions lower your taxable income today and are taxed on withdrawal, which tends to suit people who expect a lower rate later. Roth contributions are made after tax today and qualified withdrawals — generally after the 5-year rule is met and you reach 59½ — are tax-free, which tends to suit people who expect a higher rate later, or who want tax-free income and no required minimum distributions in retirement. Many people split contributions between the two. This calculator lets you compare both using the retirement tax rate you enter.",
  },
  {
    q: "What is an employer match and why does it matter?",
    a: "An employer match is when your company contributes to your 401(k) based on what you put in. For example, if your employer offers a 50% match on up to 6% of your salary and you earn $70,000, contributing $4,200 a year earns you an extra $2,100 in employer contributions. If that $2,100 were contributed every year for 30 years and earned 7% a year, it would grow to nearly $200,000 (about $198,000) — before any tax due on withdrawal, and assuming you stay long enough to be fully vested. Actual returns will vary.",
  },
  {
    q: "How accurate is this 401(k) calculator, and what does it assume?",
    a: "It is an illustration, not a prediction. It assumes the same investment return every year (a deterministic projection, not a Monte Carlo simulation), contributions made at year-end, a fixed dollar contribution that does not rise with your salary, the 2026 IRS limits held constant, a fully vested employer match, and one flat tax rate applied to a Traditional balance in retirement. In Roth mode the whole balance, including the match, is modeled as tax-free, although employer match money is usually pre-tax unless your plan allows Roth employer contributions. Fees are not modeled separately — lower your return input by your funds' fee percentage to allow for them — and Social Security and state tax are not included.",
  },
  {
    q: "What is a good rate of return for a 401(k)?",
    a: "There is no correct number, only an assumption to test. Many long-horizon illustrations for a stock-heavy portfolio use 5–8% a year before inflation, with lower figures for portfolios holding more bonds or for shorter horizons. Whatever you enter is an assumption, not a promise — real returns swing widely from year to year. A sensible approach is to run the calculator at a few returns, including a pessimistic one, and check whether your plan still works.",
  },
  {
    q: "What is the 4% rule in retirement planning?",
    a: "The 4% rule is a historical guideline, not a guarantee. It comes from William Bengen's 1994 research and the 1998 Trinity study, which found that withdrawing 4% of a balanced portfolio in the first year of retirement, then adjusting that dollar amount for inflation, would have lasted 30 years in most historical periods. For example, 4% of a $1,000,000 portfolio is $40,000 in year one. Forward-looking research can point lower — Morningstar's 2025 base case suggested a 3.9% starting rate — and your safe rate depends on your investments, retirement length, and flexibility to spend less after poor markets.",
  },
  {
    q: "At what age can I withdraw from my 401(k) without penalty?",
    a: "Generally from age 59½. Earlier withdrawals are typically subject to a 10% early-withdrawal penalty plus ordinary income tax on the taxable amount. Exceptions exist but are narrow: for example, separation from service in or after the year you turn 55 (the Rule of 55, which applies only to that employer's plan, not to IRAs or old plans), disability, or a series of substantially equal periodic payments. A hardship withdrawal is not an exception — it may let you take money out while still employed if your plan allows it, but the 10% penalty still applies if you are under 59½ and no other exception covers you.",
  },
  {
    q: "How much can I borrow from my 401(k)?",
    a: "Only if your plan allows loans. Plans that do generally cap a loan at the lesser of $50,000 or 50% of your vested balance, with repayment usually required within 5 years. While the loan is outstanding that money is not invested in the market, and if you leave your job the repayment window can shorten sharply; an unpaid balance can be treated as a taxable distribution, with a possible 10% penalty if you are under 59½. For most people it is a last resort rather than a first option.",
  },
  {
    q: "At what age do required minimum distributions (RMDs) start?",
    a: "For Traditional 401(k) money, RMDs generally begin at age 73 if you were born from 1951 to 1959, or age 75 if you were born in 1960 or later. Roth 401(k) balances have no lifetime RMDs. Missing an RMD carries a penalty of 25% of the amount that should have been withdrawn, reduced to 10% if you correct the mistake promptly. If you are still working, your current employer's plan may let you delay RMDs from that plan until you retire, depending on the plan and your ownership stake.",
  },
  {
    q: "What happens to my 401(k) if I change jobs?",
    a: "Your own contributions and their earnings are always yours; employer money is yours to the extent you are vested. When you leave a job, you can usually roll the vested balance into your new employer's 401(k) or an IRA, leave it in the old plan if the balance is large enough — plans can force out small balances, generally up to $5,000, or $7,000 if the plan has adopted the higher threshold — or cash it out, though cashing out triggers income tax and, if you are under 59½, usually a 10% penalty.",
  },
  {
    q: "What is the average 401(k) balance by age?",
    a: "There is no single official figure, and published numbers describe one recordkeeper's plans rather than every worker. Vanguard reported an average balance of $167,970 and a median of $44,115 across its administered plans at year-end 2025; the median is the better picture of a typical participant, because large balances pull the average up. Balances also rise with age and tenure, and an account at one provider may be only part of someone's total savings. As a savings benchmark instead, Fidelity suggests aiming for roughly 1× salary saved by 30, 3× by 40, 6× by 50, 8× by 60, and 10× by 67.",
  },
  {
    q: "Is my data sent anywhere when I use this calculator?",
    a: "No. The calculations run entirely in your browser on your own device. The numbers you enter are not sent to a server, stored in an account, or shared — there is no sign-up, and closing the page discards your inputs.",
  },
];

export function FAQSection() {
  return (
    <section
      id="faq"
      className="py-16 border-t border-slate-100 scroll-mt-24"
      aria-labelledby="faq-heading"
    >
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />

      <h2
        id="faq-heading"
        className="text-2xl font-black text-primary mb-2 tracking-tight"
      >
        Frequently Asked Questions
      </h2>
      <p className="text-base text-muted-foreground mb-10 max-w-xl">
        Straightforward answers to the most common 401(k) questions — limits,
        employer match, Roth vs. Traditional, and what this calculator assumes.
      </p>

      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <details
            key={i}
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
  );
}
