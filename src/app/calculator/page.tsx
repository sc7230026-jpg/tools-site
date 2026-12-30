import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Calculator } from "@/components/calculator/Calculator";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "401(k) Growth Calculator with Employer Match",
  description:
    "Project 401(k) growth with your employer match included, compare Roth vs Traditional after tax, and check inputs against the 2026 IRS limits.",
  path: "/calculator",
});

export default function CalculatorPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* WebApplication schema for this tool page (no rating: no real
          reviews to cite) + BreadcrumbList matching the visible trail. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "WebApplication",
              name: "RetireSmart 401(k) Growth Calculator with Employer Match",
              url: absoluteUrl("/calculator"),
              applicationCategory: "FinanceApplication",
              operatingSystem: "All",
              browserRequirements: "Requires JavaScript",
              description:
                "Project 401(k) contribution and investment growth with employer match, compare Roth vs Traditional after tax, and check inputs against the 2026 IRS limits.",
              image: absoluteUrl("/opengraph-image"),
              publisher: { "@id": absoluteUrl("/#organization") },
              featureList: [
                "401(k) growth projection with employer match",
                "Roth vs Traditional after-tax comparison",
                "2026 IRS contribution limits applied",
                "Year-by-year breakdown table",
              ],
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "401(k) Calculator",
                  item: absoluteUrl("/calculator"),
                },
              ],
            },
          ]),
        }}
      />
      <section className="pt-24 pb-20 relative overflow-hidden" aria-labelledby="calculator-heading">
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
            <span className="text-accent">401(k) Calculator</span>
          </nav>

          <div className="mb-12 max-w-3xl">
            <h1
              id="calculator-heading"
              className="text-4xl sm:text-5xl font-black text-primary leading-[1.1] tracking-tight mb-5"
            >
              401(k) Calculator with{" "}
              <span className="text-accent">Employer Match</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
              Project how your contributions, your employer match, and
              investment growth could build your balance — then compare Roth
              vs. Traditional after tax. The 2026 IRS limits are applied to
              your inputs, and everything runs in your browser: no data is
              sent anywhere.
            </p>
          </div>

          <div id="calculator" className="scroll-mt-24">
            <Calculator />
          </div>

          <div className="mt-12 max-w-3xl">
            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              Getting the Inputs Right
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              The two match fields are the ones most often mixed up. The{" "}
              <strong className="text-primary">match rate</strong> is how much your employer
              adds per dollar you contribute — 50% means 50 cents per dollar —
              while the <strong className="text-primary">up-to percentage</strong> caps the
              share of pay that gets matched. A &ldquo;50% match on up to 6% of
              pay&rdquo; formula therefore adds at most 3% of salary, and only if
              you contribute at least 6% yourself. Vanguard&apos;s plan data
              (How America Saves 2026, covering 2025) found 50% on the first 6%
              of pay to be the most common formula, with the average promised
              match worth 4.7% of pay. Your exact formula is in your summary
              plan description or benefits enrollment materials — if you are
              contributing below the up-to percentage, raising your contribution
              to reach it is usually the first change worth testing here. Our
              guide to{" "}
              <Link href="/blog/maximize-401k-match" className="font-bold text-accent hover:underline">
                maximizing your employer match
              </Link>{" "}
              covers vesting and the front-loading trap, where maxing out early
              in the year can cost you match on later paychecks if your plan has
              no year-end true-up.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              Your <strong className="text-primary">monthly contribution</strong> is modeled
              as a fixed dollar amount. It does not rise automatically with your
              salary, so if you enter 3% salary growth and leave the contribution
              unchanged, you are effectively modeling a contribution that
              shrinks as a percentage of pay — raise the monthly figure to test
              saving a steady share of a growing salary. Employee contributions
              are capped at the 2026 IRS limit of $24,500 ($32,500 at age 50+,
              $35,750 at ages 60–63); the announced 2027 limit is $25,500, but
              this tool holds the 2026 limits constant for every projected year.
              Employer match money does not count toward that $24,500 cap — it
              counts toward the separate $72,000 overall annual additions limit.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              For the <strong className="text-primary">expected return</strong>, long-horizon
              illustrations for a stock-heavy portfolio often use 5–8% a year
              before inflation, with lower assumptions for bond-heavy portfolios
              or shorter horizons. That range is an assumption to test, not a
              promise of what markets will do. Fund fees are not modeled
              separately, so lower the return you enter by roughly your
              funds&apos; annual fee percentage. The{" "}
              <strong className="text-primary">inflation</strong> input converts the estimated
              monthly retirement income into today&apos;s dollars, so it can be
              compared with current prices; the projected balance itself is in
              future dollars.
            </p>
            <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
              What This Projection Assumes
            </h2>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              This is a deterministic projection: it applies the same return
              every year rather than running a Monte Carlo simulation of many
              possible market paths, and it treats contributions as made at
              year-end. The growth chart is pre-tax. For Traditional
              contributions, one flat retirement tax rate — the rate you enter —
              is applied to the whole balance, whereas real withdrawals are
              taxed year by year through the brackets. In Roth mode the entire
              balance, including the employer match, is modeled as tax-free;
              in reality match money is usually pre-tax unless your plan allows
              Roth employer contributions, so the Roth result can overstate the
              after-tax amount if your match is pre-tax. The match is assumed
              fully vested, and the projection includes no Social Security
              benefit and no state tax.
            </p>
            <p className="text-base text-muted-foreground leading-relaxed mb-4">
              Because of those simplifications, the result is best used to
              compare choices — contribute more, capture the full match, retire
              a year later, choose Roth or Traditional — rather than as a
              prediction of your actual balance. For the tax-bracket side of
              that last choice, see our guide to{" "}
              <Link href="/blog/traditional-vs-roth-tax-bracket" className="font-bold text-accent hover:underline">
                Traditional vs. Roth 401(k) contributions
              </Link>
              .
            </p>
          </div>

          <p className="mt-12 text-sm text-muted-foreground">
            Questions about the assumptions? See the{" "}
            <Link href="/#faq" className="font-bold text-accent hover:underline">
              frequently asked questions
            </Link>{" "}
            or read our{" "}
            <Link href="/blog" className="font-bold text-accent hover:underline">
              401(k) guides
            </Link>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
