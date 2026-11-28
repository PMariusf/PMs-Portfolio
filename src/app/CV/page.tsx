"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Eye } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Contact from "../../../components/Contact";
import { useLanguage } from "../../../components/LanguageProvider";

const cvFile = "/cv/Per_Marius_CV.pdf";
const cvPreviewFile = "/cv/PM-CV.png";

const eyebrow = "text-xs font-semibold uppercase tracking-[0.32em] text-white/45";

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Tailwind CSS",
  "WordPress",
  "Squarespace",
  "Webflow",
  "Supabase",
  "GitHub",
  "Figma",
  "AI Tools",
  "Responsive Design",
  "VS Code",
];

const timeline = [
  {
    title: "Web Development & Digital Solutions",
    titleNo: "Webutvikling & digitale løsninger",
    place: "Varegg Media",
    years: "2026",
    ongoing: true,
    text: "Frontend-focused web work with some backend development.",
    textNo: "Frontend-fokusert webarbeid, kombinert med noe backend-utvikling.",
  },
  {
    title: "Creative Media, Events & Web",
    titleNo: "Kreative medier, arrangement & web",
    place: "Varegg Arena",
    years: "2025",
    ongoing: true,
    text: "Create visual content, promotional materials, event graphics, websites and digital experiences for sports and community events.",
    textNo: "Lager visuelt innhold, markedsmateriell, arrangementsgrafikk, nettsider og digitale opplevelser for idrett og lokale arrangementer.",
  },
  {
    title: "Web Developer",
    titleNo: "Webutvikler",
    place: "Kodeverket",
    years: "2024",
    ongoing: true,
    text: "Build and improve modern websites and digital solutions, with experience using Webflow, Squarespace and WordPress.",
    textNo: "Bygger og forbedrer moderne nettsider og digitale løsninger, med erfaring fra Webflow, Squarespace og WordPress.",
  },
  {
    title: "Development Internship",
    titleNo: "Utviklerpraksis",
    place: "Gavne",
    years: "2024–2025",
    ongoing: false,
    text: "Worked with AI tools, Lovable, Supabase, frontend development, backend and modern digital workflows.",
    textNo: "Arbeidet med AI-verktøy, Lovable, Supabase, frontend, backend og moderne digitale arbeidsflyter.",
  },
  {
    title: "Web Development Studies",
    titleNo: "Studier i webutvikling",
    place: "Kodehode",
    years: "2022–2024",
    ongoing: false,
    text: "Studied frontend development with a focus on React, Next.js, Tailwind CSS, responsive design and project-based learning.",
    textNo: "Studerte frontendutvikling med fokus på React, Next.js, Tailwind CSS, responsivt design og prosjektbasert læring.",
  },
  {
    title: "Security / Operations",
    titleNo: "Sikkerhet / drift",
    place: "Securitas",
    years: "2007–2022",
    ongoing: false,
    text: "Experience with responsibility, structure, communication and working with people in active environments. Planned staffing, daily work schedules and routes across assignments.",
    textNo: "Erfaring med ansvar, struktur, kommunikasjon og arbeid med mennesker i aktive miljøer. Planla bemanning, daglige arbeidsplaner og ruter på tvers av oppdrag.",
  },
];

