/** Small bordered pill used for project and course tech tags. */
export const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="font-mono text-[11px] uppercase tracking-wide text-muted border border-line/20 bg-line/4 px-2 py-1">
    {children}
  </span>
);
