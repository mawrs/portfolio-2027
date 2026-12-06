"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { Cover } from "@/components/covers";

const CHAPTER = 7500;
const EASE = "ease-[cubic-bezier(0.165,0.84,0.44,1)]";

function enterClass(appear: boolean | undefined) {
  if (appear === undefined) return "";
  return appear ? "sheet-fade" : "opacity-0";
}

function clock(ms: number) {
  const seconds = Math.floor(ms / 1000);
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

export function Gallery({
  id,
  title,
  frames,
  appear,
}: {
  id: string;
  title: string;
  frames: string[];
  appear?: boolean;
}) {
  const count = frames.length;
  const total = count * CHAPTER;
  const multiple = count > 1;
  const extra = enterClass(appear);

  const [index, setIndex] = useState(0);
  const [second, setSecond] = useState(0);
  const [visible, setVisible] = useState(true);
  const [dragging, setDragging] = useState(false);
  const [reduced, setReduced] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const scrubberRef = useRef<HTMLDivElement>(null);
  const chapterRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const timeRef = useRef(0);

  const paint = useCallback(() => {
    const time = timeRef.current;
    fillRefs.current.forEach((fill, chapter) => {
      if (!fill) return;
      const progress = Math.min(1, Math.max(0, (time - chapter * CHAPTER) / CHAPTER));
      fill.style.transform = `scaleX(${progress})`;
    });
    setIndex(Math.min(count - 1, Math.floor(time / CHAPTER)));
    setSecond(Math.floor(time / 1000));
  }, [count]);

  const seek = useCallback(
    (time: number) => {
      timeRef.current = Math.min(total - 1, Math.max(0, time));
      paint();
    },
    [paint, total],
  );

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(root);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(motion.matches);
    sync();
    motion.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", sync);
    };
  }, []);

  useEffect(() => {
    if (!multiple || !visible || dragging || reduced) return;
    let frame = 0;
    let last = performance.now();
    const tick = (now: number) => {
      timeRef.current = (timeRef.current + Math.min(now - last, 100)) % total;
      last = now;
      paint();
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [multiple, visible, dragging, reduced, total, paint]);

  useLayoutEffect(() => {
    const scrubber = scrubberRef.current;
    if (!scrubber) return;
    const place = () => {
      const bar = scrubber.getBoundingClientRect();
      labelRefs.current.forEach((label, chapter) => {
        const box = chapterRefs.current[chapter]?.getBoundingClientRect();
        if (!label || !box) return;
        const center = box.left - bar.left + box.width / 2;
        const x = Math.min(bar.width - label.offsetWidth, Math.max(0, center - label.offsetWidth / 2));
        label.style.transform = `translateX(${x}px)`;
      });
    };
    place();
    const observer = new ResizeObserver(place);
    observer.observe(scrubber);
    return () => observer.disconnect();
  }, [count]);

  const seekToPointer = (clientX: number) => {
    const chapters = chapterRefs.current;
    for (let chapter = 0; chapter < chapters.length; chapter++) {
      const box = chapters[chapter]?.getBoundingClientRect();
      if (!box) continue;
      if (clientX <= box.right + 3 || chapter === chapters.length - 1) {
        const progress = Math.min(1, Math.max(0, (clientX - box.left) / box.width));
        seek((chapter + progress) * CHAPTER);
        return;
      }
    }
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
    seekToPointer(event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (dragging) seekToPointer(event.clientX);
  };

  const onPointerUp = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.releasePointerCapture(event.pointerId);
    setDragging(false);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const target = {
      ArrowRight: index + 1,
      ArrowUp: index + 1,
      ArrowLeft: index - 1,
      ArrowDown: index - 1,
      Home: 0,
      End: count - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    seek(Math.min(count - 1, Math.max(0, target)) * CHAPTER);
  };

  return (
    <figure ref={rootRef}>
      <div className="grid overflow-hidden rounded-xl border border-gray-500/7 bg-gray-50">
        {frames.map((caption, frame) => (
          <div
            key={frame}
            {...(frame === 0 ? { "data-sheet-hero": "" } : {})}
            aria-hidden={frame !== index}
            className={`[grid-area:1/1] transition-opacity duration-500 ${EASE} motion-reduce:transition-none ${
              frame === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Cover id={id} frame={frame} title={`${title}, ${caption}`} />
          </div>
        ))}
      </div>
      {multiple && (
        <div data-sheet-rest="" className={`mx-auto sm:w-2/3 ${extra}`}>
          <div
            ref={scrubberRef}
            role="slider"
            tabIndex={0}
            aria-label={`${title}: chapters`}
            aria-valuemin={0}
            aria-valuemax={total / 1000}
            aria-valuenow={second}
            aria-valuetext={`${frames[index]}, ${clock(second * 1000)} of ${clock(total)}`}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={onKeyDown}
            className="flex cursor-pointer touch-none gap-1.5 pt-3.5 pb-1.5 select-none focus-visible:rounded-md"
          >
            {frames.map((caption, chapter) => (
              <div
                key={caption}
                ref={(el) => {
                  chapterRefs.current[chapter] = el;
                }}
                className="group min-w-0 flex-1 basis-0"
              >
                <span
                  className={`block h-[3px] overflow-hidden rounded-[2px] bg-foreground/12 transition-colors duration-150 ${EASE} group-hover:bg-foreground/28`}
                >
                  <span
                    ref={(el) => {
                      fillRefs.current[chapter] = el;
                    }}
                    className="block h-full origin-left bg-foreground"
                    style={{ transform: "scaleX(0)" }}
                  />
                </span>
              </div>
            ))}
          </div>
          <div aria-hidden="true" className="relative mt-1 h-[1.4em] text-xs leading-[1.4] whitespace-nowrap text-gray-600">
            {frames.map((caption, chapter) => (
              <span
                key={caption}
                ref={(el) => {
                  labelRefs.current[chapter] = el;
                }}
                className={`absolute top-0 left-0 transition-opacity duration-250 ${EASE} ${
                  chapter === index ? "opacity-100" : "opacity-0"
                }`}
              >
                {caption}
              </span>
            ))}
          </div>
        </div>
      )}
    </figure>
  );
}
