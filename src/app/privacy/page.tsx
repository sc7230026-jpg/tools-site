import { Metadata } from "next";
import Link from "next/link";
import { contactEmail, pageMetadata } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy",
  description:
    "How RetireSmart handles your data: calculator inputs stay in your browser, no accounts, no newsletter, no analytics trackers.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="bg-white min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-extrabold text-primary mb-8">Privacy Policy</h1>
        <div className="prose prose-slate max-w-none space-y-6 text-muted-foreground">
          <p className="text-lg font-medium text-primary italic">What this site does — and does not — do with your data.</p>
          
          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">1. Introduction</h2>
            <p>
              RetireSmart is a free 401(k) calculator and guide library. This
              policy explains, in plain terms, what happens to the information
              you enter on this site.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">2. Information We Collect</h2>
            <p>
              The financial figures you enter into the calculator are
              processed locally in your browser and are not sent to or stored
              on a server. There are no user accounts and no newsletter, so
              we do not collect email addresses for marketing. This site does
              not run analytics or advertising trackers.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">3. How We Use Your Information</h2>
            <p>
              The only information that can reach us is what you choose to
              send through the contact form. That form opens your own email
              app with the message pre-filled; nothing is submitted to or
              stored by this website. If you email us, we use your message
              only to reply to you.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">4. Security</h2>
            <p>
              Because calculator inputs never leave your browser, there is no
              database of your financial figures for anyone to breach. Email
              you send us is handled by our email provider like any other
              email. No method of transmission over the internet is perfectly
              secure, so please do not email account numbers or passwords.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-primary mb-4">5. Contact Us</h2>
            <p>
              If you have questions about this Privacy Policy, please use the{" "}
              <Link href="/contact" className="font-bold text-accent hover:underline">
                contact page
              </Link>
              {contactEmail ? (
                <>
                  {" "}or email{" "}
                  <a href={`mailto:${contactEmail}`} className="font-bold text-accent hover:underline">
                    {contactEmail}
                  </a>
                </>
              ) : null}
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
