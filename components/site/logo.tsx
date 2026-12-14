import Link from "next/link";

import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect width="32" height="32" rx="8" fill="#0b1f3a" />
      <rect
        x="0.5"
        y="0.5"
        width="31"
        height="31"
        rx="7.5"
        fill="none"
        stroke="#C59B27"
        strokeOpacity="0.55"
      />
      <path d="M10 7h5.5v14H24l-2 4H10z" fill="#C59B27" />
      <circle cx="21.5" cy="10.5" r="2.2" fill="#FBF8F2" />
    </svg>
  );
}

export function Logo({
  light = true,
  className,
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label="Learn with Lawgically — home"
      className={cn("group flex items-center gap-3", className)}
    >
      <LogoMark className="size-9 transition-transform duration-500 group-hover:-rotate-8" />
      <span className={cn("leading-none", light ? "text-paper" : "text-navy")}>
        <span className="block font-mono text-[10px] uppercase tracking-[0.28em] opacity-70">
          Learn with
        </span>
        <span className="mt-1 block font-serif text-xl tracking-tight">
          Lawgically
        </span>
      </span>
    </Link>
  );
}
