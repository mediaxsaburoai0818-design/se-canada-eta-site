import type { Metadata } from "next";
import { Noto_Sans } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

const notoSans = Noto_Sans({
  variable: "--font-noto-sans",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = {
  title: {
    default: "Canada eTA Online 2026 | Steg-för-steg-ansökningsguide på svenska",
    template: "%s ‐ Canada eTA Online",
  },
  description:
    "Komplett guide om Canada eTA 2026 på svenska. Avgift 7 CAD, giltighet upp till 5 år eller tills passet upphör. Beslut vanligtvis inom några minuter, ansökan rekommenderas före avresa.",
  keywords:
    "Canada eTA, Canada eTA 2026, Kanada, electronic Travel Authorization, eTA-ansökan, Sverige, avgift 7 CAD",
  robots: { index: true, follow: true },
  openGraph: {
    title: "Canada eTA Online 2026 | Steg-för-steg-ansökningsguide på svenska",
    description:
      "Komplett guide om Canada eTA 2026 på svenska. Avgift 7 CAD, giltighet upp till 5 år eller tills passet upphör. Beslut vanligtvis inom några minuter, ansökan rekommenderas före avresa.",
    locale: "sv_SE",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" className={`${notoSans.variable} h-full antialiased`}>
      <head>
        <meta
          httpEquiv="Cache-Control"
          content="no-cache, no-store, must-revalidate"
        />
        <meta httpEquiv="Pragma" content="no-cache" />
        <meta httpEquiv="Expires" content="0" />
      </head>
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
