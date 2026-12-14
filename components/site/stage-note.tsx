/**
 * TEMPORARY — marks sections that arrive in a later build stage.
 * Deleted once the page's body is implemented.
 */
export function StageNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="container-x py-20 lg:py-28">
      <p className="rounded-2xl border border-dashed border-navy/20 px-6 py-10 text-center font-mono text-[11px] uppercase leading-relaxed tracking-[0.18em] text-navy/40">
        {children}
      </p>
    </div>
  );
}
