import type { Metadata } from "next";
import { Navbar } from "@/components/shell/navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "EVOQ-ν",
    template: "%s | EVOQ-ν",
  },
  description:
    "EVOQ-ν turns structured detector briefs into premium neutrino ecosystem concepts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth">
      <body
        suppressHydrationWarning
        className="min-h-full bg-[var(--background)] text-[var(--foreground)]"
      >
        <div className="page-bg" />
        <div className="page-grid" />
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="relative z-10 flex-1">{children}</main>
          <footer className="relative z-10 border-t border-white/10 px-6 py-8 lg:px-10">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
              <p>EVOQ-ν, a scientific detector design platform.</p>
              <p className="font-mono text-xs uppercase tracking-[0.28em] text-slate-500">
                Private inference · Vercel-ready
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
