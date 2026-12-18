import { PlaceholderTag } from "@/components/site/placeholder-tag";
import { cn } from "@/lib/utils";

export type ListenLink = { id: string; label: string; href?: string };

/**
 * "Listen on:" row. A platform with a link renders as a link; one without
 * renders as a "[link]" placeholder, so nothing is ever invented.
 */
export function ListenLinks({
  links,
  showPlaceholders = true,
  className,
}: {
  links: ListenLink[];
  /** When false, platforms without a link are left out instead of shown as placeholders. */
  showPlaceholders?: boolean;
  className?: string;
}) {
  const shown = showPlaceholders ? links : links.filter((link) => link.href);
  if (shown.length === 0) return null;

  const anyMissing = shown.some((link) => !link.href);

  return (
    <div className={cn("flex flex-wrap items-center gap-3", className)}>
      <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink/60">
        Listen on:
      </span>

      {shown.map((link) =>
        link.href ? (
          <a
            key={link.id}
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-navy/20 px-4 py-2 text-sm text-navy transition-colors hover:border-navy"
          >
            {link.label}
          </a>
        ) : (
          <span
            key={link.id}
            className="rounded-full border border-navy/20 px-4 py-2 text-sm text-navy"
          >
            {link.label} <span className="text-ink/50">[link]</span>
          </span>
        ),
      )}

      {anyMissing ? <PlaceholderTag /> : null}
    </div>
  );
}
