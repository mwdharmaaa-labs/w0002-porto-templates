import type { Metadata } from "next";
import { DM_Sans, Fraunces, Geist_Mono } from "next/font/google";
import { portfolioConfig } from "@/data/portfolio";
import { THEME_STORAGE_KEY } from "@/core/theme/themes";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: portfolioConfig.meta.siteTitle,
  description: portfolioConfig.meta.siteDescription,
};

const themeInitScript = `
(function () {
  try {
    var saved = localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});
    var allowed = ["soft-sage", "monocrom", "default"];
    var theme = allowed.indexOf(saved) >= 0 ? saved : ${JSON.stringify(portfolioConfig.meta.defaultTheme)};
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", ${JSON.stringify(portfolioConfig.meta.defaultTheme)});
  }
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      data-theme={portfolioConfig.meta.defaultTheme}
      suppressHydrationWarning
      className={`${fraunces.variable} ${dmSans.variable} ${geistMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-screen antialiased selection:bg-[var(--bg-pill)] selection:text-[var(--text-primary)]">
        {children}
      </body>
    </html>
  );
}
