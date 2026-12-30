import React from "react";
import { Metadata } from "next";
import { Calculator } from "@/components/calculator/Calculator";
import { SEOContent } from "@/components/calculator/SEOContent";
import { FAQSection } from "@/components/calculator/FAQSection";
import { MobileCTA } from "@/components/calculator/MobileCTA";
import {
  ShieldCheck,
  TrendingUp,
  Clock,
  BadgeCheck,
  Lock,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Free 401(k) Calculator with Employer Match",
  description:
    "Free 401(k) calculator: project growth with employer match, compare Roth vs Traditional after tax, and see monthly income with 2026–2027 IRS limits.",
    path: "/",
  }),
  // Same-segment title: the layout template does not apply here.
  title: {
    absolute: "Free 401(k) Calculator with Employer Match | RetireSmart",
  },
};

const trustBadges = [
  { icon: BadgeCheck, label: "2026–2027 IRS limits: $24,500 / $25,500", color: "text-finance-blue" },
  { icon: Lock,        label: "Runs in your browser — no data sent", color: "text-finance-blue" },
  { icon: ShieldCheck, label: "Free, no sign-up",        color: "text-finance-blue" },
  { icon: Clock,       label: "Roth vs Traditional, after tax",        color: "text-accent"       },
];

const howItWorks = [
  {
    step: "01",
    title: "Enter your details",
    desc: "Input your current age, salary, current savings balance, and how much you contribute each month.",
  },
  {
    step: "02",
    title: "Set your assumptions",
    desc: "Adjust expected return, employer match rate and up-to percentage, inflation, salary growth, and retirement tax rate.",
  },
  {
    step: "03",
    title: "See your projection",
    desc: "See your projected balance, contributions vs. growth, after-tax Roth and Traditional outcomes, and monthly income in today's dollars.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background">

      {/* ── Schema Markup ─────────────────────────────────
          The homepage is the primary tool page, so the WebApplication
          url is "/" (the /calculator page carries its own schema).
          No rating: we have no real reviews to cite. */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: "RetireSmart 401(k) Calculator",
            url: absoluteUrl("/"),
            applicationCategory: "FinanceApplication",
            operatingSystem: "All",
            browserRequirements: "Requires JavaScript",
            description:
              "Free 401(k) calculator with employer match, Roth vs Traditional after-tax comparison, inflation-adjusted monthly income, and 2026–2027 IRS contribution limits.",
            image: absoluteUrl("/opengraph-image"),
            publisher: { "@id": absoluteUrl("/#organization") },
            featureList: [
              "401(k) growth projection with employer match",
              "Roth vs Traditional after-tax comparison",
              "2026 IRS contribution limits applied",
              "Inflation-adjusted monthly retirement income",
              "Year-by-year breakdown table",
            ],
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
          }),
        }}
      />

      {/* ── HERO + CALCULATOR ───────────────────────────── */}
      <section
        className="pt-16 pb-20 relative overflow-hidden"
        aria-labelledby="hero-heading"
      >
        {/* Subtle background depth — CSS only, no images */}
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-accent/5 blur-[140px] -z-10 pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full bg-finance-blue/4 blur-[120px] -z-10 pointer-events-none"
        />

        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">

          {/* Hero header — tool identity above the fold */}
          <div className="mb-12 max-w-3xl">


            <h1
              id="hero-heading"
              className="text-4xl sm:text-5xl font-black text-primary leading-[1.1] tracking-tight mb-5"
            >
              401(k) Retirement{" "}
              <span className="text-accent">Savings Calculator</span>
            </h1>

            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
              Estimate how much your 401(k) could be worth at retirement — free,
              with employer match, Roth vs. Traditional after tax, and the
              2026–2027 IRS limits explained. Adjust the inputs and see your
              results update instantly.
            </p>
          </div>

          {/* Trust badges row — above calculator, high visibility */}
          <div
            className="flex flex-wrap items-center gap-x-8 gap-y-3 mb-12"
            aria-label="Trust indicators"
          >
            {trustBadges.map(({ icon: Icon, label, color }) => (
              <div key={label} className="flex items-center gap-2 text-xs font-bold text-primary/70">
                <Icon className={`h-4 w-4 ${color}`} aria-hidden="true" />
                <span>{label}</span>
              </div>
            ))}
          </div>

          {/* ── QUICK ANSWERS — answer-first summary ── */}
          <div className="mb-12 bg-white rounded-2xl border border-slate-100 shadow-soft p-6">
            <h2 className="text-xl font-black text-primary mb-4 tracking-tight">
              Quick Answers: 401(k) Limits, Match, and a Worked Example
            </h2>
            <ul className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <li>
                <strong className="text-primary">2026 limit:</strong> you can contribute up to{" "}
                <strong className="text-primary">$24,500</strong> to a 401(k) in 2026 ($32,500 at
                age 50+ with the $8,000 catch-up; $35,750 at ages 60–63), per IRS Notice 2025-67.
              </li>
              <li>
                <strong className="text-primary">2027 limit:</strong> the IRS has announced a{" "}
                <strong className="text-primary">$25,500</strong> employee limit for 2027 ($34,000
                at age 50+). This calculator applies the 2026 limits; see our{" "}
                <Link href="/blog/401k-contribution-limits" className="font-bold text-accent hover:underline">
                  401(k) contribution limits guide
                </Link>{" "}
                for both years in full.
              </li>
              <li>
                <strong className="text-primary">Employer match example:</strong> the most common
                formula is 50% on the first 6% of pay (Vanguard, <em>How America Saves 2026</em>).
                On an $80,000 salary, contributing $4,800 a year (6%) earns a $2,400 employer match.
              </li>
              <li>
                <strong className="text-primary">Default scenario:</strong> with this
                calculator&apos;s defaults — age 30 retiring at 65, $25,000 saved, $800 a month, a
                $95,000 salary, a 50% match on up to 6% of pay, and a 7% annual return — the
                projected balance at 65 is <strong className="text-primary">$2,119,569</strong>{" "}
                before withdrawal tax. Change any input below to model your own situation.
              </li>
            </ul>
            <p className="text-xs text-muted-foreground mt-4">
              Educational estimates based on the assumptions shown — not financial advice. See
              our{" "}
              <Link href="/disclaimer" className="font-bold text-accent hover:underline">
                disclaimer
              </Link>
              .
            </p>
          </div>

          {/* ── CALCULATOR — the main product ── */}
          <div id="calculator" className="scroll-mt-24">
            <Calculator />
          </div>

        </div>
      </section>

      {/* ── HOW IT WORKS — simple 3-step strip ─────────── */}
      <section
        className="py-16 border-y border-slate-100 bg-white"
        aria-labelledby="how-it-works-heading"
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <h2
            id="how-it-works-heading"
            className="text-2xl font-black text-primary text-center mb-10 tracking-tight"
          >
            How to Use This Calculator in 3 Simple Steps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {howItWorks.map(({ step, title, desc }) => (
              <div
                key={step}
                className="flex gap-5 p-6 bg-slate-50 rounded-2xl border border-slate-100"
              >
                <span className="flex-shrink-0 w-10 h-10 rounded-xl bg-accent/10 text-accent font-black text-sm flex items-center justify-center">
                  {step}
                </span>
                <div>
                  <h3 className="font-bold text-primary mb-1">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TOOLS HUB — all calculators ─────────────────── */}
      <section
        className="py-16 bg-white"
        aria-labelledby="tools-heading"
      >
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <h2
            id="tools-heading"
            className="text-2xl font-black text-primary text-center mb-10 tracking-tight"
          >
            Free 401(k) Calculators
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                href: "/",
                title: "401(k) Calculator",
                desc: "Project your balance at retirement with employer match and Roth vs. Traditional after tax.",
              },
              {
                href: "/calculator",
                title: "401(k) Growth Calculator",
                desc: "The same projection with detailed guidance on match inputs, returns, and assumptions.",
              },
              {
                href: "/401k-withdrawal-calculator",
                title: "401(k) Withdrawal Calculator",
                desc: "Estimate what you keep after income tax and any early-withdrawal penalty, versus the 20% withholding.",
              },
              {
                href: "/rmd-calculator",
                title: "RMD Calculator",
                desc: "Work out your required minimum distribution from your age and prior year-end balance.",
              },
            ].map(({ href, title, desc }) => (
              <Link
                key={href}
                href={href}
                className="block p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-accent/40 transition-colors"
              >
                <h3 className="font-bold text-primary mb-1">{title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── EEAT TRUST BAR ──────────────────────────────── */}
      <section className="py-12 bg-slate-50/50 border-b border-slate-100" aria-label="Expertise and Trust">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-accent overflow-hidden flex-shrink-0 flex items-center justify-center text-white font-black">
                RS
              </div>
              <div>
                <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                  How this calculator works
                </p>
                <p className="font-bold text-primary">RetireSmart Team</p>
                <p className="text-xs text-muted-foreground">
                  2026 IRS limits applied (2027 limits explained below), employer match and withdrawal tax, modeled in your browser
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-slate-100 shadow-sm text-xs font-bold text-primary/60">
                <Zap className="h-4 w-4 text-accent" aria-hidden="true" />
                Instant Calculations
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-slate-100 shadow-sm text-xs font-bold text-primary/60">
                <ShieldCheck className="h-4 w-4 text-finance-blue" aria-hidden="true" />
                Free, no sign-up
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl border border-slate-100 shadow-sm text-xs font-bold text-primary/60">
                <TrendingUp className="h-4 w-4 text-accent" aria-hidden="true" />
                2026–2027 IRS Limits
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SEO CONTENT + FAQ ────────────────────────────── */}
      <section className="py-20 bg-white" aria-label="Educational Content">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <SEOContent />
          <FAQSection />
        </div>
      </section>

      {/* ── DISCLAIMER ──────────────────────────────────── */}
      <section className="py-12 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <p className="text-[11px] text-muted-foreground/60 leading-relaxed max-w-3xl">
            <strong className="text-muted-foreground/80">Disclaimer:</strong> This calculator is provided for
            educational and informational purposes only. Projections are estimates based on the
            assumptions you enter. Past performance does not guarantee future results. We are not
            financial advisors — always consult a licensed financial professional before making
            investment decisions.
          </p>
        </div>
      </section>

      {/* Sticky Mobile CTA */}
      <MobileCTA />
    </div>
  );
}
