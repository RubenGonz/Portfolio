import {
  HeroSection,
  ProjectsSection,
  AboutSection,
  CoursesSection,
  StackSection,
  ContactSection,
} from "@/components/sections";
import { getLocale } from "next-intl/server";
import { getTimeline } from "@/data/timeline";
import { getStack } from "@/data/stack";
import { getHomeContent } from "@/data/settings";

const Divider = () => (
  <div className="h-[2px] bg-line/10 mx-6 md:mx-16" />
);

/* Acid strip — solid accent band with bold scrolling stack keywords */
const TickerStrip = ({ text }: { text: string }) => (
  <div className="bg-brand py-3 overflow-hidden select-none" aria-hidden="true">
    <div
      className="marquee-track flex whitespace-nowrap w-max"
      style={{ animation: "ticker 45s linear infinite" }}
    >
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="font-display font-bold uppercase text-on-accent text-sm md:text-base tracking-[0.1em] pr-8"
        >
          {text}
        </span>
      ))}
    </div>
  </div>
);

export default async function Home() {
  const locale = await getLocale();
  const [timeline, stack, home] = await Promise.all([getTimeline(locale), getStack(), getHomeContent(locale)]);

  return (
    <main id="main-content">
      <HeroSection hero={home.hero} cvUrl={home.cvUrl} />
      <TickerStrip text={home.tickerText} />
      <Divider />
      <ProjectsSection />
      <Divider />
      <AboutSection items={timeline} />
      <Divider />
      <CoursesSection />
      <Divider />
      <StackSection categories={stack} />
      <Divider />
      <ContactSection contact={home.contact} />
    </main>
  );
}
