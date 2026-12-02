import type { ComponentType } from "react";
import { Code2, Palette, Server, Sparkles, Wrench } from "lucide-react";
import { FacebookIcon } from "@/components/brand-icons";

export type IconComponent = ComponentType<{ className?: string }>;

export type Lang = "en" | "bn";

export type Project = {
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  year: string;
  href: string;
  accent: string;
  featured?: boolean;
};

export type SkillGroup = {
  title: string;
  icon: IconComponent;
  blurb: string;
  items: string[];
};

export type TimelineEntry = {
  role: string;
  org: string;
  period: string;
  location?: string;
  description: string;
};

export type NowCard = {
  title: string;
  text: string;
  icon: IconComponent;
};

export type SiteContent = {
  nav: {
    links: { label: string; href: string }[];
    talk: string;
    role: string;
    languageLabel: string;
  };
  hero: {
    badge: string;
    greeting: string;
    line1: string;
    accent: string;
    line2: string;
    intro: string;
    ctaWork: string;
    ctaContact: string;
    stats: { value: string; label: string }[];
    online: string;
    currentLabel: string;
    currentValue: string;
    location: string;
    emailLabel: string;
    facebookLabel: string;
  };
  about: {
    label: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    bio: string[];
    nowLabel: string;
    now: string[];
    basedLabel: string;
    basedValue: string;
    timezoneLabel: string;
    timezoneValue: string;
    terminal: { whoami: string; quote: string };
  };
  work: {
    label: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    more: string;
    projects: Project[];
  };
  skills: {
    label: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    intro: string;
    groups: SkillGroup[];
  };
  education: {
    label: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    intro: string;
    entries: TimelineEntry[];
  };
  now: {
    label: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    cards: NowCard[];
  };
  contact: {
    label: string;
    titleBefore: string;
    titleAccent: string;
    titleAfter: string;
    text: string;
    emailLabel: string;
    location: string;
    availability: string;
  };
  footer: { name: string; built: string; backToTop: string };
};

export const facebook = "https://www.facebook.com/share/1FgLhWCA1E/";

export const profile = {
  name: "Tamim Iqbal",
  firstName: "Tamim",
  initials: "TI",
  email: "mddevttx@gmail.com",
  avatar: "/avatar.jpg",
  links: {
    facebook,
    github: "https://github.com/mdtxx",
  },
  socials: [{ label: "Facebook", href: facebook, icon: FacebookIcon }],
};

