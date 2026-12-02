"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Asterisk,
  CornerDownRight,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { Nav } from "@/components/nav";
import { useLanguage } from "@/components/language";
import { FacebookIcon } from "@/components/brand-icons";
import { content, profile, type Project } from "@/content/site";

const techStack = [
  "React",
  "Express",
  "TypeScript",
  "Tailwind CSS",
  "MongoDB",
  "Node.js",
  "Git",
  "REST API",
];

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <p className="eyebrow flex items-center gap-3 text-[11px] text-emerald-300/80">
      <span className="font-mono text-zinc-600">{index}</span>
      <span className="h-px w-8 bg-gradient-to-r from-emerald-300/50 to-transparent" />
      <span>{children}</span>
    </p>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const featured = Boolean(project.featured);

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer"
      className={`card-glow group relative overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.02] transition-all duration-300 hover:-translate-y-1 hover:border-white/[0.16] hover:bg-white/[0.035] hover:shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] ${
        featured ? "md:col-span-2 md:grid md:grid-cols-[1.08fr_0.92fr]" : "flex flex-col"
      }`}
    >
      <div
        aria-hidden
        className={`relative overflow-hidden ${
          featured
            ? "min-h-[230px] border-b border-white/[0.06] md:order-last md:min-h-full md:border-b-0 md:border-l"
            : "h-44 border-b border-white/[0.06]"
        }`}
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${project.accent}`} />
        <div className="absolute inset-0 grid-bg opacity-70" />
        <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full border border-white/[0.12]" />
        <div className="absolute -right-2 top-8 h-32 w-32 rounded-full border border-white/[0.1]" />
        <div className="absolute bottom-5 left-6 font-display text-6xl text-white/[0.16]">
          0{index + 1}
        </div>
        <div className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/[0.05] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4 text-white/80" />
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center justify-between gap-4">
          <span className="eyebrow text-[11px] text-zinc-500">{project.year}</span>
          <ArrowUpRight className="h-4 w-4 text-zinc-600 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-emerald-300" />
        </div>

        <h3 className="mt-3 text-xl font-medium tracking-tight text-zinc-100">{project.title}</h3>
        <p className="mt-1 text-sm text-emerald-200/80">{project.tagline}</p>
        <p className="mt-4 max-w-prose text-[13.5px] leading-6 text-zinc-400">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap gap-2 pt-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-400"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export default function Home() {
  const { lang } = useLanguage();
  const t = content[lang];
  const [year, setYear] = useState(2026);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip">
      <div aria-hidden className="noise pointer-events-none fixed inset-0 z-[60]" />
      <Nav />

      <main className="relative">
        {/* ------------------------------- Hero ------------------------------- */}
        <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40 lg:pb-28">
          <div aria-hidden className="grid-bg pointer-events-none absolute inset-x-0 top-0 h-[720px]" />
          <div
            aria-hidden
            className="animate-drift pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-emerald-500/[0.13] blur-[130px]"
          />
          <div
            aria-hidden
            className="animate-drift pointer-events-none absolute -right-24 top-40 h-[360px] w-[360px] rounded-full bg-sky-500/[0.12] blur-[110px] [animation-delay:-6s]"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
            <div className="animate-fade-up">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-2.5 pr-4 backdrop-blur-sm">
                <span className="relative grid h-4 w-4 place-items-center">
                  <span className="animate-pulse-ring h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <span className="text-[12px] text-zinc-300">{t.hero.badge}</span>
              </div>

              <h1 className="mt-7 text-[2.75rem] leading-[1.02] tracking-[-0.035em] text-zinc-100 sm:text-6xl lg:text-[4.35rem]">
                <span className="block">{t.hero.greeting}</span>
                <span className="block">
                  {t.hero.line1}{" "}
                  <em className="font-display text-gradient font-normal italic">{t.hero.accent}</em>
                </span>
                <span className="block text-zinc-500">{t.hero.line2}</span>
              </h1>

              <p className="mt-7 max-w-lg text-[15px] leading-7 text-zinc-400">{t.hero.intro}</p>

              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full bg-emerald-300 px-5 py-3 text-[13.5px] font-semibold text-emerald-950 transition-all hover:bg-emerald-200 hover:shadow-[0_0_30px_-6px_rgba(110,231,183,0.6)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#07080a]"
                >
                  {t.hero.ctaWork}
                  <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.03] px-5 py-3 text-[13.5px] font-medium text-zinc-200 transition-colors hover:border-white/25 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300/60"
                >
                  {t.hero.ctaContact}
                  <ArrowRight className="h-4 w-4 text-zinc-500" />
                </a>
              </div>

              <div className="mt-9 flex items-center gap-2">
                {profile.socials.map(({ label, href, icon: Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.09] bg-white/[0.025] text-zinc-400 transition-all hover:-translate-y-0.5 hover:border-emerald-300/30 hover:text-emerald-200"
                  >
                    <Icon className="h-[17px] w-[17px]" />
                  </a>
                ))}
                <a
                  href={`mailto:${profile.email}`}
                  aria-label={t.hero.emailLabel}
                  className="grid h-10 w-10 place-items-center rounded-xl border border-white/[0.09] bg-white/[0.025] text-zinc-400 transition-all hover:-translate-y-0.5 hover:border-emerald-300/30 hover:text-emerald-200"
                >
                  <Mail className="h-[17px] w-[17px]" />
                </a>
                <span className="ml-2 hidden font-mono text-[11px] text-zinc-600 sm:block">
                  {t.hero.location}
                </span>
              </div>
            </div>

            {/* Profile card */}
            <div className="relative mx-auto w-full max-w-[380px] animate-fade-up [animation-delay:180ms]">
              <div
                aria-hidden
                className="absolute -inset-8 rounded-[48px] bg-gradient-to-br from-emerald-400/[0.16] via-teal-400/[0.06] to-sky-500/[0.12] blur-2xl"
              />

              <div
                aria-hidden
                className="animate-float absolute -left-5 top-14 z-10 hidden items-center gap-2 rounded-2xl border border-white/10 bg-[#0b0e13]/90 px-3.5 py-2.5 shadow-xl shadow-black/40 backdrop-blur-md sm:flex"
              >
                <span className="grid h-6 w-6 place-items-center rounded-md bg-[#3178c6] text-[10px] font-bold text-white">
                  TS
                </span>
                <span className="font-mono text-[11px] text-zinc-300">TypeScript</span>
              </div>

              <div
                aria-hidden
                className="animate-float-slow absolute -right-4 bottom-20 z-10 hidden items-center gap-2 rounded-2xl border border-white/10 bg-[#0b0e13]/90 px-3.5 py-2.5 shadow-xl shadow-black/40 backdrop-blur-md sm:flex"
              >
                <span className="grid h-6 w-6 place-items-center rounded-md bg-[#00ed64] text-[10px] font-bold text-[#001e2b]">
                  M
                </span>
                <span className="font-mono text-[11px] text-zinc-300">MongoDB</span>
              </div>

              <div className="glass-strong relative rounded-[30px] p-6 shadow-[0_40px_90px_-40px_rgba(0,0,0,1)]">
                <div className="flex items-start justify-between">
                  <div className="relative">
                    <div
                      aria-hidden
                      className="absolute -inset-1 rounded-[24px] bg-gradient-to-br from-emerald-300 via-teal-400 to-sky-500 opacity-70 blur-[3px]"
                    />
                    <div className="relative grid h-[74px] w-[74px] place-items-center overflow-hidden rounded-[20px] border border-white/20 bg-[#0a0d12]">
                      {profile.avatar ? (
                        <Image
                          src={profile.avatar}
                          alt={profile.name}
                          width={148}
                          height={148}
                          unoptimized
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <span className="font-display text-gradient text-[30px] leading-none">
                          {profile.initials}
                        </span>
                      )}
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/20 bg-emerald-300/[0.08] px-2.5 py-1 text-[10.5px] font-medium text-emerald-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {t.hero.online}
                  </span>
                </div>

                <h2 className="mt-5 text-lg font-medium tracking-tight text-zinc-100">
                  {profile.name}
                </h2>
                <p className="mt-0.5 text-[13px] text-zinc-400">{t.nav.role}</p>

                <p className="mt-4 flex items-center gap-1.5 text-[12px] text-zinc-500">
                  <MapPin className="h-3.5 w-3.5" />
                  {t.hero.location}
                </p>

                <div className="my-5 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

                <div className="grid grid-cols-3 gap-2">
                  {t.hero.stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="font-display text-2xl text-zinc-100">{stat.value}</div>
                      <div className="mt-1 text-[10px] leading-tight text-zinc-500">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-2">
                  <a
                    href={profile.links.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/[0.08] bg-white/[0.03] text-[11px] text-zinc-300 transition-colors hover:border-emerald-300/25 hover:bg-emerald-300/[0.07] hover:text-emerald-200"
                  >
                    <FacebookIcon className="h-3.5 w-3.5" />
                    {t.hero.facebookLabel}
                  </a>
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex h-9 flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-300 text-[11px] font-medium text-emerald-950 transition-colors hover:bg-emerald-200"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    {t.hero.emailLabel}
                  </a>
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5">
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-300/80" />
                  <p className="truncate text-[11px] text-zinc-500">
                    {t.hero.currentLabel}{" "}
                    <span className="text-zinc-300">{t.hero.currentValue}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ----------------------------- Tech marquee ----------------------------- */}
        <div className="relative border-y border-white/[0.06] bg-white/[0.012]">
          <div className="mask-fade-x overflow-hidden py-5">
            <div className="animate-marquee flex w-max">
              {[0, 1].map((copy) => (
                <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
                  {techStack.map((tech) => (
                    <span key={tech} className="flex items-center">
                      <span className="px-7 font-mono text-[12px] uppercase tracking-[0.2em] text-zinc-500">
                        {tech}
                      </span>
                      <Asterisk className="h-3 w-3 text-emerald-300/40" />
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* -------------------------------- About -------------------------------- */}
        <section id="about" data-reveal className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-14 lg:grid-cols-[1fr_0.95fr] lg:gap-20">
              <div>
                <SectionLabel index="01">{t.about.label}</SectionLabel>
                <h2 className="mt-6 max-w-md text-4xl leading-[1.05] tracking-[-0.03em] text-zinc-100 sm:text-5xl">
                  {t.about.titleBefore}{" "}
                  <em className="font-display text-gradient font-normal italic">
                    {t.about.titleAccent}
                  </em>{" "}
                  {t.about.titleAfter}
                </h2>

                <div className="mt-7 space-y-5 text-[14.5px] leading-7 text-zinc-400">
                  {t.about.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-9">
                  <p className="eyebrow text-[10.5px] text-zinc-500">{t.about.nowLabel}</p>
                  <ul className="mt-4 space-y-2.5">
                    {t.about.now.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] text-zinc-300"
                      >
                        <CornerDownRight className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300/60" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="relative lg:pt-16">
                <div
                  aria-hidden
                  className="absolute -inset-6 rounded-[40px] bg-gradient-to-br from-emerald-400/[0.07] via-transparent to-sky-500/[0.07] blur-2xl"
                />
                <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#080b10] shadow-2xl shadow-black/50">
                  <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.02] px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]/80" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]/80" />
                    </div>
                    <span className="font-mono text-[10.5px] text-zinc-600">
                      tamim@portfolio — zsh
                    </span>
                  </div>

                  <div className="space-y-5 p-6 font-mono text-[12.5px] leading-6">
                    <div>
                      <p>
                        <span className="text-emerald-300">$</span>{" "}
                        <span className="text-zinc-300">whoami</span>
                      </p>
                      <p className="mt-1 text-zinc-500">{t.about.terminal.whoami}</p>
                    </div>
                    <div>
                      <p>
                        <span className="text-emerald-300">$</span>{" "}
                        <span className="text-zinc-300">cat stack.json</span>
                      </p>
                      <pre className="mt-1 overflow-x-auto text-zinc-500">
{`{
  "frontend": ["react", "typescript", "tailwind"],
  "backend":  ["node", "express", "mongodb"],
  "tools":    ["git", "postman", "vercel"]
}`}
                      </pre>
                    </div>
                    <div>
                      <p>
                        <span className="text-emerald-300">$</span>{" "}
                        <span className="text-zinc-300">cat philosophy.txt</span>
                      </p>
                      <p className="mt-1 text-zinc-500">
                        &quot;{t.about.terminal.quote}&quot;
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-emerald-300">$</span>
                      <span className="h-4 w-[7px] animate-pulse bg-emerald-300/80" />
                    </div>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5">
                    <p className="eyebrow text-[10px] text-zinc-600">{t.about.basedLabel}</p>
                    <p className="mt-1 text-[13px] text-zinc-300">{t.about.basedValue}</p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3.5">
                    <p className="eyebrow text-[10px] text-zinc-600">{t.about.timezoneLabel}</p>
                    <p className="mt-1 text-[13px] text-zinc-300">{t.about.timezoneValue}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------- Work -------------------------------- */}
        <section id="work" data-reveal className="relative py-24 sm:py-32">
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-0 h-px w-[80%] -translate-x-1/2 bg-gradient-to-r from-transparent via-white/10 to-transparent"
          />
          <div className="mx-auto max-w-6xl px-6">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <div>
                <SectionLabel index="02">{t.work.label}</SectionLabel>
                <h2 className="mt-6 max-w-xl text-4xl leading-[1.05] tracking-[-0.03em] text-zinc-100 sm:text-5xl">
                  {t.work.titleBefore}{" "}
                  <em className="font-display text-gradient font-normal italic">
                    {t.work.titleAccent}
                  </em>
                  {t.work.titleAfter}
                </h2>
              </div>
              <a
                href={profile.links.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 pb-1 text-[13px] text-zinc-400 transition-colors hover:text-emerald-200"
              >
                {t.work.more}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>

            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {t.work.projects.map((project, index) => (
                <ProjectCard key={project.title} project={project} index={index} />
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------- Skills ------------------------------- */}
        <section id="skills" data-reveal className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-xl">
              <SectionLabel index="03">{t.skills.label}</SectionLabel>
              <h2 className="mt-6 text-4xl leading-[1.05] tracking-[-0.03em] text-zinc-100 sm:text-5xl">
                {t.skills.titleBefore}{" "}
                <em className="font-display text-gradient font-normal italic">
                  {t.skills.titleAccent}
                </em>{" "}
                {t.skills.titleAfter}
              </h2>
              <p className="mt-5 text-[14.5px] leading-7 text-zinc-400">{t.skills.intro}</p>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.skills.groups.map((group) => (
                <div
                  key={group.title}
                  className="card-glow group relative rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-white/[0.14] hover:bg-white/[0.03]"
                >
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-300/90">
                      <group.icon className="h-[18px] w-[18px]" />
                    </span>
                    <h3 className="text-[15px] font-medium text-zinc-100">{group.title}</h3>
                  </div>
                  <p className="mt-4 text-[13px] leading-6 text-zinc-500">{group.blurb}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-white/[0.07] bg-white/[0.03] px-2.5 py-1.5 font-mono text-[10.5px] text-zinc-400"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------ Education ------------------------------ */}
        <section id="education" data-reveal className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div className="lg:sticky lg:top-32 lg:self-start">
                <SectionLabel index="04">{t.education.label}</SectionLabel>
                <h2 className="mt-6 text-4xl leading-[1.05] tracking-[-0.03em] text-zinc-100 sm:text-5xl">
                  {t.education.titleBefore}{" "}
                  <em className="font-display text-gradient font-normal italic">
                    {t.education.titleAccent}
                  </em>{" "}
                  {t.education.titleAfter}
                </h2>
                <p className="mt-5 max-w-sm text-[14.5px] leading-7 text-zinc-400">
                  {t.education.intro}
                </p>
              </div>

              <ol className="relative space-y-10 border-l border-white/[0.08] pl-7 sm:pl-9">
                {t.education.entries.map((entry, index) => (
                  <li key={entry.role} className="relative">
                    <span
                      aria-hidden
                      className={`absolute -left-[35px] top-1.5 grid h-[15px] w-[15px] place-items-center rounded-full border sm:-left-[43px] ${
                        index === 0
                          ? "border-emerald-300/50 bg-emerald-300/[0.12]"
                          : "border-white/15 bg-[#0b0e13]"
                      }`}
                    >
                      <span
                        className={`h-[5px] w-[5px] rounded-full ${
                          index === 0 ? "bg-emerald-300" : "bg-zinc-600"
                        }`}
                      />
                    </span>

                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="eyebrow text-[11px] text-emerald-300/70">
                        {entry.period}
                      </span>
                      {entry.location ? (
                        <span className="eyebrow text-[11px] text-zinc-600">
                          · {entry.location}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="mt-2 text-lg font-medium tracking-tight text-zinc-100">
                      {entry.role}
                    </h3>
                    <p className="text-[13px] text-zinc-400">{entry.org}</p>
                    <p className="mt-3 max-w-xl text-[13.5px] leading-6 text-zinc-500">
                      {entry.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* --------------------------------- Now --------------------------------- */}
        <section data-reveal className="relative py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-6">
            <div className="mb-10">
              <SectionLabel index="05">{t.now.label}</SectionLabel>
              <h2 className="mt-5 text-3xl leading-[1.05] tracking-[-0.03em] text-zinc-100 sm:text-4xl">
                {t.now.titleBefore}{" "}
                <em className="font-display text-gradient font-normal italic">
                  {t.now.titleAccent}
                </em>{" "}
                {t.now.titleAfter}
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {t.now.cards.map((card) => (
                <div
                  key={card.title}
                  className="card-glow rounded-3xl border border-white/[0.08] bg-white/[0.02] p-6 transition-colors hover:border-white/[0.14] hover:bg-white/[0.03]"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-300/15 bg-emerald-300/[0.07] text-emerald-300/90">
                    <card.icon className="h-[18px] w-[18px]" />
                  </span>
                  <h3 className="mt-5 text-[15px] font-medium text-zinc-100">{card.title}</h3>
                  <p className="mt-2 text-[13px] leading-6 text-zinc-500">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* -------------------------------- Contact -------------------------------- */}
        <section id="contact" data-reveal className="relative py-24 sm:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <div className="relative overflow-hidden rounded-[32px] border border-white/[0.1] bg-[#080b10] px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
              <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 opacity-80" />
              <div
                aria-hidden
                className="animate-drift pointer-events-none absolute -right-24 -top-32 h-[380px] w-[380px] rounded-full bg-emerald-500/[0.14] blur-[110px]"
              />
              <div
                aria-hidden
                className="animate-drift pointer-events-none absolute -bottom-40 -left-20 h-[320px] w-[320px] rounded-full bg-sky-500/[0.12] blur-[110px] [animation-delay:-8s]"
              />

              <div className="relative">
                <SectionLabel index="06">{t.contact.label}</SectionLabel>
                <h2 className="mt-6 max-w-2xl text-4xl leading-[1.02] tracking-[-0.03em] text-zinc-100 sm:text-5xl lg:text-6xl">
                  {t.contact.titleBefore}{" "}
                  <em className="font-display text-gradient font-normal italic">
                    {t.contact.titleAccent}
                  </em>
                  {t.contact.titleAfter ? ` ${t.contact.titleAfter}` : ""}
                </h2>
                <p className="mt-6 max-w-lg text-[14.5px] leading-7 text-zinc-400">
                  {t.contact.text}
                </p>

                <div className="mt-9 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-emerald-300 px-5 py-3 text-[13.5px] font-semibold text-emerald-950 transition-all hover:bg-emerald-200 hover:shadow-[0_0_34px_-6px_rgba(110,231,183,0.65)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-200 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080b10]"
                  >
                    <Mail className="h-4 w-4" />
                    {profile.email}
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  <a
                    href={profile.links.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={t.hero.facebookLabel}
                    className="grid h-11 w-11 place-items-center rounded-full border border-white/[0.12] bg-white/[0.03] text-zinc-400 transition-colors hover:border-emerald-300/30 hover:text-emerald-200"
                  >
                    <FacebookIcon className="h-[17px] w-[17px]" />
                  </a>
                </div>

                <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/[0.07] pt-6 font-mono text-[11px] text-zinc-500">
                  <span className="inline-flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-emerald-300/70" />
                    {t.contact.location}
                  </span>
                  <span className="inline-flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    {t.contact.availability}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* -------------------------------- Footer -------------------------------- */}
        <footer className="relative border-t border-white/[0.06] py-10">
          <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 sm:flex-row">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-emerald-300/90 to-teal-500/80 text-[11px] font-semibold text-emerald-950">
                {profile.initials}
              </span>
              <p className="text-[12px] text-zinc-500">
                © {year} {t.footer.name}. {t.footer.built}
              </p>
            </div>
            <a
              href="#top"
              className="group inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] px-4 py-2 text-[12px] text-zinc-400 transition-colors hover:border-emerald-300/30 hover:text-emerald-200"
            >
              {t.footer.backToTop}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
