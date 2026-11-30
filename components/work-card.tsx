"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Work } from "@/lib/content";
import { Cover } from "@/components/covers";
import { InProgressTag } from "@/components/in-progress-tag";
import { registerCard } from "@/lib/sheet-cards";

const ease = "cubic-bezier(0.22, 1, 0.36, 1)";

function CardBody({
  work,
  heroRef,
  titleRef,
  typeRef,
  descRef,
}: {
  work: Work;
  heroRef: React.Ref<HTMLDivElement>;
  titleRef: React.Ref<HTMLSpanElement>;
  typeRef: React.Ref<HTMLSpanElement>;
  descRef: React.Ref<HTMLParagraphElement>;
}) {
  return (
    <>
      <div
        ref={heroRef}
        className="relative w-full overflow-hidden rounded-xl border border-gray-500/7 bg-gray-50"
      >
        <Cover id={work.slug} title={work.title} />
      </div>
      <div className="relative pt-3">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="min-w-0 text-sm font-medium text-gray-900">
            <span ref={titleRef} className="inline-block">
              {work.title}
            </span>
            <span className="font-normal text-gray-600">
              {" "}
              <span ref={typeRef} className="inline-block">
                — {work.role}
              </span>
            </span>
          </h3>
          {work.inProgress ? <InProgressTag /> : null}
        </div>
        <p ref={descRef} className="pt-2 text-sm leading-[1.75] text-gray-600">
          {work.summary}
        </p>
      </div>
    </>
  );
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function WorkCard({ work }: { work: Work }) {
  const timer = useRef<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLSpanElement>(null);
  const typeRef = useRef<HTMLSpanElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const [hovered, setHovered] = useState(false);
  const [tiltOn, setTiltOn] = useState(false);
  const [fast, setFast] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    const hero = heroRef.current;
    const title = titleRef.current;
    const type = typeRef.current;
    const description = descRef.current;
    if (!root || !hero || !title || !type || !description) return;
    return registerCard(work.slug, { root, hero, title, type, description });
  }, [work.slug]);

  function onOpen() {
    setHovered(false);
    setTiltOn(false);
    setFast(false);
    setTilt({ x: 0, y: 0 });
    if (rootRef.current) rootRef.current.style.transform = "";
  }

  function onEnter() {
    setHovered(true);
    if (prefersReducedMotion()) return;
    setTiltOn(true);
    setFast(true);
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setFast(false), 400);
  }

  function onMove(event: React.MouseEvent<HTMLDivElement>) {
    if (prefersReducedMotion()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const clamp = (value: number) => Math.max(-1, Math.min(1, value));
    const nx = clamp((event.clientX - (rect.left + rect.width / 2)) / (rect.width / 2));
    const ny = clamp((event.clientY - (rect.top + rect.height / 2)) / (rect.height / 2));
    setTilt({ x: -2 * ny, y: 2 * nx });
  }

  function onLeave() {
    setHovered(false);
    setTiltOn(false);
    setFast(false);
    setTilt({ x: 0, y: 0 });
    if (timer.current) window.clearTimeout(timer.current);
  }

  const transition = !hovered
    ? `transform 500ms ${ease}`
    : fast
      ? "transform 150ms ease-out"
      : `transform 400ms ${ease}`;

  return (
    <article className="pt-10 first:pt-0">
      <div
        className="relative"
        style={{ perspective: "1400px" }}
        onMouseEnter={work.inProgress ? undefined : onEnter}
        onMouseMove={work.inProgress ? undefined : onMove}
        onMouseLeave={work.inProgress ? undefined : onLeave}
      >
        <div
          ref={rootRef}
          className="relative [transform-style:preserve-3d]"
          style={{
            transition,
            transform: tiltOn
              ? `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(1.004)`
              : undefined,
            willChange: tiltOn ? "transform" : undefined,
          }}
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-2.5 -z-10 rounded-2xl bg-[#F8F8F8]"
            style={{
              opacity: hovered ? 1 : 0,
              transition: "opacity 250ms ease-out",
            }}
          />
          {work.inProgress ? (
            <div className="block">
              <CardBody work={work} heroRef={heroRef} titleRef={titleRef} typeRef={typeRef} descRef={descRef} />
            </div>
          ) : (
            <Link
              href={`/works/${work.slug}`}
              scroll={false}
              onClick={onOpen}
              aria-label={`Open ${work.title}`}
              className="block rounded-xl outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-300"
            >
              <CardBody work={work} heroRef={heroRef} titleRef={titleRef} typeRef={typeRef} descRef={descRef} />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
