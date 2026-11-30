"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import type { Work } from "@/lib/content";
import { site } from "@/lib/content";
import { Gallery } from "@/components/gallery";
import { InProgressTag } from "@/components/in-progress-tag";
import { RichText } from "@/components/rich-text";
import { TextLink } from "@/components/text-link";
import { getCard, type SheetCard } from "@/lib/sheet-cards";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

type Box = { left: number; top: number; width: number; height: number };
type Bit = { el: HTMLElement; anim: Animation };

function px(value: number) {
  return `${Math.round(value * 10) / 10}px`;
}

function boxOf(el: Element): Box {
  const rect = el.getBoundingClientRect();
  return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
}

function expand(box: Box, amount: number): Box {
  return {
    left: box.left - amount,
    top: box.top - amount,
    width: box.width + amount * 2,
    height: box.height + amount * 2,
  };
}

function contentBox(el: HTMLElement): Box {
  const box = boxOf(el);
  const style = getComputedStyle(el);
  const top = parseFloat(style.paddingTop) || 0;
  const right = parseFloat(style.paddingRight) || 0;
  const bottom = parseFloat(style.paddingBottom) || 0;
  const left = parseFloat(style.paddingLeft) || 0;
  return {
    left: box.left + left,
    top: box.top + top,
    width: Math.max(0, box.width - left - right),
    height: Math.max(0, box.height - top - bottom),
  };
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function query(root: ParentNode, selector: string) {
  return root.querySelector<HTMLElement>(selector);
}

function makePlate(
  from: Box,
  to: Box,
  radiusFrom: string,
  radiusTo: string,
  colorFrom: string,
  colorTo: string,
  duration: number,
): Bit {
  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  el.style.cssText = [
    "position:fixed",
    "z-index:49",
    "pointer-events:none",
    `background:${colorFrom}`,
    `border-radius:${radiusFrom}`,
    `left:${px(from.left)}`,
    `top:${px(from.top)}`,
    `width:${px(from.width)}`,
    `height:${px(from.height)}`,
  ].join(";");
  const grip = document.createElement("div");
  grip.setAttribute("aria-hidden", "true");
  grip.style.cssText = [
    "position:fixed",
    "z-index:51",
    "pointer-events:none",
    "width:40px",
    "height:4px",
    "border-radius:9999px",
    "background:#d0d7d7",
    `left:${px(from.left + from.width / 2 - 20)}`,
    `top:${px(from.top + 12)}`,
  ].join(";");
  document.body.appendChild(el);
  document.body.appendChild(grip);
  const remove = el.remove.bind(el);
  el.remove = () => {
    grip.remove();
    remove();
  };
  const anim = el.animate(
    [
      {
        left: px(from.left),
        top: px(from.top),
        width: px(from.width),
        height: px(from.height),
        borderRadius: radiusFrom,
        backgroundColor: colorFrom,
      },
      {
        left: px(to.left),
        top: px(to.top),
        width: px(to.width),
        height: px(to.height),
        borderRadius: radiusTo,
        backgroundColor: colorTo,
      },
    ],
    { duration, easing: EASE, fill: "forwards" },
  );
  const gripAnim = grip.animate(
    [
      {
        left: px(from.left + from.width / 2 - 20),
        top: px(from.top + 12),
      },
      {
        left: px(to.left + to.width / 2 - 20),
        top: px(to.top + 12),
      },
    ],
    { duration, easing: EASE, fill: "forwards" },
  );
  const cancel = anim.cancel.bind(anim);
  anim.cancel = () => {
    gripAnim.cancel();
    cancel();
  };
  return { el, anim };
}

function makeHero(source: HTMLElement | null, target: HTMLElement | null, duration: number) {
  if (!source || !target) return null;
  const from = boxOf(source);
  const to = boxOf(target);
  if (from.width < 2 || to.width < 2 || to.height < 2) return null;
  const el = source.cloneNode(true) as HTMLElement;
  el.setAttribute("aria-hidden", "true");
  el.querySelectorAll("[aria-label]").forEach((node) => node.removeAttribute("aria-label"));
  el.querySelectorAll("svg").forEach((svg) => {
    svg.style.width = "100%";
    svg.style.height = "100%";
    svg.style.display = "block";
  });
  el.style.position = "fixed";
  el.style.zIndex = "50";
  el.style.pointerEvents = "none";
  el.style.margin = "0";
  el.style.overflow = "hidden";
  el.style.borderRadius = "12px";
  el.style.left = px(from.left);
  el.style.top = px(from.top);
  el.style.width = px(from.width);
  el.style.height = px(from.height);
  document.body.appendChild(el);
  const anim = el.animate(
    [
      { left: px(from.left), top: px(from.top), width: px(from.width), height: px(from.height) },
      { left: px(to.left), top: px(to.top), width: px(to.width), height: px(to.height) },
    ],
    { duration, easing: EASE, fill: "forwards" },
  );
  return { el, anim };
}

function makeText(source: HTMLElement | null, target: HTMLElement | null, duration: number) {
  if (!source || !target) return null;
  const from = contentBox(source);
  const to = contentBox(target);
  if (from.height < 2 || to.height < 2) return null;
  const fromStyle = getComputedStyle(source);
  const toStyle = getComputedStyle(target);
  const el = document.createElement("div");
  el.setAttribute("aria-hidden", "true");
  el.textContent = (source.textContent || "").replace(/\s+/g, " ").trim();
  el.style.cssText = [
    "position:fixed",
    "z-index:50",
    "pointer-events:none",
    "margin:0",
    `left:${px(from.left)}`,
    `top:${px(from.top)}`,
    `width:${px(from.width)}`,
    `font-family:${fromStyle.fontFamily}`,
    `font-weight:${fromStyle.fontWeight}`,
    `font-size:${fromStyle.fontSize}`,
    `line-height:${fromStyle.lineHeight}`,
    `letter-spacing:${fromStyle.letterSpacing}`,
    `color:${fromStyle.color}`,
  ].join(";");
  document.body.appendChild(el);
  const anim = el.animate(
    [
      {
        left: px(from.left),
        top: px(from.top),
        width: px(from.width),
        fontSize: fromStyle.fontSize,
      },
      {
        left: px(to.left),
        top: px(to.top),
        width: px(to.width),
        fontSize: toStyle.fontSize,
      },
    ],
    { duration, easing: EASE, fill: "forwards" },
  );
  return { el, anim };
}

function flyToCard(frame: HTMLElement, card: SheetCard, dimOpacity: number) {
  const ghosts: HTMLElement[] = [];
  const anims: Animation[] = [];
  const add = (bit: Bit | null) => {
    if (!bit) return;
    ghosts.push(bit.el);
    anims.push(bit.anim);
  };

  add(
    makePlate(
      boxOf(frame),
      expand(boxOf(card.root), 10),
      "20px",
      "16px",
      "#ffffff",
      "#F8F8F8",
      400,
    ),
  );
  add(makeHero(query(frame, "[data-sheet-hero]"), card.hero, 400));
  add(makeText(query(frame, "[data-sheet-title]"), card.title, 400));
  add(makeText(query(frame, "[data-sheet-type]"), card.type, 400));
  add(makeText(query(frame, "[data-sheet-desc]"), card.description, 400));

  const dim = document.createElement("div");
  dim.setAttribute("aria-hidden", "true");
  dim.style.cssText = `position:fixed;inset:0;z-index:48;pointer-events:none;background:rgba(0,0,0,0.45);opacity:${dimOpacity};`;
  document.body.appendChild(dim);
  ghosts.push(dim);
  anims.push(
    dim.animate([{ opacity: dimOpacity }, { opacity: 0 }], {
      duration: 250,
      easing: "ease-out",
      fill: "forwards",
    }),
  );

  return Promise.all(anims.map((anim) => anim.finished.catch(() => undefined))).then(() => {
    ghosts.forEach((ghost) => ghost.remove());
    if (card.root.isConnected) card.root.style.opacity = "";
  });
}

export function WorkSheet({
  work,
  onDismiss,
}: {
  work: Work;
  onDismiss?: () => void;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLDivElement>(null);
  const ticket = useRef(0);
  const playedClose = useRef(false);
  const revealedRef = useRef(false);
  const ghosts = useRef<HTMLElement[]>([]);
  const anims = useRef<Animation[]>([]);
  const followRef = useRef(0);
  const drag = useRef({ on: false, startY: 0, lastY: 0, lastT: 0, y: 0, v: 0 });

  const cancelFlight = useCallback(() => {
    anims.current.forEach((anim) => anim.cancel());
    anims.current = [];
    ghosts.current.forEach((ghost) => ghost.remove());
    ghosts.current = [];
  }, []);

  const close = useCallback(() => {
    if (playedClose.current) return;
    playedClose.current = true;
    drag.current.on = false;
    cancelFlight();

    const frame = frameRef.current;
    const backdrop = backdropRef.current;
    const panel = panelRef.current;
    const card = getCard(work.slug);
    const reduce = prefersReducedMotion();
    const parsed = backdrop ? Number(getComputedStyle(backdrop).opacity) : 1;
    const dimOpacity = Number.isFinite(parsed) ? parsed : 1;
    if (handleRef.current) delete handleRef.current.dataset.dragging;
    if (scrollerRef.current) scrollerRef.current.style.pointerEvents = "";

    const finish = () => {
      if (onDismiss) onDismiss();
      else router.back();
    };

    if (frame && card && !reduce) {
      frame.style.opacity = "0";
      if (backdrop) backdrop.style.opacity = "0";
      card.root.style.opacity = "0";
      void flyToCard(frame, card, dimOpacity).then(finish, finish);
      return;
    }

    const jobs: Promise<unknown>[] = [];
    if (backdrop && !reduce) {
      jobs.push(
        backdrop
          .animate([{ opacity: dimOpacity }, { opacity: 0 }], {
            duration: 200,
            fill: "forwards",
          })
          .finished.catch(() => undefined),
      );
    }
    if (panel && !reduce) {
      const from = panel.style.transform || "translateY(0px)";
      jobs.push(
        panel
          .animate([{ transform: from }, { transform: "translateY(110%)" }], {
            duration: 320,
            easing: EASE,
            fill: "forwards",
          })
          .finished.catch(() => undefined),
      );
    }
    void Promise.all(jobs).then(finish, finish);
  }, [cancelFlight, onDismiss, router, work.slug]);

  useLayoutEffect(() => {
    const gen = ++ticket.current;
    const stale = () => ticket.current !== gen;
    playedClose.current = false;
    revealedRef.current = false;
    if (frameRef.current) {
      frameRef.current.style.opacity = "0";
      frameRef.current.style.transform = "";
      frameRef.current.style.transformOrigin = "";
      frameRef.current.style.backgroundColor = "";
      frameRef.current.style.borderRadius = "20px";
    }
    if (backdropRef.current) backdropRef.current.style.opacity = "0";
    if (panelRef.current) {
      panelRef.current.style.transform = "";
      panelRef.current.style.transition = "";
    }
    frameRef.current?.querySelectorAll<HTMLElement>("[data-sheet-rise], [data-sheet-rest]").forEach((el) => {
      el.classList.remove("sheet-in", "sheet-fade");
      el.classList.add("opacity-0");
    });

    const html = document.documentElement;
    const body = document.body;
    const gap = window.innerWidth - html.clientWidth;
    const previous = {
      html: html.style.overflow,
      body: body.style.overflow,
      pad: body.style.paddingRight,
    };
    html.style.overflow = "hidden";
    body.style.overflow = "hidden";
    if (gap > 0) body.style.paddingRight = `${gap}px`;

    const main = document.querySelector("main");
    const footer = document.getElementById("site-footer");
    main?.setAttribute("inert", "");
    footer?.setAttribute("inert", "");

    const frame = frameRef.current;
    const backdrop = backdropRef.current;
    const card = getCard(work.slug);
    const parkHandle = () => {
      if (followRef.current) cancelAnimationFrame(followRef.current);
      followRef.current = 0;
      const handle = handleRef.current;
      const home = frameRef.current;
      if (!handle || !home) return;
      handle.style.position = "";
      handle.style.zIndex = "";
      handle.style.top = "";
      handle.style.left = "";
      handle.style.width = "";
      handle.style.right = "";
      handle.style.margin = "";
      handle.style.transition = "";
      if (handle.parentElement !== home) home.appendChild(handle);
    };
    const reduce = prefersReducedMotion();
    const scrollY = window.scrollY;

    dialogRef.current?.focus({ preventScroll: true });

    if (backdrop) {
      anims.current.push(
        backdrop.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: reduce ? 0 : 250,
          easing: "ease-out",
          fill: "forwards",
        }),
      );
    }

    const reveal = (plate?: HTMLElement) => {
      if (stale() || playedClose.current) return;
      if (card?.root.isConnected) card.root.style.opacity = "";
      if (frame) {
        frame.style.opacity = "1";
        frame.style.transform = "";
        frame.style.backgroundColor = "";
        frame.querySelectorAll<HTMLElement>(
          "[data-sheet-hero], [data-sheet-title], [data-sheet-type], [data-sheet-desc]",
        ).forEach((el) => {
          el.style.opacity = "";
        });
      }
      if (backdrop) backdrop.style.opacity = "1";
      frame?.querySelectorAll<HTMLElement>("[data-sheet-rise]").forEach((el) => {
        el.classList.remove("opacity-0");
        el.classList.add("sheet-in");
      });
      frame?.querySelectorAll<HTMLElement>("[data-sheet-rest]").forEach((el) => {
        el.classList.remove("opacity-0");
        el.classList.add("sheet-fade");
      });
      plate?.remove();
      ghosts.current = ghosts.current.filter((ghost) => ghost !== plate);
      revealedRef.current = true;
      const mine = ghosts.current.slice();
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          if (stale() || playedClose.current) return;
          mine.forEach((ghost) => ghost.remove());
          ghosts.current = ghosts.current.filter((ghost) => !mine.includes(ghost));
        });
      });
    };

    if (!frame || !card || reduce) {
      reveal();
      if (frame && !reduce) {
        anims.current.push(
          frame.animate(
            [{ transform: "translateY(32px)" }, { transform: "translateY(0px)" }],
            { duration: 450, easing: EASE, fill: "forwards" },
          ),
        );
      }
    } else {
      card.root.style.opacity = "0";
      const sheet = boxOf(frame);
      const from = expand(boxOf(card.root), 10);
      const sx = from.width / sheet.width;
      const sy = from.height / sheet.height;
      const tx = from.left - sheet.left;
      const ty = from.top - sheet.top;
      frame.querySelectorAll<HTMLElement>(
        "[data-sheet-hero], [data-sheet-title], [data-sheet-type], [data-sheet-desc]",
      ).forEach((el) => {
        el.style.opacity = "0";
      });
      const bits = [
        makeHero(card.hero, query(frame, "[data-sheet-hero]"), 500),
        makeText(card.title, query(frame, "[data-sheet-title]"), 500),
        makeText(card.type, query(frame, "[data-sheet-type]"), 500),
        makeText(card.description, query(frame, "[data-sheet-desc]"), 500),
      ].filter((bit): bit is Bit => Boolean(bit));
      frame.style.opacity = "1";
      frame.style.transformOrigin = "0 0";
      frame.style.backgroundColor = "#F8F8F8";
      frame.style.borderRadius = `${16 / sx}px / ${16 / sy}px`;
      frame.style.transform = `translate(${tx}px, ${ty}px) scale(${sx}, ${sy})`;
      const frameAnim = frame.animate(
        [
          {
            transform: `translate(${tx}px, ${ty}px) scale(${sx}, ${sy})`,
            borderRadius: `${16 / sx}px / ${16 / sy}px`,
            backgroundColor: "#F8F8F8",
          },
          {
            transform: "translate(0px, 0px) scale(1, 1)",
            borderRadius: "20px",
            backgroundColor: "#ffffff",
          },
        ],
        { duration: 500, easing: EASE, fill: "forwards" },
      );
      anims.current.push(frameAnim);
      const handle = handleRef.current;
      const placeHandle = () => {
        if (!handle) return;
        const rect = frame.getBoundingClientRect();
        handle.style.transition = "none";
        handle.style.position = "fixed";
        handle.style.zIndex = "60";
        handle.style.top = `${rect.top}px`;
        handle.style.left = `${rect.left}px`;
        handle.style.width = `${rect.width}px`;
        handle.style.right = "auto";
        handle.style.margin = "0";
      };
      if (handle) {
        document.body.appendChild(handle);
        placeHandle();
        const loop = () => {
          if (stale() || playedClose.current) return;
          placeHandle();
          followRef.current = requestAnimationFrame(loop);
        };
        followRef.current = requestAnimationFrame(loop);
      }

      bits.forEach((bit) => {
        ghosts.current.push(bit.el);
        anims.current.push(bit.anim);
      });

      void Promise.all([
        frameAnim.finished.catch(() => "cancelled"),
        ...bits.map((bit) => bit.anim.finished.catch(() => "cancelled")),
      ]).then((results) => {
        if (stale()) return;
        if (results.includes("cancelled")) {
          parkHandle();
          return;
        }
        frame.style.transform = "";
        frame.style.transformOrigin = "";
        frame.style.borderRadius = "20px";
        frame.style.backgroundColor = "";
        frameAnim.cancel();
        parkHandle();
        reveal();
      });
    }

    const holdScroll = requestAnimationFrame(() => {
      if (!stale() && window.scrollY !== scrollY) window.scrollTo(0, scrollY);
    });
    const liveFrame = frameRef.current;
    const liveBackdrop = backdropRef.current;

    return () => {
      ticket.current += 1;
      parkHandle();
      cancelAnimationFrame(holdScroll);
      const liveCard = getCard(work.slug);
      const shouldReturn =
        revealedRef.current &&
        !playedClose.current &&
        liveCard &&
        liveFrame &&
        liveFrame.getBoundingClientRect().width > 2;
      const parsedDim = liveBackdrop ? Number(getComputedStyle(liveBackdrop).opacity) : 1;
      const dimOpacity = Number.isFinite(parsedDim) ? parsedDim : 1;
      cancelFlight();
      html.style.overflow = previous.html;
      body.style.overflow = previous.body;
      body.style.paddingRight = previous.pad;
      main?.removeAttribute("inert");
      footer?.removeAttribute("inert");
      if (shouldReturn && liveCard && liveFrame) {
        liveCard.root.style.opacity = "0";
        void flyToCard(liveFrame, liveCard, dimOpacity);
        return;
      }
      if (liveCard) liveCard.root.style.opacity = "";
    };
  }, [cancelFlight, work.slug]);

  useEffect(() => {
    const previous = document.title;
    document.title = `${work.title} — ${site.name}`;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    const node = dialogRef.current;
    window.addEventListener("keydown", onKey);
    return () => {
      document.title = previous;
      window.removeEventListener("keydown", onKey);
      queueMicrotask(() => {
        if (node?.isConnected) return;
        getCard(work.slug)?.root.querySelector("a")?.focus({ preventScroll: true });
      });
    };
  }, [close, work.slug, work.title]);

  function onPointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (!revealedRef.current || playedClose.current || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const now = performance.now();
    drag.current = { on: true, startY: event.clientY, lastY: event.clientY, lastT: now, y: 0, v: 0 };
    event.currentTarget.dataset.dragging = "true";
    if (scrollerRef.current) scrollerRef.current.style.pointerEvents = "none";
    if (panelRef.current) panelRef.current.style.transition = "none";
  }

  function onPointerMove(event: React.PointerEvent<HTMLDivElement>) {
    const panel = panelRef.current;
    if (!drag.current.on || !panel) return;
    const now = performance.now();
    const dt = now - drag.current.lastT;
    if (dt > 80) drag.current.v = 0;
    else if (dt > 0) drag.current.v = ((event.clientY - drag.current.lastY) / dt) * 1000;
    drag.current.lastY = event.clientY;
    drag.current.lastT = now;
    const y = Math.max(0, event.clientY - drag.current.startY);
    drag.current.y = y;
    panel.style.transform = `translateY(${y}px)`;
    if (backdropRef.current) {
      const height = panel.offsetHeight || 1;
      backdropRef.current.style.opacity = String(Math.max(0, 1 - y / height));
    }
  }

  function onPointerUp() {
    if (!drag.current.on) return;
    drag.current.on = false;
    if (handleRef.current) delete handleRef.current.dataset.dragging;
    if (scrollerRef.current) scrollerRef.current.style.pointerEvents = "";
    const panel = panelRef.current;
    if (!panel) return;
    const height = panel.offsetHeight || 1;
    if (drag.current.y > height * 0.25 || drag.current.v > 400) {
      close();
      return;
    }
    panel.style.transition = `transform 450ms ${EASE}`;
    panel.style.transform = "translateY(0px)";
    const backdrop = backdropRef.current;
    if (backdrop) {
      const opacity = Number(backdrop.style.opacity);
      backdrop.animate([{ opacity: Number.isFinite(opacity) ? opacity : 1 }, { opacity: 1 }], {
        duration: 450,
        easing: EASE,
        fill: "forwards",
      });
    }
  }

  return (
    <div
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={work.title}
      tabIndex={-1}
      className="fixed inset-0 z-40 outline-none"
    >
      <button type="button" className="sr-only" onClick={close}>
        Close
      </button>
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-black/45"
        onClick={() => {
          if (!revealedRef.current) return;
          close();
        }}
      />
      <div ref={panelRef} className="absolute inset-x-0 bottom-0 top-9">
        <div
          ref={frameRef}
          className="absolute inset-0 overflow-hidden bg-white"
          style={{ borderRadius: 20 }}
        >
          <div className="absolute inset-0">
            <div
              ref={scrollerRef}
              className="sheet-scroll h-full overflow-x-hidden overflow-y-auto overscroll-contain pt-6"
            >
              <div className="mx-auto w-full max-w-xl px-5 pb-16 sm:px-8">
                <article className="pt-10">
                  <Gallery
                    id={work.slug}
                    title={work.title}
                    frames={work.frames}
                    appear={false}
                  />
                  <header className="flex flex-row items-start justify-between gap-4 pt-6 pb-4 sm:items-center">
                    <div className="flex min-w-0 flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-2">
                      <div className="flex flex-col items-start sm:flex-row sm:items-center sm:gap-1">
                        <h1
                          data-sheet-title=""
                          className="text-base font-medium text-gray-900"
                        >
                          {work.title}
                        </h1>
                        <span data-sheet-type="" className="text-sm text-gray-600">
                          <span className="hidden sm:inline">— </span>
                          {work.role}
                        </span>
                      </div>
                      {work.inProgress ? <InProgressTag /> : null}
                    </div>
                    <time
                      data-sheet-rise=""
                      className="block shrink-0 text-xs text-gray-600 tabular-nums opacity-0"
                    >
                      {work.year}
                    </time>
                  </header>
                  <p
                    data-sheet-desc=""
                    className="pb-8 text-sm leading-[1.75] text-gray-600"
                  >
                    {work.summary}
                  </p>
                  <div data-sheet-rise="" className="opacity-0">
                    <RichText blocks={work.body} />
                    <p className="pt-6 text-sm leading-[1.75] text-gray-600">
                      <span className="font-medium text-gray-900">Scope</span> {work.scope}
                    </p>
                    <p className="pt-2 text-sm leading-[1.75] text-gray-600">
                      <span className="font-medium text-gray-900">Stack</span> {work.stack}
                    </p>
                    {work.links.length > 0 && (
                      <div className="pt-6">
                        <p className="text-sm text-gray-600">Links</p>
                        <ul className="pt-1">
                          {work.links.map((item) => (
                            <li key={item.href} className="text-sm leading-[1.75] text-gray-600">
                              {item.label}: <TextLink href={item.href}>{item.text}</TextLink>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              </div>
            </div>
          </div>
          <div
            ref={handleRef}
            className="group absolute inset-x-0 top-0 z-10 flex cursor-grab touch-none justify-center pt-3 pb-2 select-none active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
          >
            <div
              aria-hidden="true"
              className="h-1 w-10 rounded-full bg-gray-200 transition-all duration-300 ease-out group-data-[dragging=true]:scale-125 group-data-[dragging=true]:bg-gray-300 group-hover:scale-125 group-hover:bg-gray-300"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
