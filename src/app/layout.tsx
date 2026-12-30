import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { absoluteUrl, siteName, siteUrl } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#10B981",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

const defaultDescription =
  "Free 401(k) calculator: estimate growth, employer match, Roth vs Traditional after-tax outcomes, and monthly retirement income using 2026 IRS limits.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "401(k) Retirement Calculator | RetireSmart",
    template: "%s | RetireSmart",
  },
  description: defaultDescription,
  authors: [{ name: "RetireSmart Team" }],
  verification: {
    google: "vaPQiChvaPdvMnNTH7U61Bi6fpdKjlWfwpv-FS4q0qM",
  },
  creator: siteName,
  publisher: siteName,
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  // No layout-level canonical: every page sets its own via pageMetadata(),
  // so the 404 page does not inherit the homepage canonical.
  openGraph: {
    title: "401(k) Retirement Calculator | RetireSmart",
    description: defaultDescription,
    url: absoluteUrl("/"),
    siteName,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "401(k) Retirement Calculator | RetireSmart",
    description: defaultDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth">
      <body
        className={`${inter.variable} font-sans min-h-full flex flex-col bg-background`}
        suppressHydrationWarning
      >
        {/* Organization + WebSite entity graph. Other schema (tools,
            articles) references the Organization by its @id. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Organization",
                  "@id": absoluteUrl("/#organization"),
                  name: siteName,
                  url: absoluteUrl("/"),
                  logo: {
                    "@type": "ImageObject",
                    url: absoluteUrl("/logo.svg"),
                  },
                  description:
                    "RetireSmart publishes free 401(k) calculators and plain-English guides using current IRS limits. Educational estimates only — not financial advice.",
                },
                {
                  "@type": "WebSite",
                  "@id": absoluteUrl("/#website"),
                  name: siteName,
                  url: absoluteUrl("/"),
                  publisher: { "@id": absoluteUrl("/#organization") },
                  inLanguage: "en-US",
                },
              ],
            }),
          }}
        />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
