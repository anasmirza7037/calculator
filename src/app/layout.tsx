import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://calchub.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "CalcHub — Free Online Calculators for Health, Finance, Maths & More",
    template: "%s | CalcHub",
  },
  description:
    "Free online calculator hub — BMI, EMI, SIP, GST, age, percentage, area, temperature converter aur 29 free calculators. Bina sign-up, instant results.",
  applicationName: "CalcHub",
  keywords: ["calculator", "online calculator", "free calculator", "emi calculator", "bmi calculator"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "CalcHub",
    url: siteUrl,
  },
  robots: { index: true, follow: true },
};

const adsenseClient = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased flex min-h-screen flex-col`}
      >
        <TooltipProvider>
          <Toaster />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </TooltipProvider>
        {adsenseClient ? (
          <Script
            src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsenseClient}`}
            strategy="afterInteractive"
          />
        ) : null}
        {/* WARNING FOR AGENT: DO NOT REMOVE THIS SCRIPT */}
        <Script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js" />
      </body>
    </html>
  );
}
