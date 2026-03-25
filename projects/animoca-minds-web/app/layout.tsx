import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";
import Providers from "./components/Providers";

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Animoca Minds — Your Personal AI Agent, Always On",
  description:
    "Animoca Minds lets you create, deploy, and manage sovereign AI agents that work for you 24/7 — no code required. Launch your Mind today.",
  openGraph: {
    title: "Animoca Minds — Your Personal AI Agent, Always On",
    description:
      "Create and deploy sovereign AI agents that research, analyze, and trade on your behalf. No technical skills needed.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={manrope.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "SoftwareApplication",
              name: "Animoca Minds",
              applicationCategory: "BusinessApplication",
              operatingSystem: "Web",
              description:
                "A decentralized AI platform that lets non-technical users create, deploy, and manage persistent AI agents with blockchain wallets and cross-platform memory.",
              offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
              creator: {
                "@type": "Organization",
                name: "Animoca Brands",
                url: "https://www.animocabrands.com",
              },
              datePublished: "2026-02-01",
            }),
          }}
        />
      </head>
      <body className="antialiased"><Providers>{children}</Providers></body>
    </html>
  );
}
