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
      <body className="mx-auto px-5 sm:px-8 py-10 sm:py-16 font-sans max-w-2xl md:max-w-3xl lg:max-w-4xl xl:max-w-5xl">
        <nav className="flex justify-between items-center mb-12 sm:mb-20 animate-fade-up">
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
