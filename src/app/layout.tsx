import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/react";
import React from "react";
import { siteConfig } from "@/content/site";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { KitRuntime } from "@/components/layout/KitRuntime";
import "@/styles/globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0a0b",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name}: Custom AI and software for teams`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name}: Custom AI and software for teams`,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name}: Custom AI and software for teams`,
    description: siteConfig.description,
  },
};

const BRAND_CSS = `
:root {
  --p-bg: #0a0a0b; --p-surface: #111113; --p-ink: #f2f2f0; --p-muted: #9b9ba3;
  --p-accent: #ff6a2b; --p-accent-ink: #0a0a0b; --p-action: #ff6a2b; --p-action-ink: #0a0a0b;
  --p-inv-bg: #f2f2f0; --p-inv-surface: #dfdfdd; --p-inv-ink: #0a0a0b; --p-inv-muted: #575757;
  --p-inv-accent: #0a0a0b; --p-inv-accent-ink: #f2f2f0; --p-inv-action: #0a0a0b; --p-inv-action-ink: #f2f2f0;
  --font-display: "General Sans", system-ui, -apple-system, sans-serif;
  --font-text: "General Sans", system-ui, -apple-system, sans-serif;
  --font-mono: "General Sans", system-ui, -apple-system, sans-serif;
  --display-weight: 500;
  --display-tracking: -0.03em;
  --display-tracking-xl: -0.04em;
  --t-h2: clamp(36px, 1.9048vw + 28.57px, 56px);
  --t-body: clamp(16px, 0.1905vw + 15.26px, 18px);
  --t-label: 12px;
  --ly-scale: 1;
}
`;

const EARLY_MOTION_BOOT = `
document.documentElement.classList.add('mo-js','m-enter');
setTimeout(function(){document.documentElement.classList.add('mo-safe','m-enter-done')},2500);
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    email: siteConfig.email,
    description: siteConfig.description,
    sameAs: [siteConfig.socials.linkedin, siteConfig.socials.github],
  };

  return (
    <html
      lang="en"
      data-type="software"
      data-radius="soft"
      data-ground="sand"
      data-buttons="pill"
      data-motion=""
      data-mode="dark"
      data-tone="dark"
      suppressHydrationWarning
    >
      <head>
        <meta name="site-kind" content="software" />
        <meta name="page-type" content="software" />
        <link
          rel="preload"
          href="/fonts/GeneralSans-400.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/GeneralSans-500.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link rel="stylesheet" href="/assets/system.css" />
        <link rel="stylesheet" href="/assets/kit-bundle.css" />
        <style dangerouslySetInnerHTML={{ __html: BRAND_CSS }} />
        <Script id="taste-boot" strategy="beforeInteractive">
          {EARLY_MOTION_BOOT}
        </Script>
        <Script src="/assets/backgrounds/backgrounds.js" strategy="afterInteractive" />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <Header />
        <main id="top">{children}</main>
        <Footer />
        <KitRuntime />
        {process.env.VERCEL ? <Analytics /> : null}
      </body>
    </html>
  );
}
