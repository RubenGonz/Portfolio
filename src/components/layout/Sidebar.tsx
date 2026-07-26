"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import NextLink from "next/link";
import { Link } from "@/navigation";
import { ThemeSelector } from "./ThemeSelector";
import { AvailableBadge } from "@/components/ui";
import { LocaleSwitcher } from "./LocaleSwitcher";
import type { NavLink } from "@/config/nav";
import { siteConfig } from "@/config/site";
import type { AvailableContent } from "@/types";

interface Props {
  open: boolean;
  setOpen: (open: boolean) => void;
  navLinks: NavLink[];
  available: AvailableContent;
}

export const Sidebar = ({ open, setOpen, navLinks, available }: Props) => {
  const t = useTranslations("nav");
  const tc = useTranslations("common");
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<Element | null>(null);

  // While open: move focus in, close on Escape, restore focus on close.
  useEffect(() => {
    if (!open) return;
    openerRef.current = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      (openerRef.current as HTMLElement | null)?.focus?.();
    };
  }, [open, setOpen]);

  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-10 bg-black/60 backdrop-blur-sm"
          aria-hidden="true"
        />
      )}

      <div
        role="dialog"
        aria-modal="true"
        aria-label={tc("navigationMenu")}
        /* inert removes the off-screen panel from tab order and the a11y tree */
        inert={!open}
        className={`fixed right-0 top-0 h-screen w-72 bg-elevated z-20 border-l border-line/5
          transform transition-transform duration-300 ease-in-out flex flex-col
          ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-line/5">
          <span className="flex items-center gap-2">
            <span className="font-display font-bold uppercase text-sm leading-none bg-brand text-on-accent px-1.5 py-1">
              RG
            </span>
            <span className="font-display font-bold uppercase text-base text-fg">rubengonz</span>
          </span>
          <button
            ref={closeRef}
            onClick={() => setOpen(false)}
            aria-label={tc("closeMenu")}
            className="font-mono text-faint hover:text-fg transition-colors text-xs p-1 cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="flex flex-col gap-1 p-4 flex-1">
          {navLinks.map(({ key, href }, i) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="font-mono text-sm text-muted hover:text-fg transition-colors
                px-4 py-3 border border-transparent hover:border-line/5 hover:bg-line/2 cursor-pointer"
            >
              <span className="text-subtle mr-3 text-xs" aria-hidden="true">0{i + 1}</span>
              {t(key)}
            </Link>
          ))}
        </div>

        <div className="px-6 py-5 border-t border-line/5">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-[11px] text-faint tracking-widest uppercase">{tc("theme")}</span>
            <ThemeSelector />
          </div>
          <div className="flex items-center justify-between mb-5">
            <span className="font-mono text-[11px] text-faint tracking-widest uppercase">{tc("lang")}</span>
            <LocaleSwitcher />
          </div>

          {available.available && <AvailableBadge label={available.label} className="mb-4" />}
          <a
            href={`mailto:${siteConfig.email}`}
            className="font-mono text-[11px] text-muted hover:text-fg transition-colors break-all cursor-pointer"
          >
            {siteConfig.email}
          </a>
          <NextLink
            href="/admin"
            onClick={() => setOpen(false)}
            className="font-mono text-[10px] tracking-widest uppercase text-faint hover:text-subtle transition-colors mt-4 flex items-center gap-1.5 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <circle cx="12" cy="10" r="3" />
              <path d="M6.168 18.849a4 4 0 0 1 3.832 -2.849h4a4 4 0 0 1 3.834 2.855" />
            </svg>
            {t("admin")}
          </NextLink>
        </div>
      </div>
    </>
  );
};
