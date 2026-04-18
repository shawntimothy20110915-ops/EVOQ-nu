import Link from "next/link";
import { Orbit } from "lucide-react";
import { navLinks } from "@/lib/constants";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/8 bg-[rgba(4,8,22,0.45)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full border border-cyan-300/25 bg-cyan-300/10 text-cyan-200">
            <Orbit className="size-5" />
          </span>
          <span className="flex flex-col">
            <span className="font-display text-xl tracking-tight text-white">
              EVOQ-ν
            </span>
            <span className="font-mono text-[0.63rem] uppercase tracking-[0.32em] text-slate-400">
              Detector ecosystems
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/6 hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
