import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
  tone = "light",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em]",
        tone === "light" ? "text-brass-deep" : "text-brass",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-8",
          tone === "light" ? "bg-brass-deep/50" : "bg-brass/50",
        )}
      />
      <span>{children}</span>
    </p>
  );
}
