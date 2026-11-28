"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RiOpenaiFill } from "react-icons/ri";
import { SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss, SiWordpress, SiSquarespace, SiWebflow, SiGithub, SiFigma, SiSupabase, SiClaude } from "react-icons/si";
import type { IconType } from "react-icons";
import portrait from "../../../public/marius-profil.png";
import Navbar from "../../../components/Navbar";
import Contact from "../../../components/Contact";
import { useLanguage } from "../../../components/LanguageProvider";

type Skill = { name: string; icon: IconType; color: string };

const skillGroups: { title: string; titleNo: string; skills: Skill[] }[] = [
  {
    title: "Code",
    titleNo: "Kode",
    skills: [
      { name: "HTML", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#B794F4" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#60A5FA" },
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "Supabase", icon: SiSupabase, color: "#3ECF8E" },
    ],
  },
  {
    title: "Website builders",
    titleNo: "Publiseringsverktøy",
    skills: [
      { name: "WordPress", icon: SiWordpress, color: "#70B9DF" },
      { name: "Squarespace", icon: SiSquarespace, color: "#FFFFFF" },
      { name: "Webflow", icon: SiWebflow, color: "#739EFF" },
    ],
  },
  {
    title: "Design & workflow",
    titleNo: "Design & samarbeid",
    skills: [
      { name: "Figma", icon: SiFigma, color: "#F28C73" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
    ],
  },
  {
    title: "AI",
    titleNo: "KI",
    skills: [
      { name: "ChatGPT", icon: RiOpenaiFill, color: "#FFFFFF" },
      { name: "Claude", icon: SiClaude, color: "#DFA58D" },
    ],
  },
];

const journey = [
  {
    years: "2007–2022",
    title: "Securitas",
    role: "Security / operations",
    roleNo: "Sikkerhet / drift",
    text: "About 15 years as a security guard: responsibility, structure and working with people. Alongside, a long-standing interest in computers, from building PCs to servers.",
    textNo: "Rundt 15 år som vekter: ansvar, struktur og arbeid med mennesker. Ved siden av en lang interesse for datamaskiner, fra PC-bygging til servere.",
  },
  {
    years: "2022–2024",
    title: "Kodehode",
    role: "Web development studies",
    roleNo: "Studier i webutvikling",
    text: "Changed careers and studied frontend development with React, Next.js and Tailwind CSS.",
    textNo: "Byttet retning og studerte frontendutvikling med React, Next.js og Tailwind CSS.",
  },
  {
    years: "2024–2025",
    title: "Gavne",
    role: "Development internship",
    roleNo: "Utviklerpraksis",
    text: "Frontend, backend, Supabase and AI-assisted workflows.",
    textNo: "Frontend, backend, Supabase og KI-assisterte arbeidsflyter.",
  },
  {
    years: "2024–",
    title: "Kodeverket",
    role: "Web developer",
    roleNo: "Webutvikler",
    text: "Websites, screen content, video and digital solutions at Varegg Arena, plus work for Åsane Arena and AdO.",
    textNo: "Nettsider, skjerminnhold, video og digitale løsninger ved Varegg Arena, og arbeid for Åsane Arena og AdO.",
  },
  {
    years: "2026–",
    title: "Varegg Media",
    role: "Web development & digital solutions",
    roleNo: "Webutvikling & digitale løsninger",
    text: "The work continues in Varegg Media, part of Varegg Arena.",
    textNo: "Arbeidet videreføres i Varegg Media, en del av Varegg Arena.",
  },
];

const eyebrow = "text-xs font-semibold uppercase tracking-[0.32em] text-white/45";

export default function About() {
  const { language } = useLanguage();
  const no = language === "no";

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <Navbar />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-24 pt-32 sm:pt-36">
        {/* Intro */}
        <header className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_260px] lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
          <div className="max-w-2xl">
            <p className={eyebrow}>{no ? "Om meg" : "About me"}</p>
            <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              {no ? "Litt kode. Mye nysgjerrighet." : "A little code. A lot of curiosity."}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-white/65">
              {no
                ? "Jeg er frontend- og fullstackutvikler i Bergen. Etter rundt 15 år som vekter byttet jeg retning i 2022, og i dag lager jeg nettsider og digitale løsninger i Varegg Media."
                : "I’m a frontend and full-stack developer in Bergen. After about 15 years as a security guard I changed careers in 2022, and today I build websites and digital solutions at Varegg Media."}
            </p>
            <p className="mt-4 leading-relaxed text-white/55">
              {no ? "Jeg tester, lærer og jobber meg fram til løsninger som fungerer." : "I test, learn and work my way towards solutions that work."}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/CV" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5">
                {no ? "Se CV" : "View CV"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link href="/Contact" className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/80 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white">
                {no ? "Ta kontakt" : "Get in touch"}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <div className="group mx-auto w-full max-w-[240px] md:max-w-none">
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.03] shadow-[0_30px_90px_rgba(0,0,0,0.55)]">
              <Image
                src={portrait}
                alt="Per Marius Føyner"
                priority
                sizes="(max-width: 768px) 240px, 300px"
                className="block h-auto w-full grayscale transition duration-700 group-hover:grayscale-0"
              />
            </div>
          </div>
        </header>

        {/* Veien hit */}
        <section className="mt-28" aria-labelledby="journey-heading">
          <p className={eyebrow}>{no ? "Min reise" : "My journey"}</p>
          <h2 id="journey-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {no ? "Veien til utvikler" : "Becoming a developer"}
          </h2>

          <ol className="relative mt-10 border-l border-white/10">
            {journey.map((step, index) => {
              const last = index === journey.length - 1;
              return (
                <li key={step.title} className="relative pb-10 pl-8 last:pb-0 sm:pl-10">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full ${
                      last ? "bg-white shadow-[0_0_16px_rgba(255,255,255,0.7)]" : "border border-white/40 bg-black"
                    }`}
                  />
                  <div className="grid gap-1 sm:grid-cols-[120px_minmax(0,1fr)] sm:gap-8">
                    <p className="text-sm tabular-nums text-white/40">{step.years}{step.years.endsWith("–") ? (no ? "nå" : "now") : ""}</p>
                    <div>
                      <h3 className="text-lg font-semibold">
                        {step.title} <span className="font-normal text-white/50">· {no ? step.roleNo : step.role}</span>
                      </h3>
                      <p className="mt-1.5 max-w-2xl leading-relaxed text-white/60">{no ? step.textNo : step.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
        </section>

        {/* Hva jeg liker */}
        <section className="mt-28 grid gap-12 border-t border-white/10 pt-14 md:grid-cols-2 md:gap-16">
          <div>
            <p className={eyebrow}>{no ? "Det jeg liker å bygge" : "What I like building"}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
              {no ? "Nettsider som er enkle å bruke" : "Websites that are easy to use"}
            </h2>
            <p className="mt-4 leading-relaxed text-white/60">
              {no
                ? "Jeg trives med prosjekter der tydelig navigasjon og gjennomtenkte detaljer gjør nettsiden enkel å bruke. Smidige interaksjoner og et personlig uttrykk gjør helheten komplett."
                : "I enjoy projects where clear navigation and thoughtful details make a website easy to use. Smooth interactions and a distinctive visual identity complete the experience."}
            </p>
          </div>
          <div>
            <p className={eyebrow}>{no ? "Kreativ side" : "Creative side"}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{no ? "Utenom koding" : "Beyond code"}</h2>
            <p className="mt-4 leading-relaxed text-white/60">
              {no
                ? "Ved siden av utvikling jobber jeg med bilde- og videoredigering, musikk, KI-kunst og digitalt design."
                : "Alongside development, I work with image and video editing, music, AI art and digital design."}
            </p>
            <Link href="/hobby" className="group mt-4 inline-flex items-center gap-1.5 text-sm text-white/80 underline-offset-4 transition hover:text-white hover:underline">
              {no ? "Se musikk og galleri" : "See music and gallery"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </section>

        {/* Verktøy */}
        <section className="mt-28" aria-labelledby="tools-heading">
          <p className={eyebrow}>{no ? "Ferdigheter & teknologi" : "Skills & technologies"}</p>
          <h2 id="tools-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {no ? "Verktøy jeg jobber med" : "Tools I work with"}
          </h2>
          <div className="mt-10 grid gap-x-12 gap-y-8 sm:grid-cols-2">
            {skillGroups.map((group) => (
              <div key={group.title}>
                <h3 className="text-sm font-medium text-white/50">{no ? group.titleNo : group.title}</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.skills.map(({ name, icon: Icon, color }) => (
                    <span key={name} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-white/80">
                      <Icon aria-hidden="true" focusable="false" className="h-4 w-4 shrink-0" style={{ color }} />
                      {name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Veien videre */}
        <section className="mt-28 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-12">
          <p className={eyebrow}>{no ? "Veien videre" : "Looking ahead"}</p>
          <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
            {no
              ? "Jeg vil utvikle meg videre som frontend- og fullstackutvikler og bidra i nye prosjekter."
              : "I want to keep growing as a frontend and full-stack developer and contribute to new projects."}
          </h2>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/Contact" className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5">
              {no ? "Ta kontakt" : "Get in touch"}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link href="/Projects" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white">
              {no ? "Se prosjekter" : "View projects"}
            </Link>
          </div>
        </section>
      </div>

      <Contact />
    </main>
  );
}
