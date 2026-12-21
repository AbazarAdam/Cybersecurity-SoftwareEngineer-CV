"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import { Sheet, SheetTrigger, SheetContent, SheetClose } from "./ui/sheet";
import { cn } from "@/lib/utils";

type NavLink = {
  readonly label: string;
  readonly href: string;
};

type NavbarProps = {
  links: readonly NavLink[];
  languageLabel: string;
  onLanguageToggle: () => void;
  cvLabel: string;
  cvHref: string;
  menuLabel: string;
};

export default function Navbar({
  links,
  languageLabel,
  onLanguageToggle,
  cvLabel,
  cvHref,
  menuLabel,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<string>("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      if (window.scrollY < 120) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently in view
  useEffect(() => {
    const ids = links.map((l) => l.href.replace("#", ""));
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible && window.scrollY >= 120) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.25, 0.5, 1] }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [links]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-neon-blue/15 bg-background/80 shadow-lg shadow-black/5 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6 sm:py-4">
        <Link
          href="#top"
          aria-label="Abazar Adam — back to top"
          className="group relative font-display text-lg font-bold tracking-[0.3em] text-neon-blue transition-all hover:text-neon-blue-bright sm:text-xl"
        >
          <span className="relative z-10">AA</span>
          <span className="absolute inset-0 -z-10 rounded-lg bg-neon-blue/5 opacity-0 transition-opacity group-hover:opacity-100" />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
          {links.map((link) => {
            const isActive = active === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "group relative rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:text-neon-blue",
                  isActive ? "text-neon-blue" : "text-foreground-secondary"
                )}
              >
                {link.label}
                <span
                  className={cn(
                    "absolute inset-x-3 -bottom-0.5 h-0.5 origin-left rounded-full bg-neon-blue transition-transform duration-300 group-hover:scale-x-100",
                    isActive ? "scale-x-100" : "scale-x-0"
                  )}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href={cvHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary hidden items-center !px-4 !py-1.5 text-xs sm:inline-flex"
          >
            {cvLabel}
          </a>

          <ThemeToggle />

          <button
            type="button"
            className="hidden rounded-full border-2 border-neon-blue/30 px-4 py-1.5 text-xs font-bold text-neon-blue transition-all hover:border-neon-blue hover:bg-neon-blue/10 lg:inline-flex"
            onClick={onLanguageToggle}
            aria-label="Toggle language between English and Arabic"
          >
            {languageLabel}
          </button>

          <div className="lg:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neon-blue/20 bg-glass text-foreground-secondary backdrop-blur-md transition-all hover:border-neon-blue/40 hover:text-neon-blue"
                aria-label={menuLabel}
              >
                <Menu className="h-5 w-5" />
              </SheetTrigger>
              <SheetContent side="top" className="px-6 pb-8 pt-14">
                <nav aria-label="Mobile" className="flex flex-col gap-1">
                  {links.map((link) => (
                    <SheetClose
                      key={link.href}
                      className="w-full text-left"
                      onClick={() => {
                        const el = document.querySelector(link.href);
                        if (el) {
                          el.scrollIntoView({ behavior: "smooth" });
                        }
                      }}
                    >
                      <span className="flex items-center rounded-xl px-4 py-3 text-sm font-medium text-foreground-secondary transition-all hover:translate-x-1 hover:bg-neon-blue/10 hover:text-neon-blue">
                        {link.label}
                      </span>
                    </SheetClose>
                  ))}
                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-neon-blue/10 pt-4">
                    <a
                      href={cvHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex items-center justify-center !px-4 !py-2.5 text-xs"
                    >
                      {cvLabel}
                    </a>
                    <SheetClose className="w-full" onClick={onLanguageToggle}>
                      <span className="flex items-center justify-center rounded-full border-2 border-neon-blue/30 px-4 py-2.5 text-xs font-bold text-neon-blue transition-all hover:border-neon-blue hover:bg-neon-blue/10">
                        {languageLabel}
                      </span>
                    </SheetClose>
                  </div>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
