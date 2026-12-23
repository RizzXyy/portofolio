"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { Project } from "@/data/portfolio";

type Lang = "id" | "en";

interface ProjectCardProps {
  project: Project;
  index: number;
  lang: Lang;
  isDark: boolean;
  onZoom: (src: string, title: string) => void;
}

function isValidLink(url?: string) {
  if (!url) return false;
  const v = url.trim();
  return v !== "" && v !== "#";
}

export default function ProjectCard({
  project,
  index,
  lang,
  isDark,
  onZoom,
}: ProjectCardProps) {
  const [flipped, setFlipped] = useState(false);

  const frontLabel = lang === "id" ? "Lihat Dashboard" : "View Dashboard";
  const backLabel = lang === "id" ? "Lihat Info" : "View Info";
  const dashboardLabel = lang === "id" ? "Dashboard Proyek" : "Project Dashboard";
  const screenshotLabel = lang === "id" ? "Preview Tampilan" : "Preview Screen";
  const hintLabel =
    lang === "id"
      ? "Arahkan kursor untuk membalik kartu"
      : "Hover to flip the card";

  const hasDemo = isValidLink(project.demoUrl);
  const hasRepo = isValidLink(project.repoUrl);
  const isUiUxOnly =
    project.category.toLowerCase().includes("ui/ux") && !hasRepo;

  const demoLabel = isUiUxOnly
    ? lang === "id"
      ? "Lihat Prototype"
      : "View Prototype"
    : "Live Demo";
  const repoLabel = "GitHub";

  return (
    <motion.article
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
      className="h-full"
    >
      <div
        className="perspective-1200 group relative h-[470px] w-full sm:h-[480px]"
        onMouseEnter={() => setFlipped(true)}
        onMouseLeave={() => setFlipped(false)}
      >
        <motion.div
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="preserve-3d relative h-full w-full"
        >
          {/* FRONT */}
          <div
            className={`backface-hidden absolute inset-0 flex flex-col overflow-hidden rounded-xl border-2 ${
              flipped ? "pointer-events-none" : "pointer-events-auto"
            } ${
              isDark
                ? "border-zinc-700 bg-zinc-900 shadow-[4px_4px_0px_#3f3f46]"
                : "border-zinc-900 bg-white shadow-[4px_4px_0px_#18181b]"
            }`}
          >
            {/* Top visual strip */}
            <div
              className={`relative flex h-36 items-end overflow-hidden border-b-2 px-5 pb-4 ${
                isDark
                  ? "border-zinc-700 bg-gradient-to-br from-zinc-800 via-zinc-900 to-emerald-950"
                  : "border-zinc-900 bg-gradient-to-br from-amber-100 via-white to-emerald-100"
              }`}
            >
              <div className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full bg-blue-500/20 blur-2xl" />
              <div className="pointer-events-none absolute left-8 top-4 h-16 w-16 rounded-full bg-emerald-400/20 blur-xl" />
              <div
                className="pointer-events-none absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(135deg, rgba(24,24,27,0.08) 25%, transparent 25%, transparent 50%, rgba(24,24,27,0.08) 50%, rgba(24,24,27,0.08) 75%, transparent 75%, transparent)",
                  backgroundSize: "16px 16px",
                }}
              />
              <div className="relative z-10 flex w-full items-end justify-between gap-3">
                <div>
                  <span className="inline-block rounded bg-zinc-950 px-2 py-0.5 font-mono text-[10px] font-bold tracking-wide text-emerald-400">
                    {project.category}
                  </span>
                  <p
                    className={`mt-2 font-mono text-[10px] ${
                      isDark ? "text-zinc-400" : "text-zinc-500"
                    }`}
                  >
                    {hintLabel}
                  </p>
                </div>
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-lg border-2 font-mono text-sm font-black ${
                    isDark
                      ? "border-emerald-400/60 bg-zinc-950 text-emerald-400"
                      : "border-zinc-900 bg-white text-zinc-900 shadow-[2px_2px_0px_#18181b]"
                  }`}
                >
                  {"</>"}
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-extrabold leading-snug">
                  {project.title}
                </h3>
                {project.highlight && (
                  <span
                    className={`shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-semibold ${
                      isDark
                        ? "border-amber-400/40 bg-amber-400/10 text-amber-300"
                        : "border-amber-300 bg-amber-50 text-amber-800"
                    }`}
                  >
                    ★
                  </span>
                )}
              </div>
              <p
                className={`mt-1 font-mono text-[11px] ${
                  isDark ? "text-zinc-400" : "text-zinc-500"
                }`}
              >
                {lang === "id" ? project.role : project.roleEn || project.role}
              </p>
              <p
                className={`mt-3 text-sm leading-relaxed ${
                  isDark ? "text-zinc-300" : "text-zinc-600"
                }`}
              >
                {lang === "id"
                  ? project.description
                  : project.descriptionEn || project.description}
              </p>

              <div className="mt-auto pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tItem) => (
                    <span
                      key={tItem}
                      className={`rounded px-2 py-0.5 font-mono text-[11px] font-medium ${
                        isDark
                          ? "bg-zinc-950 text-zinc-300 ring-1 ring-zinc-800"
                          : "bg-zinc-100 text-zinc-700 ring-1 ring-zinc-200"
                      }`}
                    >
                      {tItem}
                    </span>
                  ))}
                </div>

                {/* Links */}
                {(hasDemo || hasRepo) && (
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    {hasDemo && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[10px] font-bold transition hover:-translate-y-0.5 ${
                          isDark
                            ? "border-blue-500/60 bg-blue-500/10 text-blue-300 hover:bg-blue-500/20"
                            : "border-zinc-900 bg-blue-600 text-white shadow-[2px_2px_0px_#18181b] hover:bg-blue-700"
                        }`}
                      >
                        <span aria-hidden>↗</span> {demoLabel}
                      </a>
                    )}
                    {hasRepo && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        onClick={(e) => e.stopPropagation()}
                        className={`inline-flex items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[10px] font-bold transition hover:-translate-y-0.5 ${
                          isDark
                            ? "border-zinc-600 bg-zinc-950 text-zinc-200 hover:border-zinc-400"
                            : "border-zinc-900 bg-white text-zinc-900 shadow-[2px_2px_0px_#18181b] hover:bg-zinc-100"
                        }`}
                      >
                        <span aria-hidden>⌂</span> {repoLabel}
                      </a>
                    )}
                  </div>
                )}

                <div className="mt-4 flex items-center justify-between gap-3">
                  <span
                    className={`min-w-0 truncate text-[11px] ${
                      isDark ? "text-zinc-500" : "text-zinc-400"
                    }`}
                  >
                    {project.highlight
                      ? lang === "id"
                        ? project.highlight
                        : project.highlightEn || project.highlight
                      : "Project"}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFlipped((v) => !v)}
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded border px-2.5 py-1 font-mono text-[10px] font-bold transition ${
                      isDark
                        ? "border-zinc-700 bg-zinc-950 text-emerald-400 hover:border-emerald-500"
                        : "border-zinc-900 bg-emerald-300 text-zinc-950 shadow-[2px_2px_0px_#18181b] hover:-translate-y-0.5"
                    }`}
                  >
                    {frontLabel} <span aria-hidden>↻</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* BACK */}
          <div
            className={`backface-hidden rotate-y-180 absolute inset-0 flex flex-col overflow-hidden rounded-xl border-2 ${
              flipped ? "pointer-events-auto" : "pointer-events-none"
            } ${
              isDark
                ? "border-emerald-500/50 bg-zinc-950 shadow-[4px_4px_0px_#064e3b]"
                : "border-zinc-900 bg-zinc-950 shadow-[4px_4px_0px_#18181b]"
            }`}
          >
            {/* Browser chrome */}
            <div className="flex items-center justify-between gap-2 border-b border-zinc-800 bg-zinc-900 px-3 py-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>
              <p className="truncate font-mono text-[10px] text-zinc-400">
                {dashboardLabel} • {project.title}
              </p>
              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-400">
                LIVE
              </span>
            </div>

            {/* Dashboard screenshot / mock */}
            <div className="relative flex-1 bg-zinc-950 p-3">
              {project.image ? (
                <button
                  type="button"
                  onClick={() => onZoom(project.image!, project.title)}
                  className="group/img relative h-full w-full overflow-hidden rounded-lg border border-zinc-800 bg-zinc-900"
                >
                  <Image
                    src={project.image}
                    alt={`${project.title} dashboard`}
                    fill
                    className="object-cover object-top transition duration-500 group-hover/img:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />
                  <span className="absolute bottom-2 right-2 rounded border border-zinc-700 bg-zinc-900/90 px-2 py-0.5 font-mono text-[10px] font-bold text-amber-300">
                    {lang === "id" ? "Klik untuk zoom" : "Click to zoom"} 🔍
                  </span>
                </button>
              ) : (
                <div className="flex h-full flex-col overflow-hidden rounded-lg border border-zinc-800 bg-[#0f141a]">
                  {/* Mock dashboard top bar */}
                  <div className="flex items-center justify-between border-b border-zinc-800 bg-zinc-900/80 px-3 py-2">
                    <div className="flex items-center gap-2">
                      <div className="h-5 w-5 rounded bg-emerald-500/30" />
                      <div className="h-2 w-20 rounded bg-zinc-700" />
                    </div>
                    <div className="flex gap-1.5">
                      <div className="h-4 w-10 rounded bg-zinc-800" />
                      <div className="h-4 w-10 rounded bg-emerald-500/30" />
                    </div>
                  </div>
                  <div className="flex flex-1 gap-2 p-2.5">
                    {/* Sidebar */}
                    <div className="hidden w-14 flex-col gap-1.5 rounded-md bg-zinc-900/70 p-1.5 sm:flex">
                      <div className="h-5 w-full rounded bg-emerald-500/30" />
                      <div className="h-4 w-full rounded bg-zinc-800" />
                      <div className="h-4 w-full rounded bg-zinc-800" />
                      <div className="h-4 w-full rounded bg-zinc-800" />
                      <div className="mt-auto h-4 w-full rounded bg-zinc-800" />
                    </div>
                    {/* Main */}
                    <div className="flex flex-1 flex-col gap-2">
                      <div className="grid grid-cols-3 gap-1.5">
                        {[
                          "bg-blue-500/25",
                          "bg-emerald-500/25",
                          "bg-amber-500/25",
                        ].map((c, i) => (
                          <div
                            key={i}
                            className={`rounded-md border border-zinc-800 ${c} p-2`}
                          >
                            <div className="h-1.5 w-8 rounded bg-white/20" />
                            <div className="mt-2 h-3 w-10 rounded bg-white/30" />
                          </div>
                        ))}
                      </div>
                      <div className="flex-1 rounded-md border border-zinc-800 bg-zinc-900/60 p-2">
                        <div className="flex items-center justify-between">
                          <div className="h-1.5 w-16 rounded bg-zinc-700" />
                          <div className="h-1.5 w-8 rounded bg-emerald-500/40" />
                        </div>
                        <div className="mt-3 flex items-end gap-1.5">
                          {[35, 55, 40, 75, 60, 85, 50].map((h, i) => (
                            <div
                              key={i}
                              className="flex-1 rounded-t bg-gradient-to-t from-emerald-500/40 to-blue-400/50"
                              style={{ height: `${h}%`, minHeight: 10 }}
                            />
                          ))}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-1.5">
                        <div className="rounded-md border border-zinc-800 bg-zinc-900/60 p-2">
                          <div className="h-1.5 w-12 rounded bg-zinc-700" />
                          <div className="mt-2 space-y-1">
                            <div className="h-1.5 w-full rounded bg-zinc-800" />
                            <div className="h-1.5 w-4/5 rounded bg-zinc-800" />
                            <div className="h-1.5 w-3/5 rounded bg-zinc-800" />
                          </div>
                        </div>
                        <div className="flex items-center justify-center rounded-md border border-zinc-800 bg-zinc-900/60 p-2">
                          <div className="relative h-12 w-12 rounded-full border-4 border-emerald-500/30 border-t-emerald-400 border-r-blue-400">
                            <div className="absolute inset-2 rounded-full bg-zinc-800/80" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="border-t border-zinc-800 px-3 py-2">
                    <p className="truncate font-mono text-[10px] text-zinc-400">
                      <span className="text-emerald-400">●</span> {screenshotLabel}: {project.title}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Back footer */}
            <div className="flex items-center justify-between gap-3 border-t border-zinc-800 bg-zinc-900/80 px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2">
                {hasDemo && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded border border-blue-500/50 bg-blue-500/10 px-2 py-1 font-mono text-[10px] font-bold text-blue-300 transition hover:bg-blue-500/20"
                  >
                    ↗ {demoLabel}
                  </a>
                )}
                {hasRepo && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    onClick={(e) => e.stopPropagation()}
                    className="inline-flex items-center gap-1 rounded border border-zinc-700 bg-zinc-950 px-2 py-1 font-mono text-[10px] font-bold text-zinc-200 transition hover:border-zinc-500"
                  >
                    ⌂ {repoLabel}
                  </a>
                )}
                {!hasDemo && !hasRepo && (
                  <p className="truncate font-mono text-[10px] text-zinc-400">
                    {project.tech.slice(0, 3).join(" • ")}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setFlipped(false)}
                className="inline-flex shrink-0 items-center gap-1.5 rounded border border-zinc-700 bg-zinc-950 px-2.5 py-1 font-mono text-[10px] font-bold text-amber-300 transition hover:border-amber-400"
              >
                ↩ {backLabel}
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.article>
  );
}