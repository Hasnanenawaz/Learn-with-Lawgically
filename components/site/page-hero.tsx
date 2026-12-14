import { Eyebrow } from "./eyebrow";
import { MaskLines } from "./mask-lines";
import { cn } from "@/lib/utils";

/**
 * Navy page header shared by every interior page.
 * The giant "§" watermark is part of the brand's hero composition.
 */
export function PageHero({
  eyebrow,
  lines,
  lead,
  children,
  className,
}: {
  eyebrow: string;
  lines: React.ReactNode[];
  lead?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      className={cn(
        "grain relative overflow-hidden bg-navy text-paper",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-28 select-none font-serif text-[22rem] leading-none text-paper/[0.035] lg:text-[34rem]"
      >
        §
      </span>

      <div className="container-x relative pb-20 pt-14 lg:pb-28 lg:pt-24">
        <Eyebrow tone="dark">{eyebrow}</Eyebrow>

        <MaskLines
          as="h1"
          lines={lines}
          className="mt-6 max-w-4xl font-serif text-5xl leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
        />

        {lead ? (
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-paper/75 sm:text-lg">
            {lead}
          </p>
        ) : null}

        {children}
      </div>
    </section>
  );
}