export const content: Record<Lang, SiteContent> = {
  en: {
    nav: {
      links: [
        { label: "Projects", href: "#work" },
        { label: "About", href: "#about" },
        { label: "Skills", href: "#skills" },
        { label: "Education", href: "#education" },
        { label: "Contact", href: "#contact" },
      ],
      talk: "Let's talk",
      role: "Student & Web Developer",
      languageLabel: "Language",
    },
    hero: {
      badge: "Student · Learning by building",
      greeting: "Hi, I'm Tamim.",
      line1: "I build",
      accent: "delightful",
      line2: "things for the web.",
      intro:
        "A student from Bangladesh who loves building for the web. I turn small ideas into working products with React, Express and MongoDB.",
      ctaWork: "See my projects",
      ctaContact: "Get in touch",
      stats: [
        { value: "MERN", label: "Learning stack" },
        { value: "5+", label: "Practice projects" },
        { value: "TI", label: "Student" },
      ],
      online: "Online",
      currentLabel: "Currently building",
      currentValue: "Aurora",
      location: "Bangladesh",
      emailLabel: "Email me",
      facebookLabel: "Facebook",
    },
    about: {
      label: "About",
      titleBefore: "Curious by default.",
      titleAccent: "Learning",
      titleAfter: "by building.",
      bio: [
        "I'm Tamim, a student who fell in love with building for the web. Most of my time goes into turning small ideas into working apps — from the first sketch to the last API route.",
        "I've been learning the MERN stack: React on the front end, Express and MongoDB on the back, TypeScript and Tailwind in between. I don't take client work right now — I'm focused on my studies and getting a little better with every project.",
      ],
      nowLabel: "Right now",
      now: [
        "Building side projects alongside my studies",
        "Getting more comfortable with Express & MongoDB",
        "Sharing what I learn as I go",
      ],
      basedLabel: "Based in",
      basedValue: "Bangladesh",
      timezoneLabel: "Timezone",
      timezoneValue: "GMT+6 · flexible",
      terminal: {
        whoami: "student · web developer · bangladesh",
        quote: "Build small. Learn fast. Stay curious.",
      },
    },
    work: {
      label: "Selected work",
      titleBefore: "Some things I've",
      titleAccent: "built",
      titleAfter: ".",
      more: "More on GitHub",
      projects: [
        {
          title: "Aurora",
          tagline: "Landing page for an AI writing workspace",
          description:
            "A dark, editorial landing page with an oversized serif accent, editor preview, pricing tiers and scroll-reveal motion. Plain HTML, CSS and JavaScript.",
          tags: ["HTML", "CSS", "JavaScript", "Responsive"],
          year: "2026",
          href: "https://aurora-henna-eight.vercel.app",
          accent: "from-emerald-400/25 via-teal-400/10 to-transparent",
          featured: true,
        },
        {
          title: "Orbit",
          tagline: "A calm task manager for small days",
          description:
            "A keyboard-friendly task app with filters, a progress ring, light/dark themes and local persistence. No accounts, no backend.",
          tags: ["JavaScript", "CSS", "localStorage", "UX"],
          year: "2026",
          href: "https://orbit-gold-sigma.vercel.app",
          accent: "from-amber-400/25 via-orange-500/10 to-transparent",
        },
        {
          title: "Echo",
          tagline: "A tiny cosmic memory game",
          description:
            "A 4×4 memory game with 3D card flips, a live timer and a saved best score. Built to practise state and animation.",
          tags: ["JavaScript", "CSS", "Animation", "Game"],
          year: "2026",
          href: "https://echo-nine-green.vercel.app",
          accent: "from-violet-400/25 via-fuchsia-500/10 to-transparent",
        },
      ],
    },
    skills: {
      label: "Toolkit",
      titleBefore: "A small,",
      titleAccent: "sharp",
      titleAfter: "toolkit.",
      intro:
        "A few tools I've been learning and reaching for in my own projects.",
      groups: [
        {
          title: "Frontend",
          icon: Code2,
          blurb: "Interfaces that feel quick, calm and obvious.",
          items: ["React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML/CSS"],
        },
        {
          title: "Backend",
          icon: Server,
          blurb: "APIs and data models that stay boring in a good way.",
          items: ["Node.js", "Express", "MongoDB", "Mongoose", "REST API"],
        },
        {
          title: "Tools",
          icon: Wrench,
          blurb: "Build it, test it, ship it — without the fuss.",
          items: ["Git", "GitHub", "VS Code", "Postman", "Vercel"],
        },
      ],
    },
    education: {
      label: "Education",
      titleBefore: "A student's",
      titleAccent: "path",
      titleAfter: "so far.",
      intro: "Studying and building, side by side.",
      entries: [
        {
          role: "Student",
          org: "School / College",
          period: "Present",
          location: "Bangladesh",
          description:
            "Studying at school while building web apps in my free time. Classes keep me sharp on fundamentals; side projects keep me curious.",
        },
        {
          role: "Self-taught Web Developer",
          org: "Personal learning",
          period: "2022 — Present",
          description:
            "Learned React, Express, TypeScript and MongoDB by shipping small projects, reading docs and breaking things until they worked. I don't do client work — this is a hobby that keeps growing.",
        },
      ],
    },
    now: {
      label: "Now",
      titleBefore: "What I'm",
      titleAccent: "focused",
      titleAfter: "on right now.",
      cards: [
        {
          title: "Learning in public",
          text: "Sharing notes, small wins and things that broke along the way.",
          icon: Sparkles,
        },
        {
          title: "Backend fundamentals",
          text: "Auth, data modelling and APIs that don't fall over.",
          icon: Server,
        },
        {
          title: "Better UI",
          text: "Trying to make simple interfaces feel effortless.",
          icon: Palette,
        },
      ],
    },
    contact: {
      label: "Contact",
      titleBefore: "Have something in mind?",
      titleAccent: "Let's build it.",
      titleAfter: "",
      text: "I'm happy to chat about collaboration, study groups and interesting side projects. Drop a message — I usually reply when I'm not buried in assignments.",
      emailLabel: "Email me",
      location: "Bangladesh",
      availability: "Student",
    },
    footer: {
      name: "Tamim Iqbal",
      built: "Built with Next.js & Tailwind.",
      backToTop: "Back to top",
    },
  },

  bn: {
    nav: {
      links: [
        { label: "প্রজেক্ট", href: "#work" },
        { label: "পরিচিতি", href: "#about" },
        { label: "স্কিল", href: "#skills" },
        { label: "শিক্ষা", href: "#education" },
        { label: "যোগাযোগ", href: "#contact" },
      ],
      talk: "কথা বলি",
      role: "শিক্ষার্থী ও ওয়েব ডেভেলপার",
      languageLabel: "ভাষা",
    },
    hero: {
      badge: "শিক্ষার্থী · বানিয়ে শিখছি",
      greeting: "হ্যালো, আমি তামিম।",
      line1: "আমি তৈরি করি",
      accent: "সুন্দর",
      line2: "ওয়েব অ্যাপ।",
      intro:
        "বাংলাদেশের একজন শিক্ষার্থী, যার ওয়েবের জন্য কিছু বানাতে ভালো লাগে। React, Express আর MongoDB দিয়ে ছোট ছোট আইডিয়াকে কাজ করা প্রোডাক্টে বদলে দিই।",
      ctaWork: "প্রজেক্ট দেখো",
      ctaContact: "যোগাযোগ করো",
      stats: [
        { value: "MERN", label: "শেখার স্ট্যাক" },
        { value: "৫+", label: "প্র্যাকটিস প্রজেক্ট" },
        { value: "TI", label: "শিক্ষার্থী" },
      ],
      online: "অনলাইন",
      currentLabel: "এখন বানাচ্ছি",
      currentValue: "Aurora",
      location: "বাংলাদেশ",
      emailLabel: "মেইল করো",
      facebookLabel: "ফেসবুক",
    },
    about: {
      label: "পরিচিতি",
      titleBefore: "স্বভাবতই কৌতূহলী।",
      titleAccent: "বানিয়েই",
      titleAfter: "শিখছি।",
      bio: [
        "আমি তামিম, একজন শিক্ষার্থী — ওয়েবের জন্য কিছু বানাতে ভালো লাগে বলেই শুরু। আমার বেশিরভাগ সময় যায় ছোট আইডিয়াকে কাজ করা অ্যাপে বদলে দিতে, প্রথম স্কেচ থেকে শেষ API রুট পর্যন্ত।",
        "আমি মূলত MERN স্ট্যাক নিয়ে কাজ করি: ফ্রন্টএন্ডে React, ব্যাকএন্ডে Express আর MongoDB, মাঝখানে TypeScript আর Tailwind CSS। এখন ক্লায়েন্ট কাজ করি না — পড়াশোনায় মন দিয়েছি, আর প্রতিটা প্রজেক্টে একটু একটু করে ভালো হওয়ার চেষ্টা করছি।",
      ],
      nowLabel: "এই মুহূর্তে",
      now: [
        "পড়াশোনার পাশাপাশি সাইড প্রজেক্ট বানাচ্ছি",
        "Express আর MongoDB-তে আরও স্বচ্ছন্দ হচ্ছি",
        "যা শিখছি, শেয়ার করছি",
      ],
      basedLabel: "আমি থাকি",
      basedValue: "বাংলাদেশ",
      timezoneLabel: "টাইমজোন",
      timezoneValue: "GMT+6 · নমনীয়",
      terminal: {
        whoami: "শিক্ষার্থী · ওয়েব ডেভেলপার · বাংলাদেশ",
        quote: "ছোট করে বানাও। দ্রুত শেখো। কৌতূহলী থাকো।",
      },
    },
    work: {
      label: "নির্বাচিত কাজ",
      titleBefore: "কিছু জিনিস যা আমি",
      titleAccent: "বানিয়েছি",
      titleAfter: "।",
      more: "GitHub-এ আরও",
      projects: [
        {
          title: "Aurora",
          tagline: "AI লেখার অ্যাপের ল্যান্ডিং পেজ",
          description:
            "ডার্ক, এডিটরিয়াল ল্যান্ডিং পেজ — বড় সেরিফ অ্যাকসেন্ট, এডিটর প্রিভিউ, প্রাইসিং আর স্ক্রল অ্যানিমেশন। শুধু HTML, CSS আর JavaScript।",
          tags: ["HTML", "CSS", "JavaScript", "Responsive"],
          year: "২০২৬",
          href: "https://aurora-henna-eight.vercel.app",
          accent: "from-emerald-400/25 via-teal-400/10 to-transparent",
          featured: true,
        },
        {
          title: "Orbit",
          tagline: "শান্ত ছোট দিনের জন্য টাস্ক ম্যানেজার",
          description:
            "ফিল্টার, প্রোগ্রেস রিং, লাইট/ডার্ক থিম আর লোকাল স্টোরেজ সহ সহজ টাস্ক অ্যাপ। কোনো অ্যাকাউন্ট বা ব্যাকএন্ড নেই।",
          tags: ["JavaScript", "CSS", "localStorage", "UX"],
          year: "২০২৬",
          href: "https://orbit-gold-sigma.vercel.app",
          accent: "from-amber-400/25 via-orange-500/10 to-transparent",
        },
        {
          title: "Echo",
          tagline: "ছোট্ট মহাজাগতিক মেমোরি গেম",
          description:
            "৪×৪ মেমোরি গেম — 3D কার্ড ফ্লিপ, লাইভ টাইমার আর সেভ হওয়া বেস্ট স্কোর। স্টেট আর অ্যানিমেশন শেখার জন্য বানানো।",
          tags: ["JavaScript", "CSS", "Animation", "Game"],
          year: "২০২৬",
          href: "https://echo-nine-green.vercel.app",
          accent: "from-violet-400/25 via-fuchsia-500/10 to-transparent",
        },
      ],
    },
    skills: {
      label: "স্কিল",
      titleBefore: "ছোট কিন্তু",
      titleAccent: "শেখা",
      titleAfter: "টুলকিট।",
      intro:
        "কয়েকটা টুল, যেগুলো শিখছি আর নিজের প্রজেক্টে ব্যবহার করি।",
      groups: [
        {
          title: "ফ্রন্টএন্ড",
          icon: Code2,
          blurb: "দ্রুত, পরিষ্কার আর সহজে বোঝা যায় এমন ইন্টারফেস।",
          items: ["React", "TypeScript", "Tailwind CSS", "JavaScript", "HTML/CSS"],
        },
        {
          title: "ব্যাকএন্ড",
          icon: Server,
          blurb: "API আর ডেটা মডেল, যা পরে মাথাব্যথা দেয় না।",
          items: ["Node.js", "Express", "MongoDB", "Mongoose", "REST API"],
        },
        {
          title: "টুলস",
          icon: Wrench,
          blurb: "বানানো, টেস্ট করা আর শিপ করা — ঝামেলা ছাড়া।",
          items: ["Git", "GitHub", "VS Code", "Postman", "Vercel"],
        },
      ],
    },
    education: {
      label: "শিক্ষা",
      titleBefore: "এখন পর্যন্ত",
      titleAccent: "শিক্ষার্থীর",
      titleAfter: "পথচলা।",
      intro: "পড়াশোনা আর বানানো — দুটোই একসাথে।",
      entries: [
        {
          role: "শিক্ষার্থী",
          org: "স্কুল / কলেজ",
          period: "বর্তমান",
          location: "বাংলাদেশ",
          description:
            "স্কুলে পড়াশোনার ফাঁকে ওয়েব অ্যাপ বানাই। ক্লাসে মূল ভিত্তি শিখি, সাইড প্রজেক্টে কৌতূহল মেটাই।",
        },
        {
          role: "স্বশিক্ষিত ওয়েব ডেভেলপার",
          org: "নিজের শেখা",
          period: "২০২২ — বর্তমান",
          description:
            "ছোট ছোট প্রজেক্ট বানিয়ে, ডকুমেন্টেশন পড়ে আর জিনিস ভেঙে আবার ঠিক করে React, Express, TypeScript আর MongoDB শিখেছি। ক্লায়েন্ট কাজ করি না — এটা আমার শখ, যা ধীরে ধীরে বড় হচ্ছে।",
        },
      ],
    },
    now: {
      label: "এখন",
      titleBefore: "এখন আমি যা নিয়ে",
      titleAccent: "শিখছি",
      titleAfter: "।",
      cards: [
        {
          title: "শেখা শেয়ার করা",
          text: "নোট, ছোট জয় আর যা ভেঙে গেছে — সব শেয়ার করি।",
          icon: Sparkles,
        },
        {
          title: "ব্যাকএন্ডের ভিত",
          text: "Auth, ডেটা মডেলিং আর এমন API যা সহজে ভাঙে না।",
          icon: Server,
        },
        {
          title: "আরও ভালো UI",
          text: "সহজ ইন্টারফেস যেন আপনা-আপনি সহজ লাগে।",
          icon: Palette,
        },
      ],
    },
    contact: {
      label: "যোগাযোগ",
      titleBefore: "কিছু ভাবছ?",
      titleAccent: "চলো বানাই।",
      titleAfter: "",
      text: "কোলাবরেশন, স্টাডি গ্রুপ আর মজার সাইড প্রজেক্টের জন্য আছি। মেসেজ দিও — অ্যাসাইনমেন্টের চাপ না থাকলে সাধারণত দ্রুত রিপ্লাই দিই।",
      emailLabel: "মেইল করো",
      location: "বাংলাদেশ",
      availability: "শিক্ষার্থী",
    },
    footer: {
      name: "তামিম ইকবাল",
      built: "Next.js ও Tailwind দিয়ে বানানো।",
      backToTop: "উপরে ফিরে যাও",
    },
  },
};
