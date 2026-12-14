import * as React from "react";

import { cn } from "@/lib/utils";
import { fieldClasses } from "./input";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn("resize-none", fieldClasses, className)}
      {...props}
    />
  );
}

export { Textarea };
