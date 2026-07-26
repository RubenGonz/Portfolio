"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/navigation";
import { routing } from "@/i18n/routing";

/** Single toggle block. With only two locales there's never a choice to make —
 *  switching is always a flip between them — so the whole EN/ES pair is one
 *  button, not two separate targets. Clicking anywhere flips the locale. */
export const LocaleSwitcher = () => {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const tc = useTranslations("common");

  const next = locale === "en" ? "es" : "en";
  const toggle = () => router.replace(pathname, { locale: next });

  return (
    <button
      onClick={toggle}
      aria-label={tc("switchLanguage")}
      className="flex items-center gap-1 font-mono text-[11px] tracking-widest cursor-pointer group
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/50"
    >
      {routing.locales.map((l, i) => (
        <span key={l} className="flex items-center gap-1">
          {i > 0 && <span className="text-subtle/40" aria-hidden="true">/</span>}
          <span
            className={`uppercase transition-colors ${
              l === locale ? "text-fg" : "text-subtle group-hover:text-muted"
            }`}
          >
            {l}
          </span>
        </span>
      ))}
    </button>
  );
};
