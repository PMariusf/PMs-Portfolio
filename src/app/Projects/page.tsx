"use client";

import DivingStudy from "../../../components/DivingStudy";
import Image from "next/image";
import { useState } from "react";
import { Settings } from "lucide-react";
import Navbar from "../../../components/Navbar";
import Contact from "../../../components/Contact";
import { useLanguage } from "../../../components/LanguageProvider";

const matrixColumns = Array.from({ length: 16 }, (_, index) => index);

type ProjectStatus = "live" | "webflow" | "coming-soon" | "preview";
type Project = {
  title: string;
  description: string;
  descriptionNo: string;
  image: string;
  tech: string[];
  github: string;
  demo: string;
  year?: string;
  video?: string;
  underConstruction?: boolean;
  status?: ProjectStatus[];
  demoLabel?: "live" | "current" | "preview";
};

const developmentProjects: Project[] = [
  { title: "Bergen Stupeklubb", year: "2026", description: "I used the five lines in the club logo as the starting point for a depth gauge. In the design, the diving heights mark your progress down the page.", descriptionNo: "De fem strekene i klubblogoen ga meg ideen til en dybdemåler. I designforslaget følger du stupehøydene mens du scroller nedover siden.", image: "/projects/stupeklubb.png", tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Responsive Design", "Accessibility", "Vercel"], github: "https://github.com/PMariusf/bergen-stupeklubb", demo: "#" },
  { title: "House of Mambo", year: "2026", description: "A modern and visually engaging dance website for House of Mambo, combining responsive frontend development, strong visual identity and accessibility-focused improvements.", descriptionNo: "En moderne og visuelt engasjerende dansenettside for House of Mambo, med responsiv frontend-utvikling, sterk visuell identitet og fokus på tilgjengelighet.", image: "/projects/mambo.png", tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Responsive Design", "Accessibility", "Vercel"], github: "https://github.com/PMariusf/HouseOfMambo", demo: "#" },
  { title: "Varegg Arena – Webflow Upgrade", year: "2026", description: "A Webflow website upgrade for Varegg Arena focused on clearer navigation, stronger visual hierarchy, practical information and a more polished responsive experience.", descriptionNo: "En oppgradering av Varegg Arena-nettsiden i Webflow, med fokus på tydeligere navigasjon, bedre visuelt hierarki, praktisk informasjon og en mer gjennomført responsiv opplevelse.", image: "/projects/Varegg-Arena/Varegg.png", tech: ["Webflow", "UI/UX", "Responsive Design", "Web Design", "Content Structure"], github: "#", demo: "https://www.vareggarena.no/", status: ["live", "webflow"] },
  { title: "Varegg Fotball", year: "2026", description: "A new Varegg Fotball website is coming soon. It is currently being built in Webflow with improved navigation, clearer club information and a modern responsive structure designed around players, parents and club activity.", descriptionNo: "Ny nettside for Varegg Fotball kommer snart. Den bygges nå i Webflow med forbedret navigasjon, tydelig klubbinformasjon og en moderne responsiv struktur tilpasset spillere, foreldre og klubbaktivitet.", image: "/projects/Varegg-Arena/Vareggfotball.png", tech: ["Webflow", "UI/UX", "Responsive Design", "Web Design", "Content Structure"], github: "#", demo: "https://vareggfotball.no/", demoLabel: "current", status: ["coming-soon", "webflow"] },
  { title: "Foyner.no", year: "2026", description: "A personal creative platform combining photography, private galleries, songwriting and interactive artist worlds for Ayline and Elísa, with music, lyrics and responsive UI.", descriptionNo: "En personlig kreativ plattform som samler fotografi, private gallerier, låtskriving og interaktive artistunivers for Ayline og Elísa, med musikk, sangtekster og responsivt grensesnitt.", image: "/ayline-elisa1.png", tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Photography", "Songwriting", "Creative Direction", "Character Design", "Interactive UI", "Music", "Responsive Design", "Vercel"], github: "https://github.com/PMariusf/foyner", demo: "https://www.foyner.no/", status: ["live"] },
  { title: "Nordhordaland Kampsport", year: "2026", description: "A modern and responsive website for Nordhordaland Kampsport, designed to make it easy for visitors to explore the club, view martial arts activities, find training schedules and access membership information.", descriptionNo: "En moderne og responsiv klubbside bygget med Next.js, TypeScript og Tailwind CSS, laget for enkel tilgang til informasjon om klubben, kampsporttilbud, treningstider og medlemskap.", image: "/projects/nordhordaland-kampsport.png", tech: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Responsive Design", "Vercel", "Visual Image Creation"], github: "https://github.com/PMariusf/norhordaland-kampsport", demo: "#" },
  { title: "Solar System Explorer", year: "2026", description: "An immersive 3D Solar System experience built with Next.js, React Three Fiber and Three.js. Explore the planets through interactive scenes, realistic animations and educational content while showcasing modern frontend technologies.", descriptionNo: "En interaktiv 3D-opplevelse av solsystemet bygget med Next.js, React Three Fiber og Three.js. Utforsk planetene gjennom interaktive scener, realistiske animasjoner og lærerikt innhold.", image: "/projects/Solarsystem.png", tech: ["Next.js", "React", "TypeScript", "Three.js", "React Three Fiber", "Tailwind CSS", "GLTF Models", "Vercel"], github: "https://github.com/PMariusf/solsystem", demo: "#" },
  { title: "Stoltzen", year: "2026", description: "Rebuild concept for Stoltzen combining a modern frontend redesign with accessibility, performance and supporting backend/data functionality for structured race and archive data.", descriptionNo: "Rebuild-konsept for Stoltzen som kombinerer moderne frontend-redesign med tilgjengelighet, ytelse og backend-/datafunksjonalitet for strukturert løps- og arkivdata.", image: "/projects/Varegg-Arena/stoltzen-lys.png", tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "Backend", "Data Handling", "UI/UX", "Accessibility", "Responsive Design", "Performance"], github: "https://github.com/PMariusf/stoltzen", demo: "https://stoltzen.vercel.app/", demoLabel: "preview", status: ["preview"] },
  { title: "Fjellveidager Design", year: "2026", description: "Creative branding, posters and event visuals for Fjellveidager, including logo work and promotional graphics.", descriptionNo: "Kreativ profilering, plakater og visuelt innhold for Fjellveidager, inkludert logoarbeid og grafikk til markedsføring.", image: "/projects/Varegg-Arena/fjellveidager.png", tech: ["Figma", "Design", "Branding", "React", "Next.js", "Tailwind", "VSCode", "Vercel", "GitHub", "Video Editing"], github: "https://github.com/PMariusf/fjellveidager-no", demo: "#" },
  { title: "Aivento", year: "2025", description: "Modern responsive website built with Squarespace, focused on clean design, layout and visual communication.", descriptionNo: "Moderne responsiv nettside bygget med Squarespace, med fokus på rent design, layout og visuell kommunikasjon.", image: "/projects/Varegg-Arena/Aivento.png", tech: ["Figma", "Design", "Squarespace", "VSCode", "Vercel", "GitHub", "Video Editing"], github: "#", demo: "https://www.aivento.no/", demoLabel: "live", status: ["live"] },
  { title: "PM Portfolio", description: "A modern portfolio experience combining frontend development, creative design and interactive UI — built with Next.js, React and Tailwind CSS.", descriptionNo: "En moderne portfolio som kombinerer frontend-utvikling, kreativt design og interaktivt brukergrensesnitt — bygget med Next.js, React og Tailwind CSS.", image: "/marius-profil.png", tech: ["React", "Next.js", "Tailwind", "VSCode", "Vercel", "GitHub"], github: "https://github.com/PMariusf/PMs-Portfolio", demo: "#" },
  { title: "Sykkeldeler", description: "Bicycle-parts web concept with a responsive Next.js frontend, Supabase backend and CMS for managing products and content.", descriptionNo: "Nettkonsept for sykkeldeler med responsiv Next.js-frontend, Supabase-backend og CMS for administrasjon av produkter og innhold.", image: "/sykkeldeler.png", tech: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "CMS", "Backend", "UI/UX", "Responsive Design"], github: "#", demo: "#", underConstruction: true },
];

const creativeProjects: Project[] = [
  { title: "Varegg Arena", year: "2025–2026", description: "Creative design and branding work for Varegg Arena, including sports visuals, event graphics, banners, posters and promotional content for multiple activities such as basketball, badminton, HYROX, fitness and Fjellveidager.", descriptionNo: "Kreativt design- og profileringsarbeid for Varegg Arena, inkludert sportsvisualer, arrangementsgrafikk, bannere, plakater og markedsmateriell for blant annet basketball, badminton, HYROX, fitness og Fjellveidager.", image: "/projects/Varegg-Arena/fjellveidager.png", video: "/projects/Varegg-Arena/Varegg-Arena%20Sandvegg.mp4", tech: ["Figma", "Branding", "Design", "AI Visuals", "Social Media", "Video Editing"], github: "#", demo: "#" },
  { title: "AdO Arena", year: "2026", description: "Cinematic arena visuals, water, diving and event promotion created for AdO Arena.", descriptionNo: "Cinematiske arenavisualer, vann, stuping og arrangementsprofilering laget for AdO Arena.", image: "/projects/ado-arena/ado.png", video: "/projects/ADO.mov", tech: ["Design", "AI Visuals", "Video Editing", "Event Promo", "Branding"], github: "#", demo: "#" },
  { title: "Åsane Arena", year: "2026", description: "I made an animated advert for the screens at Åsane Arena. The wide format shaped where I placed the text and how much could be read at a glance.", descriptionNo: "Jeg laget en animert reklame til skjermene i Åsane Arena. Det brede formatet styrte hvor jeg plasserte teksten og hvor mye man rekker å lese i forbifarten.", image: "/projects/Varegg-Arena/Asanearena.png", tech: ["Design", "Branding", "AI Visuals", "Sports Media", "Promotion"], github: "#", demo: "#" },
  { title: "Music & Artist Worlds", year: "2025–2026", description: "Songwriting, musical direction, character design and visual artist worlds for Ayline and Elísa, presented through Foyner.no.", descriptionNo: "Låtskriving, musikalsk retning, karakterdesign og visuelle artistunivers for Ayline og Elísa, presentert gjennom Foyner.no.", image: "/ayline-elisa1.png", tech: ["Songwriting", "Music Direction", "Character Design", "Storytelling", "Creative Design", "Artist Worlds"], github: "#", demo: "https://www.foyner.no/artists", status: ["live"] },
];

// De største og mest representative prosjektene vises som store kort øverst
const featuredTitles = ["Varegg Arena – Webflow Upgrade", "Foyner.no", "Stoltzen", "Bergen Stupeklubb"];

type Filter = "all" | "development" | "design";

const statusStyles: Record<ProjectStatus, string> = {
  live: "border-emerald-100 bg-emerald-950/90 text-emerald-50 shadow-[0_2px_14px_rgba(0,0,0,0.45)]",
  webflow: "border-blue-300/30 bg-blue-400/15 text-blue-100",
  "coming-soon": "border-amber-300/30 bg-amber-400/15 text-amber-100",
  preview: "border-violet-200/40 bg-violet-950/85 text-violet-50 shadow-[0_2px_14px_rgba(0,0,0,0.4)]",
};

function statusLabel(status: ProjectStatus, no: boolean) {
  if (status === "webflow") return "WEBFLOW";
  if (status === "coming-soon") return no ? "KOMMER SNART" : "COMING SOON";
  if (status === "preview") return "PREVIEW";
  return "LIVE";
}

export default function ProjectsPage() {
  const { language } = useLanguage();
  const no = language === "no";
  const [filter, setFilter] = useState<Filter>("all");

  const demoText = (project: Project) =>
    project.demoLabel === "current"
      ? (no ? "Nåværende side" : "Current site")
      : project.demoLabel === "preview"
        ? "Preview"
        : (no ? "Live side" : "Live site");

  const renderMedia = (project: Project, sizes: string, featured: boolean) => {
    if (project.title === "Bergen Stupeklubb" && featured) return <DivingStudy norwegian={no} />;
    if (project.underConstruction)
      return <div className="absolute inset-0"><Image src={project.image} alt={project.title} fill loading="lazy" sizes={sizes} className="object-cover opacity-55 transition-transform duration-700 group-hover:scale-[1.02]"/><div className="absolute inset-0 bg-black/55"/><div className="absolute inset-0 flex flex-col items-center justify-center gap-4"><Settings className="h-11 w-11 animate-[spin_8s_linear_infinite] text-yellow-300"/><h3 className="text-center text-base font-black uppercase tracking-[0.32em] text-yellow-300">{no ? "UNDER UTVIKLING" : "UNDER CONSTRUCTION"}</h3></div></div>;
    if (project.title === "PM Portfolio")
      return <div className="absolute inset-0 bg-black"><Image src={project.image} alt={project.title} fill sizes={sizes} className="object-cover opacity-25"/><div className="matrix-rain opacity-80">{matrixColumns.map((column) => <span key={column} className={`matrix-column matrix-column-${column}`}>{"01 PM NEXT REACT TAILWIND CODE ".repeat(8)}</span>)}</div><div className="absolute inset-0 bg-linear-to-t from-black via-transparent to-black/40"/><div className="absolute inset-0 flex items-center justify-center"><h3 className="text-center text-2xl font-bold uppercase tracking-[0.45em]">PM PORTFOLIO</h3></div></div>;
    if (project.title === "Stoltzen")
      return <div className="relative h-full w-full"><Image src="/projects/Varegg-Arena/stoltzen-lys.png" alt="Stoltzen website light mode" fill sizes={sizes} className="stoltzen-light object-cover"/><Image src="/projects/Varegg-Arena/stoltzen-mork.png" alt="Stoltzen website dark mode" fill sizes={sizes} className="stoltzen-dark object-cover"/></div>;
    if (project.video)
      return <video src={project.video} autoPlay muted loop playsInline preload="metadata" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"/>;
    return <Image src={project.image} alt={project.title} fill loading={featured ? "eager" : "lazy"} sizes={sizes} className={`${project.title === "Åsane Arena" ? "object-contain" : "object-cover"} transition-transform duration-700 group-hover:scale-[1.02]`}/>;
  };

  const renderStatus = (project: Project) =>
    project.status?.length ? <div className="absolute left-4 top-4 z-20 flex flex-wrap gap-2">{project.status.map((status) => <span key={status} className={`rounded-full border px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.16em] backdrop-blur-md ${statusStyles[status]}`}>{statusLabel(status, no)}</span>)}</div> : null;

  const renderLinks = (project: Project, small: boolean) => {
    const base = small ? "px-4 py-2 text-sm" : "px-5 py-3";
    return (
      <>
        {project.github !== "#" && <a href={project.github} target="_blank" rel="noopener noreferrer" className={`rounded-full border border-white/20 bg-white/[0.07] transition hover:bg-white/[0.12] ${base}`}>GitHub</a>}
        {project.demo !== "#" && <a href={project.demo} target="_blank" rel="noopener noreferrer" className={`rounded-full bg-white text-black transition duration-300 hover:-translate-y-0.5 ${base}`}>{demoText(project)}</a>}
      </>
    );
  };

  // Stort kort: bilde til venstre, tekst til høyre
  const renderFeatured = (project: Project) => (
    <article key={project.title} className="group overflow-hidden rounded-4xl border border-white/10 bg-white/[0.055] shadow-2xl backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.075]">
      <div className="grid md:grid-cols-2">
        <div className="relative h-72 shrink-0 overflow-hidden bg-black sm:h-80">
          {renderMedia(project, "(max-width: 768px) 100vw, 50vw", true)}
          {renderStatus(project)}
        </div>
        <div className="flex flex-col p-6 sm:p-8">
          <div className="flex items-start justify-between gap-5"><h3 className="text-2xl font-bold sm:text-3xl">{project.title}</h3>{project.year && <span className="shrink-0 pt-1 text-xs font-medium tracking-[0.18em] text-white/40 sm:pt-2 sm:text-sm">{project.year}</span>}</div>
          <p className="mt-4 leading-relaxed text-white/65">{no ? project.descriptionNo : project.description}</p>
          <p className="mt-4 text-sm leading-relaxed text-white/50">{project.tech.slice(0, 6).join(" · ")}</p>
          <div className="mt-auto flex flex-wrap gap-3 pt-8">{renderLinks(project, false)}</div>
        </div>
      </div>
    </article>
  );

  // Kompakt kort: bilde øverst, kort tekst under
  const renderCompact = (project: Project) => (
    <article key={project.title} className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.045] transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.07]">
      <div className="relative aspect-[16/10] shrink-0 overflow-hidden bg-black">
        {renderMedia(project, "(max-width: 768px) 100vw, 33vw", false)}
        {renderStatus(project)}
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-baseline justify-between gap-4"><h3 className="text-xl font-semibold">{project.title}</h3>{project.year && <span className="shrink-0 text-xs tracking-[0.16em] text-white/40">{project.year}</span>}</div>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-white/60">{no ? project.descriptionNo : project.description}</p>
        <p className="mt-3 text-xs leading-relaxed text-white/40">{project.tech.slice(0, 4).join(" · ")}</p>
        <div className="mt-auto flex flex-wrap gap-2 pt-5">{renderLinks(project, true)}</div>
      </div>
    </article>
  );

  const allProjects = [
    ...developmentProjects.map((p) => ({ ...p, kind: "development" as const })),
    ...creativeProjects.map((p) => ({ ...p, kind: "design" as const })),
  ];
  const featured = featuredTitles
    .map((title) => allProjects.find((p) => p.title === title))
    .filter((p): p is (typeof allProjects)[number] => Boolean(p));
  const gridProjects =
    filter === "all"
      ? allProjects.filter((p) => !featuredTitles.includes(p.title))
      : allProjects.filter((p) => p.kind === filter);

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: no ? "Alle" : "All", count: allProjects.length },
    { id: "development", label: no ? "Utvikling" : "Development", count: developmentProjects.length },
    { id: "design", label: no ? "Design og media" : "Design and media", count: creativeProjects.length },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar/>
      <section className="mx-auto max-w-7xl px-5 py-28 sm:px-6 sm:py-32">
        
        <h1 className="mt-4 max-w-5xl text-4xl font-bold leading-tight sm:text-5xl">{no ? "Frontend, kreative & tekniske prosjekter" : "Frontend, Creative & Technical Projects"}</h1>
        <p className="mt-6 max-w-3xl text-base leading-relaxed text-white/65 sm:text-lg">{no ? "En samling frontend-utvikling, kreative konsepter og tekniske prosjekter som viser design, interaktivitet og problemløsning." : "A collection of frontend development, creative concepts and technical projects showcasing design, interactivity and problem solving."}</p>

        {filter === "all" && (
          <div className="mt-14">
            <h2 className="text-xs font-semibold uppercase tracking-[0.32em] text-white/45">{no ? "Utvalgte prosjekter" : "Selected projects"}</h2>
            <div className="mt-6 grid gap-6 sm:gap-8">{featured.map(renderFeatured)}</div>
          </div>
        )}

        <div className={filter === "all" ? "mt-20 border-t border-white/10 pt-14" : "mt-14"}>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <h2 className="text-3xl font-bold sm:text-4xl">
              {filter === "all" ? (no ? "Flere prosjekter" : "More projects") : filters.find((f) => f.id === filter)?.label}
            </h2>
            <div role="tablist" aria-label={no ? "Filtrer prosjekter" : "Filter projects"} className="flex w-fit flex-wrap gap-1 rounded-full border border-white/10 bg-white/[0.04] p-1">
              {filters.map((f) => (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === f.id}
                  onClick={() => setFilter(f.id)}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition ${filter === f.id ? "bg-white text-black" : "text-white/60 hover:text-white"}`}
                >
                  {f.label} <span className={filter === f.id ? "text-black/45" : "text-white/35"}>{f.count}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{gridProjects.map(renderCompact)}</div>
        </div>
      </section>
      <Contact/>
    </main>
  );
}
