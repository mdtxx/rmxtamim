import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Hind_Siliguri, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/language";
import { content, profile } from "@/content/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const hindSiliguri = Hind_Siliguri({
  variable: "--font-hind-siliguri",
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600"],
});

const title = `${profile.name} — Student & Web Developer`;

export const metadata: Metadata = {
  title,
  description: content.en.hero.intro,
  keywords: [
    "Tamim Iqbal",
    "student portfolio",
    "web developer",
    "React",
    "Express",
    "MongoDB",
    "TypeScript",
    "Bangladesh",
  ],
  authors: [{ name: profile.name }],
  openGraph: {
    title,
    description: content.en.hero.intro,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07080a",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${instrumentSerif.variable} ${hindSiliguri.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#07080a] font-sans text-zinc-100 selection:bg-emerald-300 selection:text-emerald-950">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
