import type { Metadata } from "next";
import "./globals.css";
import BackgroundGrid from "@/components/layout/BackgroundGrid";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ThemeProvider } from "@/components/theme/ThemeProvider";

export const metadata: Metadata = {
  title: "Sadman Sakib Radh | Full-Stack Software Engineer & ERP Architect",
  description:
    "Production portfolio of Sadman Sakib Radh. Specializing in enterprise ERP architectures, 40s to 1s ledger query optimizations, concurrency-safe payment workflows, and resilient full-stack systems with Laravel, Vue.js, React, Next.js, and PostgreSQL — backed by strong algorithmic problem solving.",
  keywords: [
    "Sadman Sakib Radh",
    "Full-Stack Software Engineer",
    "Laravel Developer",
    "Vue.js",
    "React",
    "Next.js",
    "PostgreSQL Optimization",
    "Problem Solving",
    "System Architecture",
  ],
  authors: [{ name: "Sadman Sakib Radh", url: "https://github.com/Sakib-Radh" }],
  creator: "Sadman Sakib Radh",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://sakibradh.dev",
    title: "Sadman Sakib Radh | Full-Stack Software Engineer & ERP Architect",
    description:
      "Full-stack software engineer with 5+ years of experience architecting enterprise ERP systems, sub-second financial ledgers, and zero-race-condition payment engines.",
    siteName: "Sadman Sakib Radh Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sadman Sakib Radh | Full-Stack Software Engineer",
    description:
      "Enterprise ERP systems, high-volume database query optimization, and resilient web platforms.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const savedTheme = localStorage.getItem('portfolio-theme');
                if (savedTheme === 'light') {
                  document.documentElement.classList.add('light');
                  document.documentElement.classList.remove('dark');
                } else if (savedTheme === 'dark') {
                  document.documentElement.classList.add('dark');
                  document.documentElement.classList.remove('light');
                } else {
                  document.documentElement.classList.add('light');
                    document.documentElement.classList.remove('dark');
                }
              } catch (_) {}
            `,
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <ThemeProvider>
          <BackgroundGrid />
          <Navbar />
          <main className="flex-1 z-10 relative">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
