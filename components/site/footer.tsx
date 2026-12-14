import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";

import { LinkedInIcon } from "./icons";
import {
  FOOTER_BLURB,
  NAV_LINKS,
  PROJECTS,
  SITE,
} from "@/lib/site";
import { Logo } from "./logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-paper">
      <div className="container-x relative z-10 pt-16 lg:pt-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-paper/55">
              {FOOTER_BLURB}
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
              Explore
            </p>
            <ul className="mt-4 space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <Link
                    href={link.href}
                    className="text-sm text-paper/60 transition-colors hover:text-paper"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
              Other work
            </p>
            <ul className="mt-4 space-y-2.5">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1.5 font-mono text-[11px] text-paper/55 transition-colors hover:text-paper"
                  >
                    {project.domain}
                    <ArrowUpRight className="size-3 text-paper/30 transition-colors group-hover:text-brass" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-brass">
              Connect
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <a
                  href={`mailto:${SITE.email}`}
                  className="inline-flex items-center gap-2 font-mono text-[11px] text-paper/55 transition-colors hover:text-paper"
                >
                  <Mail className="size-3.5 text-brass/70" />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[11px] text-paper/55 transition-colors hover:text-paper"
                >
                  <LinkedInIcon className="size-3.5 text-brass/70" />
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href={SITE.linkedinCompany}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-[11px] text-paper/55 transition-colors hover:text-paper"
                >
                  <LinkedInIcon className="size-3.5 text-brass/70" />
                  Lawgically
                </a>
              </li>
            </ul>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="pointer-events-none mt-16 select-none font-serif text-[22vw] leading-[0.9] tracking-tighter text-paper/[0.06] lg:mt-8 lg:text-[19vw]"
        >
          Lawgically
        </p>

        <div className="flex flex-col gap-2 border-t border-paper/10 py-6 text-[11px] text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} Hasnane Nawaz. All rights reserved.</p>
          <p className="font-mono uppercase tracking-[0.18em] text-brass/70">
            Learn with Lawgically
          </p>
        </div>
      </div>
    </footer>
  );
}
