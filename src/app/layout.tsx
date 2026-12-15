import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { ThemeProvider } from "@/components/theme-provider";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") ||
  "https://artha-website-devkumar.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Artha — Personal Finance & Ledger Tracker",
  description: "Track your personal finances, ledgers, and wealth growth seamlessly with Artha.",
  openGraph: {
    title: "Artha — Personal Finance & Ledger Tracker",
    description: "Track your personal finances, ledgers, and wealth growth seamlessly with Artha.",
    url: "/",
    siteName: "Artha",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Artha — Personal Finance & Ledger Tracker",
    description: "Track your personal finances, ledgers, and wealth growth seamlessly with Artha.",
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
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
