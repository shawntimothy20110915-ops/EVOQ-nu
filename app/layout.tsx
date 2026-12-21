import type { Metadata } from "next";
import { Navbar } from "@/components/shell/navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "EVOQ-ν",
    template: "%s | EVOQ-ν",
  },
  description:
    "EVOQ-ν sketches neutrino detector concepts and checks them against physics.",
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
          <footer className="relative z-10 border-t border-stone-200 px-6 py-8 lg:px-10">
            <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
              <p>EVOQ-ν, a scientific detector design platform.</p>
              <p className="text-xs text-slate-500">
                Open source · physics-checked
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}
