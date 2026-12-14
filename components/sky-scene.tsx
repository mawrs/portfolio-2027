"use client";

import { memo, useEffect, useMemo, useRef, useState } from "react";
import { site } from "@/lib/content";
import {
  clamp,
  hex,
  luma,
  mix,
  moonPhase,
  moonPosition,
  isInversion,
  readConditions,
  rgb,
  rng,
  skyColors,
  sunPosition,
  type Weather,
} from "@/lib/sky";
import { skyline } from "@/lib/skyline";

const OVERSCROLL = 140;
const VIEW_W = 1440;
const BASE_Y = 356;
const DEG_Y = 250 / 5.4;
const EARTH_RADIUS = 6371000;
const REFRACTION = 0.13;

const angleY = (angle: number) => BASE_Y - angle * DEG_Y;
const samples = skyline.layers[0].angle.length;
const xAt = (i: number) => (i / (samples - 1)) * VIEW_W;
const line = (ys: number[]) => ys.map((y, j) => `${j ? "L" : "M"}${xAt(j).toFixed(1)},${y.toFixed(1)}`).join("");

const terrain = skyline.layers.map((layer, i) => {
  const ys = layer.angle.map(angleY);
  const ridge = line(ys);
  return {
    ...layer,
    ys,
    ridge,
    fill: `${ridge}L${VIEW_W},400L0,400Z`,
    depth: i / (skyline.layers.length - 1),
    mountain: layer.near >= 10,
  };
});

const snowJitter = (() => {
  const rand = rng(21);
  let v = 0;
  return Array.from({ length: samples }, (_, i) => {
    v = v * 0.55 + (rand() - 0.5) * 0.6;
    return v * 0.3 + Math.sin(i * 0.41) * 0.06;
  });
})();

const snowElevationByMonth = [1850, 1900, 2050, 2350, 2750, 3200, 0, 0, 0, 3050, 2450, 2000];

function snowPath(layer: (typeof terrain)[number], elevation: number) {
  const top: string[] = [];
  const bottom: string[] = [];
  layer.angle.forEach((angle, j) => {
    const d = layer.distance[j] * 1000;
    const drop = ((d * d) / (2 * EARTH_RADIUS)) * (1 - REFRACTION);
    const snow = (Math.atan2(elevation - skyline.eye - drop, d) * 180) / Math.PI + snowJitter[j];
    const x = xAt(j).toFixed(1);
    top.push(`${x},${layer.ys[j].toFixed(1)}`);
    bottom.push(`${x},${angleY(Math.min(angle, snow)).toFixed(1)}`);
  });
  return `M${top.join("L")}L${bottom.reverse().join("L")}Z`;
}

const valley = terrain[terrain.length - 1];

const cityLights = (() => {
  const rand = rng(42);
  return Array.from({ length: 140 }, () => {
    const x = VIEW_W * (0.5 + (rand() + rand() + rand() - 1.5) / 2.2);
    const top = valley.ys[Math.round((clamp(x / VIEW_W) * (samples - 1)))] + 6;
    return {
      x,
      y: top + rand() ** 0.7 * (398 - top),
      r: 0.5 + rand() * 0.8,
      warm: rand() > 0.3,
      o: 0.35 + rand() * 0.65,
    };
  });
})();

const stars = (() => {
  const rand = rng(99);
  return Array.from({ length: 140 }, () => ({
    x: rand() * 100,
    y: rand() * 60,
    r: 0.4 + rand() ** 3 * 1.2,
    o: 0.4 + rand() * 0.6,
    twinkle: rand() > 0.7 ? 2 + rand() * 5 : 0,
  }));
})();

const clouds = (() => {
  const rand = rng(7);
  return Array.from({ length: 10 }, (_, rank) => {
    const z = rand();
    return {
      rank,
      z,
      top: 4 + (1 - z) * 30 + rand() * 6,
      width: 150 + z * 320,
      speed: 0.4 + z * 0.9,
      offset: rand(),
      o: 0.6 + z * 0.4,
      puffs: Array.from({ length: 9 }, (_, i) => {
        const t = i / 8;
        const ry = (6 + 26 * Math.sin(Math.PI * (0.08 + t * 0.84))) * (0.65 + rand() * 0.6);
        return { cx: 22 + t * 156 + (rand() - 0.5) * 10, cy: 62 - ry * 0.6, rx: ry * (0.9 + rand() * 0.6), ry };
      }),
    };
  }).sort((a, b) => a.z - b.z);
})();

