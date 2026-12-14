import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getMessages, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";

import { routing } from "@/i18n/routing";
import "../globals.css";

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
// STATIC LOCALES
// =========================================

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

// =========================================
// SEO — LOCALIZED METADATA
// =========================================

const openGraphLocales: Record<string, string> = {
  en: "en_US",
  de: "de_DE",
  pl: "pl_PL",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "Metadata",
  });

  return {
    title: {
      default: t("title"),
      template: "%s | THE WHITE CODE",
    },

    description: t("description"),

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

    alternates: {
      canonical: `/${locale}`,
      languages: {
        en: "/en",
        de: "/de",
        pl: "/pl",
      },
    },

    openGraph: {
      type: "website",
      locale: openGraphLocales[locale],
      siteName: "THE WHITE CODE",
      title: t("title"),
      description: t("description"),
    },

    twitter: {
      card: "summary_large_image",
      title: t("title"),
      description: t("description"),
    },
  };
}

// =========================================
// ROOT LAYOUT
// =========================================

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen flex flex-col antialiased">
        <NextIntlClientProvider messages={messages}>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
