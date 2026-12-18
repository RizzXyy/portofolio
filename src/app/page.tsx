"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import {
  PROFILE,
  SKILLS,
  ORGANIZATIONS,
  COMMITTEE_EXPERIENCE, 
  PROJECTS,
  CERTIFICATES,
  WORK_EXPERIENCE,
} from "@/data/portfolio";
import ContactForm from "@/components/ContactForm";
import ProjectCard from "@/components/ProjectCard";

type Lang = "id" | "en";

const BLOCK_LETTERS = [
  { char: "R", bg: "bg-blue-600 text-white" },
  { char: "I", bg: "bg-red-500 text-white" },
  { char: "Z", bg: "bg-amber-400 text-zinc-950" },
  { char: "K", bg: "bg-emerald-600 text-white" },
  { char: "I", bg: "bg-blue-600 text-white" },
  { char: "D", bg: "bg-red-500 text-white" },
  { char: "E", bg: "bg-amber-400 text-zinc-950" },
  { char: "V", bg: "bg-emerald-600 text-white" },
];

const COPY = {
  id: {
    navAbout: "Tentang",
    navProjects: "Proyek",
    navOrg: "Organisasi",
    navCerts: "Sertifikat",
    navContact: "Kontak",
    hireBtn: "Hire / Kontak",
    heroBadge: "PORTOFOLIO KARYA & INOVASI",
    ctaProjects: "Lihat Proyek & Mockup ↗",
    internshipNote:
      "Terbuka untuk kesempatan magang Full-Stack / Software Engineer & UI/UX Designer.",
    viewCertLink: "Lihat sertifikat & lomba",
    statusLeft: "READY",
    statusMid: "FULL-STACK & UI/UX",
    statusRight: "OPEN TO WORK & INTERSHIP",
    skillsHeading: "Keahlian & Tech Stack",
    feBadge: "FRONT-END & UI/UX",
    feTitle: "Desain & Antarmuka",
    beBadge: "BACK-END & DATABASE",
    beTitle: "Sistem & Logika Aplikasi",
    projectsHeading: "Proyek & Mockup",
    projectsSub:
      "Kumpulan karya Full-Stack, kompetisi Software (AKSARA / AgriGuard), dan UI/UX (FOORE / Kelana). Arahkan kursor ke kartu untuk melihat preview dashboard proyek.",
    filterAll: "SEMUA",
    orgHeading: "Pengalaman Organisasi",
    orgSub: "Peran aktif dalam organisasi kampus dan kepemimpinan.",
    workHeading: "Pengalaman Kerja",
    workSub: "Pengalaman freelance di bidang desain grafis dan media kreatif.",
    committeeHeading: "Pengalaman Kepanitiaan",
    committeeSub: "Keterlibatan aktif dalam kepanitiaan dan kegiatan organisasi.",
    certsHeading: "Sertifikat & Lomba",
    certsSub: "Klik pada gambar sertifikat untuk memperbesar (zoom).",
    zoomHint: "Klik untuk zoom 🔍",
    contactHeading: "Kontak & Kolaborasi",
    contactSub:
      "Kirim pesan langsung untuk kerja sama proyek, lomba, atau kesempatan magang.",
    zoomIn: "Zoom +",
    zoomOut: "Zoom −",
    reset: "Reset",
    close: "Tutup",
    scrollHint: "Scroll",
    statsProjects: "Proyek",
    statsCerts: "Sertifikat",
    statsOrgs: "Organisasi",
  },
  en: {
    navAbout: "About",
    navProjects: "Projects",
    navOrg: "Organizations",
    navCerts: "Certificates",
    navContact: "Contact",
    hireBtn: "Hire / Contact",
    heroBadge: "PORTFOLIO & WORKS",
    ctaProjects: "Explore Projects & Mockups ↗",
    internshipNote:
      "Open for Full-Stack / Software Engineering & UI/UX Design internship opportunities.",
    viewCertLink: "View certificates & awards",
    statusLeft: "READY",
    statusMid: "FULL-STACK & UI/UX",
    statusRight: "OPEN TO WORK & INTERNSHIP",
    skillsHeading: "Skills & Tech Stack",
    feBadge: "FRONT-END & UI/UX",
    feTitle: "Design & Interface",
    beBadge: "BACK-END & DATABASE",
    beTitle: "Systems & Application Logic",
    projectsHeading: "Projects & Mockups",
    projectsSub:
      "Full-Stack builds, Software competitions (AKSARA / AgriGuard), and UI/UX designs (FOORE / Kelana). Hover a card to preview the project dashboard.",
    filterAll: "ALL",
    orgHeading: "Organizational Experience",
    orgSub: "Active leadership and creative roles in student organizations.",
    workHeading: "Work Experience",
    workSub: "Freelance experience in graphic design and creative media.",
    committeeHeading: "Committee Experience",
    committeeSub: "Active involvement in committees and organizational events.",
    certsHeading: "Certificates & Awards",
    certsSub: "Click any certificate image to zoom in.",
    zoomHint: "Click to zoom 🔍",
    contactHeading: "Contact & Collaboration",
    contactSub:
      "Send a direct message for project collaborations, competitions, or internships.",
    zoomIn: "Zoom +",
    zoomOut: "Zoom −",
    reset: "Reset",
    close: "Close",
    scrollHint: "Scroll",
    statsProjects: "Projects",
    statsCerts: "Certificates",
    statsOrgs: "Organizations",
  },
};

