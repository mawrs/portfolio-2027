"use client";

import { useId, useRef } from "react";
import { Anchor } from "@/components/text-link";

export function FxLink({ href, children }: { href: string; children: string }) {
  const id = `fx-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const turbulence = useRef<SVGFETurbulenceElement>(null);
  const displacement = useRef<SVGFEDisplacementMapElement>(null);

  function onEnter() {
    turbulence.current?.setAttribute(
      "baseFrequency",
      `${0.01 + Math.random() * 0.05} ${0.01 + Math.random() * 0.05}`,
    );
    turbulence.current?.setAttribute("seed", String(Math.floor(Math.random() * 100)));
    displacement.current?.setAttribute("scale", String(2 + Math.random() * 4));
  }

  return (
    <Anchor
      href={href}
      aria-label={children}
      onMouseEnter={onEnter}
      className="fx-link inline-block cursor-pointer text-[#3366CC]"
      style={{ "--fx-filter": `url(#${id})` } as React.CSSProperties}
    >
      {[...children].map((char, index) => (
        <span
          key={index}
          aria-hidden="true"
          className="fx-letter"
          style={{ "--i": index } as React.CSSProperties}
        >
          {char}
        </span>
      ))}
      <svg aria-hidden="true" className="absolute h-0 w-0">
        <filter id={id} x="-20%" y="-20%" width="140%" height="140%" colorInterpolationFilters="sRGB">
          <feTurbulence ref={turbulence} type="fractalNoise" baseFrequency="0.03" numOctaves={3} />
          <feDisplacementMap
            ref={displacement}
            in="SourceGraphic"
            scale={4}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </svg>
    </Anchor>
  );
}
