"use client";

import { useEffect, useRef } from "react";

export function SiteSurface({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const main = ref.current;
    if (!main) return;

    let frame = 0;

    const update = () => {
      const footer = document.getElementById("site-footer");
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const root = document.documentElement;
      if (!footer || reduce) {
        main.style.transform = "";
        main.style.clipPath = "";
        root.style.setProperty("--footer-proximity", "0");
        delete root.dataset.footerGradient;
        return;
      }

      const viewport = window.innerHeight;
      const mobile = window.innerWidth <= 480;
      const reveal = mobile ? 460 : 320;
      const entered = viewport - footer.getBoundingClientRect().top;
      const progress = Math.min(1, Math.max(0, entered / reveal));

      if (progress <= 0) {
        main.style.transform = "";
        main.style.clipPath = "";
        root.style.setProperty("--footer-proximity", "0");
        delete root.dataset.footerGradient;
        return;
      }

      root.dataset.footerGradient = "on";
      root.style.setProperty("--footer-proximity", progress.toFixed(4));
      const scale = 1 - (mobile ? 0.09 : 0.036) * progress;
      const radius = (mobile ? 40 : 32) * progress;
      main.style.transform = `scale(${scale})`;
      main.style.clipPath = `inset(0px round 0px 0px ${radius}px ${radius}px)`;
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        update();
      });
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main ref={ref} className="site-surface bg-background">
      {children}
    </main>
  );
}
