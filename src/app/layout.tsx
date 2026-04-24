import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body className="max-w-prose mx-auto px-6 py-16">
        {children}
      </body>
    </html>
  );
}
