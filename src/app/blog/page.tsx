import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import {
  TrendingUp,
  Clock,
  ChevronRight,
  ArrowRight,
  BookOpen,
  Award,
  ShieldCheck,
} from "lucide-react";
import { articles } from "@/lib/blog";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "401(k) Guides: Match, Roth, Limits & Vesting",
  description:
    "Plain-English 401(k) guides: employer match, Roth vs. Traditional, 2026–2027 IRS limits, average balances, the 4% rule and vesting — with sources.",
  path: "/blog",
});

export default function BlogHubPage() {
  const featuredArticle = articles[0];
  const regularArticles = articles.slice(1);

  return (
    <div className="min-h-screen bg-background">
      {/* ─── Schema Markup ─────────────────────────────── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "RetireSmart 401(k) Guides",
            description:
              "401(k) guides and retirement planning resources: employer match, Traditional vs. Roth taxes, withdrawal rules, and vesting schedules.",
            url: absoluteUrl("/blog"),
            publisher: {
              "@type": "Organization",
              name: "RetireSmart",
              logo: absoluteUrl("/logo.svg"),
            },
            blogPost: articles.map((art) => ({
              "@type": "BlogPosting",
              headline: art.title,
              description: art.excerpt,
              image: absoluteUrl("/opengraph-image"),
              datePublished: art.datePublished,
              dateModified: art.dateModified,
              url: absoluteUrl(`/blog/${art.slug}`),
              author: { "@type": "Organization", name: "RetireSmart Team" },
            })),
          }),
        }}
      />

      {/* ─── HERO HEADER ────────────────────────────────── */}
      <section className="pt-24 pb-16 bg-white border-b border-slate-100 relative overflow-hidden">
        <div aria-hidden="true" className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px] -z-10 pointer-events-none" />
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          
          {/* Breadcrumbs */}
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest">
            <Link href="/" className="hover:text-accent transition-colors">Home</Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="text-accent">Blog</span>
          </nav>

          <div className="max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-primary text-[10px] font-black uppercase tracking-wider shadow-sm">
              <BookOpen className="h-3.5 w-3.5 text-accent" />
              401(k) Guides
            </div>
            <h1 className="text-4xl sm:text-5xl font-black text-primary leading-tight tracking-tight">
              401(k) Guides for <span className="text-accent">Retirement Planning</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
              Plain-English 401(k) guides to employer match, Traditional vs. Roth taxes, withdrawal rules, and vesting schedules — checked against published IRS figures, with sources and worked examples in every guide.
            </p>
          </div>
        </div>
      </section>

      {/* ─── FEATURED ARTICLE ────────────────────────────── */}
      <section className="py-16" aria-labelledby="featured-heading">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <h2 id="featured-heading" className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground mb-8">Featured Guide</h2>
          
          <div className="bg-white rounded-3xl border border-slate-200 shadow-soft overflow-hidden grid grid-cols-1 lg:grid-cols-12 hover:border-slate-300 transition-all">
            {/* Visual Cover Mockup */}
            <div className="lg:col-span-6 bg-slate-50 border-r border-slate-100 p-8 sm:p-12 flex flex-col justify-between relative overflow-hidden min-h-[300px]">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/5 rounded-full blur-2xl pointer-events-none" />
              <span className="px-3.5 py-1.5 rounded-xl bg-accent/10 text-accent text-xs font-black uppercase tracking-wider self-start relative z-10">
                {featuredArticle.category}
              </span>
              
              <div className="space-y-4 relative z-10 my-8">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center text-white">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div className="text-2xl font-black text-primary tracking-tight leading-snug">
                  Get the Full Employer Match
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-bold text-muted-foreground relative z-10">
                <div className="flex items-center gap-1">
                  <BookOpen className="h-3.5 w-3.5" />
                  RetireSmart Team
                </div>
                <span>·</span>
                <div className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  {featuredArticle.readTime}
                </div>
              </div>
            </div>

            {/* Content Details */}
            <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-between space-y-8">
              <div className="space-y-4">
                <h3 className="text-2xl sm:text-3xl font-black text-primary tracking-tight leading-tight hover:text-accent transition-colors">
                  <Link href={`/blog/${featuredArticle.slug}`}>
                    {featuredArticle.title}
                  </Link>
                </h3>
                <p className="text-muted-foreground text-base leading-relaxed">
                  {featuredArticle.excerpt}
                </p>
              </div>

              {/* Author Bio Row */}
              <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-accent overflow-hidden flex-shrink-0 flex items-center justify-center text-white text-xs font-black">
                    RS
                  </div>
                  <div>
                    <p className="text-xs font-black text-primary">RetireSmart Team</p>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      Educational guides
                    </p>
                  </div>
                </div>
                
                <Link 
                  href={`/blog/${featuredArticle.slug}`}
                  className="flex items-center gap-1.5 text-xs font-black text-accent uppercase tracking-widest hover:translate-x-1 transition-transform"
                >
                  Read Guide <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LATEST ARTICLES GRID ────────────────────────── */}
      <section className="py-16 bg-slate-50/50 border-t border-slate-100" aria-labelledby="latest-heading">
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <h2 id="latest-heading" className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground mb-8">Latest Guides</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {regularArticles.map((art) => (
              <article 
                key={art.slug} 
                className="bg-white rounded-3xl border border-slate-200 shadow-soft overflow-hidden hover:shadow-premium hover:border-slate-300 transition-all flex flex-col justify-between"
              >
                <div className="p-8 space-y-6">
                  <span className="inline-block px-3 py-1 rounded-lg bg-slate-50 border border-slate-200 text-muted-foreground text-[10px] font-black uppercase tracking-wider">
                    {art.category}
                  </span>
                  
                  <div className="space-y-3">
                    <h3 className="text-xl font-black text-primary leading-snug tracking-tight hover:text-accent transition-colors">
                      <Link href={`/blog/${art.slug}`}>
                        {art.title}
                      </Link>
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {art.excerpt}
                    </p>
                  </div>
                </div>

                <div className="p-8 pt-0 border-t border-slate-50 flex items-center justify-between gap-4 mt-auto">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-accent overflow-hidden flex-shrink-0 flex items-center justify-center text-white text-[10px] font-black">
                      RS
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-primary">RetireSmart Team</p>
                      <p className="text-[9px] font-bold text-muted-foreground">{art.readTime}</p>
                    </div>
                  </div>

                  <Link 
                    href={`/blog/${art.slug}`}
                    className="p-2 rounded-lg bg-slate-50 hover:bg-accent/10 hover:text-accent text-slate-400 transition-all"
                    aria-label={`Read ${art.title}`}
                  >
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ─── EEAT TRUST SECTION ───────────────────────────── */}
      <section className="py-20 bg-white border-t border-slate-100" aria-labelledby="eeat-heading">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl text-center space-y-8">
          <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-accent flex items-center justify-center mx-auto">
            <Award className="h-6 w-6" />
          </div>
          
          <div className="space-y-4">
            <h2 id="eeat-heading" className="text-2xl font-black text-primary tracking-tight">
              How We Write These Guides
            </h2>
            <p className="text-muted-foreground leading-relaxed max-w-2xl mx-auto text-base">
              These guides are educational, not personal financial advice, and we are not
              financial advisors. Contribution limits and tax figures are checked against
              IRS publications and reviewed each November, when the IRS announces the next
              year&apos;s limits. Every guide shows its worked examples and sources, and
              links back to the calculator so you can test the numbers against your own
              situation.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-8 text-xs font-bold text-primary/70">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-finance-blue" />
              <span>IRS figures, reviewed each November</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-finance-blue" />
              <span>Assumptions shown</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-finance-blue" />
              <span>Educational, not advice</span>
            </div>
          </div>
        </div>
      </section>

      {/* ─── DYNAMIC TOOL BANNER CTA ─────────────────────── */}
      <section className="py-16 bg-slate-50 border-t border-slate-100">
        <div className="container mx-auto px-4 sm:px-6 max-w-5xl">
          <div className="bg-primary rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
            <div className="space-y-4 relative z-10 max-w-lg">
              <span className="px-3 py-1 rounded-full bg-white/10 text-accent text-[9px] font-black uppercase tracking-widest">
                Interactive Calculator
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
                Simulate Your Retirement Plan Instantly
              </h2>
              <p className="text-white/60 text-sm leading-relaxed">
                Plug in your numbers to model compound growth, employer match, and Roth vs Traditional after-tax outcomes.
              </p>
            </div>
            
            <Link 
              href="/calculator"
              className="flex-shrink-0 px-8 py-4 bg-accent hover:bg-accent-dark text-white font-bold rounded-xl shadow-lg shadow-accent/20 transition-all flex items-center justify-center gap-2 relative z-10 active:scale-95"
            >
              Start Free Calculation <ArrowRight className="h-4.5 w-4.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
