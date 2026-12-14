import { cn } from "@/lib/utils";

/**
 * "01 — THE PODCAST" eyebrow used at the top of every home section.
 */
export function MasksHeaderEyebrow({
  number,
  children,
  tone = "light",
  className,
}: {
  number: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]",
        tone === "light" ? "text-brass-deep" : "text-brass",
        className,
      )}
    >
      <span>{number}</span>
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-8",
          tone === "light" ? "bg-brass-deep/50" : "bg-brass/60",
        )}
      />
      <span>{children}</span>
    </p>
  );
}
