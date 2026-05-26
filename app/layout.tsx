import type { Metadata } from "next";
import { Bodoni_Moda, Raleway } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";
import CustomCursor from "@/components/CustomCursor";

const bodoniModa = Bodoni_Moda({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-display",
  style: ["normal", "italic"],
  display: "swap",
});

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "WREN — Oliver Wren, Mayfair London",
  description:
    "Oliver Wren is a London-based couture house founded in 2009, specialising in bespoke commissions, bridal couture, and occasion wear from our Mayfair atelier.",
  keywords: [
    "couture",
    "bespoke tailoring",
    "London fashion",
    "Mayfair",
    "Oliver Wren",
    "bridal couture",
    "occasion wear",
    "fashion atelier",
  ],
  openGraph: {
    title: "WREN — Oliver Wren, Mayfair London",
    description:
      "Couture from Mayfair, London. Bespoke commissions by appointment.",
    type: "website",
    siteName: "Oliver Wren",
  },
  twitter: {
    card: "summary_large_image",
    title: "WREN — Oliver Wren, Mayfair London",
    description:
      "Couture from Mayfair, London. Bespoke commissions by appointment.",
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
      className={`${bodoniModa.variable} ${raleway.variable}`}
      style={{ backgroundColor: "#07070A" }}
    >
      <body className="antialiased">
        <CustomCursor />
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
