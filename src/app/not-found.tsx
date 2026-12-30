import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "That page does not exist on RetireSmart. Use the free 401(k) calculator, withdrawal calculator, or read the 401(k) guides instead.",
  robots: { index: false, follow: true },
};

const helpfulLinks = [
  { href: "/", label: "401(k) Calculator (home)" },
  { href: "/calculator", label: "401(k) Calculator with Employer Match" },
  { href: "/401k-withdrawal-calculator", label: "401(k) Withdrawal Calculator" },
  { href: "/blog", label: "401(k) Guides" },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background">
      <section className="pt-24 pb-20 relative overflow-hidden" aria-labelledby="not-found-heading">
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-[700px] h-[700px] rounded-full bg-accent/5 blur-[140px] -z-10 pointer-events-none"
        />
        <div className="container mx-auto px-4 sm:px-6 max-w-7xl">
          <div className="mb-12 max-w-3xl">
            <h1
              id="not-found-heading"
              className="text-4xl sm:text-5xl font-black text-primary leading-[1.1] tracking-tight mb-5"
            >
              Page <span className="text-accent">Not Found</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
              The page you are looking for does not exist or may have moved.
              These pages probably have what you came for:
            </p>
          </div>

          <ul className="space-y-4 max-w-3xl">
            {helpfulLinks.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  className="flex items-center justify-between gap-4 p-6 bg-white rounded-2xl border border-slate-100 shadow-soft text-base font-bold text-primary hover:text-accent transition-colors"
                >
                  {label}
                  <ChevronRight className="h-4 w-4 text-slate-300" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
