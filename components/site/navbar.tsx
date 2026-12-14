"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu } from "lucide-react";

import { NAV_LINKS, SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Logo } from "./logo";

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      data-testid="site-navbar"
      className={cn(
        "sticky top-0 z-50 border-b transition-[background-color,border-color] duration-500",
        scrolled
          ? "border-white/10 bg-navy/85 backdrop-blur-xl"
          : "border-transparent bg-navy",
      )}
    >
      <div className="container-x flex h-16 items-center justify-between lg:h-20">
        <Logo />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.id}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3 py-2 text-sm transition-colors duration-300",
                  active
                    ? "text-paper"
                    : "text-paper/65 hover:text-paper",
                )}
              >
                {link.label}
                {active ? (
                  <span className="absolute inset-x-3 -bottom-0.5 h-px bg-brass" />
                ) : null}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild size="sm" className="hidden lg:inline-flex">
            <Link href="/contact">Get in touch</Link>
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <button
                type="button"
                aria-label="Open menu"
                className="grid size-10 place-items-center rounded-full border border-paper/20 text-paper transition-colors hover:border-brass/60 hover:text-brass lg:hidden"
              >
                <Menu className="size-4" />
              </button>
            </SheetTrigger>

            <SheetContent side="right" className="justify-between">
              <div>
                <SheetTitle className="sr-only">Site menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Navigate to a page on Learn with Lawgically.
                </SheetDescription>

                <p className="font-mono text-xs uppercase tracking-[0.22em] text-brass">
                  Menu
                </p>

                <nav aria-label="Mobile" className="mt-10 flex flex-col">
                  {NAV_LINKS.map((link) => {
                    const active = isActive(pathname, link.href);
                    return (
                      <Link
                        key={link.id}
                        href={link.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center justify-between border-b border-paper/10 py-3.5 font-serif text-2xl transition-colors",
                          active
                            ? "text-brass-light"
                            : "text-paper hover:text-brass-light",
                        )}
                      >
                        {link.label}
                        <ArrowUpRight className="size-4 text-paper/30" />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4">
                <a
                  href={`mailto:${SITE.email}`}
                  className="block font-mono text-xs text-paper/50 transition-colors hover:text-brass"
                >
                  {SITE.email}
                </a>
                <Button asChild className="w-full" size="lg">
                  <Link href="/contact">Get in touch</Link>
                </Button>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
