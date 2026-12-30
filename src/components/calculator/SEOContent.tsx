import React from "react";
import Link from "next/link";

export function SEOContent() {
  return (
    <article className="space-y-16 py-16">

      {/* ── What is a 401(k) ─────────────────────────────── */}
      <section id="what-is-401k" aria-labelledby="what-is-401k-heading">
        <h2
          id="what-is-401k-heading"
          className="text-2xl font-black text-primary mb-4 tracking-tight"
        >
          What Is a 401(k)?
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          A 401(k) is a workplace retirement savings account. With a{" "}
          <strong className="text-primary">Traditional 401(k)</strong>, contributions come out of
          your paycheck before income tax, your money grows tax-deferred, and you pay
          ordinary income tax when you withdraw in retirement. With a{" "}
          <strong className="text-primary">Roth 401(k)</strong>, the timing flips: you contribute
          after-tax money today, and qualified withdrawals in retirement — including
          the investment growth — come out tax-free. Either way, the account gives
          compound growth decades to work, and many employers add a matching
          contribution on top of yours.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          Named after Section 401(k) of the U.S. Internal Revenue Code, established
          in 1978, it remains one of the main retirement savings tools available to
          American workers. For 2026, the IRS allows employees to contribute up to{" "}
          <strong className="text-primary">$24,500</strong> per year, with an{" "}
          <strong className="text-primary">$8,000 catch-up contribution</strong> for those aged
          50 and older (and an $11,250 catch-up at ages 60–63). The limit rises to{" "}
          <strong className="text-primary">$25,500 for 2027</strong> — both years are covered
          in the contribution limits section below.
        </p>
      </section>

      {/* ── How a 401(k) Works ───────────────────────────── */}
      <section id="how-401k-works" aria-labelledby="how-401k-heading">
        <h2
          id="how-401k-heading"
          className="text-2xl font-black text-primary mb-4 tracking-tight"
        >
          How Does a 401(k) Work?
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed mb-6">
          When you enroll, you choose how much of each paycheck goes into the
          account automatically. Your employer may match a portion of your
          contribution. Your balance is invested in the funds your plan offers —
          typically stock funds, bond funds, and target-date funds — and its value
          rises and falls with those investments. There is no guaranteed return:
          the calculator above projects what happens <em>if</em> your investments
          earn the return you enter, every year, which real markets never do
          smoothly.
        </p>

        {/* Roth vs Traditional Comparison Table */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden my-8">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/60">
            <h3 className="font-black text-primary text-base">
              Roth vs. Traditional 401(k) — Side-by-Side Comparison
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="px-6 py-3 font-bold text-muted-foreground w-1/3">Feature</th>
                  <th className="px-6 py-3 font-bold text-primary w-1/3">Traditional 401(k)</th>
                  <th className="px-6 py-3 font-bold text-accent w-1/3">Roth 401(k)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ["Tax on Contributions", "Pre-tax (lower taxable income now)", "After-tax (you pay taxes today)"],
                  ["Tax on Withdrawals",   "Taxed as ordinary income",           "Tax-free if qualified: 5-year rule met and age 59½ (or another qualifying event)"],
                  ["Best For",             "Expect a lower tax rate in retirement than today",   "Expect a higher tax rate in retirement than today"],
                  ["Required Withdrawals", "RMDs begin at age 73 (75 if born in 1960 or later)", "No RMDs during the owner's lifetime"],
                  ["2026 Contribution Limit","$24,500 ($32,500 age 50+)",        "$24,500 ($32,500 age 50+)"],
                  ["2027 Contribution Limit","$25,500 ($34,000 age 50+)",        "$25,500 ($34,000 age 50+)"],
                ].map(([feature, traditional, roth]) => (
                  <tr key={feature} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-primary text-sm">{feature}</td>
                    <td className="px-6 py-4 text-muted-foreground text-sm">{traditional}</td>
                    <td className="px-6 py-4 text-muted-foreground text-sm">{roth}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          The choice mostly comes down to one comparison: your tax rate today
          versus your tax rate in retirement. The calculator models this by
          applying the retirement tax rate you enter to the whole Traditional
          balance, while the Roth balance is shown after tax. For a fuller
          walkthrough of the brackets, read our guide to{" "}
          <Link href="/blog/traditional-vs-roth-tax-bracket" className="font-bold text-accent hover:underline">
            Traditional vs. Roth 401(k) and your tax bracket
          </Link>
          .
        </p>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          <strong className="text-primary">Choosing your inputs.</strong> The employer match
          fields describe two different numbers that are easy to confuse. The{" "}
          <strong className="text-primary">match rate</strong> is how many cents your employer
          adds per dollar you contribute — 50% means 50 cents per dollar. The{" "}
          <strong className="text-primary">up-to percentage</strong> is the share of your pay
          that gets matched — &ldquo;50% match on up to 6% of pay&rdquo; means the match
          stops once your contributions pass 6% of salary. You can find your exact
          formula in your plan&apos;s summary plan description, your benefits
          enrollment materials, or by asking HR; it is also usually visible on
          your pay stub as the employer contribution.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          For the <strong className="text-primary">expected return</strong>, many long-horizon
          illustrations for a stock-heavy portfolio use something in the 5–8% per
          year range before inflation. Treat that as an assumption to test, not a
          promise: actual returns vary year to year, a portfolio with more bonds
          would normally be modeled lower, and fees come out of whatever return
          you enter (see the methodology notes below). Try a lower return as well
          and see how much the answer moves — that sensitivity is the honest part
          of any projection.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          The <strong className="text-primary">inflation</strong> input is used to express your
          estimated monthly retirement income in today&apos;s dollars, so you can
          compare it with what money buys now rather than with inflated future
          prices. Your projected balance itself is shown in future (nominal)
          dollars, which is why the monthly figure can look smaller than 4% of
          the headline balance might suggest.
        </p>
      </section>

      {/* ── Employer Match ───────────────────────────────── */}
      <section id="employer-match" aria-labelledby="match-heading">
        <h2
          id="match-heading"
          className="text-2xl font-black text-primary mb-4 tracking-tight"
        >
          Employer Match: The Most Powerful Retirement Benefit
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed mb-5">
          An employer match is when your company contributes money to your 401(k)
          based on how much you put in. A common structure is a{" "}
          <strong className="text-primary">50% match on up to 6% of your salary</strong> — meaning
          if you earn $80,000 and contribute $4,800/year (6%), your employer adds
          another $2,400. Contributing less than the up-to percentage leaves part
          of that match unclaimed.
        </p>
        <blockquote className="border-l-4 border-accent bg-emerald-50 px-6 py-5 rounded-r-xl">
          <p className="text-base font-semibold text-primary leading-relaxed italic">
            &ldquo;The most common match formula is 50% on the first 6% of pay, and
            the average promised match is worth 4.7% of pay. Contributing at
            least enough to capture the full match is the first step in most
            savings plans.&rdquo;
          </p>
          <cite className="block mt-3 text-xs font-bold text-muted-foreground not-italic uppercase tracking-widest">
            — Match norms from Vanguard, How America Saves 2026 (2025 plan data)
          </cite>
        </blockquote>
        <p className="text-base text-muted-foreground leading-relaxed mt-5 mb-4">
          Two details decide how much of the match you actually keep. The first
          is <strong className="text-primary">vesting</strong>: your own contributions are always
          100% yours, but employer money may only become yours over time — plans
          can use a cliff schedule of up to 3 years or a graded schedule of up to
          6 years, while safe-harbor matches are generally vested immediately
          (qualified automatic contribution arrangements can use up to 2 years).
          Leave before you are vested and the unvested part stays behind. Our
          guide to{" "}
          <Link href="/blog/vesting-schedules-explained" className="font-bold text-accent hover:underline">
            401(k) vesting schedules, cliff vs. graded
          </Link>{" "}
          explains how to read your schedule. The calculator assumes the match is
          fully vested, so check your own schedule before counting on the full
          projected employer amount.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          The second is <strong className="text-primary">timing</strong>. Many plans match per pay
          period, so if you front-load your contributions and hit the IRS limit
          early in the year, later paychecks may receive no match at all — unless
          your plan makes a year-end &ldquo;true-up&rdquo; contribution to fix the
          shortfall. Spreading contributions across the whole year avoids the
          trap when there is no true-up. See{" "}
          <Link href="/blog/maximize-401k-match" className="font-bold text-accent hover:underline">
            how to maximize your 401(k) employer match
          </Link>{" "}
          for the full checklist.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          A related feature worth understanding before you need it is the{" "}
          <strong className="text-primary">401(k) loan</strong>. Plans that allow loans generally
          cap them at the lesser of $50,000 or 50% of your vested balance, with
          repayment usually required within 5 years. A loan is not income while
          you repay it on schedule, but money out of the account is not invested,
          and leaving your job can shorten the repayment window — so it is best
          treated as a last resort rather than a savings strategy.
        </p>
      </section>

      {/* ── 2026–2027 Contribution Limits ────────────────── */}
      <section id="contribution-limits" aria-labelledby="limits-heading">
        <h2
          id="limits-heading"
          className="text-2xl font-black text-primary mb-4 tracking-tight"
        >
          2026 and 2027 401(k) Contribution Limits
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed mb-6">
          The IRS adjusts contribution limits for inflation in some years — not
          every year, and not always by the same amount. Here are the 2026
          limits this calculator applies:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Under Age 50",       amount: "$24,500",  note: "Employee elective deferrals" },
            { label: "Age 50+ Catch-Up",   amount: "$32,500",  note: "Includes $8,000 catch-up ($35,750 at ages 60–63)" },
            { label: "Total with Employer", amount: "$72,000",  note: "Annual additions limit (excl. catch-up)" },
          ].map(({ label, amount, note }) => (
            <div
              key={label}
              className="bg-white border border-slate-200 rounded-2xl p-5 text-center space-y-1"
            >
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{label}</p>
              <p className="text-2xl font-black text-accent tabular-nums">{amount}</p>
              <p className="text-xs text-muted-foreground">{note}</p>
            </div>
          ))}
        </div>
        {/* 2026 vs 2027 limits — real table for comparison/citation */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden my-8">
          <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/60">
            <h3 className="font-black text-primary text-base">
              401(k) Contribution Limits: 2026 vs. 2027
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="px-6 py-3 font-bold text-muted-foreground w-1/3">Limit</th>
                  <th className="px-6 py-3 font-bold text-primary w-1/3">2026</th>
                  <th className="px-6 py-3 font-bold text-accent w-1/3">2027</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {[
                  ["Employee contribution limit (under 50)", "$24,500", "$25,500"],
                  ["Catch-up contribution (age 50+)", "$8,000", "$8,500"],
                  ["Total limit at age 50+", "$32,500", "$34,000"],
                  ["Higher catch-up (ages 60–63)", "$11,250", "$11,750"],
                  ["Total limit at ages 60–63", "$35,750", "$37,250"],
                  ["Annual additions limit (employee + employer, excl. catch-up)", "$72,000", "$75,000"],
                  ["Compensation cap for plan purposes", "$360,000", "$375,000"],
                  ["Roth catch-up wage threshold (prior-year FICA wages)", "$150,000", "$155,000"],
                ].map(([limit, y2026, y2027]) => (
                  <tr key={limit} className="hover:bg-slate-50/50 transition-colors">
                    <td className="px-6 py-4 font-bold text-primary text-sm">{limit}</td>
                    <td className="px-6 py-4 text-muted-foreground text-sm">{y2026}</td>
                    <td className="px-6 py-4 text-muted-foreground text-sm">{y2027}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
          Source: IRS Notice 2025-67 (2026 limits) and the IRS announcement of the 2027 limits.
          Full detail, including per-paycheck amounts, is in our{" "}
          <Link href="/blog/401k-contribution-limits" className="font-bold text-accent hover:underline">
            401(k) contribution limits guide
          </Link>
          .
        </p>
        <p className="text-base text-muted-foreground leading-relaxed mt-6 mb-4">
          In detail for <strong className="text-primary">2026</strong>: the employee deferral
          limit is $24,500; the catch-up at 50+ is $8,000 (a $32,500 total); the
          higher catch-up at ages 60–63 is $11,250 (a $35,750 total); the overall
          annual additions limit — your contributions plus your employer&apos;s,
          excluding catch-ups — is $72,000 or 100% of compensation, whichever is
          less; and only the first $360,000 of compensation can be counted for
          plan purposes.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          For <strong className="text-primary">2027</strong>, the IRS has announced higher limits:
          a $25,500 employee deferral limit; an $8,500 catch-up at 50+ (a $34,000
          total); an $11,750 catch-up at ages 60–63 (a $37,250 total); a $75,000
          annual additions limit; and a compensation cap of $375,000. This
          calculator still applies the 2026 limits to every projected year, so
          if you plan to contribute the maximum, your real ceiling from 2027
          onward is slightly higher than the tool allows.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          One rule to know if you are 50 or older and highly paid: catch-up
          contributions must be made as <strong className="text-primary">Roth</strong> (after-tax)
          contributions if your prior-year FICA wages from the plan&apos;s employer
          were more than $150,000 — that threshold applies for 2026, and it rises
          to $155,000 for 2027. Your plan administrator can tell you whether the
          rule applies to you and whether your plan supports Roth catch-ups.
        </p>
      </section>

      {/* ── Retirement Tips ──────────────────────────────── */}
      <section id="retirement-tips" aria-labelledby="tips-heading">
        <h2
          id="tips-heading"
          className="text-2xl font-black text-primary mb-6 tracking-tight"
        >
          4 Practical 401(k) Strategies
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {[
            {
              step: "01",
              title: "Capture the Full Employer Match First",
              desc: "Before anything else, contribute enough to get every dollar of your employer's match. A 50% match is an immediate 50% addition to that part of your contribution, before any market movement — though the invested balance can still fall in value.",
            },
            {
              step: "02",
              title: "Increase Contributions With Every Raise",
              desc: "When you get a salary bump, automatically bump your contribution by 1–2%. You won't miss what you never received, but your future self will thank you.",
            },
            {
              step: "03",
              title: "Choose Low-Cost Index Funds",
              desc: "Fees compound against you. Example: $200,000 growing at 7% for 30 years reaches roughly $1.50 million with a 0.05% annual fee, versus roughly $1.15 million with a 1% fee — a difference of about $353,000. Look for broad-market index funds inside your 401(k) plan options.",
            },
            {
              step: "04",
              title: "Rebalance Once a Year",
              desc: "Markets drift. Set a calendar reminder each January to recheck your asset allocation and rebalance back to your target — it takes under 15 minutes.",
            },
          ].map(({ step, title, desc }) => (
            <div
              key={step}
              className="bg-slate-50 border border-slate-100 rounded-2xl p-6 flex gap-4"
            >
              <span className="flex-shrink-0 w-9 h-9 rounded-xl bg-accent/10 text-accent text-xs font-black flex items-center justify-center">
                {step}
              </span>
              <div>
                <h3 className="font-bold text-primary mb-2 text-sm leading-snug">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Worked Example ───────────────────────────────── */}
      <section id="worked-example" aria-labelledby="worked-example-heading">
        <h2
          id="worked-example-heading"
          className="text-2xl font-black text-primary mb-4 tracking-tight"
        >
          Worked Example: The Calculator&apos;s Default Inputs
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          To make the projection concrete, here is what the calculator shows with
          its default inputs: age 30 retiring at 65, $25,000 already saved, an
          $800 monthly contribution, a $95,000 salary, a 50% employer match on up
          to 6% of pay, a 7% annual return, 2.5% inflation, and 3% annual salary
          growth. In the first year the employer match is $2,850 (50% of 6% of
          $95,000), and because $800 a month is more than 6% of pay, the full
          match is captured.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          Over the 35 years, the projected balance at 65 is{" "}
          <strong className="text-primary">$2,119,569</strong>. Of that, $509,331 was paid in —
          the $25,000 starting balance, $336,000 of employee contributions
          ($800 × 12 × 35), and $148,331 of employer match as salary grows — and
          $1,610,238 is projected investment growth. In other words, under these
          assumptions roughly three-quarters of the final balance comes from
          compounding rather than from money paid in, which is why starting early
          and keeping fees low matter so much.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          Taxes and inflation then reshape the headline number. As a Traditional
          401(k) taxed at a flat 22% in retirement, the after-tax balance is
          $1,653,264, which at a 4% withdrawal rate is about{" "}
          <strong className="text-primary">$2,322 a month in today&apos;s dollars</strong>. As a
          Roth 401(k) with qualified tax-free withdrawals, the same projection is
          about <strong className="text-primary">$2,977 a month in today&apos;s dollars</strong> —
          though the Roth contributions cost more take-home pay along the way,
          because they are made after tax. The 4% figure is a historical
          guideline, not a guarantee; our guide to the{" "}
          <Link href="/blog/safe-withdrawal-4-percent-rule" className="font-bold text-accent hover:underline">
            4% rule and safe withdrawal rates
          </Link>{" "}
          explains where it came from and why some planners now use a lower rate.
        </p>
      </section>

      {/* ── Methodology ──────────────────────────────────── */}
      <section id="methodology" aria-labelledby="methodology-heading">
        <h2
          id="methodology-heading"
          className="text-2xl font-black text-primary mb-4 tracking-tight"
        >
          How This Calculator Works: Methodology and Assumptions
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          A projection is only as honest as its assumptions, so here is exactly
          what the tool does. It applies the{" "}
          <strong className="text-primary">2026 IRS limits</strong> to every projected year and
          holds them constant — future limit increases, including the announced
          2027 limits, are not modeled. Contributions are treated as if made at{" "}
          <strong className="text-primary">year-end</strong>, so each year&apos;s contribution starts
          earning the assumed return the following year. Your monthly contribution
          is a <strong className="text-primary">fixed dollar amount</strong>: it does not rise with
          your salary, so as salary grows at the rate you enter, your contribution
          becomes a smaller percentage of pay unless you raise it yourself.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          The growth chart is <strong className="text-primary">pre-tax</strong>. For a Traditional
          401(k), the after-tax figure applies one{" "}
          <strong className="text-primary">flat retirement tax rate</strong> — the rate you enter —
          to the entire balance; real withdrawals are taxed year by year through
          the brackets, which can produce a different effective rate. In Roth
          mode the whole balance, <strong className="text-primary">including the employer
          match</strong>, is modeled as tax-free. That is a simplification worth
          knowing: employer matching contributions are usually pre-tax unless your
          plan specifically allows Roth employer contributions, so a real Roth
          balance with a pre-tax match would owe some tax in retirement that this
          tool does not subtract. The match is also assumed to be{" "}
          <strong className="text-primary">fully vested</strong> from day one.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          Fund fees are <strong className="text-primary">not modeled separately</strong> — to
          account for them, lower your expected return input by roughly your
          funds&apos; annual fee percentage. The projection includes{" "}
          <strong className="text-primary">no Social Security benefit and no state tax</strong>,
          and it is <strong className="text-primary">deterministic, not a Monte Carlo
          simulation</strong>: it assumes the same return every year rather than
          modeling thousands of possible market paths. Real outcomes will differ,
          sometimes by a lot, especially if poor returns arrive just before or
          after you retire. Use the result to compare choices — contribute more,
          retire later, capture the match — rather than as a prediction.
        </p>
      </section>

      {/* ── Benchmarks, Pros and Cons, Social Security ───── */}
      <section id="benchmarks" aria-labelledby="benchmarks-heading">
        <h2
          id="benchmarks-heading"
          className="text-2xl font-black text-primary mb-4 tracking-tight"
        >
          How Balances Compare — and the Trade-Offs
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          For context, Vanguard reported that at year-end 2025 the{" "}
          <strong className="text-primary">average 401(k) balance</strong> in the plans it
          administers was $167,970, while the{" "}
          <strong className="text-primary">median was $44,115</strong>. The gap between those two
          numbers is the point: a minority of large balances pulls the average up,
          so the median is closer to a typical participant. These are
          single-recordkeeper figures — one provider&apos;s plans, not the whole
          country, and they count only the account at that provider, not a
          person&apos;s total savings. Fidelity publishes a different kind of
          benchmark, based on salary multiples: roughly 1× salary saved by age
          30, 3× by 40, 6× by 50, 8× by 60, and 10× by 67, alongside a guideline
          of saving 15% of income including any employer match. Treat both as
          reference points, not report cards — your target depends on your
          spending, retirement age, and other income.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          <strong className="text-primary">The advantages</strong> of a 401(k) are the employer
          match, high contribution limits compared with an IRA ($24,500 in 2026
          versus $7,500), automatic payroll deductions that make saving the
          default, and tax treatment that either defers tax (Traditional) or
          eliminates it on qualified withdrawals (Roth).{" "}
          <strong className="text-primary">The disadvantages</strong> are just as real: your
          investment menu is limited to what the plan offers and its fees may be
          higher than an IRA&apos;s; the money is generally locked up until 59½,
          with a 10% early-withdrawal penalty on top of tax for most earlier
          withdrawals; unvested employer money can be forfeited if you change
          jobs; Traditional balances face required minimum distributions in your
          70s; and the balance is exposed to market risk with no guaranteed
          outcome. Loans and hardship withdrawals exist in many plans, but using
          them shrinks the balance that compounding can work on.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          Finally, a 401(k) is usually one leg of retirement income, not the
          whole stool. Most workers also receive Social Security, which is based
          on your earnings history and the age you claim, and which this
          calculator does not model. Checking your estimated Social Security
          benefit alongside your 401(k) projection gives a more complete picture
          of the income you are actually planning around.
        </p>
      </section>

      {/* ── Sources ──────────────────────────────────────── */}
      <section id="sources" aria-labelledby="sources-heading">
        <h2
          id="sources-heading"
          className="text-2xl font-black text-primary mb-4 tracking-tight"
        >
          Sources
        </h2>
        <p className="text-base text-muted-foreground leading-relaxed mb-4">
          Contribution limits and catch-up rules: IRS Notice 2025-67 for 2026 (
          <a
            href="https://www.irs.gov/pub/irs-drop/n-25-67.pdf"
            className="font-bold text-accent hover:underline"
          >
            irs.gov/pub/irs-drop/n-25-67.pdf
          </a>
          ) and the IRS announcement of the 2027 limits (
          <a
            href="https://www.irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500"
            className="font-bold text-accent hover:underline"
          >
            irs.gov/newsroom — 401(k) limit increases to $25,500 for 2027
          </a>
          ). Match norms and balance figures: Vanguard,{" "}
          <em>How America Saves 2026</em> (2025 plan data, balances at year-end
          2025). Salary-multiple benchmarks and the 15% savings guideline:
          Fidelity retirement savings guidelines. The 4% withdrawal guideline
          traces to William Bengen&apos;s 1994 research and the 1998 Trinity
          study; Morningstar&apos;s forward-looking research has suggested a lower
          starting rate (3.9% in its 2025 base case). Figures from Vanguard and
          Fidelity describe the plans each firm administers, not all U.S.
          workers.
        </p>
        <p className="text-base text-muted-foreground leading-relaxed">
          Last updated: December 30, 2026.
        </p>
      </section>

    </article>
  );
}
