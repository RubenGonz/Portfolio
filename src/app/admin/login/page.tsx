"use client";

import { useActionState } from "react";
import { authenticate } from "@/actions/auth";
import Link from "next/link";
import { Button } from "@/components/ui";
import { HeroCanvas } from "@/components/sections/HeroCanvas";

export default function LoginPage() {
  const [errorMessage, formAction, isPending] = useActionState(authenticate, undefined);

  return (
    <main className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
      <HeroCanvas />

      {/* Readability scrim — same treatment as the home hero */}
      <div
        className="absolute inset-x-0 bottom-0 h-2/3 pointer-events-none"
        style={{ background: "linear-gradient(to top, var(--bg) 12%, transparent)" }}
      />

      <form
        action={formAction}
        className="relative z-10 w-full max-w-sm flex flex-col gap-5 border-2 border-line/25 bg-bg/80 backdrop-blur-sm p-6 md:p-8"
      >
        <div className="mb-1">
          <Link
            href="/"
            className="font-mono text-[11px] text-subtle hover:text-fg transition-colors block mb-4 tracking-widest uppercase"
          >
            ← Home
          </Link>
          <div className="flex items-center gap-2">
            <span className="font-display font-bold uppercase text-sm leading-none bg-brand text-on-accent px-1.5 py-1">
              RG
            </span>
            <span className="font-display font-bold uppercase text-base text-fg">Admin</span>
          </div>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] tracking-widest uppercase text-subtle">Email</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="font-mono text-sm bg-surface border-2 border-line/20 px-3 py-2.5
              text-fg focus:border-brand focus:outline-none transition-colors"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-mono text-[11px] tracking-widest uppercase text-subtle">Password</span>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="font-mono text-sm bg-surface border-2 border-line/20 px-3 py-2.5
              text-fg focus:border-brand focus:outline-none transition-colors"
          />
        </label>

        {errorMessage && (
          <p className="font-mono text-[11px] text-danger">{errorMessage}</p>
        )}

        <Button type="submit" disabled={isPending} className="w-full">
          {isPending ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </main>
  );
}
