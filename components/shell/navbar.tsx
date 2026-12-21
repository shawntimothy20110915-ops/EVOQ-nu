import Link from "next/link";
import { Orbit } from "lucide-react";
import { navLinks } from "@/lib/constants";

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-stone-200 bg-[rgba(244,241,236,0.9)] backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4 lg:px-10">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex size-11 items-center justify-center rounded-full border border-teal-200 bg-teal-50 text-teal-800">
            <Orbit className="size-5" />
          </span>
          <span className="flex flex-col">
            <span className="text-lg font-semibold text-slate-900">
              EVOQ-ν
            </span>
            <span className="text-xs text-slate-500">
              Neutrino detector design
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-full px-4 py-2 text-sm text-slate-600 transition hover:bg-stone-200 hover:text-slate-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
