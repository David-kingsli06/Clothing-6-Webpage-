import type { Metadata } from "next";
import { Anton, Inter_Tight } from "next/font/google";
import "./globals.css";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "800"],
  variable: "--font-inter-tight",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Maison Orrel — Art & Clothing, New York",
  description:
    "Maison Orrel is an art and clothing house based in New York City — a meeting of artwork, fashion, music & video.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${interTight.variable} ${anton.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#fbf7f4] text-[#0f0f0f] font-sans overflow-x-hidden selection:bg-[#0f0f0f] selection:text-[#fbf7f4]">
        {children}
      </body>
    </html>
  );
}
