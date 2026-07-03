import type { Metadata } from "next";
import { Inter } from "next/font/google";
import BackToTop from "@/components/layout/BackToTop";
import ConditionalFooter from "@/components/layout/ConditionalFooter";
import Header from "@/components/layout/Header";
import WhatsAppFloat from "@/components/layout/WhatsAppFloat";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "700", "800"],
});

export const metadata: Metadata = {
  title: "KrossLand Global Logistics",
  description:
    "End-to-end freight forwarding, customs clearance & supply chain solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans font-normal">
        <Header />
        <div id="site-main" className="flex-1">
          {children}
        </div>
        <ConditionalFooter />
        <WhatsAppFloat />
        <BackToTop />
      </body>
    </html>
  );
}