const sectionReveal = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut" as const },
  },
};

function SectionHeading({
  eyebrow,
  title,
  subtitle,
  isDark,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  isDark: boolean;
  align?: "left" | "center";
}) {
  return (
    <motion.div
      variants={sectionReveal}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className={align === "center" ? "text-center" : ""}
    >
      {eyebrow && (
        <p
          className={`font-mono text-xs font-bold tracking-[0.22em] uppercase ${
            isDark ? "text-emerald-400" : "text-emerald-700"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-2 max-w-2xl text-sm leading-relaxed ${
            align === "center" ? "mx-auto" : ""
          } ${isDark ? "text-zinc-400" : "text-zinc-600"}`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("id");
  const [isDark, setIsDark] = useState<boolean>(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  // Modal zoom sertifikat / mockup
  const [zoomModal, setZoomModal] = useState<{
    src: string;
    title: string;
  } | null>(null);
  const [zoomScale, setZoomScale] = useState<number>(1);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  const t = COPY[lang];

  const openZoom = (src: string, title: string) => {
    setZoomScale(1);
    setZoomModal({ src, title });
  };

  const closeZoom = () => {
    setZoomModal(null);
    setZoomScale(1);
  };

  useEffect(() => {
    if (!zoomModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeZoom();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomModal]);

  const filteredProjects =
    selectedCategory === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const stats = [
    { value: `${PROJECTS.length}+`, label: t.statsProjects },
    { value: `${CERTIFICATES.length}+`, label: t.statsCerts },
    { value: `${ORGANIZATIONS.length}`, label: t.statsOrgs },
  ];

  return (
    <div
      className={`min-h-screen overflow-x-hidden transition-colors duration-300 ${
        isDark
          ? "bg-zinc-950 text-zinc-100 selection:bg-blue-500 selection:text-white"
          : "bg-[#f6f7f9] text-zinc-900 selection:bg-blue-600 selection:text-white"
      }`}
    >
      {/* Scroll progress bar */}
      <motion.div
        className="fixed left-0 right-0 top-0 z-[60] h-1 origin-left bg-gradient-to-r from-blue-600 via-emerald-400 to-amber-400"
        style={{ scaleX }}
      />

      {/* Top Navbar */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className={`sticky top-0 z-40 border-b backdrop-blur-md transition-colors ${
          isDark
            ? "border-zinc-800 bg-zinc-950/90"
            : "border-zinc-200 bg-white/90"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-3.5">
          <a href="#" className="group flex items-center gap-2.5">
            <motion.span
              whileHover={{ rotate: -8, scale: 1.06 }}
              className="inline-flex h-8 w-8 items-center justify-center rounded border-2 border-zinc-900 bg-blue-600 font-mono text-xs font-black text-white shadow-[2px_2px_0px_#18181b]"
            >
              &lt;/&gt;
            </motion.span>
            <div className="leading-tight">
              <div className="text-sm font-extrabold">{PROFILE.name}</div>
              <div
                className={`text-[11px] ${
                  isDark ? "text-zinc-400" : "text-zinc-500"
                }`}
              >
                Full-Stack &amp; UI/UX Portfolio
              </div>
            </div>
          </a>

          <nav
            className={`hidden items-center gap-5 text-xs font-semibold md:flex ${
              isDark ? "text-zinc-300" : "text-zinc-700"
            }`}
          >
            {[
              { href: "#about", label: t.navAbout },
              { href: "#projects", label: t.navProjects },
              { href: "#organizations", label: t.navOrg },
              { href: "#certificates", label: t.navCerts },
              { href: "#contact", label: t.navContact },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative transition hover:text-blue-500"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-blue-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 font-mono text-xs">
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === "id" ? "en" : "id"))}
              className={`rounded border-2 px-2.5 py-1 font-bold transition hover:-translate-y-0.5 ${
                isDark
                  ? "border-zinc-700 bg-zinc-900 text-zinc-100 hover:border-amber-400"
                  : "border-zinc-900 bg-white text-zinc-900 shadow-[2px_2px_0px_#18181b] hover:bg-zinc-100"
              }`}
            >
              {lang === "id" ? "ID | en" : "id | EN"}
            </button>

            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className={`rounded border-2 px-2.5 py-1 font-bold transition hover:-translate-y-0.5 ${
                isDark
                  ? "border-amber-400 bg-amber-400 text-zinc-950"
                  : "border-zinc-900 bg-zinc-900 text-amber-300 shadow-[2px_2px_0px_#18181b]"
              }`}
            >
              {isDark ? "☀ TERANG" : "☾ GELAP"}
            </button>

            <a
              href="#contact"
              className={`hidden rounded border-2 px-3 py-1 font-sans text-xs font-bold transition hover:-translate-y-0.5 sm:inline-block ${
                isDark
                  ? "border-zinc-700 bg-zinc-900 text-white hover:border-blue-500"
                  : "border-zinc-900 bg-amber-300 text-zinc-950 shadow-[2px_2px_0px_#18181b] hover:bg-amber-200"
              }`}
            >
              {t.hireBtn}
            </a>
          </div>
        </div>

        {/* Pixel Checkerboard Strip */}
        <div
          className="h-2.5 w-full border-t border-zinc-300"
          style={{
            backgroundImage: isDark
              ? "conic-gradient(#3f3f46 90deg, #09090b 90deg 180deg, #3f3f46 180deg 270deg, #09090b 270deg)"
              : "conic-gradient(#18181b 90deg, #ffffff 90deg 180deg, #18181b 180deg 270deg, #ffffff 270deg)",
            backgroundSize: "10px 10px",
          }}
        />
      </motion.header>

      {/* Hero */}
      <section
        className={`relative overflow-hidden border-b-2 transition-colors ${
          isDark
            ? "border-zinc-800 bg-gradient-to-b from-zinc-950 via-zinc-900 to-[#0d1f18]"
            : "border-zinc-900 bg-gradient-to-b from-[#f8f9fb] via-[#eef3f1] to-[#dcebe2]"
        }`}
      >
        {/* Animated background blobs */}
        <div className="pointer-events-none absolute inset-0">
          <div
            className={`animate-float-slow absolute -left-10 top-16 h-56 w-56 rounded-full blur-3xl ${
              isDark ? "bg-blue-500/15" : "bg-blue-400/20"
            }`}
          />
          <div
            className={`animate-float-slower absolute right-10 top-24 h-64 w-64 rounded-full blur-3xl ${
              isDark ? "bg-emerald-500/15" : "bg-emerald-400/20"
            }`}
          />
          <div
            className={`animate-float-slow absolute bottom-24 left-1/3 h-44 w-44 rounded-full blur-3xl ${
              isDark ? "bg-amber-400/10" : "bg-amber-300/25"
            }`}
          />
          <div
            className={`absolute inset-0 ${isDark ? "bg-grid-dark opacity-40" : "bg-grid opacity-60"}`}
          />
        </div>

        {/* Pixel corners */}
        <div className="pointer-events-none absolute left-0 top-0 grid grid-cols-5">
          {[
            "bg-blue-600","bg-amber-400","bg-transparent","bg-transparent","bg-transparent",
            "bg-red-500","bg-emerald-600","bg-blue-600","bg-transparent","bg-transparent",
            "bg-amber-400","bg-transparent","bg-red-500","bg-transparent","bg-transparent",
          ].map((c, i) => (
            <motion.div
              key={`lp-${i}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15 + i * 0.02 }}
              className={`h-5 w-5 ${c}`}
            />
          ))}
        </div>
        <div className="pointer-events-none absolute right-0 top-0 grid grid-cols-5">
          {[
            "bg-transparent","bg-transparent","bg-transparent","bg-red-500","bg-blue-600",
            "bg-transparent","bg-transparent","bg-amber-400","bg-emerald-600","bg-red-500",
            "bg-transparent","bg-blue-600","bg-transparent","bg-amber-400","bg-emerald-600",
          ].map((c, i) => (
            <motion.div
              key={`rp-${i}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 + i * 0.02 }}
              className={`h-5 w-5 ${c}`}
            />
          ))}
        </div>

        <div className="relative mx-auto max-w-6xl px-6 pb-16 pt-14 md:pt-20">
          <div className="grid items-center gap-10 md:grid-cols-12">
            {/* Left */}
            <div className="md:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45 }}
                className={`inline-flex items-center gap-2 font-mono text-xs font-bold tracking-widest uppercase ${
                  isDark ? "text-emerald-400" : "text-zinc-600"
                }`}
              >
                <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                {PROFILE.role}
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="mt-3 text-3xl font-extrabold tracking-tight sm:text-5xl"
              >
                <span className="bg-gradient-to-r from-blue-600 via-emerald-500 to-amber-500 bg-clip-text text-transparent">
                  {t.heroBadge}
                </span>
              </motion.h1>

              {/* Block letters */}
              <div className="mt-5 flex flex-wrap gap-1.5 sm:gap-2">
                {BLOCK_LETTERS.map((item, idx) => (
                  <motion.span
                    key={`${item.char}-${idx}`}
                    initial={{ opacity: 0, y: 24, rotate: -8, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                    transition={{
                      delay: 0.15 + idx * 0.05,
                      type: "spring",
                      stiffness: 320,
                      damping: 18,
                    }}
                    whileHover={{
                      y: -8,
                      rotate: idx % 2 === 0 ? -5 : 5,
                      scale: 1.08,
                    }}
                    className={`inline-flex h-11 w-10 cursor-default items-center justify-center rounded border-2 border-zinc-900 font-mono text-xl font-black shadow-[3px_3px_0px_#18181b] sm:h-13 sm:w-12 sm:text-2xl ${item.bg}`}
                  >
                    {item.char}
                  </motion.span>
                ))}
              </div>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.35 }}
                className={`mt-6 max-w-xl text-sm leading-relaxed sm:text-base ${
                  isDark ? "text-zinc-300" : "text-zinc-700"
                }`}
              >
                {PROFILE.tagline}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.45 }}
                className="mt-7 flex flex-wrap items-center gap-3"
              >
                <motion.a
                  href="#projects"
                  whileHover={{ y: -3, scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-2 rounded border-2 border-zinc-900 bg-blue-600 px-5 py-3 text-sm font-bold text-white shadow-[3px_3px_0px_#18181b] transition hover:bg-blue-700"
                >
                  {t.ctaProjects}
                </motion.a>
                <motion.a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className={`inline-flex items-center gap-2 rounded border-2 px-4 py-3 text-sm font-bold transition ${
                    isDark
                      ? "border-zinc-700 bg-zinc-900 text-white hover:border-zinc-500"
                      : "border-zinc-900 bg-white text-zinc-900 shadow-[3px_3px_0px_#18181b] hover:bg-zinc-100"
                  }`}
                >
                  GitHub ↗
                </motion.a>
                {PROFILE.linkedin && (
                  <motion.a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex items-center gap-2 rounded border-2 border-zinc-900 bg-amber-300 px-4 py-3 text-sm font-bold text-zinc-950 shadow-[3px_3px_0px_#18181b] transition hover:bg-amber-200"
                  >
                    LinkedIn ↗
                  </motion.a>
                )}
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className={`mt-5 text-xs ${
                  isDark ? "text-zinc-400" : "text-zinc-600"
                }`}
              >
                {t.internshipNote}{" "}
                <a
                  href="#certificates"
                  className="font-semibold underline decoration-amber-400 decoration-2 underline-offset-2 hover:text-blue-500"
                >
                  {t.viewCertLink}
                </a>
              </motion.p>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="mt-8 flex flex-wrap gap-6"
              >
                {stats.map((stat, i) => (
                  <div key={stat.label} className="flex items-center gap-3">
                    <div>
                      <p className="font-mono text-2xl font-black tracking-tight text-emerald-500">
                        {stat.value}
                      </p>
                      <p
                        className={`text-[11px] font-semibold uppercase tracking-wider ${
                          isDark ? "text-zinc-400" : "text-zinc-500"
                        }`}
                      >
                        {stat.label}
                      </p>
                    </div>
                    {i < stats.length - 1 && (
                      <div
                        className={`hidden h-10 w-px sm:block ${
                          isDark ? "bg-zinc-800" : "bg-zinc-300"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right: Profile photo */}
            <div className="flex justify-center md:col-span-5 md:justify-end">
              <motion.div
                initial={{ opacity: 0, scale: 0.85, rotate: -3 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative"
              >
                {/* Decorative ring */}
                <motion.div
                  aria-hidden
                  className="absolute -inset-4 rounded-[2rem] border-2 border-dashed border-emerald-400/40"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
                />
                <motion.div
                  aria-hidden
                  className={`absolute -right-4 -top-4 h-10 w-10 rounded-lg border-2 ${
                    isDark
                      ? "border-amber-400 bg-amber-400/20"
                      : "border-zinc-900 bg-amber-300 shadow-[2px_2px_0px_#18181b]"
                  }`}
                  animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                />
                <motion.div
                  aria-hidden
                  className={`absolute -bottom-2 -left-5 h-8 w-8 rounded-full border-2 ${
                    isDark
                      ? "border-blue-400 bg-blue-400/20"
                      : "border-zinc-900 bg-blue-400 shadow-[2px_2px_0px_#18181b]"
                  }`}
                  animate={{ y: [0, 8, 0], x: [0, 4, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                />

                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                  whileHover={{ scale: 1.03, rotate: 1.5 }}
                  className="relative"
                >
                  <div
                    className={`relative h-60 w-52 overflow-hidden rounded-2xl border-4 sm:h-72 sm:w-60 ${
                      isDark
                        ? "border-emerald-400 bg-zinc-900 shadow-[8px_8px_0px_#10b981]"
                        : "border-zinc-900 bg-white shadow-[8px_8px_0px_#18181b]"
                    }`}
                  >
                    <img
                      src="/images/profile.jpg"
                      alt={PROFILE.name}
                      className="h-full w-full object-cover object-top"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/30 via-transparent to-transparent" />
                  </div>
                  <div className="mt-4 flex justify-center">
                    <motion.span
                      whileHover={{ scale: 1.05, rotate: -2 }}
                      className="inline-block rounded border-2 border-zinc-900 bg-emerald-400 px-4 py-1.5 font-mono text-[11px] font-black text-zinc-950 shadow-[2px_2px_0px_#18181b]"
                    >
                      {PROFILE.name.toUpperCase()}
                    </motion.span>
                  </div>
                </motion.div>
              </motion.div>
            </div>
          </div>

          {/* Scroll hint */}
          <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.1 }}
            className={`mt-10 inline-flex items-center gap-3 font-mono text-[11px] ${
              isDark ? "text-zinc-400" : "text-zinc-500"
            }`}
          >
            <span className="relative flex h-8 w-5 items-start justify-center rounded-full border-2 border-current p-1">
              <motion.span
                animate={{ y: [0, 8, 0], opacity: [1, 0.2, 1] }}
                transition={{ duration: 1.4, repeat: Infinity }}
                className="h-1.5 w-1.5 rounded-full bg-current"
              />
            </span>
            {t.scrollHint}
          </motion.a>
        </div>

        {/* Status bar */}
        <div
          className={`border-t-2 px-6 py-3 ${
            isDark
              ? "border-zinc-800 bg-zinc-900/90"
              : "border-zinc-900 bg-[#e6efe9]"
          }`}
        >
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 font-mono text-xs">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded border px-2.5 py-1 font-bold ${
                  isDark
                    ? "border-zinc-700 bg-zinc-950 text-zinc-200"
                    : "border-zinc-900 bg-white text-zinc-900"
                }`}
              >
                <span className="mr-1.5 inline-block h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 align-middle" />
                {t.statusLeft}
              </span>
              <span className="rounded border border-zinc-900 bg-emerald-300 px-2.5 py-1 font-bold text-zinc-950">
                {t.statusMid}
              </span>
              <span className="rounded border border-zinc-900 bg-amber-300 px-2.5 py-1 font-bold text-zinc-950">
                {t.statusRight}
              </span>
            </div>

            <div
              className={`text-[11px] ${
                isDark ? "text-zinc-400" : "text-zinc-700"
              }`}
            >
              📍 {PROFILE.location} • ✉️ {PROFILE.email}
            </div>
          </div>
        </div>
      </section>

      {/* Tech marquee */}
      <div
        className={`overflow-hidden border-b-2 py-3 ${
          isDark ? "border-zinc-800 bg-zinc-900/60" : "border-zinc-900 bg-white"
        }`}
      >
        <div className="animate-marquee flex w-max gap-4 px-4">
          {[...SKILLS.frontendAndDesign, ...SKILLS.backendAndDatabase, ...SKILLS.frontendAndDesign, ...SKILLS.backendAndDatabase].map(
            (skill, i) => (
              <span
                key={`${skill}-${i}`}
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px] font-semibold whitespace-nowrap ${
                  isDark
                    ? "border-zinc-700 bg-zinc-950 text-zinc-300"
                    : "border-zinc-300 bg-zinc-50 text-zinc-700"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                {skill}
              </span>
            )
          )}
        </div>
      </div>
      {/* About & Skills */}
      <section id="about" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHeading
          eyebrow={lang === "id" ? "Tentang & Keahlian" : "About & Skills"}
          title={t.skillsHeading}
          isDark={isDark}
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            whileHover={{ y: -4 }}
            className={`rounded-xl border-2 p-6 transition-shadow ${
              isDark
                ? "border-zinc-700 bg-zinc-900 shadow-[4px_4px_0px_#3f3f46] hover:shadow-[6px_6px_0px_#10b981]"
                : "border-zinc-900 bg-white shadow-[4px_4px_0px_#18181b] hover:shadow-[6px_6px_0px_#2563eb]"
            }`}
          >
            <span className="inline-block rounded bg-blue-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
              {t.feBadge}
            </span>
            <h3 className="mt-3 text-xl font-extrabold">{t.feTitle}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {SKILLS.frontendAndDesign.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  whileHover={{ y: -3, scale: 1.04 }}
                  className={`rounded border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isDark
                      ? "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-blue-500/60 hover:text-blue-300"
                      : "border-zinc-300 bg-zinc-100 text-zinc-800 hover:border-blue-500 hover:bg-blue-50"
                  }`}
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            whileHover={{ y: -4 }}
            className={`rounded-xl border-2 p-6 transition-shadow ${
              isDark
                ? "border-zinc-700 bg-zinc-900 shadow-[4px_4px_0px_#3f3f46] hover:shadow-[6px_6px_0px_#f59e0b]"
                : "border-zinc-900 bg-white shadow-[4px_4px_0px_#18181b] hover:shadow-[6px_6px_0px_#10b981]"
            }`}
          >
            <span className="inline-block rounded bg-emerald-600 px-2 py-0.5 font-mono text-xs font-bold text-white">
              {t.beBadge}
            </span>
            <h3 className="mt-3 text-xl font-extrabold">{t.beTitle}</h3>
            <div className="mt-5 flex flex-wrap gap-2">
              {SKILLS.backendAndDatabase.map((s, i) => (
                <motion.span
                  key={s}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04, duration: 0.25 }}
                  whileHover={{ y: -3, scale: 1.04 }}
                  className={`rounded border px-3 py-1.5 text-xs font-semibold transition-colors ${
                    isDark
                      ? "border-zinc-700 bg-zinc-950 text-zinc-200 hover:border-emerald-500/60 hover:text-emerald-300"
                      : "border-zinc-300 bg-zinc-100 text-zinc-800 hover:border-emerald-500 hover:bg-emerald-50"
                  }`}
                >
                  {s}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="mx-auto max-w-6xl px-6 pb-16 md:pb-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow={lang === "id" ? "Karya Pilihan" : "Selected Works"}
            title={t.projectsHeading}
            subtitle={t.projectsSub}
            isDark={isDark}
          />
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="flex flex-wrap gap-2"
          >
            {["ALL", "Full-Stack", "UI/UX Design"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded border-2 px-3 py-1.5 font-mono text-xs font-bold transition hover:-translate-y-0.5 ${
                  selectedCategory === cat
                    ? "border-zinc-900 bg-amber-400 text-zinc-950 shadow-[2px_2px_0px_#18181b]"
                    : isDark
                    ? "border-zinc-700 bg-zinc-900 text-zinc-200 hover:border-zinc-500"
                    : "border-zinc-900 bg-white text-zinc-800 shadow-[2px_2px_0px_#18181b] hover:bg-zinc-100"
                }`}
              >
                {cat === "ALL" ? t.filterAll : cat.toUpperCase()}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
              >
                <ProjectCard
                  project={project}
                  index={idx}
                  lang={lang}
                  isDark={isDark}
                  onZoom={openZoom}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>

      {/* Organizations */}
      <section
        id="organizations"
        className={`border-y-2 ${
          isDark ? "border-zinc-800 bg-zinc-900/40" : "border-zinc-200 bg-white/70"
        }`}
      >
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <SectionHeading
            eyebrow={lang === "id" ? "Pengalaman" : "Experience"}
            title={t.orgHeading}
            subtitle={t.orgSub}
            isDark={isDark}
          />

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {ORGANIZATIONS.map((org, idx) => (
              <motion.div
                key={org.organization}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -5 }}
                className={`group relative overflow-hidden rounded-xl border-2 p-6 ${
                  isDark
                    ? "border-zinc-700 bg-zinc-900 shadow-[4px_4px_0px_#3f3f46]"
                    : "border-zinc-900 bg-white shadow-[4px_4px_0px_#18181b]"
                }`}
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-amber-400/10 transition-transform duration-500 group-hover:scale-150" />
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="rounded bg-amber-300 px-2 py-0.5 font-bold text-zinc-950">
                    {org.period}
                  </span>
                  <span
                    className={`font-semibold ${
                      isDark ? "text-zinc-400" : "text-zinc-600"
                    }`}
                  >
                    {org.organization}
                  </span>
                </div>
                <h3 className="mt-3 text-lg font-extrabold">
                  {lang === "id" ? org.role : org.roleEn}
                </h3>
                <p
                  className={`mt-2 text-sm leading-relaxed ${
                    isDark ? "text-zinc-300" : "text-zinc-600"
                  }`}
                >
                  {lang === "id" ? org.description : org.descriptionEn}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Work Experience */}
      <section id="work-experience" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHeading
          eyebrow={lang === "id" ? "Karier" : "Career"}
          title={t.workHeading}
          subtitle={t.workSub}
          isDark={isDark}
        />

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {WORK_EXPERIENCE.map((work, idx) => (
            <motion.div
              key={`${work.company}-${work.role}`}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className={`group relative overflow-hidden rounded-xl border-2 p-6 ${
                isDark
                  ? "border-zinc-700 bg-zinc-900 shadow-[4px_4px_0px_#3f3f46]"
                  : "border-zinc-900 bg-white shadow-[4px_4px_0px_#18181b]"
              }`}
            >
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-400/10 transition-transform duration-500 group-hover:scale-150" />
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <span className="rounded bg-blue-500 px-2 py-0.5 font-bold text-white">
                  {work.period}
                </span>
                <span className={`font-semibold ${isDark ? "text-zinc-400" : "text-zinc-600"}`}>
                  {work.company}
                </span>
              </div>
              <h3 className="mt-3 text-lg font-extrabold">
                {lang === "id" ? work.role : work.roleEn}
              </h3>
              <p className={`mt-2 text-sm leading-relaxed ${isDark ? "text-zinc-300" : "text-zinc-600"}`}>
                {lang === "id" ? work.description : work.descriptionEn}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Committee Experience */}
      <section
        id="committee-experience"
        className={`border-y-2 ${
          isDark ? "border-zinc-800 bg-zinc-900/40" : "border-zinc-200 bg-white/70"
        }`}
      >
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <SectionHeading
            eyebrow={lang === "id" ? "Kepanitiaan" : "Committee"}
            title={t.committeeHeading}
            subtitle={t.committeeSub}
            isDark={isDark}
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {COMMITTEE_EXPERIENCE.map((item, idx) => (
              <motion.div
                key={`${item.event}-${item.role}-${item.year}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                whileHover={{ y: -4, scale: 1.01 }}
                className={`rounded-xl border-2 p-5 ${
                  isDark
                    ? "border-zinc-700 bg-zinc-900 shadow-[3px_3px_0px_#3f3f46]"
                    : "border-zinc-900 bg-white shadow-[3px_3px_0px_#18181b]"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-block rounded bg-emerald-400 px-2 py-0.5 font-mono text-[10px] font-bold text-zinc-950">
                    {item.year}
                  </span>
                  <span className={`font-mono text-[10px] ${isDark ? "text-zinc-500" : "text-zinc-400"}`}>
                    {lang === "id" ? "Kepanitiaan" : "Committee"}
                  </span>
                </div>
                <h3 className="mt-3 font-extrabold leading-snug">{item.event}</h3>
                <p className={`mt-1 text-sm ${isDark ? "text-zinc-300" : "text-zinc-600"}`}>
                  {lang === "id" ? item.role : item.roleEn}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificates */}
      <section id="certificates" className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <SectionHeading
          eyebrow={lang === "id" ? "Pencapaian" : "Achievements"}
          title={t.certsHeading}
          subtitle={t.certsSub}
          isDark={isDark}
        />

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CERTIFICATES.map((cert, idx) => {
            const titleText =
              lang === "id" ? cert.title : cert.titleEn || cert.title;
            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                whileHover={{ y: -6 }}
                className={`group overflow-hidden rounded-xl border-2 transition ${
                  isDark
                    ? "border-zinc-700 bg-zinc-900 shadow-[4px_4px_0px_#3f3f46] hover:shadow-[6px_6px_0px_#3b82f6]"
                    : "border-zinc-900 bg-white shadow-[4px_4px_0px_#18181b] hover:shadow-[6px_6px_0px_#3b82f6]"
                }`}
              >
                {cert.image && (
                  <button
                    type="button"
                    onClick={() => openZoom(cert.image!, titleText)}
                    className={`group/img relative aspect-[4/3] w-full overflow-hidden border-b-2 text-left ${
                      isDark
                        ? "border-zinc-700 bg-zinc-950"
                        : "border-zinc-900 bg-zinc-100"
                    }`}
                  >
                    <Image
                      src={cert.image}
                      alt={titleText}
                      fill
                      className="object-cover transition duration-500 group-hover/img:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/img:opacity-100" />
                    <span className="absolute bottom-2 right-2 rounded border border-zinc-900 bg-amber-300 px-2 py-0.5 font-mono text-[10px] font-bold text-zinc-950 shadow-[2px_2px_0px_#18181b] transition-transform duration-300 group-hover/img:scale-105">
                      {t.zoomHint}
                    </span>
                  </button>
                )}
                <div className="p-5">
                  <div className="flex items-center justify-between font-mono text-xs">
                    <span className="font-bold text-blue-500">
                      {lang === "id"
                        ? cert.category
                        : cert.categoryEn || cert.category}
                    </span>
                    <span className={isDark ? "text-zinc-400" : "text-zinc-500"}>
                      {cert.date}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-bold leading-snug">{titleText}</h3>
                  <p
                    className={`mt-1.5 text-xs leading-relaxed ${
                      isDark ? "text-zinc-400" : "text-zinc-600"
                    }`}
                  >
                    {cert.issuer}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-6xl px-6 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className={`relative overflow-hidden rounded-xl border-2 p-6 md:p-8 ${
            isDark
              ? "border-zinc-700 bg-zinc-900 shadow-[4px_4px_0px_#3f3f46]"
              : "border-zinc-900 bg-white shadow-[4px_4px_0px_#18181b]"
          }`}
        >
          <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-emerald-400/10 blur-2xl" />
          <div className="pointer-events-none absolute -bottom-10 left-10 h-32 w-32 rounded-full bg-blue-400/10 blur-2xl" />
          <div className="relative grid gap-8 md:grid-cols-5">
            <div className="md:col-span-2">
              <p className={`font-mono text-xs font-bold tracking-[0.2em] uppercase ${isDark ? "text-emerald-400" : "text-emerald-700"}`}>
                {lang === "id" ? "Mari Terhubung" : "Let's Connect"}
              </p>
              <h2 className="mt-2 text-2xl font-extrabold">{t.contactHeading}</h2>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  isDark ? "text-zinc-400" : "text-zinc-600"
                }`}
              >
                {t.contactSub}
              </p>
              <div
                className={`mt-5 space-y-2 font-mono text-xs ${
                  isDark ? "text-zinc-300" : "text-zinc-700"
                }`}
              >
                <p className="flex items-center gap-2"><span>📍</span>{PROFILE.location}</p>
                <p className="flex items-center gap-2"><span>✉️</span>{PROFILE.email}</p>
                {PROFILE.linkedin && (
                  <p className="flex items-center gap-2">
                    <span>🔗</span>
                    <a
                      href={PROFILE.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-amber-400 decoration-2 underline-offset-2 hover:text-blue-500"
                    >
                      LinkedIn (rizkiisma)
                    </a>
                  </p>
                )}
                <p className="flex items-center gap-2">
                  <span>💻</span>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="underline decoration-amber-400 decoration-2 underline-offset-2 hover:text-blue-500"
                  >
                    GitHub (RizzXyy)
                  </a>
                </p>
              </div>
            </div>
            <div className="md:col-span-3">
              <ContactForm />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer
        className={`border-t-2 px-6 py-6 ${
          isDark ? "border-zinc-800 bg-zinc-950" : "border-zinc-900 bg-white"
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 font-mono text-[11px] sm:flex-row">
          <p className={isDark ? "text-zinc-400" : "text-zinc-600"}>
            © 2026 {PROFILE.name}. Built with Next.js &amp; Tailwind.
          </p>
          <div className="flex items-center gap-3">
            <a href={PROFILE.github} target="_blank" rel="noreferrer" className="transition hover:text-blue-500">GitHub</a>
            {PROFILE.linkedin && <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="transition hover:text-blue-500">LinkedIn</a>}
            <a href="#contact" className="transition hover:text-blue-500">Contact</a>
          </div>
        </div>
      </footer>

      {/* Modal Zoom */}
      <AnimatePresence>
        {zoomModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeZoom}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-xl border-2 border-zinc-900 bg-zinc-900 text-zinc-100 shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800 px-4 py-3 font-mono text-xs">
                <span className="font-bold">{zoomModal.title}</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomScale((s) => Math.max(1, Number((s - 0.25).toFixed(2))))
                    }
                    className="rounded border border-zinc-700 bg-zinc-800 px-2.5 py-1 hover:border-amber-400"
                  >
                    {t.zoomOut}
                  </button>
                  <span className="text-amber-300">
                    {Math.round(zoomScale * 100)}%
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomScale((s) => Math.min(2.5, Number((s + 0.25).toFixed(2))))
                    }
                    className="rounded border border-zinc-700 bg-zinc-800 px-2.5 py-1 hover:border-amber-400"
                  >
                    {t.zoomIn}
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomScale(1)}
                    className="rounded border border-zinc-700 bg-zinc-800 px-2.5 py-1 hover:border-amber-400"
                  >
                    {t.reset}
                  </button>
                  <button
                    type="button"
                    onClick={closeZoom}
                    className="rounded border border-red-500/60 bg-red-500/20 px-2.5 py-1 text-red-200 hover:bg-red-500/30"
                  >
                    {t.close} ✕
                  </button>
                </div>
              </div>

              <div className="relative flex min-h-[320px] flex-1 items-center justify-center overflow-auto bg-zinc-950 p-4">
                <div
                  className="relative aspect-[4/3] w-full max-w-2xl transition-transform duration-200"
                  style={{ transform: `scale(${zoomScale})` }}
                >
                  <Image
                    src={zoomModal.src}
                    alt={zoomModal.title}
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
