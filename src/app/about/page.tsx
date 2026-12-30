import { Metadata } from "next";
import { ShieldCheck, Globe, Heart, Zap } from "lucide-react";
import { pageMetadata } from "@/lib/site";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = pageMetadata({
  title: "About RetireSmart",
  description:
    "About RetireSmart: how our free 401(k) calculator works, the assumptions behind it, how we check figures against IRS publications, and what the tool does not model.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative py-24 md:py-32 overflow-hidden bg-background border-b border-slate-50">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-0 right-0 w-[50%] h-[50%] bg-primary/[0.02] rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-primary leading-tight">
              A clearer way to plan your <span className="text-accent">retirement</span>.
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              A free 401(k) calculator and plain-English guides, so you can see
              what your contributions, employer match, and tax choices could add
              up to — before you talk to a professional.
            </p>
          </div>
        </div>
      </section>

      {/* Narrative Section */}
      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            <div className="lg:col-span-5 space-y-6">
              <h2 className="text-3xl font-bold tracking-tight text-primary">How the Calculator Works</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                RetireSmart started from a simple observation: understanding
                your 401(k) shouldn&apos;t require a degree in finance. So we
                built a calculator that applies the published 2026 IRS
                limits, shows its assumptions, and runs entirely in your
                browser.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                The methodology is deliberately simple and deterministic:
                your salary, contribution rate, employer match, and an assumed
                annual return are projected year by year, with IRS deferral
                and compensation caps applied and withdrawal tax estimated at
                the retirement rate you choose. It does not model investment
                fees, Social Security, or state taxes, and a single assumed
                return is not a prediction. In Roth mode the whole balance,
                including the employer match, is modelled as tax-free on
                withdrawal; in most real plans the match is pre-tax, so Roth
                results can overstate the tax-free share. We are not
                financial advisors, and the projections are educational
                estimates, not personal advice.
              </p>
              <div className="pt-6 grid grid-cols-2 gap-4">
                <div className="p-6 bg-slate-50 rounded-2xl">
                  <div className="text-3xl font-bold text-primary mb-1">$24,500</div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">2026 IRS Deferral Limit</p>
                </div>
                <div className="p-6 bg-slate-50 rounded-2xl">
                  <div className="text-3xl font-bold text-primary mb-1">$0</div>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Cost — No Sign-Up</p>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-7">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  { icon: Zap, title: "Deterministic Model", desc: "Results update as you type. One assumed return, projected year by year — no Monte Carlo simulation and no market prediction." },
                  { icon: ShieldCheck, title: "Private by Design", desc: "Calculations run in your browser. The numbers you enter are not sent to a server by the calculator." },
                  { icon: Heart, title: "Honest Limits", desc: "Assumptions are shown next to the results. Fees, Social Security, and state taxes are not modelled, and we say so." },
                  { icon: Globe, title: "Checked Against the IRS", desc: "Limits and tax figures are checked against IRS publications and reviewed each November, when the IRS announces the next year's numbers." }
                ].map((item, i) => (
                  <Card key={i} className="border-border/50 shadow-sm hover:shadow-xl transition-all duration-300 rounded-[1.5rem]">
                    <CardContent className="p-8 space-y-4">
                      <div className="p-3 bg-primary/5 text-primary rounded-xl w-fit">
                        <item.icon className="h-6 w-6" />
                      </div>
                      <h3 className="text-xl font-bold text-primary">{item.title}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl font-bold tracking-tight">Our Core Principles</h2>
            <p className="text-muted-foreground">The foundation of everything we build.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                title: "Transparency First",
                desc: "Our calculation logic is public on GitHub, so you can verify the math yourself: github.com/sc7230026-jpg/tools-site"
              },
              {
                title: "Editorial Policy",
                desc: "Guide figures are checked against IRS publications, sources are cited in each article, and limits are reviewed each November when the IRS announces updates. No invented authors, ratings, or user counts."
              },
              {
                title: "Education, Not Advice",
                desc: "Everything here is general education to help you ask better questions. For decisions about your own money, talk to a qualified professional who knows your situation."
              }
            ].map((principle, i) => (
              <div key={i} className="space-y-4 text-center">
                <div className="text-accent font-black text-6xl opacity-10 italic">0{i+1}</div>
                <h3 className="text-xl font-bold text-primary">{principle.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{principle.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
