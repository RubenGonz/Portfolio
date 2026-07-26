interface Props {
  label: string;
  /** Wraps the badge in a rounded outline pill (header desktop). */
  bordered?: boolean;
  className?: string;
}

/** Pulsing "available" status badge — used in the header and the mobile sidebar. */
export const AvailableBadge = ({ label, bordered = false, className = "" }: Props) => (
  <div
    className={`flex items-center gap-2 ${bordered ? "border-2 border-brand px-3 py-1" : ""} ${className}`.trim()}
  >
    <span className="w-2 h-2 bg-brand animate-pulse" />
    <span className="font-mono text-[11px] text-brand tracking-widest uppercase">{label}</span>
  </div>
);
