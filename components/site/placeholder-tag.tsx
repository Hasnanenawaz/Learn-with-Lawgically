import { cn } from "@/lib/utils";

export function PlaceholderTag({
  children = "Placeholder",
  tone = "light",
  className,
}: {
  children?: React.ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-dashed px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em]",
        tone === "light"
          ? "border-brass-deep/50 text-brass-deep"
          : "border-brass/50 text-brass-light",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "size-1.5 rounded-full",
          tone === "light" ? "bg-brass-deep" : "bg-brass-light",
        )}
      />
      {children}
    </span>
  );
}
