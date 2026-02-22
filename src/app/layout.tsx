import type { Metadata } from "next";
import { Urbanist } from "next/font/google";
import "./globals.css";

const urbanist = Urbanist({ subsets: ["latin"], weight: ["400", "600", "700"], variable: "--font-urbanist" });

export const metadata: Metadata = {
  title: "Wealthometer | WealthUp",
  description: "Your personalized wealth score and roadmap",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={urbanist.variable}>
      <body className="min-h-screen bg-wealthup-dark font-sans">{children}</body>
    </html>
  );
}
