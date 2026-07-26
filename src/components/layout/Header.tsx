"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import NextLink from "next/link";
import { Link } from "@/navigation";
import { Sidebar } from "./Sidebar";
import { ThemeSelector } from "./ThemeSelector";
import { AvailableBadge } from "@/components/ui";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { navLinks } from "@/config/nav";
import type { AvailableContent } from "@/types";

export const Header = ({ available }: { available: AvailableContent }) => {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => { setScrolled(window.scrollY > 1); };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed h-14 w-full flex justify-between items-center px-6 z-50 text-fg transition-all duration-150 border-b-2
      ${scrolled ? "bg-bg/90 backdrop-blur-md border-line/15" : "bg-transparent border-transparent"}`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-16 focus:z-50
          focus:bg-brand focus:text-on-accent focus:px-3 focus:py-2 font-mono text-xs uppercase tracking-widest"
      >
        {tc("skipToContent")}
      </a>

      <Link href="/" className="flex items-center gap-2 group cursor-pointer">
        <span className="font-display font-bold uppercase text-sm leading-none bg-brand text-on-accent px-1.5 py-1 group-hover:-translate-y-0.5 transition-transform">
          RG
        </span>
        <span className="font-display font-bold uppercase text-sm tracking-wide text-fg">rubengonz</span>
      </Link>

      {/* xl breakpoint (not md): below ~1280px the centered nav collides with
          the right-side controls (es labels are wide), so the mobile menu
          covers everything under xl */}
      <nav className="absolute left-1/2 -translate-x-1/2 hidden xl:flex items-center gap-10">
        {navLinks.map(({ key, href }) => (
          <Link
            key={href}
            href={href}
            className="font-mono text-xs text-muted hover:text-fg tracking-widest uppercase transition-colors cursor-pointer"
          >
            {t(key)}
          </Link>
        ))}
      </nav>

      <div className="flex items-center gap-3">
        <div className="hidden xl:flex items-center gap-3">
          {available.available && <AvailableBadge label={available.label} bordered />}
          <LocaleSwitcher />
          <ThemeSelector />
          <NextLink
            href="/admin"
            aria-label={t("admin")}
            className="text-muted hover:text-fg transition-colors cursor-pointer flex items-center"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="10" r="3" />
              <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855" />
            </svg>
          </NextLink>
        </div>

        <button
          onClick={() => setOpen(true)}
          className="xl:hidden z-20 p-2 hover:bg-fg/10 transition-colors font-mono text-xs text-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50 cursor-pointer"
          aria-label={tc("openMenu")}
        >
          {tc("menu")}
        </button>

        <Sidebar open={open} setOpen={setOpen} navLinks={navLinks} available={available} />
      </div>
    </header>
  );
};
