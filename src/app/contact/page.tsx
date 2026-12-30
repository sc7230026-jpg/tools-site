import { Metadata } from "next";
import { Mail, Globe, MessageSquare } from "lucide-react";
import Link from "next/link";
import { contactEmail, pageMetadata } from "@/lib/site";
import { ContactForm } from "@/components/shared/ContactForm";

export const metadata: Metadata = pageMetadata({
  title: "Contact RetireSmart",
  description:
    "Contact RetireSmart with questions or corrections about the 401(k) calculator and guides.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <section className="py-24 border-b border-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div className="space-y-6">
              <h1 className="text-5xl md:text-6xl font-bold tracking-tight text-primary">Get in touch.</h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Questions about the calculator, the guides, or a number that
                looks wrong? Send us a message below.
              </p>
            </div>
            <div className="flex flex-wrap gap-8 lg:justify-end text-sm font-bold text-primary/40 uppercase tracking-widest">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                Educational tool — not financial advice
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
            {/* Sidebar Info */}
            <div className="lg:col-span-4 space-y-12">
              <div className="space-y-8">
                <div className="space-y-4">
                  <h3 className="text-xs font-black text-primary uppercase tracking-[0.2em]">Contact Channels</h3>
                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 bg-slate-50 rounded-lg text-primary">
                        <Mail className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-primary">Email</div>
                        <div className="text-sm text-muted-foreground">
                          {contactEmail ? (
                            <a href={`mailto:${contactEmail}`} className="hover:text-accent transition-colors">
                              {contactEmail}
                            </a>
                          ) : (
                            "Not configured yet — the form will tell you before anything is sent."
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="p-2.5 bg-slate-50 rounded-lg text-primary">
                        <MessageSquare className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-bold text-primary">Guides &amp; FAQ</div>
                        <div className="text-sm text-muted-foreground">
                          Many questions are answered in our{" "}
                          <Link href="/blog" className="font-bold text-accent hover:underline">401(k) guides</Link>{" "}
                          and{" "}
                          <Link href="/#faq" className="font-bold text-accent hover:underline">FAQ</Link>.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-8 bg-slate-50 rounded-[2rem] space-y-4">
                <h4 className="text-lg font-bold text-primary">Check the Math</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  The calculator&apos;s source code is public, including the
                  projection engine and its unit tests.
                </p>
                <a
                  href="https://github.com/sc7230026-jpg/tools-site"
                  className="pt-2 text-accent font-black text-sm uppercase tracking-widest hover:translate-x-1 transition-transform inline-flex items-center gap-2"
                >
                  View on GitHub <Globe className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Form Area */}
            <div className="lg:col-span-8">
              <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-2xl shadow-slate-200/40 p-8 md:p-12">
                <div className="mb-10">
                  <h2 className="text-3xl font-bold tracking-tight text-primary mb-2">Send an inquiry</h2>
                  <p className="text-muted-foreground font-medium">
                    {contactEmail
                      ? "Tell us what you need. The form opens your email app with the message pre-filled — nothing is stored on this site."
                      : "Email contact is not configured yet, so this form cannot send a message right now. It will tell you plainly rather than pretend to send. The calculator and guides need no sign-up in the meantime."}
                  </p>
                </div>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
