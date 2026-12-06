"use client";

import { useState } from "react";
import { Cover } from "@/components/covers";

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
      <path
        d={
          direction === "left"
            ? "M8.5 3.5 5 7l3.5 3.5"
            : "M5.5 3.5 9 7l-3.5 3.5"
        }
        fill="none"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function enterClass(appear: boolean | undefined) {
  if (appear === undefined) return "";
  return appear ? "sheet-fade" : "opacity-0";
}

export function Gallery({
  id,
  title,
  frames,
  appear,
}: {
  id: string;
  title: string;
  frames: number;
  appear?: boolean;
}) {
  const [index, setIndex] = useState(0);
  const slides = Array.from({ length: frames }, (_, frame) => frame);
  const multiple = frames > 1;
  const extra = enterClass(appear);

  return (
    <div>
      <div className="overflow-hidden [container-type:inline-size]">
        <div
          className="flex gap-3 transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{
            transform: multiple
              ? `translateX(calc(${index} * -1 * (86cqw + 0.75rem)))`
              : undefined,
          }}
        >
          {slides.map((frame) => (
            <div
              key={frame}
              {...(frame === 0 ? { "data-sheet-hero": "" } : { "data-sheet-rest": "" })}
              className={`shrink-0 overflow-hidden rounded-xl border border-gray-500/7 bg-gray-50 ${
                multiple ? "w-[86%]" : "w-full"
              } ${frame === 0 ? "" : extra}`}
            >
              <Cover id={id} frame={frame} title={`${title}, image ${frame + 1}`} />
            </div>
          ))}
        </div>
      </div>
      {multiple && (
        <div data-sheet-rest="" className={`flex gap-1 pt-3 ${extra}`}>
          <button
            type="button"
            aria-label="Previous image"
            disabled={index === 0}
            onClick={() => setIndex((value) => value - 1)}
            className="grid size-7 place-items-center rounded-md border border-gray-100 text-gray-800 disabled:text-gray-300"
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            aria-label="Next image"
            disabled={index === frames - 1}
            onClick={() => setIndex((value) => value + 1)}
            className="grid size-7 place-items-center rounded-md border border-gray-100 text-gray-800 disabled:text-gray-300"
          >
            <Chevron direction="right" />
          </button>
        </div>
      )}
    </div>
  );
}
