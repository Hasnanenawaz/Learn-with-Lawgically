import Link from "next/link";
import {
  ArrowUpRight,
  Briefcase,
  Compass,
  Mail,
  PenTool,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { ResourceCategory } from "@/types/content";

const ICONS: Record<ResourceCategory["icon"], LucideIcon> = {
  briefcase: Briefcase,
  mail: Mail,
  "pen-tool": PenTool,
  compass: Compass,
};

export function ResourceCard({
  category,
  variant = "light",
  href = "/resources#library",
}: {
  category: ResourceCategory;
  variant?: "light" | "dark";
  href?: string;
}) {
  const Icon = ICONS[category.icon] ?? Briefcase;
  const dark = variant === "dark";

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-[24px] p-7 transition-[transform,background-color] duration-500 hover:-translate-y-1 sm:p-9",
        dark
          ? "bg-navy text-paper"
          : "border border-navy/10 bg-white text-navy",
      )}
    >
      <span
        aria-hidden="true"
        className="absolute -right-4 -top-10 font-serif text-[10rem] italic leading-none opacity-[0.06] transition-transform duration-700 group-hover:-translate-x-3"
      >
        {category.number}
      </span>

      <div className="flex items-center justify-between">
        <span
          className={cn(
            "grid size-12 place-items-center rounded-full",
            dark ? "bg-brass text-navy" : "bg-paper-tint text-brass-deep",
          )}
        >
          <Icon className="size-5" strokeWidth={1.8} />
        </span>

        <ArrowUpRight
          aria-hidden="true"
          className="size-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>

      <h3 className="mt-10 font-serif text-3xl tracking-tight sm:text-4xl">
        {category.title}
      </h3>

      <p
        className={cn(
          "mt-3 max-w-md text-sm leading-relaxed sm:text-base",
          dark ? "text-paper/70" : "text-ink/70",
        )}
      >
        {category.blurb}
      </p>

      <ul
        className={cn(
          "mt-auto space-y-2 border-t pt-6 text-sm",
          dark ? "border-white/10" : "border-navy/10",
        )}
      >
        {category.items.map((item) => (
          <li key={item.label} className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className={cn("h-px w-4 shrink-0", dark ? "bg-brass" : "bg-brass-deep")}
            />
            <span>{item.label}</span>
            <span
              className={cn(
                "ml-auto font-mono text-[10px] uppercase tracking-[0.16em]",
                dark ? "text-brass-light" : "text-brass-deep",
              )}
            >
              [Placeholder]
            </span>
          </li>
        ))}
      </ul>
    </Link>
  );
}
