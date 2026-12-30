import { Metadata } from "next";
import { ShieldCheck, Globe, Heart, Zap } from "lucide-react";
import { pageMetadata } from "@/lib/site";
import { Card, CardContent } from "@/components/ui/card";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description:
    "RetireSmart is a free 401(k) calculator and guide library. Learn how the calculator works, what it assumes, and what it does not do.",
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
              <h2 className="text-3xl font-bold tracking-tight text-primary">The Vision</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                RetireSmart started from a simple observation: understanding
                your 401(k) shouldn&apos;t require a degree in finance.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                So we built a calculator that applies the published 2026 IRS
                limits, shows its assumptions, and runs entirely in your
                browser. We are not financial advisors, and the projections
                are educational estimates, not personal advice.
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
                  { icon: Zap, title: "Speed & Precision", desc: "Results update as you type, with IRS limits and withdrawal tax applied." },
                  { icon: ShieldCheck, title: "Absolute Privacy", desc: "Calculations run in your browser. The numbers you enter are not sent to a server." },
                  { icon: Heart, title: "Honest Math", desc: "Assumptions are shown next to the results, and limits that cap your inputs are flagged." },
                  { icon: Globe, title: "US 401(k) Rules", desc: "Built around the US 401(k) system and the published 2026 IRS contribution limits." }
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
                title: "Human Design", 
                desc: "Financial tools should feel clear and simple, not overwhelming." 
              },
              { 
                title: "Impact Driven", 
                desc: "Every feature should help you understand your retirement readiness a little better." 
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
