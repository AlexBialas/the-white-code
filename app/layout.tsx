import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// =========================================
// THE WHITE CODE — TYPOGRAPHY
// =========================================

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// =========================================
// SEO — METADATA
// =========================================

export const metadata: Metadata = {
  title: {
    default: "THE WHITE CODE | Software Development & Automation",
    template: "%s | THE WHITE CODE",
  },

  description:
    "THE WHITE CODE is an independent technology studio specializing in software development, business automation, system integration and cybersecurity.",

  applicationName: "THE WHITE CODE",

  keywords: [
    "Software Development",
    "Full-Stack Development",
    "Web Applications",
    "Business Automation",
    "API Integration",
    "Cybersecurity",
    "Identity and Access Management",
    "Technology Studio",
  ],

  authors: [
    {
      name: "THE WHITE CODE",
    },
  ],

  creator: "THE WHITE CODE",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "THE WHITE CODE",
    title: "THE WHITE CODE | Software Development & Automation",
    description:
      "Modern software solutions, intelligent automation and security-focused development.",
  },

  twitter: {
    card: "summary_large_image",
    title: "THE WHITE CODE",
    description: "Software Development | Automation | Cybersecurity",
  },
};

// =========================================
// ROOT LAYOUT
// =========================================

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">{children}</body>
    </html>
  );
}
