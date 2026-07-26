"use client";

import { useRouter } from "next/navigation";
import { toast } from "./Toast";

interface DeleteButtonProps {
  /** Returns an error string when the delete fails, otherwise nothing. */
  action: () => Promise<string | undefined | void>;
  label?: string;
}

export function DeleteButton({ action, label = "Delete" }: DeleteButtonProps) {
  const router = useRouter();

  async function handleClick() {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    const error = await action();
    if (typeof error === "string") {
      toast(error);
      return;
    }
    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className="font-mono text-[11px] tracking-widest uppercase text-danger/60
        hover:text-danger transition-colors cursor-pointer"
    >
      {label}
    </button>
  );
}
