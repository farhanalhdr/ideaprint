"use client";

import Image from "next/image";
import { useRef } from "react";
import wideNotes from "@/assets/images/hero-notes.webp";
import narrowNotes from "@/assets/images/hero-notes-mobile.webp";
import { usePaperScene } from "@/hooks/use-paper-scene";
import type { Messages } from "@/messages/en";

export function HeroNotes({ notes }: { notes: Messages["hero"]["notes"] }) {
  const frame = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  usePaperScene(frame, canvas, notes);

  return (
    <div ref={frame} aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-140 lg:h-195">
      <div className="still-notes absolute inset-0">
        <Image src={narrowNotes} alt="" fill sizes="100vw" className="object-cover object-top lg:hidden" />
        <Image src={wideNotes} alt="" fill sizes="100vw" className="hidden object-cover object-top lg:block" />
      </div>
      <canvas ref={canvas} className="absolute inset-0 size-full" />
    </div>
  );
}
