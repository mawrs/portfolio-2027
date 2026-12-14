export type RGB = [number, number, number];

export type Weather = {
  temperature: number;
  code: number;
  cloudCover: number;
  wind: number;
  aqi: number | null;
};

export type Conditions = {
  cloud: number;
  precip: "rain" | "snow" | null;
  intensity: number;
  storm: boolean;
  fog: boolean;
  label: string;
};

const rad = Math.PI / 180;
const obliquity = rad * 23.4397;

const daysSinceJ2000 = (date: Date) => date.getTime() / 86400000 - 10957.5;

function horizontal(ra: number, dec: number, d: number, lat: number, lng: number) {
  const phi = rad * lat;
  const h = rad * (280.16 + 360.9856235 * d) + rad * lng - ra;
  return {
    altitude:
      Math.asin(
        Math.sin(phi) * Math.sin(dec) + Math.cos(phi) * Math.cos(dec) * Math.cos(h),
      ) / rad,
    azimuth:
      Math.atan2(Math.sin(h), Math.cos(h) * Math.sin(phi) - Math.tan(dec) * Math.cos(phi)) /
      rad,
  };
}

export function sunPosition(date: Date, lat: number, lng: number) {
  const d = daysSinceJ2000(date);
  const m = rad * (357.5291 + 0.98560028 * d);
  const c = rad * (1.9148 * Math.sin(m) + 0.02 * Math.sin(2 * m) + 0.0003 * Math.sin(3 * m));
  const l = m + c + rad * 102.9372 + Math.PI;
  const dec = Math.asin(Math.sin(obliquity) * Math.sin(l));
  const ra = Math.atan2(Math.sin(l) * Math.cos(obliquity), Math.cos(l));
  return horizontal(ra, dec, d, lat, lng);
}

export function moonPosition(date: Date, lat: number, lng: number) {
  const d = daysSinceJ2000(date);
  const L = rad * (218.316 + 13.176396 * d);
  const m = rad * (134.963 + 13.064993 * d);
  const f = rad * (93.272 + 13.22935 * d);
  const l = L + rad * 6.289 * Math.sin(m);
  const b = rad * 5.128 * Math.sin(f);
  const ra = Math.atan2(
    Math.sin(l) * Math.cos(obliquity) - Math.tan(b) * Math.sin(obliquity),
    Math.cos(l),
  );
  const dec = Math.asin(
    Math.sin(b) * Math.cos(obliquity) + Math.cos(b) * Math.sin(obliquity) * Math.sin(l),
  );
  return horizontal(ra, dec, d, lat, lng);
}

export function moonPhase(date: Date) {
  const p = (daysSinceJ2000(date) - 5.26) / 29.530588853;
  return p - Math.floor(p);
}

export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

export const hex = (h: string): RGB => [
  parseInt(h.slice(1, 3), 16),
  parseInt(h.slice(3, 5), 16),
  parseInt(h.slice(5, 7), 16),
];

export const mix = (a: RGB, b: RGB, t: number): RGB => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];

export const rgb = (c: RGB, alpha = 1) =>
  `rgb(${Math.round(c[0])} ${Math.round(c[1])} ${Math.round(c[2])} / ${alpha})`;

