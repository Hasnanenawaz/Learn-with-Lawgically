import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { MaskLines } from "./mask-lines";
import { Eyebrow } from "./eyebrow";
import { MasksHeaderEyebrow } from "./section-eyebrow";
import { Reveal } from "./reveal";
import { cn } from "@/lib/utils";

/** Arrow that swaps in from the bottom-left on hover. */
export function SwappingArrow({ className }: { className?: string }) {
  return (
    <span className={cn("relative size-4 overflow-hidden", className)}>
      <ArrowUpRight
        aria-hidden="true"
        className="absolute inset-0 size-4 transition-transform duration-300 group-hover:-translate-y-full group-hover:translate-x-full"
      />
      <ArrowUpRight
        aria-hidden="true"
        className="absolute inset-0 size-4 -translate-x-full translate-y-full transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
      />
    </span>
  );
}

export function SectionHeader({
  number,
  eyebrow,
  lines,
  aside,
  action,
  tone = "light",
  className,
}: {
  number?: string;
  eyebrow: string;
  lines: React.ReactNode[];
  aside?: React.ReactNode;
  action?: { label: string; href: string };
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "mb-12 grid gap-8 lg:mb-16 lg:grid-cols-12 lg:items-end",
        className,
      )}
    >
      <div className="lg:col-span-8">
        <Reveal>
          {number ? (
            <MasksHeaderEyebrow number={number} tone={tone}>
              {eyebrow}
            </MasksHeaderEyebrow>
          ) : (
            <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
          )}
        </Reveal>

        <MaskLines
          as="h2"
          delay={0.1}
          lines={lines}
          className={cn(
            "mt-5 font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl",
            tone === "light" ? "text-navy" : "text-paper",
          )}
        />
      </div>

      {aside || action ? (
        <Reveal
          delay={0.2}
          className="flex flex-col gap-6 lg:col-span-4 lg:items-start"
        >
          {aside ? (
            <p
              className={cn(
                "text-base leading-relaxed",
                tone === "light" ? "text-ink/70" : "text-paper/70",
              )}
            >
              {aside}
            </p>
          ) : null}

          {action ? (
            <Link
              href={action.href}
              className={cn(
                "group inline-flex items-center justify-center gap-2.5 rounded-full border px-6 py-3.5 text-sm font-semibold tracking-wide transition-[background-color,color,border-color,transform] duration-300 active:scale-[0.97]",
                tone === "light"
                  ? "border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-paper"
                  : "border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-navy",
              )}
            >
              <span>{action.label}</span>
              <SwappingArrow />
            </Link>
          ) : null}
        </Reveal>
      ) : null}
    </div>
  );
}
