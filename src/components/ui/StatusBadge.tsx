"use client";

import { useTranslations } from "next-intl";
import type { Project, Course } from "@/types";

type Status = Project["status"] | Course["status"];

const styles: Record<Status, string> = {
  live:          "text-success border-success/40 bg-success/10",
  completed:     "text-success border-success/40 bg-success/10",
  "in-progress": "text-brand border-brand/40 bg-brand/10",
  archived:      "text-subtle border-line/15",
  "not-started": "text-subtle border-line/15",
};

export const StatusBadge = ({ status }: { status: Status }) => {
  const t = useTranslations("status");
  return (
    <span className={`font-mono font-bold text-[11px] px-2 py-0.5 tracking-widest uppercase border ${styles[status]}`}>
      {t(status)}
    </span>
  );
};
