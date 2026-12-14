"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils";
import type { LibraryEntry, ResourceCategory } from "@/types/content";

const ALL = "all";

/**
 * The library list with its category filter. Kept client-side so the page
 * stays static — the dataset is small enough to ship wholesale.
 */
export function ResourceLibrary({
  categories,
  entries,
}: {
  categories: ResourceCategory[];
  entries: LibraryEntry[];
}) {
  const [active, setActive] = useState<string>(ALL);

  const visible = useMemo(
    () =>
      active === ALL
        ? entries
        : entries.filter((entry) => entry.category === active),
    [active, entries],
  );

  return (
    <div>
      <div
        role="group"
        aria-label="Filter the library by category"
        className="mb-8 flex flex-wrap gap-2"
      >
        <FilterButton
          label="All"
          active={active === ALL}
          onClick={() => setActive(ALL)}
        />
        {categories.map((category) => (
          <FilterButton
            key={category.id}
            label={category.title}
            active={active === category.id}
            onClick={() => setActive(category.id)}
          />
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-navy/20 px-6 py-12 text-center font-mono text-xs uppercase tracking-[0.18em] text-navy/45">
          Nothing here yet — new resources are added as they are written.
        </p>
      ) : (
        <ul className="border-b border-navy/10">
          {visible.map((entry) => {
            const row = (
              <>
                <span className="w-20 shrink-0 font-mono text-[11px] uppercase tracking-[0.16em] text-brass-deep">
                  {entry.type}
                </span>
                <span className="flex-1 font-serif text-lg text-navy sm:text-xl">
                  {entry.title}
                </span>
                <span className="hidden font-mono text-xs text-ink/60 sm:inline">
                  {entry.status === "available" ? "Available" : "Coming soon"}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-4 text-navy transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </>
            );

            return (
              <li key={entry.id} className="border-t border-navy/10">
                {entry.status === "available" && entry.href ? (
                  <Link
                    href={entry.href}
                    className="group flex items-center gap-4 py-5"
                  >
                    {row}
                  </Link>
                ) : (
                  <div className="group flex items-center gap-4 py-5 text-navy/45">
                    {row}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

function FilterButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "relative rounded-full px-4 py-2 text-sm transition-colors",
        active ? "text-paper" : "text-navy hover:bg-navy/5",
      )}
    >
      {active ? (
        <span aria-hidden="true" className="absolute inset-0 rounded-full bg-navy" />
      ) : null}
      <span className="relative">{label}</span>
    </button>
  );
}
