"use client";

import { useLanguage } from "@/components/language";
import type { Lang } from "@/content/site";

const options: { code: Lang; label: string; className: string }[] = [
  { code: "en", label: "EN", className: "font-mono" },
  { code: "bn", label: "বাংলা", className: "font-bengali" },
];

export function LanguageToggle() {
  const { lang, setLang } = useLanguage();

  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center rounded-full border border-white/10 bg-white/[0.03] p-0.5"
    >
      {options.map((option) => {
        const active = lang === option.code;
        return (
          <button
            key={option.code}
            type="button"
            onClick={() => setLang(option.code)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1.5 text-[10.5px] leading-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60 ${
              option.className
            } ${
              active
                ? "bg-emerald-300/90 text-emerald-950"
                : "text-zinc-400 hover:text-zinc-100"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