const wisps = (() => {
  const rand = rng(13);
  return Array.from({ length: 4 }, () => ({
    top: rand() * 18,
    width: 260 + rand() * 340,
    tilt: (rand() - 0.5) * 5,
    offset: rand(),
    o: 0.3 + rand() * 0.3,
  }));
})();

function slcMinutes(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "numeric",
    hourCycle: "h23",
    timeZone: site.timeZone,
  }).formatToParts(date);
  const get = (type: string) => Number(parts.find((p) => p.type === type)?.value ?? 0);
  return get("hour") * 60 + get("minute");
}

function slcMonth(date: Date) {
  return Number(new Intl.DateTimeFormat("en-US", { month: "numeric", timeZone: site.timeZone }).format(date)) - 1;
}

function moonPath(phase: number) {
  const waxing = phase < 0.5;
  const crescent = phase < 0.25 || phase > 0.75;
  const rx = Math.abs(Math.cos(phase * 2 * Math.PI));
  const limb = waxing ? 1 : 0;
  const term = waxing ? (crescent ? 0 : 1) : crescent ? 1 : 0;
  return `M0,-1A1,1 0 0 ${limb} 0,1A${rx.toFixed(3)},1 0 0 ${term} 0,-1Z`;
}

function useViewport() {
  const [size, setSize] = useState<{ w: number; h: number; band: number } | null>(null);
  useEffect(() => {
    const footer = document.getElementById("site-footer");
    const update = () => {
      const h = window.innerHeight;
      setSize({ w: window.innerWidth, h, band: Math.min(h, (footer?.offsetHeight ?? 400) + 40) });
    };
    update();
    const observer = new ResizeObserver(update);
    if (footer) observer.observe(footer);
    window.addEventListener("resize", update);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);
  return size;
}

function Precipitation({
  kind,
  intensity,
  wind,
  color,
}: {
  kind: "rain" | "snow";
  intensity: number;
  wind: number;
  color: string;
}) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;
    const drift = Math.min(wind, 40) * (kind === "snow" ? 1.5 : 8);
    let w = 0;
    let h = 0;
    let frame = 0;
    let last = performance.now();
    let particles: { x: number; y: number; z: number; phase: number }[] = [];

    const spawn = (anywhere: boolean) => ({
      x: Math.random() * w * 1.3 - w * 0.3,
      y: anywhere ? Math.random() * h : -30,
      z: 0.35 + Math.random() * 0.65,
      phase: Math.random() * Math.PI * 2,
    });

    const render = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      for (const p of particles) {
        if (kind === "rain") {
          const speed = (700 + 600 * p.z) * (0.8 + intensity * 0.4);
          const len = 10 + 16 * p.z;
          p.x += drift * dt;
          p.y += speed * dt;
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p.x - (drift / speed) * len, p.y - len);
        } else {
          p.x += (drift + Math.sin(t / 1000 + p.phase) * 18) * p.z * dt;
          p.y += (25 + 55 * p.z) * dt;
          const r = 0.8 + 2 * p.z;
          ctx.moveTo(p.x + r, p.y);
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
        }
        if (p.y > h + 30 || p.x > w + 40) Object.assign(p, spawn(false));
      }
      if (kind === "rain") {
        ctx.strokeStyle = color;
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        ctx.fillStyle = color;
        ctx.fill();
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.round((kind === "snow" ? 260 : 380) * intensity * ((w * h) / (1440 * 900)));
      particles = Array.from({ length: count }, () => spawn(true));
      if (reduce) render(0, 0);
    };

    const loop = (t: number) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      if (root.dataset.footerGradient === "on") render(t, dt);
    };

    resize();
    if (!reduce) frame = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [kind, intensity, wind, color]);

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" />;
}

function Lightning() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timers: number[] = [];
    const set = (o: number, at: number) =>
      timers.push(window.setTimeout(() => ref.current && (ref.current.style.opacity = String(o)), at));
    const strike = () => {
      set(0.5, 0);
      set(0, 70);
      set(0.3, 150);
      set(0, 260);
      timers.push(window.setTimeout(strike, 5000 + Math.random() * 9000));
    };
    timers.push(window.setTimeout(strike, 2000 + Math.random() * 4000));
    return () => timers.forEach(clearTimeout);
  }, []);

  return <div ref={ref} className="absolute inset-0 bg-white opacity-0" />;
}

