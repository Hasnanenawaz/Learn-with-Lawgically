import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Camera } from "lucide-react";

import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * 4:5 portrait frame. Uses `public/images/portrait.jpg` as soon as that file
 * exists; until then it renders a labelled placeholder — never invented imagery.
 */
const PORTRAIT_FILE = "portrait.jpg";

function hasPortrait() {
  return fs.existsSync(
    path.join(process.cwd(), "public", "images", PORTRAIT_FILE),
  );
}

export function FounderFrame({
  className,
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  const showPortrait = hasPortrait();

  return (
    <div className={cn("relative", className)}>
      <div className="relative aspect-[4/5] w-full">
        <div className="absolute inset-0">
          <div className="corner-cut absolute inset-0 bg-brass/60" />
          <div className="corner-cut absolute inset-px bg-navy-deep">
            {showPortrait ? (
              <>
                <Image
                  src={`/images/${PORTRAIT_FILE}`}
                  alt={`${SITE.founder}, founder of Lawgically`}
                  fill
                  sizes="(min-width: 1024px) 30rem, (min-width: 640px) 28rem, 90vw"
                  className="object-cover"
                  priority={priority}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgb(6_18_36/0.5),transparent_55%)]"
                />
              </>
            ) : (
              <>
                <div
                  aria-hidden="true"
                  className="frame-lines absolute inset-0 opacity-60"
                />

                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <span
                    aria-hidden="true"
                    className="select-none font-serif text-[7rem] italic leading-none text-brass/25 sm:text-[9rem]"
                  >
                    HN
                  </span>

                  <span className="mt-4 flex items-center gap-2 rounded-full border border-dashed border-brass/50 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-brass-light">
                    <Camera aria-hidden="true" className="size-3.5" />
                    Founder photo placeholder
                  </span>

                  <span className="mt-3 max-w-[16rem] text-xs leading-relaxed text-paper/60">
                    Replace with Hasnane&rsquo;s portrait (4:5 ratio)
                  </span>
                </div>
              </>
            )}
          </div>
        </div>

        <div className="absolute -bottom-6 left-4 right-10 border border-white/10 bg-navy/90 px-5 py-4 backdrop-blur-md sm:left-8">
          <p className="font-serif text-xl text-paper">{SITE.founder}</p>
          <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-brass-light">
            Founder, Lawgically &middot; Law student
          </p>
        </div>
      </div>
    </div>
  );
}