export const luma = (c: RGB) => (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;

const desaturate = (c: RGB, t: number) => {
  const l = luma(c) * 255;
  return mix(c, [l, l, l], t);
};

const skyStops: [number, string, string, string][] = [
  [-18, "#03050c", "#070b1d", "#0f1733"],
  [-12, "#060a1a", "#0e1636", "#1f2a55"],
  [-6, "#121a3d", "#36396a", "#7d6283"],
  [-2, "#26386c", "#7f739c", "#ec9f78"],
  [2, "#4a6fb3", "#b2a9c0", "#fbc58c"],
  [8, "#5b8fd6", "#a8c4e2", "#f8e2bd"],
  [14, "#6c9be1", "#bfd3e1", "#fcedca"],
  [30, "#4f8ddc", "#9dc4ea", "#e6eff4"],
];

export function skyColors(altitude: number, conditions: Conditions, temperature: number) {
  let i = skyStops.findIndex(([a]) => a > altitude);
  if (i === -1) i = skyStops.length - 1;
  if (i === 0) i = 1;
  const [a0, ...from] = skyStops[i - 1];
  const [a1, ...to] = skyStops[i];
  const t = clamp((altitude - a0) / (a1 - a0));
  let [top, mid, bottom] = from.map((c, j) => mix(hex(c), hex(to[j]), t));

  const grey = clamp(conditions.cloud / 100) * 0.6 + (conditions.precip ? 0.2 : 0);
  const darken = conditions.storm ? 0.35 : conditions.precip ? 0.15 : 0;
  [top, mid, bottom] = [top, mid, bottom].map((c) =>
    mix(desaturate(c, grey), [20, 24, 32], darken),
  );

  if (conditions.fog) {
    const haze = mix(hex("#2a2d36"), hex("#d3d0c8"), clamp((altitude + 6) / 14));
    mid = mix(mid, haze, 0.5);
    bottom = mix(bottom, haze, 0.75);
  }

  const warm = clamp((temperature - 75) / 25) * 0.14;
  const cold = clamp((32 - temperature) / 30) * 0.1;
  bottom = mix(mix(bottom, hex("#ffc98a"), warm), hex("#d4e6ff"), cold * clamp((altitude + 6) / 12));

  return { top, mid, bottom };
}

const labels: [number[], string][] = [
  [[0], "Clear"],
  [[1], "Mostly clear"],
  [[2], "Partly cloudy"],
  [[3], "Overcast"],
  [[45, 48], "Foggy"],
  [[51, 53, 55, 56, 57], "Drizzly"],
  [[61, 63, 65, 66, 67, 80, 81, 82], "Rainy"],
  [[71, 73, 75, 77, 85, 86], "Snowy"],
  [[95, 96, 99], "Stormy"],
];

const intensities: Record<number, number> = {
  51: 0.2, 53: 0.3, 55: 0.4, 56: 0.25, 57: 0.4,
  61: 0.4, 63: 0.65, 65: 0.9, 66: 0.4, 67: 0.8,
  80: 0.45, 81: 0.7, 82: 0.95,
  71: 0.35, 73: 0.6, 75: 0.9, 77: 0.25, 85: 0.5, 86: 0.85,
  95: 0.8, 96: 0.9, 99: 0.95,
};

export function readConditions(code: number, cloudCover: number): Conditions {
  const snow = (code >= 71 && code <= 77) || code === 85 || code === 86;
  const rain = (code >= 51 && code <= 67) || (code >= 80 && code <= 82) || code >= 95;
  const fallback = [0, 20, 50, 95][Math.min(code, 3)] ?? 90;
  return {
    cloud: Number.isFinite(cloudCover) ? cloudCover : fallback,
    precip: snow ? "snow" : rain ? "rain" : null,
    intensity: intensities[code] ?? 0,
    storm: code >= 95,
    fog: code === 45 || code === 48,
    label: labels.find(([codes]) => codes.includes(code))?.[1] ?? "Cloudy",
  };
}

export function isInversion(weather: Weather, month: number) {
  return [10, 11, 0, 1].includes(month) && (weather.aqi ?? 0) > 50 && weather.wind < 10;
}

export const previews: Record<string, Partial<Weather>> = {
  clear: { code: 0, cloudCover: 0 },
  inversion: { code: 1, cloudCover: 15, aqi: 85, wind: 3 },
  partly: { code: 2, cloudCover: 45 },
  cloudy: { code: 3, cloudCover: 95 },
  fog: { code: 45, cloudCover: 100 },
  drizzle: { code: 53, cloudCover: 90 },
  rain: { code: 63, cloudCover: 100 },
  snow: { code: 73, cloudCover: 100 },
  storm: { code: 95, cloudCover: 100 },
};

export function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
