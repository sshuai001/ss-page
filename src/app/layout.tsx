import type { Metadata } from "next";
import Link from "next/link";
import { Instrument_Serif, DM_Sans } from "next/font/google";
import ThemeToggle from "@/components/ThemeToggle";
import "./globals.css";

const instrument = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
});

const dm = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SS",
  description: "Personal homepage",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${instrument.variable} ${dm.variable}`}>
      <body className="max-w-prose mx-auto px-6 py-16 font-sans">
        <nav className="flex justify-between items-center mb-20 animate-fade-up">
          <Link
            href="/"
            className="font-serif text-2xl italic tracking-tight hover:opacity-70 transition-opacity"
          >
            SS
          </Link>
          <div className="flex items-center gap-8">
            <Link
              href="/"
              className="text-sm text-ink-muted dark:text-navy-muted hover:text-ink dark:hover:text-[#e8e6e1] transition-colors"
            >
              Home
            </Link>
            <Link
              href="/blog"
              className="text-sm text-ink-muted dark:text-navy-muted hover:text-ink dark:hover:text-[#e8e6e1] transition-colors"
            >
              Blog
            </Link>
            <ThemeToggle />
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
