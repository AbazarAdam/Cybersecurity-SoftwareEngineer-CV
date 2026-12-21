"use client";

import {
  AcademicCapIcon,
  ArrowDownIcon,
  BriefcaseIcon,
  CommandLineIcon,
  CpuChipIcon,
  EnvelopeIcon,
  EyeIcon,
  PhoneIcon,
  RocketLaunchIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TrophyIcon,
} from "@heroicons/react/24/outline";
import Image from "next/image";
import { useEffect, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { GithubIcon, LinkedinIcon } from "./components/BrandIcons";
import CertificatesCarousel from "./components/CertificatesCarousel";
import CopyEmailButton from "./components/CopyEmailButton";
import CyberBackground from "./components/CyberBackground";
import EarthPlanet from "./components/EarthPlanet";
import FeaturedProject from "./components/FeaturedProject";
import Navbar from "./components/Navbar";
import ScrollProgress from "./components/ScrollProgress";
import ScrollToTop from "./components/ScrollToTop";
import SectionReveal from "./components/SectionReveal";
import { badges, copy, projectRepos, site, type Lang } from "./data/content";

function SectionHeading({
  icon,
  title,
  intro,
  isArabic,
}: {
  icon: ReactNode;
  title: string;
  intro?: string;
  isArabic: boolean;
}) {
  return (
    <div className={cn("text-center", isArabic ? "lg:text-right" : "lg:text-left")}>
      <div
        className={cn(
          "flex items-center justify-center gap-2.5 text-neon-blue sm:gap-3",
          isArabic ? "lg:justify-start" : "lg:justify-start"
        )}
      >
        <span className="shrink-0">{icon}</span>
        <h2 className={cn("section-title min-w-0", isArabic && "tracking-normal")}>{title}</h2>
      </div>
      {intro && (
        <p className="mx-auto mt-3 max-w-2xl text-sm text-foreground-secondary sm:text-base lg:mx-0">
          {intro}
        </p>
      )}
    </div>
  );
}

function CardLabel({ children, isArabic }: { children: ReactNode; isArabic: boolean }) {
  return (
    <p
      className={cn(
        "font-display text-xs font-bold uppercase text-neon-blue sm:text-sm",
        isArabic ? "tracking-normal" : "tracking-[0.15em] sm:tracking-[0.2em]"
      )}
    >
      {children}
    </p>
  );
}

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const isArabic = lang === "ar";
  const t = copy[lang];
  const start = isArabic ? "lg:text-right" : "lg:text-left";
  const startJustify = "lg:justify-start";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";
  }, [lang, isArabic]);

  return (
    <div
      id="top"
      dir={isArabic ? "rtl" : "ltr"}
      className={cn("min-h-screen overflow-x-hidden", isArabic ? "text-right font-arabic" : "text-left")}
    >
      <a href="#about" className="skip-link">
        {isArabic ? "تخطي إلى المحتوى" : "Skip to content"}
      </a>
      <CyberBackground />
      <ScrollProgress />
      <Navbar
        links={t.navLinks}
        languageLabel={isArabic ? "EN" : "AR"}
        onLanguageToggle={() => setLang(isArabic ? "en" : "ar")}
        cvLabel={t.nav.cv}
        cvHref={site.cv}
        menuLabel={t.nav.menu}
      />
      <ScrollToTop />

      <main className="relative overflow-x-hidden">
        {/* ───────────── Hero ───────────── */}
        <section className="relative w-full max-w-[100vw] overflow-hidden pb-8 pt-24 sm:pb-10 sm:pt-32">
          <EarthPlanet />
          <div className="relative z-10 mx-auto grid w-full max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
            <SectionReveal
              className={cn(
                "flex w-full flex-col items-center space-y-4 text-center sm:space-y-6",
                isArabic ? "lg:items-start lg:text-right" : "lg:items-start lg:text-left"
              )}
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-success/30 bg-success/10 px-3 py-1.5 text-[11px] font-semibold text-success sm:text-xs">
                <span className="pulse-dot" aria-hidden="true" />
                {t.status}
              </span>

              <p
                className={cn(
                  "w-full break-words text-[10px] font-bold uppercase text-neon-blue sm:text-xs",
                  isArabic ? "tracking-normal" : "tracking-wider sm:tracking-[0.4em]"
                )}
              >
                {t.hero.kicker}
              </p>

              <div className="w-full space-y-2 sm:space-y-3">
                <h1 className="gradient-text font-display text-3xl font-black leading-tight sm:text-5xl md:text-6xl">
                  {isArabic ? "اباذر ادم" : "Abazar Adam"}
                </h1>
                <p className="text-base font-semibold text-neon-blue sm:text-xl">{t.hero.title}</p>
              </div>

              <p className="w-full max-w-xl text-sm leading-relaxed text-foreground-secondary sm:text-lg">
                {t.hero.summary}
              </p>

              <div className="w-full max-w-full overflow-hidden text-[11px] text-foreground sm:text-sm">
                <span
                  className={cn(
                    "typewriter inline-block max-w-full whitespace-pre-wrap break-words",
                    isArabic && "typewriter-rtl"
                  )}
                >
                  {t.hero.typewriter}
                </span>
              </div>

              <div
                className={cn(
                  "flex w-full flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center",
                  startJustify
                )}
              >
                <div className="flex w-full max-w-xs gap-3 sm:w-auto sm:max-w-none">
                  <a
                    className="btn-primary inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap !px-4 text-xs sm:min-w-[130px] sm:flex-none sm:!px-6 sm:text-sm"
                    href={site.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <EyeIcon className="h-4 w-4" />
                    {t.hero.ctaCv}
                  </a>
                  <a
                    className="btn-secondary inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap !px-4 text-xs sm:min-w-[130px] sm:flex-none sm:!px-6 sm:text-sm"
                    href="#contact"
                  >
                    <EnvelopeIcon className="h-4 w-4" />
                    {t.hero.ctaContact}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <a
                    className="btn-ghost !p-2.5 sm:!p-3"
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                  >
                    <GithubIcon className="h-5 w-5" />
                  </a>
                  <a
                    className="btn-ghost !p-2.5 sm:!p-3"
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon className="h-5 w-5" />
                  </a>
                </div>
              </div>
            </SectionReveal>

            <SectionReveal className="glass-card float-slow w-full max-w-sm self-center rounded-2xl border border-neon-blue/20 p-5 sm:rounded-3xl sm:p-6 lg:max-w-none lg:self-start">
              <div className={cn("flex items-center justify-center gap-3 text-neon-blue", startJustify)}>
                <CpuChipIcon className="h-5 w-5" />
                <CardLabel isArabic={isArabic}>{t.profile.title}</CardLabel>
              </div>
              <div
                className={cn(
                  "mt-5 space-y-3 text-center text-xs leading-relaxed text-foreground-secondary sm:mt-6 sm:space-y-4 sm:text-sm",
                  start
                )}
              >
                {t.profile.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className={cn("mt-5 flex flex-wrap justify-center gap-2 sm:mt-6", startJustify)}>
                {t.profile.tags.map((tag) => (
                  <span key={tag} className="tag">
                    {tag}
                  </span>
                ))}
              </div>
            </SectionReveal>
          </div>

          {/* Stats strip */}
          <SectionReveal className="relative z-10 mx-auto mt-10 w-full max-w-6xl px-4 sm:px-6" delay={0.1}>
            <dl className="grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-4">
              {t.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card rounded-xl px-4 py-4 text-center sm:rounded-2xl sm:py-5"
                >
                  <dt className="order-2 mt-1 text-[11px] font-medium text-foreground-secondary sm:text-xs">
                    {stat.label}
                  </dt>
                  <dd className="font-display text-2xl font-black text-neon-blue sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
            <a
              href="#about"
              aria-label="Scroll to about"
              className="mx-auto mt-6 hidden h-9 w-9 items-center justify-center rounded-full border border-neon-blue/30 text-neon-blue transition-colors hover:bg-neon-blue/10 sm:flex"
            >
              <ArrowDownIcon className="h-4 w-4" />
            </a>
          </SectionReveal>
        </section>

        {/* ───────────── About ───────────── */}
        <section id="about" className="py-10 sm:py-14">
          <SectionReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              icon={<SparklesIcon className="h-6 w-6" />}
              title={t.about.title}
              isArabic={isArabic}
            />
            <div
              className={cn(
                "mt-6 grid gap-6 text-center lg:grid-cols-[1.2fr_0.8fr] lg:gap-8",
                start
              )}
            >
              <p className="text-sm leading-relaxed text-foreground-secondary sm:text-base">
                {t.about.body}
              </p>
              <div className="glass-card rounded-xl p-5 sm:rounded-2xl sm:p-6">
                <CardLabel isArabic={isArabic}>{t.about.focusLabel}</CardLabel>
                <div className={cn("mt-4 flex flex-wrap justify-center gap-2", startJustify)}>
                  {t.about.focusAreas.map((focus) => (
                    <span key={focus} className="tag">
                      {focus}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* ───────────── Experience ───────────── */}
        <section id="experience" className="py-10 sm:py-14">
          <SectionReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              icon={<BriefcaseIcon className="h-6 w-6" />}
              title={t.experience.title}
              intro={t.experience.intro}
              isArabic={isArabic}
            />
            <ol className="timeline mt-8 space-y-6">
              {t.experience.items.map((exp) => (
                <li key={`${exp.company}-${exp.role}`} className="relative ps-10 sm:ps-12">
                  <span className="timeline-dot" aria-hidden="true" />
                  <div className="glass-card rounded-xl p-5 sm:rounded-2xl sm:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold text-foreground sm:text-lg">
                          {exp.role}
                        </h3>
                        <p className="mt-1 text-sm font-semibold text-neon-blue">{exp.company}</p>
                      </div>
                      <span className="tag tag-mono">{exp.period}</span>
                    </div>
                    <p className="mt-3 text-sm text-foreground-secondary">{exp.summary}</p>
                    <ul className="mt-4 space-y-2 text-xs leading-relaxed text-foreground-secondary sm:text-sm">
                      {exp.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-3">
                          <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neon-blue" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span key={tag} className="tag tag-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </SectionReveal>
        </section>

        {/* ───────────── Projects ───────────── */}
        <section id="projects" className="py-10 sm:py-14">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionReveal>
              <SectionHeading
                icon={<RocketLaunchIcon className="h-6 w-6" />}
                title={t.projects.title}
                intro={t.projects.intro}
                isArabic={isArabic}
              />
            </SectionReveal>

            <SectionReveal className="mt-8">
              <FeaturedProject t={t.projects} isArabic={isArabic} />
            </SectionReveal>

            <SectionReveal className="mt-10">
              <p
                className={cn(
                  "text-center font-display text-sm font-bold uppercase tracking-[0.18em] text-foreground-secondary",
                  start
                )}
              >
                {t.projects.moreTitle}
              </p>
              <div className="mt-5 grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
                {t.projects.items.map((project) => (
                  <article
                    key={project.name}
                    className="glass-card flex h-full flex-col rounded-xl p-5 hover:-translate-y-1 sm:rounded-2xl sm:p-6"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-display text-sm font-bold text-foreground sm:text-base">
                        {project.name}
                      </h3>
                      <span className="tag tag-mono flex-shrink-0">{project.period}</span>
                    </div>
                    {project.summary && (
                      <p className="mt-2 text-xs text-foreground-secondary sm:text-sm">
                        {project.summary}
                      </p>
                    )}
                    <ul className="mt-3 flex-1 space-y-1.5 text-xs text-foreground-secondary">
                      {project.highlights.map((h) => (
                        <li key={h} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-neon-blue" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span key={tag} className="tag tag-mono">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
              <div className={cn("mt-6 flex justify-center", startJustify)}>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-sm"
                >
                  <GithubIcon className="h-4 w-4" />
                  {t.projects.moreOnGithub}
                </a>
              </div>
            </SectionReveal>
          </div>
        </section>

        {/* ───────────── Skills ───────────── */}
        <section id="skills" className="py-10 sm:py-14">
          <SectionReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              icon={<CpuChipIcon className="h-6 w-6" />}
              title={t.skills.title}
              intro={t.skills.intro}
              isArabic={isArabic}
            />
            <div className="mt-8 grid gap-4 sm:gap-6 md:grid-cols-2">
              {t.skills.groups.map((group, index) => {
                const Icon = group.icon;
                const wide = group.featured || index === t.skills.groups.length - 1;
                return (
                  <div
                    key={group.title}
                    className={cn(
                      "glass-card rounded-xl p-5 text-center hover:-translate-y-1 hover:border-neon-blue/40 sm:rounded-2xl sm:p-6",
                      start,
                      wide && "md:col-span-2",
                      group.featured && "border-neon-blue/40 ring-1 ring-neon-blue/20"
                    )}
                  >
                    <div className={cn("flex items-center justify-center gap-3 text-neon-blue", startJustify)}>
                      <Icon className="h-5 w-5" />
                      <h3 className="font-display text-sm font-bold text-foreground sm:text-base">
                        {group.title}
                      </h3>
                    </div>
                    <div className={cn("mt-4 flex flex-wrap justify-center gap-2", startJustify)}>
                      {group.skills.map((skill) => (
                        <span key={skill} className="tag">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </SectionReveal>
        </section>

        {/* ───────────── Education ───────────── */}
        <section id="education" className="py-10 sm:py-14">
          <SectionReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              icon={<AcademicCapIcon className="h-6 w-6" />}
              title={t.education.title}
              isArabic={isArabic}
            />
            <div className="mt-6 grid gap-4 sm:gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className={cn("glass-card rounded-xl p-5 text-center sm:rounded-2xl sm:p-6", start)}>
                <span className="tag tag-mono">{t.education.period}</span>
                <h3 className="mt-3 font-display text-base font-bold text-foreground sm:text-xl">
                  {t.education.degree}
                </h3>
                <p className="mt-2 text-sm text-foreground-secondary">{t.education.school}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-neon-blue/25 bg-neon-blue/10 px-3 py-1.5 text-xs font-semibold text-neon-blue">
                  <TrophyIcon className="h-4 w-4" />
                  {t.education.award}
                </p>
              </div>
              <div className={cn("glass-card rounded-xl p-5 text-center sm:rounded-2xl sm:p-6", start)}>
                <CardLabel isArabic={isArabic}>{t.education.focusLabel}</CardLabel>
                <div className={cn("mt-4 flex flex-wrap justify-center gap-2", startJustify)}>
                  {t.education.coursework.map((course) => (
                    <span key={course} className="tag">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* ───────────── Certifications & Badges ───────────── */}
        <section id="certifications" className="py-10 sm:py-14">
          <SectionReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              icon={<ShieldCheckIcon className="h-6 w-6" />}
              title={t.certifications.title}
              intro={t.certifications.description}
              isArabic={isArabic}
            />
            <div className="mt-8" dir="ltr">
              <CertificatesCarousel viewLabel={t.certifications.view} />
            </div>

            <p
              className={cn(
                "mt-10 text-center font-display text-sm font-bold uppercase tracking-[0.18em] text-foreground-secondary",
                start
              )}
            >
              {t.certifications.badgesTitle}
            </p>
            <div className="mt-5 grid grid-cols-3 gap-3 sm:gap-5 md:grid-cols-6">
              {badges.map((badge) => (
                <div
                  key={badge.title}
                  className="glass-card badge-item group flex flex-col items-center justify-center rounded-xl p-3 sm:p-4"
                >
                  <div className="relative h-16 w-16 sm:h-20 sm:w-20">
                    <Image
                      src={badge.image}
                      alt={badge.title}
                      fill
                      sizes="80px"
                      className="object-contain"
                    />
                  </div>
                  <p className="mt-2 text-center text-[10px] font-medium text-foreground-secondary transition-colors group-hover:text-neon-blue sm:text-xs">
                    {badge.title}
                  </p>
                </div>
              ))}
            </div>
          </SectionReveal>
        </section>

        {/* ───────────── Languages & Strengths ───────────── */}
        <section id="languages" className="py-10 sm:py-14">
          <SectionReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              icon={<CommandLineIcon className="h-6 w-6" />}
              title={t.languages.title}
              isArabic={isArabic}
            />
            <div className="mt-6 grid gap-4 sm:gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="glass-card rounded-xl p-5 sm:rounded-2xl sm:p-6">
                <CardLabel isArabic={isArabic}>{t.languages.languagesLabel}</CardLabel>
                <div className="mt-4 space-y-3 text-sm text-foreground-secondary">
                  {t.languages.list.map((language) => (
                    <div key={language.label} className="flex items-center justify-between">
                      <span className="font-medium text-foreground">{language.label}</span>
                      <span className="text-muted">{language.level}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-card rounded-xl p-5 sm:rounded-2xl sm:p-6">
                <CardLabel isArabic={isArabic}>{t.languages.softSkillsLabel}</CardLabel>
                <div className={cn("mt-4 flex flex-wrap justify-center gap-2", startJustify)}>
                  {t.languages.softSkills.map((skill) => (
                    <span key={skill} className="tag">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="glass-card scan-line mt-6 rounded-2xl p-6 text-center sm:rounded-3xl sm:p-8">
              <CardLabel isArabic={isArabic}>{t.objective.title}</CardLabel>
              <p className="mx-auto mt-4 max-w-3xl text-sm leading-relaxed text-foreground-secondary sm:text-lg">
                {t.objective.text}
              </p>
            </div>
          </SectionReveal>
        </section>

        {/* ───────────── Contact ───────────── */}
        <section id="contact" className="py-10 pb-16 sm:py-14 sm:pb-20">
          <SectionReveal className="mx-auto w-full max-w-6xl px-4 sm:px-6">
            <SectionHeading
              icon={<EnvelopeIcon className="h-6 w-6" />}
              title={t.contact.title}
              isArabic={isArabic}
            />
            <div className="mt-6 grid gap-4 sm:gap-6 lg:grid-cols-[1.1fr_0.9fr]">
              <div className={cn("glass-card rounded-xl p-5 text-center sm:rounded-2xl sm:p-6", start)}>
                <p className="text-sm text-foreground-secondary sm:text-base">{t.contact.intro}</p>
                <div
                  className={cn(
                    "mt-5 flex flex-col items-center gap-1 text-sm text-foreground-secondary",
                    isArabic ? "lg:items-start" : "lg:items-start"
                  )}
                >
                  <a
                    href={`mailto:${site.email}`}
                    className="flex items-center gap-3 rounded-lg p-2 transition-all hover:bg-neon-blue/10 hover:text-neon-blue"
                  >
                    <EnvelopeIcon className="h-5 w-5 text-neon-blue" />
                    {site.email}
                  </a>
                  <a
                    href={site.phoneHref}
                    className="flex items-center gap-3 rounded-lg p-2 transition-all hover:bg-neon-blue/10 hover:text-neon-blue"
                  >
                    <PhoneIcon className="h-5 w-5 text-neon-blue" />
                    <span dir="ltr">{site.phone}</span>
                  </a>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg p-2 transition-all hover:bg-neon-blue/10 hover:text-neon-blue"
                  >
                    <GithubIcon className="h-5 w-5 text-neon-blue" />
                    <span dir="ltr">github.com/AbazarAdam</span>
                  </a>
                  <a
                    href={site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 rounded-lg p-2 transition-all hover:bg-neon-blue/10 hover:text-neon-blue"
                  >
                    <LinkedinIcon className="h-5 w-5 text-neon-blue" />
                    <span dir="ltr">linkedin.com/in/abazaradam</span>
                  </a>
                </div>
                <div className={cn("mt-5 flex flex-wrap justify-center gap-3", startJustify)}>
                  <a
                    href={`mailto:${site.email}`}
                    className="btn-primary inline-flex items-center gap-2 text-xs"
                  >
                    <EnvelopeIcon className="h-4 w-4" />
                    {t.contact.email}
                  </a>
                  <CopyEmailButton
                    email={site.email}
                    label={t.contact.copy}
                    copiedLabel={t.contact.copied}
                  />
                </div>
              </div>

              <div className={cn("glass-card rounded-xl p-5 text-center sm:rounded-2xl sm:p-6", start)}>
                <CardLabel isArabic={isArabic}>{t.contact.focusLabel}</CardLabel>
                <p className="mt-4 text-sm leading-relaxed text-foreground-secondary">
                  {t.contact.currentFocus}
                </p>
                <div className={cn("mt-5 flex flex-col items-center gap-3", "lg:items-start")}>
                  <a
                    href={site.cv}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary inline-flex items-center gap-2 text-xs"
                  >
                    <EyeIcon className="h-4 w-4" />
                    {t.hero.ctaCv}
                  </a>
                  {projectRepos.map((repo) => (
                    <a
                      key={repo.url}
                      href={repo.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-semibold text-neon-blue hover:underline"
                    >
                      <GithubIcon className="h-4 w-4" />
                      <span dir="ltr">{repo.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </SectionReveal>
        </section>
      </main>

      <footer className="border-t border-neon-blue/10 py-6 text-center text-xs text-muted">
        <p>
          © {new Date().getFullYear()} {isArabic ? "اباذر ادم" : "Abazar Adam"}
        </p>
      </footer>
    </div>
  );
}
