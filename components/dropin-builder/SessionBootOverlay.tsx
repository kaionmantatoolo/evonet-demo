"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export type SessionBootLine = {
  id: string;
  text: string;
  tone?: "info" | "ok" | "error";
};

interface SessionBootOverlayProps {
  open: boolean;
  exiting: boolean;
  title: string;
  lines: SessionBootLine[];
}

const TONE_CLASS: Record<NonNullable<SessionBootLine["tone"]>, string> = {
  info: "text-white/70",
  ok: "text-emerald-300",
  error: "text-red-300",
};

/**
 * Covers the Drop-in preview while the interaction session is created and
 * Drop-in initializes. Parent flips `exiting` when ready; opacity eases out.
 */
export function SessionBootOverlay({
  open,
  exiting,
  title,
  lines,
}: SessionBootOverlayProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = scrollerRef.current;
    if (!node) return;
    node.scrollTop = node.scrollHeight;
  }, [lines]);

  if (!open) return null;

  return (
    <div
      className={cn(
        "absolute inset-0 z-20 flex flex-col overflow-hidden rounded-[inherit] bg-[#0c0c0e]/94 text-white backdrop-blur-[2px] transition-opacity duration-500 ease-out",
        exiting ? "pointer-events-none opacity-0" : "opacity-100"
      )}
      role="status"
      aria-live="polite"
      aria-busy={!exiting}
    >
      <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5">
        <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/55">
          {title}
        </span>
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            exiting ? "bg-emerald-400" : "animate-pulse bg-sky-400"
          )}
        />
      </div>
      <div
        ref={scrollerRef}
        className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-4 py-3 font-mono text-[11px] leading-relaxed"
      >
        {lines.map((line) => (
          <div
            key={line.id}
            className={cn("break-all", TONE_CLASS[line.tone ?? "info"])}
          >
            <span className="mr-2 text-white/30">›</span>
            {line.text}
          </div>
        ))}
      </div>
    </div>
  );
}
