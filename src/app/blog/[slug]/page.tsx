import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight, Clock } from "lucide-react";
import { articles, getArticle } from "@/lib/blog";
import { absoluteUrl, pageMetadata } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

/** Renders [label](href) links inside article paragraph text. */
function renderParagraph(paragraph: string) {
  const parts = paragraph.split(/(\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    const match = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!match) return <React.Fragment key={index}>{part}</React.Fragment>;
    const [, label, href] = match;
    const className =
      "font-semibold text-accent underline underline-offset-2 hover:text-accent-dark transition-colors";
    return href.startsWith("/") ? (
      <Link key={index} href={href} className={className}>
        {label}
      </Link>
    ) : (
      <a
        key={index}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
      >
        {label}
      </a>
    );
  });
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/blog/${article.slug}`,
    type: "article",
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <div className="min-h-screen bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            description: article.excerpt,
            dateModified: "2026-12-30",
            url: absoluteUrl(`/blog/${article.slug}`),
            author: { "@type": "Organization", name: "RetireSmart Team" },
            publisher: {
              "@type": "Organization",
              name: "RetireSmart",
              logo: absoluteUrl("/logo.svg"),
            },
          }),
        }}
      />

      <section className="pt-24 pb-16 bg-white border-b border-slate-100 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-accent/5 blur-[120px] -z-10 pointer-events-none"
        />
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 flex items-center gap-2 text-[10px] font-bold text-muted-foreground/60 uppercase tracking-widest"
          >
            <Link href="/" className="hover:text-accent transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <Link href="/blog" className="hover:text-accent transition-colors">
              Blog
            </Link>
            <ChevronRight className="h-3 w-3" aria-hidden="true" />
            <span className="text-accent">{article.category}</span>
          </nav>

          <span className="inline-block px-3.5 py-1.5 rounded-xl bg-accent/10 text-accent text-xs font-black uppercase tracking-wider">
            {article.category}
          </span>
          <h1 className="mt-6 text-4xl sm:text-5xl font-black text-primary leading-tight tracking-tight">
            {article.title}
          </h1>
          <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
            {article.excerpt}
          </p>

          <div className="mt-8 pt-6 border-t border-slate-100 flex items-center gap-3">
            <div className="w-11 h-11 rounded-full bg-accent overflow-hidden flex-shrink-0 flex items-center justify-center text-white text-xs font-black">
              RS
            </div>
            <div>
              <p className="text-xs font-black text-primary">RetireSmart Team</p>
              <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest flex items-center gap-1">
                <Clock className="h-3 w-3" aria-hidden="true" />
                {article.readTime} · Last updated December 30, 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 max-w-4xl">
          <article className="space-y-12">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-black text-primary mb-4 tracking-tight">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-base text-muted-foreground leading-relaxed mb-4"
                  >
                    {renderParagraph(paragraph)}
                  </p>
                ))}
              </section>
            ))}
          </article>

          <div className="mt-16 bg-primary rounded-3xl p-8 sm:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="space-y-4 relative z-10 max-w-lg">
              <span className="px-3 py-1 rounded-full bg-white/10 text-accent text-[9px] font-black uppercase tracking-widest">
                Interactive Calculator
              </span>
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
                Run Your Own Numbers
              </h2>
              <p className="text-white/60 text-sm leading-relaxed">
                Model your contribution, employer match, and Roth vs
                Traditional after-tax outcome with 2026 IRS limits applied.
              </p>
            </div>
            <Link
              href="/calculator"
              className="flex-shrink-0 px-8 py-4 bg-accent hover:bg-accent-dark text-white font-bold rounded-xl shadow-lg shadow-accent/20 transition-all flex items-center justify-center gap-2 relative z-10 active:scale-95"
            >
              Open the Calculator <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <p className="mt-10 text-[11px] text-muted-foreground/60 leading-relaxed">
            <strong className="text-muted-foreground/80">Disclaimer:</strong>{" "}
            This article is for educational purposes only and is not financial
            advice. We are not financial advisors. Contribution limits shown
            are the published 2026 and 2027 IRS figures; check IRS.gov and
            your plan documents for your situation.
          </p>
        </div>
      </section>
    </div>
  );
}
