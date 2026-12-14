import * as React from "react";

import { cn } from "@/lib/utils";

const fieldClasses =
  "w-full rounded-none border-0 border-b border-navy/25 bg-transparent px-0 py-3 text-base text-navy shadow-none transition-colors placeholder:text-ink/40 focus-visible:border-brass-deep focus:outline-none focus-visible:outline-none focus-visible:ring-0 aria-invalid:border-red-500/60";

function Input({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input"
      className={cn("h-auto", fieldClasses, className)}
      {...props}
    />
  );
}

export { Input, fieldClasses };