export default function CV() {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const { language } = useLanguage();
  const no = language === "no";

  useEffect(() => {
    if (!isPreviewOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsPreviewOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isPreviewOpen]);

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="mx-auto max-w-6xl px-6 pb-24 pt-32 sm:pt-36">
        {/* Intro */}
        <header className="max-w-3xl">
          <p className={eyebrow}>CV</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">Per Marius Føyner</h1>
          <p className="mt-3 text-lg text-white/50">{no ? "Frontend- og fullstackutvikler · Bergen" : "Frontend and full-stack developer · Bergen"}</p>
          <p className="mt-6 text-lg leading-relaxed text-white/65">
            {no
              ? "Jeg liker å bygge moderne, responsive og visuelt gjennomførte nettsider der design, funksjonalitet og brukeropplevelse spiller sammen."
              : "I enjoy building modern, responsive and visually polished websites where design, functionality and user experience work together."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={cvFile} download className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:-translate-y-0.5">
              <Download className="h-4 w-4" />
              {no ? "Last ned CV (PDF)" : "Download CV (PDF)"}
            </a>
            <button
              type="button"
              onClick={() => setIsPreviewOpen(true)}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white/80 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white"
            >
              <Eye className="h-4 w-4" />
              {no ? "Forhåndsvis" : "Preview"}
            </button>
            <Link href="/Contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white/80 transition hover:-translate-y-0.5 hover:bg-white/10 hover:text-white">
              {no ? "Kontakt meg" : "Contact me"}
            </Link>
          </div>
        </header>

        {/* Erfaring */}
        <section className="mt-24" aria-labelledby="experience-heading">
          <p className={eyebrow}>{no ? "Erfaring & utdanning" : "Experience & education"}</p>
          <h2 id="experience-heading" className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {no ? "Hvor jeg har jobbet" : "Where I’ve worked"}
          </h2>
          <ol className="mt-10 divide-y divide-white/10 border-y border-white/10">
            {timeline.map((item) => (
              <li key={item.title} className="grid gap-2 py-7 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-10">
                <p className="text-sm tabular-nums text-white/40">
                  {item.years}
                  {item.ongoing ? (no ? "–nå" : "–present") : ""}
                </p>
                <div>
                  <h3 className="text-lg font-semibold">
                    {no ? item.titleNo : item.title}
                    <span className="font-normal text-white/50"> · {item.place}</span>
                  </h3>
                  <p className="mt-2 max-w-3xl leading-relaxed text-white/60">{no ? item.textNo : item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Ferdigheter */}
        <section className="mt-24 grid gap-12 md:grid-cols-2 md:gap-16" aria-label={no ? "Ferdigheter" : "Skills"}>
          <div>
            <p className={eyebrow}>{no ? "Teknologi" : "Tech stack"}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{no ? "Verktøy og språk" : "Tools and languages"}</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-sm text-white/80">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className={eyebrow}>{no ? "Kreativt" : "Creative"}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{no ? "Kreative ferdigheter" : "Creative skills"}</h2>
            <p className="mt-5 leading-relaxed text-white/60">
              {no
                ? "Jeg liker å kombinere frontendutvikling med kreativt arbeid gjennom bilde- og videoredigering, KI-visualer, musikkproduksjon og digitalt design. Jeg har også erfaring med å bygge og vedlikeholde nettsider i Squarespace, WordPress, HTML, CSS og JavaScript."
                : "I enjoy combining frontend development with creativity through image editing, video editing, AI visuals, music creation and digital design. I also have experience building and maintaining websites using Squarespace, WordPress, HTML, CSS and JavaScript."}
            </p>
          </div>
        </section>

        {/* Mål */}
        <section className="mt-24 rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 sm:p-12">
          <p className={eyebrow}>{no ? "Nåværende mål" : "Current goal"}</p>
          <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
            {no ? "Jeg søker roller innen frontend og fullstack" : "Looking for frontend and full-stack roles"}
          </h2>
          <p className="mt-4 max-w-3xl leading-relaxed text-white/60">
            {no
              ? "Målet mitt er å utvikle meg videre som frontend- og fullstackutvikler og jobbe med prosjekter der design, tilgjengelighet, interaktivitet og ytelse møtes. Jeg er spesielt interessert i moderne webutvikling, kreativ UI, KI-assisterte arbeidsflyter og digitale produkter med en tydelig visuell identitet."
              : "My goal is to keep growing as a frontend and full-stack developer and work on projects where design, accessibility, interactivity and performance come together. I am especially interested in modern web development, creative UI, AI-assisted workflows and digital products with a strong visual identity."}
          </p>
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

      <div className={`fixed inset-0 z-100 transition ${isPreviewOpen ? "pointer-events-auto" : "pointer-events-none"}`}>
        <div
          onClick={() => setIsPreviewOpen(false)}
          className={`absolute inset-0 bg-black/75 backdrop-blur-sm transition-opacity ${isPreviewOpen ? "opacity-100" : "opacity-0"}`}
        />

        <aside
          className={`absolute right-0 top-0 h-full w-full border-l border-white/10 bg-black/95 shadow-2xl backdrop-blur-2xl transition-transform duration-500 md:w-[72vw] lg:w-[58vw] ${isPreviewOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="flex h-20 items-center justify-between border-b border-white/10 px-4 md:px-6">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-white/40">{no ? "Forhåndsvisning" : "Preview"}</p>
              <h2 className="mt-1 text-lg font-bold md:text-2xl">Per Marius Føyner CV</h2>
            </div>

            <button
              onClick={() => setIsPreviewOpen(false)}
              className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white transition hover:bg-white/20"
            >
              {no ? "Lukk" : "Close"}
            </button>
          </div>

          <div className="h-[calc(100vh-80px)] overflow-y-auto p-3 md:p-5">
            <Image
              src={cvPreviewFile}
              alt="Per Marius Føyner CV"
              width={1086}
              height={1448}
              unoptimized
              className="mx-auto h-auto w-full rounded-2xl border border-white/10"
            />
          </div>
        </aside>
      </div>

      <Contact />
    </main>
  );
}
