interface Props {
  /** Section label, rendered as a solid accent block, e.g. "Projects". */
  label: string;
  /** Optional visually-hidden heading for the section (home sections). */
  srTitle?: string;
}

/** Solid accent label block + full-width rule, shared across every section and detail page. */
export const SectionHeader = ({ label, srTitle }: Props) => (
  <>
    {srTitle && <h2 className="sr-only">{srTitle}</h2>}
    <div className="flex items-center gap-4 mb-10 md:mb-12" aria-hidden="true">
      <p className="font-mono text-[11px] font-bold tracking-[0.2em] uppercase bg-brand text-on-accent px-2.5 py-1 shrink-0">
        {label}
      </p>
      <div className="flex-1 h-[2px] bg-line/15" />
    </div>
  </>
);
