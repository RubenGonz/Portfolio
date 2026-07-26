import type { ReactNode } from "react";

type Variant = "primary" | "outline" | "ghost";

const base =
  "font-mono text-xs font-bold uppercase tracking-widest px-6 py-3.5 inline-flex items-center justify-center gap-2 cursor-pointer select-none transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed";

/* Brutalist variants — flat blocks, flood hovers, zero radius. */
const variants: Record<Variant, string> = {
  primary:
    "bg-fg text-bg border-2 border-fg " +
    "hover:bg-brand hover:border-brand hover:text-on-accent",
  outline:
    "border-2 border-fg text-fg bg-transparent " +
    "hover:bg-fg hover:text-bg",
  ghost:
    "border-2 border-line/25 text-muted " +
    "hover:border-brand hover:text-brand",
};

interface Props {
  variant?: Variant;
  className?: string;
  children: ReactNode;
  /** Renders an <a>. Add `external` for target=_blank, or `download`. */
  href?: string;
  external?: boolean;
  download?: boolean | string;
  /** Renders a <button> when no href is given. */
  type?: "button" | "submit";
  disabled?: boolean;
  onClick?: () => void;
}

/** Shared CTA button — renders an <a> when `href` is given, otherwise a <button>. */
export const Button = ({
  variant = "primary",
  className = "",
  children,
  href,
  external,
  download,
  type = "button",
  disabled,
  onClick,
}: Props) => {
  const cls = `${base} ${variants[variant]} ${className}`.trim();

  if (href !== undefined) {
    return (
      <a
        href={href}
        download={download}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={cls}
      >
        {children}
      </a>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={cls}>
      {children}
    </button>
  );
};
