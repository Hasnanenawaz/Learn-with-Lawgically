"use client";

import { useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

/** Deterministic heights (percent of the 48px track), so SSR and client agree. */
const BAR_HEIGHTS = Array.from({ length: 56 }, (_, index) =>
  Math.round(22 + 68 * Math.abs(Math.sin(index * 0.87 + 0.4))),
);

export function AudioPlayer({
  src,
  title,
  duration = "[--:--]",
  className,
}: {
  src?: string;
  title: string;
  duration?: string;
  className?: string;
}) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState("00:00");

  const disabled = !src;
  const played = Math.round((progress / 100) * BAR_HEIGHTS.length);

  const toggle = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    try {
      await audio.play();
      setPlaying(true);
    } catch {
      setPlaying(false);
    }
  };

  return (
    <div className={cn("flex items-center gap-5", className)}>
      <button
        type="button"
        onClick={toggle}
        disabled={disabled}
        aria-label={
          disabled
            ? `${title} — audio coming soon`
            : playing
              ? `Pause ${title}`
              : `Play ${title}`
        }
        className={cn(
          "relative grid size-16 shrink-0 place-items-center rounded-full bg-brass text-navy transition-colors hover:bg-brass-light",
          disabled && "cursor-not-allowed hover:bg-brass",
        )}
      >
        {playing ? (
          <Pause className="size-6 fill-navy" />
        ) : (
          <Play className="ml-1 size-6 fill-navy" />
        )}
      </button>

      <div className="min-w-0 flex-1">
        <div aria-hidden="true" className="flex h-12 items-center gap-[3px]">
          {BAR_HEIGHTS.map((height, index) => (
            <span
              key={index}
              style={{ height: `${height}%` }}
              className={cn(
                "w-full rounded-full transition-colors duration-200",
                index % 2 === 1 && "hidden sm:block",
                disabled || index < played ? "bg-brass" : "bg-paper/20",
              )}
            />
          ))}
        </div>

        <div className="mt-2 flex justify-between font-mono text-[11px] text-paper/60">
          <span>{elapsed}</span>
          <span>{duration}</span>
        </div>
      </div>

      {src ? (
        <audio
          ref={audioRef}
          src={src}
          preload="metadata"
          onTimeUpdate={(event) => {
            const audio = event.currentTarget;
            if (!audio.duration) return;
            setProgress((audio.currentTime / audio.duration) * 100);
            const minutes = Math.floor(audio.currentTime / 60);
            const seconds = Math.floor(audio.currentTime % 60);
            setElapsed(
              `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`,
            );
          }}
          onEnded={() => {
            setPlaying(false);
            setProgress(0);
            setElapsed("00:00");
          }}
        />
      ) : null}
    </div>
  );
}
