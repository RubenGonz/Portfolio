"use server";
import { requireAdmin } from "@/lib/auth-guard";

import { z } from "zod";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { DEFAULT_LOCALE, LOCALES } from "@/data/locale";
import { formReader, filledLocales } from "@/lib/form";

/** Write-time validation. `year` is a free-form label here (e.g. "2022 — 2023"). */
const timelineInput = z.object({
  year: z.string().trim().min(1, "Year is required."),
  title: z.string().trim().min(1, "Title is required."),
});

type TimelineTranslationData = {
  title: string;
  subtitle: string | null;
  paragraphs: string[];
};

function parseForm(fd: FormData) {
  const { get } = formReader(fd);

  // Translatable fields carry a `_<locale>` suffix (title_en, title_es…).
  const translations: Record<string, TimelineTranslationData> = {};
  for (const locale of LOCALES) {
    translations[locale] = {
      title: get(`title_${locale}`),
      subtitle: get(`subtitle_${locale}`) || null,
      paragraphs: get(`paragraphs_${locale}`).split("\n\n").map((s) => s.trim()).filter(Boolean),
    };
  }

  return {
    // Language-neutral field (stored on TimelineEntry).
    year: get("year"),
    translations,
  };
}

function revalidate() {
  revalidatePath("/admin");
  revalidatePath("/");
}

export async function createTimelineEntry(_: unknown, fd: FormData): Promise<string | undefined> {
  await requireAdmin();
  const { year, translations } = parseForm(fd);
  const check = timelineInput.safeParse({ year, title: translations[DEFAULT_LOCALE].title });
  if (!check.success) return check.error.issues[0].message;
  const count = await prisma.timelineEntry.count();
  await prisma.timelineEntry.create({
    data: {
      year,
      order: count,
      current: false,
      translations: {
        create: filledLocales(translations).map((locale) => ({ locale, ...translations[locale] })),
      },
    },
  });
  revalidate();
  redirect("/admin");
}

export async function updateTimelineEntry(id: string, _: unknown, fd: FormData): Promise<string | undefined> {
  await requireAdmin();
  const { year, translations } = parseForm(fd);
  const check = timelineInput.safeParse({ year, title: translations[DEFAULT_LOCALE].title });
  if (!check.success) return check.error.issues[0].message;
  const current = fd.get("current") === "on";
  const filled = filledLocales(translations);
  await prisma.$transaction([
    prisma.timelineEntry.update({ where: { id }, data: { year, current } }),
    prisma.timelineEntryTranslation.deleteMany({
      where: { entryId: id, locale: { notIn: filled } },
    }),
    ...filled.map((locale) =>
      prisma.timelineEntryTranslation.upsert({
        where: { entryId_locale: { entryId: id, locale } },
        create: { entryId: id, locale, ...translations[locale] },
        update: translations[locale],
      }),
    ),
  ]);
  revalidate();
  redirect("/admin");
}

export async function deleteTimelineEntry(id: string): Promise<string | undefined> {
  await requireAdmin();
  try {
    await prisma.timelineEntry.delete({ where: { id } });
  } catch (e) {
    console.error(e);
    return "Couldn't delete this entry.";
  }
  revalidate();
}

export async function reorderTimeline(orderedIds: string[]) {
  await requireAdmin();
  await prisma.$transaction(
    orderedIds.map((id, index) =>
      prisma.timelineEntry.update({ where: { id }, data: { order: index } })
    )
  );
  revalidate();
}

export async function toggleTimelineCurrent(id: string, current: boolean) {
  await requireAdmin();
  await prisma.timelineEntry.update({ where: { id }, data: { current } });
  revalidate();
}
