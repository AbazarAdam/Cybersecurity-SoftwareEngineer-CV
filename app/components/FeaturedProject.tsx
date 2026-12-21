"use client";

import { ArrowTopRightOnSquareIcon, ShieldCheckIcon } from "@heroicons/react/24/outline";
import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { cyberThreatX, type Copy } from "../data/content";
import { GithubIcon } from "./BrandIcons";

type Tab = "dashboard" | "matrix";

const shots: Record<Tab, { src: string; width: number; height: number }> = {
  dashboard: { src: cyberThreatX.dashboardImage, width: 1920, height: 1080 },
  matrix: { src: cyberThreatX.matrixImage, width: 1464, height: 680 },
};

type Props = {
  t: Copy["projects"];
  isArabic: boolean;
};

export default function FeaturedProject({ t, isArabic }: Props) {
  const [tab, setTab] = useState<Tab>("dashboard");
  const tabs: Tab[] = ["dashboard", "matrix"];

  return (
    <article className="glass-card overflow-hidden rounded-2xl sm:rounded-3xl">
      {/* Header + highlights */}
      <div className={cn("p-5 sm:p-8", isArabic ? "text-right" : "text-left")}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-neon-blue/30 bg-neon-blue/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-neon-blue">
                <ShieldCheckIcon className="h-3.5 w-3.5" />
                {t.featured}
              </span>
              <span className="tag tag-mono">{t.version}</span>
              <span className="text-xs text-muted">{t.period}</span>
            </div>
            <h3 className="mt-4 font-display text-xl font-bold leading-snug text-foreground sm:text-3xl">
              {t.name}
            </h3>
          </div>

          <div className="flex flex-col items-start gap-2">
            <a
              href={cyberThreatX.repo}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center gap-2 text-sm"
            >
              <GithubIcon className="h-4 w-4" />
              {t.viewRepo}
            </a>
            <span dir="ltr" className="font-mono text-xs text-muted">
              {cyberThreatX.repoLabel}
            </span>
          </div>
        </div>

        <ul className="mt-6 grid gap-x-8 gap-y-4 text-sm leading-relaxed text-foreground-secondary md:grid-cols-2">
          {t.highlights.map((h) => (
            <li key={h} className="flex items-start gap-3">
              <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neon-blue" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
          {t.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-neon-blue/15 bg-neon-blue/5 px-3 py-2.5 text-center"
            >
              <p className="font-display text-sm font-bold text-neon-blue">{m.value}</p>
              <p className="mt-0.5 text-[10px] uppercase tracking-wider text-muted">{m.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {t.tags.map((tag) => (
            <span key={tag} className="tag tag-mono">
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Screenshots */}
      <div className="border-t border-neon-blue/15 bg-neon-blue/[0.04] p-4 sm:p-8" dir="ltr">
        <div className="mx-auto max-w-5xl overflow-hidden rounded-xl border border-white/10 bg-[#0a0d14] shadow-2xl shadow-black/30">
          <div className="flex items-center gap-3 border-b border-white/10 bg-[#0e131d] px-3 py-2">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
            <div role="tablist" aria-label="CyberThreatX screenshots" className="flex gap-1">
              {tabs.map((key) => (
                <button
                  key={key}
                  role="tab"
                  id={`ctx-tab-${key}`}
                  aria-selected={tab === key}
                  aria-controls={`ctx-panel-${key}`}
                  type="button"
                  dir={isArabic ? "rtl" : "ltr"}
                  onClick={() => setTab(key)}
                  className={cn(
                    "rounded-md px-3 py-1 text-[11px] font-semibold transition-colors sm:text-xs",
                    tab === key
                      ? "bg-white/10 text-white"
                      : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                  )}
                >
                  {t.tabs[key]}
                </button>
              ))}
            </div>
            <span className="ms-auto hidden font-mono text-[10px] text-slate-500 sm:block">
              CyberThreatX {t.version}
            </span>
          </div>

          <div className="relative aspect-[16/9] w-full">
            {tabs.map((key) => (
              <div
                key={key}
                role="tabpanel"
                id={`ctx-panel-${key}`}
                aria-labelledby={`ctx-tab-${key}`}
                hidden={tab !== key}
                className="absolute inset-0"
              >
                <Image
                  src={shots[key].src}
                  alt={t.screenshotAlt[key]}
                  width={shots[key].width}
                  height={shots[key].height}
                  sizes="(min-width: 1024px) 1000px, 100vw"
                  priority={key === "dashboard"}
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto mt-3 flex max-w-5xl flex-wrap items-center justify-between gap-2 text-xs text-muted">
          <span dir={isArabic ? "rtl" : "ltr"}>{t.caption}</span>
          <a
            href={shots[tab].src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-semibold text-neon-blue hover:underline"
          >
            {t.openFull}
            <ArrowTopRightOnSquareIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
