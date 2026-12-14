import { cn } from "@/lib/utils";

export function RotatingBadge({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "relative grid size-28 place-items-center rounded-full lg:size-32",
        className,
      )}
    >
      <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 size-full">
        <defs>
          <path
            id="badge-circle"
            d="M50,50 m-42,0 a42,42 0 1,1 84,0 a42,42 0 1,1 -84,0"
            fill="none"
          />
        </defs>
        <text
          className="fill-paper/60 font-mono uppercase"
          style={{ fontSize: "6.8px", letterSpacing: "1.4px" }}
        >
          <textPath href="#badge-circle" startOffset="0">
            Learn with Lawgically · by Hasnane Nawaz ·
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 32 32" className="relative size-6">
        <path d="M10 7h5.5v14H24l-2 4H10z" fill="#C59B27" />
      </svg>
    </div>
  );
}
