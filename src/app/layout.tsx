import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Shengsuan Electronic Technology (Heze) Co., Ltd. — China Sourcing & Supply Chain Specialist",
  description:
    "Your trusted China sourcing partner. We help global businesses find premium manufacturers, verify suppliers, and manage end-to-end logistics across Electronics, Consumer Goods, and Industrial Supplies.",
  keywords: [
    "China sourcing agent",
    "supply chain",
    "OEM manufacturing",
    "supplier verification",
    "product sourcing",
    "China logistics",
    "procurement",
  ],
  icons: {
    icon: "/enterprise-logo.svg",
  },
  openGraph: {
    title: "Shengsuan Electronic Technology (Heze) Co., Ltd. — China Sourcing & Supply Chain Specialist",
    description:
      "End-to-end China sourcing: from factory audits to door-to-door logistics.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
