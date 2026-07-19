import { getTranslations } from "next-intl/server";
import { Button } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { HeroCanvas } from "./HeroCanvas";
import type { HeroContent } from "@/types";

export const HeroSection = async ({ hero, cvUrl }: { hero: HeroContent; cvUrl?: string }) => {
  const t = await getTranslations("hero");
  const titleLines = hero.title.split("\n");

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <HeroCanvas />

      {/* Readability scrim — fades the particle field toward the content edge */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
        style={{ background: "linear-gradient(to top, var(--bg) 12%, transparent)" }}
      />

      {/* Corner metadata */}
      <div
        className="hero-rise absolute top-20 left-6 md:left-16 font-mono text-[10px] tracking-[0.2em] uppercase text-subtle"
        style={{ ["--d" as string]: "0.5s" }}
        aria-hidden="true"
      >
        [ 01 — PORTFOLIO / 2026 ]
      </div>
      <div
        className="hero-rise absolute top-20 right-6 md:right-16 text-right font-mono text-[10px] tracking-[0.2em] uppercase text-subtle hidden sm:block"
        style={{ ["--d" as string]: "0.6s" }}
        aria-hidden="true"
      >
        38.2699° N — 0.6983° W
        <br />
        ELCHE · ES
      </div>

      {/* Content anchored to the bottom of the viewport */}
      <section className="relative z-10 flex flex-col justify-end min-h-screen px-6 md:px-16 pb-14 md:pb-20 pt-32">
        <p
          className="hero-rise font-mono font-bold text-brand text-[11px] md:text-xs tracking-[0.3em] uppercase mb-4"
          style={{ ["--d" as string]: "0s" }}
        >
          Rubén González Rodríguez
        </p>

        <h1
          className="hero-rise font-display font-bold uppercase leading-[0.85] tracking-tight text-fg mb-8 md:mb-10
            text-[clamp(3.2rem,13vw,9.5rem)]"
          style={{ ["--d" as string]: "0.08s" }}
        >
          {titleLines.map((line, i) => (
            <span
              key={i}
              className="block"
              /* Last line renders outlined — hollow display type over the particles */
              style={
                i === titleLines.length - 1 && titleLines.length > 1
                  ? { color: "transparent", WebkitTextStroke: "2px var(--fg)" }
                  : undefined
              }
            >
              {line}
            </span>
          ))}
        </h1>

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
          <div
            className="hero-rise max-w-md border-2 border-line/25 bg-bg/75 backdrop-blur-sm p-5 shadow-hard-sm"
            style={{ ["--d" as string]: "0.16s" }}
          >
            {hero.tagline && (
              <p className="font-mono font-bold text-brand text-[10px] tracking-[0.2em] uppercase mb-3">
                {hero.tagline}
              </p>
            )}
            <p className="font-mono text-muted text-xs md:text-sm leading-relaxed">
              {hero.description}
            </p>
          </div>

          <div
            className="hero-rise flex flex-col xs:flex-row flex-wrap gap-4 shrink-0"
            style={{ ["--d" as string]: "0.24s" }}
          >
            <Button href="#projects" variant="primary">{t("seeProjects")}</Button>
            {cvUrl && <Button href="/cv" variant="outline">{t("viewCv")}</Button>}
            <Button href={siteConfig.social.github.url} external variant="ghost">{t("github")}</Button>
          </div>
        </div>
      </section>
    </div>
  );
};
