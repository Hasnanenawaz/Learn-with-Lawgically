import Link from "next/link";
import { ArrowRight, Headphones } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Eyebrow } from "@/components/site/eyebrow";
import { FounderFrame } from "@/components/site/founder-frame";
import { MaskLines } from "@/components/site/mask-lines";
import { Reveal } from "@/components/site/reveal";
import { RotatingBadge } from "@/components/site/rotating-badge";

export function Hero() {
  return (
    <section className="grain relative overflow-hidden bg-navy text-paper">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6rem] select-none font-serif text-[30rem] leading-none text-paper/[0.03] lg:text-[42rem]"
      >
        §
      </span>

      <div className="container-x relative grid items-center gap-16 pt-12 pb-16 lg:grid-cols-12 lg:gap-10 lg:pt-16 lg:pb-28">
        <div className="lg:col-span-7">
          <Reveal>
            <Eyebrow tone="dark">Learn with Lawgically</Eyebrow>
          </Reveal>

          <MaskLines
            as="h1"
            delay={0.1}
            className="mt-6 font-serif text-[2.75rem] leading-[0.98] tracking-tight sm:text-[3.6rem] lg:text-[5.2rem]"
            lines={[
              "Finding a path",
              <em key="accent" className="italic text-brass-light">
                into corporate law,
              </em>,
              "one honest step",
              "at a time.",
            ]}
          />

          <Reveal delay={0.45}>
            <p className="mt-8 max-w-xl text-[15px] leading-relaxed text-paper/70 lg:text-base">
              Practical guidance on internships, CVs, cold emails and the skills
              corporate teams look for, written for Indian law students and
              especially first-generation lawyers.
            </p>
          </Reveal>

          <Reveal delay={0.55}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link href="/podcast">
                  Listen to the podcast
                  <Headphones />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/resources">
                  Explore resources
                  <ArrowRight />
                </Link>
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.65}>
            <div className="mt-12 flex items-center gap-3 border-t border-paper/15 pt-6">
              <span className="grid size-9 shrink-0 place-items-center rounded-full border border-brass/40 font-serif text-[11px] text-brass">
                HN
              </span>
              <p className="text-sm text-paper/60">
                <span className="text-paper/80">By Hasnane Nawaz,</span> law
                student and founder of Lawgically
              </p>
            </div>
          </Reveal>
        </div>

        <div className="relative lg:col-span-5 lg:pl-6">
          <RotatingBadge className="absolute -top-6 -left-2 z-10 lg:-top-8 lg:-left-8" />
          <Reveal delay={0.3} y={36}>
            <FounderFrame
              priority
              className="mx-auto max-w-md lg:mr-0 lg:max-w-[29rem]"
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
