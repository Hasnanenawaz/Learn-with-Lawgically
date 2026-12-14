import { MARQUEE_ITEMS } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Marquee({ className }: { className?: string }) {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div
      className={cn(
        "relative overflow-hidden border-y border-navy/10 bg-paper py-6 lg:py-7",
        className,
      )}
    >
      <div className="marquee-track flex w-max items-center">
        {items.map((item, index) => (
          <span
            key={`${item}-${index}`}
            aria-hidden={index >= MARQUEE_ITEMS.length}
            className="flex items-center"
          >
            <span className="whitespace-nowrap px-6 font-serif text-2xl italic text-navy/80 lg:px-8 lg:text-3xl">
              {item}
            </span>
            <span
              aria-hidden="true"
              className="text-sm text-brass lg:text-base"
            >
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
