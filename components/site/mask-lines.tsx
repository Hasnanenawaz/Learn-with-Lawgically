"use client";

import { motion } from "motion/react";

import { cn } from "@/lib/utils";
import { EASE } from "./reveal";

/**
 * Headline whose lines rise into place from behind a mask.
 * The observer sits on the unclipped wrapper; the lines inherit the variant.
 */
export function MaskLines({
  lines,
  delay = 0.15,
  stagger = 0.12,
  className,
  as: Tag = "span",
}: {
  lines: React.ReactNode[];
  delay?: number;
  stagger?: number;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3";
}) {
  const MotionTag =
    Tag === "h1"
      ? motion.h1
      : Tag === "h2"
        ? motion.h2
        : Tag === "h3"
          ? motion.h3
          : motion.span;

  return (
    <MotionTag
      className={cn("block", className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block"
            variants={{
              hidden: { y: "108%" },
              show: {
                y: "0%",
                transition: {
                  duration: 1.05,
                  ease: EASE,
                  delay: delay + index * stagger,
                },
              },
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}
