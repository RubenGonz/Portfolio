import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { prisma } from "@/lib/prisma";
import { getHomeContent } from "@/data/settings";
import { DEFAULT_LOCALE } from "@/data/locale";
import { Header } from "@/components/layout";

export default async function CvPage() {
  const locale = await getLocale();
  const [setting, { available }] = await Promise.all([
    // cv_url is language-neutral — stored under the default locale.
    prisma.setting.findUnique({
      where: { key_locale: { key: "cv_url", locale: DEFAULT_LOCALE } },
    }),
    getHomeContent(locale),
  ]);

  if (!setting?.value) notFound();

  return (
    <div className="flex flex-col h-screen">
      <Header available={available} />
      {/* Toolbar with a download fallback — embedded PDFs render poorly on mobile */}
      <div className="mt-14 flex items-center justify-between gap-4 border-b-2 border-line/15 bg-bg px-6 md:px-16 py-3">
        <span className="font-mono text-[11px] tracking-widest uppercase text-subtle">
          Curriculum Vitae
        </span>
        <a
          href={setting.value}
          download
          target="_blank"
          rel="noopener noreferrer"
          className="font-mono text-[11px] font-bold tracking-widest uppercase text-fg
            hover:text-brand transition-colors cursor-pointer"
        >
          Download CV ↓
        </a>
      </div>
      <iframe
        src={setting.value}
        className="flex-1 w-full border-0"
        title="Rubén González Rodríguez — CV"
      />
    </div>
  );
}
