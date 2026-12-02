"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { LanguageToggle } from "@/components/language-toggle";
import { useLanguage } from "@/components/language";
import { content, profile } from "@/content/site";

export function Nav() {
  const { lang } = useLanguage();
  const t = content[lang];
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`mt-3 flex h-16 max-w-6xl items-center justify-between rounded-2xl px-4 transition-all duration-300 sm:px-5 ${
          scrolled || open
            ? "border border-white/10 bg-[#080a0e]/85 shadow-[0_18px_50px_-24px_rgba(0,0,0,0.9)] backdrop-blur-xl"
            : "border border-transparent bg-transparent"
        }`}
        style={{ marginInline: "max(1rem, calc((100% - 72rem) / 2))" }}
      >
        <a
          href="#top"
          className="group flex items-center gap-3 rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70"
          aria-label={`${profile.name} — home`}
          onClick={() => setOpen(false)}
        >
          <span className="relative grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-emerald-300/90 to-teal-500/80 text-[13px] font-semibold tracking-tight text-emerald-950 shadow-lg shadow-emerald-500/20">
            {profile.initials}
          </span>
          <span className="flex min-w-0 flex-col leading-none">
            <span className="truncate text-sm font-medium tracking-tight text-zinc-100">
              {profile.name}
            </span>
            <span className="eyebrow mt-1 truncate text-[10px] text-zinc-500">{t.nav.role}</span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
          {t.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3.5 py-2 text-[13px] text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />

          <a
            href={`mailto:${profile.email}`}
            className="group hidden items-center gap-1.5 rounded-full border border-emerald-300/25 bg-emerald-300/[0.07] px-4 py-2 text-[13px] font-medium text-emerald-200 transition-colors hover:border-emerald-300/50 hover:bg-emerald-300/[0.13] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/70 md:inline-flex"
          >
            {t.nav.talk}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 transition-colors hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 lg:hidden"
          >
            {open ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      <div
        id="mobile-nav"
        className={`mx-auto overflow-hidden px-4 transition-[max-height,opacity] duration-300 lg:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav
          className="mt-2 flex flex-col gap-1 rounded-2xl border border-white/10 bg-[#080a0e]/95 p-3 backdrop-blur-xl"
          aria-label="Mobile"
        >
          {t.nav.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between rounded-xl px-4 py-3 text-sm text-zinc-300 transition-colors hover:bg-white/[0.06] hover:text-white"
            >
              {link.label}
              <ArrowUpRight className="h-4 w-4 text-zinc-600" />
            </a>
          ))}
          <a
            href={`mailto:${profile.email}`}
            onClick={() => setOpen(false)}
            className="mt-1 flex items-center justify-between rounded-xl bg-emerald-300 px-4 py-3 text-sm font-medium text-emerald-950"
          >
            {t.nav.talk}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </header>
  );
}
