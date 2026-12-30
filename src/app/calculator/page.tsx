import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Calculator } from "@/components/calculator/Calculator";
import { pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "401(k) Calculator — Employer Match & Roth vs Traditional",
  description:
    "Free 401(k) calculator with 2026 IRS limits applied: project your balance, employer match, after-tax Roth vs Traditional outcomes, and monthly retirement income.",
  path: "/calculator",
});

export default function CalculatorPage() {
  return (
    <div className="min-h-screen bg-background">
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
              401(k) Retirement <span className="text-accent">Calculator</span>
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-2xl font-medium">
              Project your balance with employer match, compare Roth vs
              Traditional after tax, and see the 2026 IRS limits applied to
              your inputs. Everything runs in your browser — no data is sent
              anywhere.
            </p>
          </div>

          <div id="calculator">
            <Calculator />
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