export const SkyScene = memo(function SkyScene({ weather }: { weather: Weather | null }) {
  const size = useViewport();
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const time = new URLSearchParams(window.location.search).get("time")?.match(/^(\d{1,2}):?(\d{2})$/);
    const offset = time
      ? (Number(time[1]) * 60 + Number(time[2]) - slcMinutes(new Date())) * 60000
      : 0;
    const tick = () => setNow(new Date(Date.now() + offset));
    tick();
    const id = window.setInterval(tick, 60000);
    return () => window.clearInterval(id);
  }, []);

  const scene = useMemo(() => {
    if (!now || !size) return null;
    const { latitude, longitude } = site.coordinates;
    const conditions = readConditions(weather?.code ?? 0, weather?.cloudCover ?? 0);
    const temperature = weather?.temperature ?? 40;
    const month = slcMonth(now);
    const inversion = weather ? isInversion(weather, month) : false;
    const sun = sunPosition(now, latitude, longitude);
    const moon = moonPosition(now, latitude, longitude);
    const phase = moonPhase(now);
    const sky = skyColors(sun.altitude, conditions, temperature);
    const cloud = conditions.cloud / 100;
    const day = clamp((sun.altitude + 8) / 16);
    const night = clamp((-sun.altitude - 4) / 8);

    const mountainH = clamp(size.band * 0.72, 180, 0.55 * size.h);
    const horizon = size.h - mountainH * ((400 - BASE_Y) / 400);
    const skyTop = size.h - size.band + 36;
    const { from, to } = skyline.azimuth;
    const place = (alt: number, az: number) => ({
      x: clamp((az + 180 - from) / (to - from)) * size.w,
      y: horizon - Math.sign(alt) * Math.abs(Math.sin(alt * (Math.PI / 180))) ** 0.75 * (horizon - skyTop),
    });

    const ground = mix(hex("#080b14"), hex("#56677e"), day);
    const fogLift = conditions.fog ? 0.3 : inversion ? 0.15 : 0;
    const shade = (t: number) => mix(sky.bottom, ground, t * (1 - fogLift));
    const alpenglow = clamp(1 - Math.abs(sun.altitude - 0.5) / 5) * (1 - cloud * 0.8);
    const snowBase = mix(night > 0.5 ? hex("#9aa6c4") : [255, 255, 255], hex("#ffb4a2"), alpenglow * 0.55);
    const snowElevation = snowElevationByMonth[month];

    const layers = terrain.map((t) => {
      const depth = t.mountain ? 0.2 + 0.55 * t.depth ** 0.9 : 0.78 + 0.08 * t.depth;
      const color = shade(depth);
      return {
        fill: t.fill,
        ridge: t.ridge,
        mountain: t.mountain,
        color,
        bottom: mix(color, sky.bottom, 0.18 + fogLift),
        snow: t.mountain && snowElevation ? snowPath(t, snowElevation) : null,
        snowColor: mix(mix(color, snowBase, 0.3 + 0.45 * day), sky.bottom, (1 - t.depth) * 0.5),
      };
    });

    const darkness = conditions.storm ? 0.55 : conditions.precip ? 0.15 + conditions.intensity * 0.3 : cloud > 0.85 ? 0.15 : 0;
    const cloudColor = mix(mix(sky.mid, [255, 255, 255], 0.1 + 0.62 * day), hex("#4b5361"), darkness * (0.4 + 0.6 * day));

    let period = "day";
    if (sun.altitude < -6) period = "night";
    else if (sun.altitude < 6) period = sun.azimuth < 0 ? "dawn" : "dusk";

    return {
      conditions,
      inversion,
      sky,
      cloud,
      day,
      night,
      mountainH,
      horizon,
      skyTop: size.h - size.band,
      sun: { ...place(sun.altitude, sun.azimuth), alt: sun.altitude },
      moon: { ...place(moon.altitude, moon.azimuth), alt: moon.altitude, phase },
      layers,
      fore: layers[layers.length - 1].color,
      cloudColor,
      wind: weather?.wind ?? 5,
      label: `${inversion ? "Hazy" : conditions.label} ${period} in Salt Lake City${weather ? `, ${weather.temperature}°F` : ""}`,
    };
  }, [now, size, weather]);

  useEffect(() => {
    if (!scene) return;
    document.documentElement.dataset.footerTone = luma(scene.sky.mid) < 0.45 ? "dark" : "light";
  }, [scene]);

  if (!scene || !size) return <div className="sky-scene" aria-hidden />;

  const { sky, sun, moon, conditions, inversion, cloud, day, night } = scene;
  const misty = conditions.fog || inversion;
  const sunWarm = clamp(1 - sun.alt / 14);
  const sunColor = mix(hex("#fff4dc"), hex("#ffa860"), sunWarm);
  const sunVisible = clamp((sun.alt + 3) / 4) * (1 - cloud * 0.85) * (conditions.precip ? 0.3 : 1);
  const moonVisible = clamp((moon.alt + 2) / 4) * (1 - day * 0.65) * (1 - cloud * 0.85);
  const glow = clamp(1 - Math.abs(sun.alt + 1) / 9) * (1 - cloud * 0.7);
  const starsVisible = night * (1 - cloud) ** 1.5;
  const visibleClouds = Math.round(clamp(cloud) * clouds.length);
  const speed = 1 + scene.wind / 15;
  const stretch = size.w / scene.mountainH > VIEW_W / 400;
  const sunViewX = stretch ? (sun.x / size.w) * VIEW_W : sun.x / (scene.mountainH / 400);
  const rim = clamp(1 - Math.abs(sun.alt - 3) / 9) * (1 - cloud) * (conditions.precip ? 0 : 1);
  const twilight = clamp(1 - Math.abs(sun.alt + 2.5) / 4) * (1 - cloud * 0.8);
  const showWisps = cloud > 0.05 && cloud < 0.8 && !conditions.precip;
  const haze = inversion
    ? mix(mix(sky.bottom, hex("#b8a27e"), 0.55), [255, 255, 255], 0.1 * day)
    : mix(sky.bottom, [255, 255, 255], 0.2 * day);

  return (
    <div
      className="sky-scene"
      role="img"
      aria-label={scene.label}
      style={{
        background: `linear-gradient(180deg, ${rgb(sky.top)} ${scene.skyTop}px, ${rgb(sky.mid)} ${(scene.skyTop + scene.horizon) / 2}px, ${rgb(sky.bottom)} ${scene.horizon}px)`,
      }}
    >
      {starsVisible > 0.01 && (
        <svg
          className="absolute inset-x-0 w-full"
          style={{ top: scene.skyTop - 120, height: scene.horizon - scene.skyTop + 120, opacity: starsVisible }}
        >
          {stars.map((s, i) => (
            <circle
              key={i}
              cx={`${s.x}%`}
              cy={`${s.y}%`}
              r={s.r}
              fill="#fff"
              opacity={s.o}
              style={s.twinkle ? { animation: `sky-twinkle ${s.twinkle}s ease-in-out infinite` } : undefined}
            />
          ))}
        </svg>
      )}

      {glow > 0.01 && (
        <div
          className="absolute inset-x-0 top-0"
          style={{
            height: scene.horizon + 40,
            opacity: glow,
            background: `radial-gradient(ellipse 60% 45% at ${clamp(sun.x / size.w, 0.1, 0.9) * 100}% 100%, ${rgb(mix(sky.bottom, hex("#ff9466"), 0.45), 0.85)}, transparent)`,
          }}
        />
      )}

      <div
        className="absolute inset-x-0"
        style={{
          top: scene.horizon - 140,
          height: 150,
          opacity: (0.25 + 0.45 * day) * (1 - cloud * 0.5),
          background: `linear-gradient(180deg, transparent, ${rgb(mix(sky.bottom, [255, 255, 255], 0.35 * day))})`,
        }}
      />

      {twilight > 0.01 && (
        <div
          className="absolute inset-x-0"
          style={{
            top: scene.horizon - 130,
            height: 140,
            opacity: twilight * 0.8,
            background: `linear-gradient(0deg, ${rgb(mix(sky.mid, hex("#4b5680"), 0.6), 0.9)} 0%, ${rgb(hex("#e8a1b0"), 0.55)} 40%, transparent)`,
            maskImage: `linear-gradient(${sun.x > size.w / 2 ? "to right" : "to left"}, #000 15%, transparent 75%)`,
          }}
        />
      )}

      {moonVisible > 0.01 && (
        <div
          className="absolute"
          style={{ left: moon.x, top: moon.y, opacity: moonVisible, transform: "translate(-50%, -50%)" }}
        >
          <div
            className="absolute top-1/2 left-1/2 size-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: "radial-gradient(circle, rgb(220 228 255 / 0.18), transparent 65%)" }}
          />
          <svg viewBox="-1.05 -1.05 2.1 2.1" className="relative size-8">
            <circle r="1" fill="rgb(255 255 255 / 0.08)" />
            <path d={moonPath(moon.phase)} fill="#f3f0e4" />
          </svg>
        </div>
      )}

      {sunVisible > 0.01 && (
        <div
          className="absolute"
          style={{ left: sun.x, top: sun.y, opacity: sunVisible, transform: "translate(-50%, -50%)" }}
        >
          <div
            className="absolute top-1/2 left-1/2 size-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full"
            style={{ background: `radial-gradient(circle, ${rgb(sunColor, 0.45)}, ${rgb(sunColor, 0.12)} 30%, transparent 65%)` }}
          />
          <div
            className="relative size-12 rounded-full"
            style={{ background: rgb(sunColor), boxShadow: `0 0 40px 8px ${rgb(sunColor, 0.6)}` }}
          />
        </div>
      )}

      {cloud > 0.75 && (
        <div
          className="absolute inset-x-0 top-0"
          style={{
            height: scene.skyTop + size.band * 0.6,
            opacity: (cloud - 0.75) * 4,
            background: `linear-gradient(180deg, ${rgb(scene.cloudColor, 0.95)}, ${rgb(scene.cloudColor, 0.5)} 55%, transparent)`,
          }}
        />
      )}

      <svg className="absolute size-0">
        <defs>
          <linearGradient id="sky-cloud" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0.15" stopColor={rgb(mix(scene.cloudColor, mix([255, 255, 255], sunColor, 0.3 * (1 - day)), 0.3 * day + 0.2 * glow))} />
            <stop offset="0.65" stopColor={rgb(scene.cloudColor)} />
            <stop offset="1" stopColor={rgb(mix(scene.cloudColor, sky.top, 0.35))} />
          </linearGradient>
          <radialGradient id="sky-wisp">
            <stop offset="0" stopColor={rgb(mix(scene.cloudColor, [255, 255, 255], 0.3 * day))} />
            <stop offset="1" stopColor={rgb(scene.cloudColor, 0)} />
          </radialGradient>
          <filter id="sky-cloud-edge" x="-20%" y="-40%" width="140%" height="180%">
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="4" />
            <feDisplacementMap in="SourceGraphic" scale="12" xChannelSelector="R" yChannelSelector="G" />
            <feGaussianBlur stdDeviation="1.6" />
          </filter>
        </defs>
      </svg>

      {showWisps &&
        wisps.map((w, i) => {
          const duration = 420 / speed;
          return (
            <div
              key={i}
              className="absolute left-0"
              style={{
                top: scene.skyTop + (w.top / 100) * size.band,
                width: w.width,
                height: 24,
                marginLeft: -w.width,
                opacity: w.o * (0.3 + 0.7 * day) * (1 - cloud * 0.6),
                ["--travel" as string]: `${size.w + w.width}px`,
                animation: `sky-drift ${duration}s linear ${-w.offset * duration}s infinite`,
              }}
            >
              <svg viewBox="0 0 100 10" preserveAspectRatio="none" className="size-full" style={{ rotate: `${w.tilt}deg` }}>
                <ellipse cx="50" cy="5" rx="50" ry="2.2" fill="url(#sky-wisp)" />
                <ellipse cx="38" cy="4" rx="26" ry="1.4" fill="url(#sky-wisp)" />
                <ellipse cx="66" cy="6" rx="30" ry="1.2" fill="url(#sky-wisp)" />
              </svg>
            </div>
          );
        })}

      {clouds.map((c) => {
        if (c.rank >= visibleClouds) return null;
        const duration = 170 / c.speed / speed;
        return (
          <div
            key={c.rank}
            className="absolute left-0"
            style={{
              top: scene.skyTop + (c.top / 100) * size.band,
              width: c.width,
              marginLeft: -c.width,
              opacity: c.o * (0.55 + 0.45 * day),
              willChange: "transform",
              ["--travel" as string]: `${size.w + c.width}px`,
              animation: `sky-drift ${duration}s linear ${-c.offset * duration}s infinite`,
            }}
          >
            <svg viewBox="0 0 200 80" className="w-full overflow-visible">
              <g filter="url(#sky-cloud-edge)">
                <g fill="url(#sky-cloud)">
                  <ellipse cx="100" cy="61" rx="86" ry="9" />
                  {c.puffs.map((p, j) => (
                    <ellipse key={j} {...p} />
                  ))}
                </g>
                <ellipse cx="100" cy="63" rx="80" ry="7" fill={rgb(mix(scene.cloudColor, sky.top, 0.5), 0.5)} />
              </g>
            </svg>
          </div>
        );
      })}

      <div className="absolute inset-x-0" style={{ bottom: OVERSCROLL, height: scene.mountainH }}>
        <svg
          viewBox={`0 0 ${VIEW_W} 400`}
          preserveAspectRatio={stretch ? "none" : "xMinYMax slice"}
          className="h-full w-full"
        >
          <defs>
            {scene.layers.map((l, i) => (
              <linearGradient key={i} id={`sky-layer-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor={rgb(l.color)} />
                <stop offset="1" stopColor={rgb(l.bottom)} />
              </linearGradient>
            ))}
            <radialGradient id="sky-rim-light" gradientUnits="userSpaceOnUse" cx={sunViewX} cy={BASE_Y - 120} r="220">
              <stop offset="0" stopColor="#fff" />
              <stop offset="1" stopColor="#000" />
            </radialGradient>
            <mask id="sky-rim">
              <rect width={VIEW_W} height="400" fill="url(#sky-rim-light)" />
            </mask>
          </defs>
          {scene.layers.map((l, i) => (
            <g key={i}>
              <path d={l.fill} fill={`url(#sky-layer-${i})`} />
              {l.snow && <path d={l.snow} fill={rgb(l.snowColor)} />}
              {l.mountain && rim > 0.01 && (
                <path
                  d={l.ridge}
                  fill="none"
                  stroke={rgb(sunColor)}
                  strokeWidth={1.2}
                  vectorEffect="non-scaling-stroke"
                  mask="url(#sky-rim)"
                  opacity={rim}
                />
              )}
              {i === scene.layers.length - 3 && (
                <rect
                  x="0"
                  y={BASE_Y - 70}
                  width={VIEW_W}
                  height="90"
                  fill={rgb(haze)}
                  opacity={0.22 + (misty ? 0.4 : 0)}
                  style={{ filter: "blur(18px)" }}
                />
              )}
            </g>
          ))}
          {night > 0.01 && (
            <g opacity={night * (misty ? 0.5 : 1)}>
              {cityLights.map((l, i) => (
                <circle key={i} cx={l.x} cy={l.y} r={l.r} fill={l.warm ? "#ffd59a" : "#e8eeff"} opacity={l.o} />
              ))}
            </g>
          )}
        </svg>
      </div>

      <div className="absolute inset-x-0 bottom-0" style={{ height: OVERSCROLL + 1, background: rgb(scene.fore) }} />

      {misty && (
        <div
          className="absolute inset-x-0 overflow-hidden"
          style={{ bottom: OVERSCROLL + scene.mountainH * 0.05, height: scene.mountainH * 0.7 }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="absolute left-0 h-1/2 w-[200%]"
              style={{
                top: `${i * 25}%`,
                opacity: 0.55,
                filter: "blur(24px)",
                background: `repeating-linear-gradient(90deg, transparent 0 8%, ${rgb(haze, 0.9)} 18% 30%, transparent 40% 50%)`,
                animation: `sky-fog ${90 + i * 40}s linear infinite alternate`,
              }}
            />
          ))}
        </div>
      )}

      {conditions.precip && (
        <Precipitation
          kind={conditions.precip}
          intensity={conditions.intensity}
          wind={scene.wind}
          color={
            conditions.precip === "snow"
              ? `rgb(255 255 255 / ${0.55 + 0.3 * day})`
              : `rgb(${night > 0.5 ? "170 185 220 / 0.3" : "230 236 248 / 0.4"})`
          }
        />
      )}

      {conditions.storm && <Lightning />}
    </div>
  );
});
