import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-outfit",
  weight: ["300", "400", "500", "600", "700"],
});
import VisualEditsMessenger from "../visual-edits/VisualEditsMessenger";
import ErrorReporter from "@/components/ErrorReporter";
import Script from "next/script";

export const metadata: Metadata = {
  metadataBase: new URL("https://cometra.cloud"),
  title: {
    default: "Cometra: POS & Online Store for Your Shop",
    template: "%s | Cometra",
  },
  description:
    "Cometra runs your whole business in one app: POS billing at the counter, your own online store, stock, accounts and profit. Easy to start. No coding needed.",
  keywords: [
    "POS",
    "point of sale",
    "online store",
    "inventory",
    "shop management",
    "bKash",
    "Nagad",
    "delivery",
  ],
  authors: [{ name: "Cometra" }],
  // Favicon / app icons come from src/app/icon.png, src/app/apple-icon.png
  // and src/app/favicon.ico (generated from the root icon.png) — Next.js
  // turns those file conventions into the correct <link rel="icon"> tags.
  openGraph: {
    title: "Cometra: Your Shop, Counter & Website in One App",
    description:
      "Sell at your counter and online. Manage stock, money and orders in one place — with Cometra.",
    siteName: "Cometra",
    url: "https://cometra.cloud",
    type: "website",
    images: [
      {
        url: "/images/logo.png",
        width: 1595,
        height: 338,
        alt: "Cometra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Cometra: POS & Online Store for Your Shop",
    description:
      "Counter billing, online store, stock and accounts in one app. Start easily — no coding needed.",
    images: ["/images/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} antialiased overflow-x-clip`}>
        <ErrorReporter />
        <Script
          src="https://slelguoygbfzlpylpxfs.supabase.co/storage/v1/object/public/scripts//route-messenger.js"
          strategy="afterInteractive"
          data-target-origin="*"
          data-message-type="ROUTE_CHANGE"
          data-include-search-params="true"
          data-only-in-iframe="true"
          data-debug="true"
          data-custom-data='{"appName": "YourApp", "version": "1.0.0", "greeting": "hi"}'
        />
        {children}
      <VisualEditsMessenger />
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-N0YPGSQRBL"
        strategy="afterInteractive"
      />

      <script async src="https://www.googletagmanager.com/gtag/js?id=G-N0YPGSQRBL"></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-N0YPGSQRBL');
          `,
        }}
      />
    </body>
    </html>
  );
}