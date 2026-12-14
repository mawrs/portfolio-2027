"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";
import { Anchor } from "@/components/text-link";
import { SkyScene } from "@/components/sky-scene";
import { previews, type Weather } from "@/lib/sky";

function formatTime(date: Date) {
  const formatted = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
    timeZone: site.timeZone || undefined,
  }).format(date);

  return formatted.replace(/\s?(AM|PM)$/i, (_, meridiem: string) =>
    meridiem.toLowerCase() === "am" ? " a.m" : " p.m",
  );
}

function FooterLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Anchor
      href={href}
      className="pill mx-1 my-0.5 inline-block rounded-sm bg-[var(--footer-link-bg)] px-1 pt-[5px] pb-1.5 text-[var(--footer-fg)] duration-200 hover:bg-[var(--footer-link-hover-bg)] hover:text-[var(--footer-link-hover-fg)] hover:duration-0"
    >
      {children}
    </Anchor>
  );
}

export function Footer() {
  const [time, setTime] = useState("");
  const [year, setYear] = useState("");
  const [weather, setWeather] = useState<Weather | null>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(formatTime(now));
      setYear(String(now.getFullYear()));
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const { latitude, longitude } = site.coordinates;
    const controller = new AbortController();
    const preview = previews[new URLSearchParams(window.location.search).get("sky") ?? ""];
    const query = `latitude=${latitude}&longitude=${longitude}`;
    const load = async () => {
      try {
        const [forecast, air] = await Promise.all([
          fetch(
            `https://api.open-meteo.com/v1/forecast?${query}&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m&temperature_unit=fahrenheit&wind_speed_unit=mph`,
            { signal: controller.signal },
          ).then((res) => res.json()),
          fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?${query}&current=us_aqi`, {
            signal: controller.signal,
          })
            .then((res) => res.json())
            .catch(() => null),
        ]);
        const { current } = forecast;
        setWeather({
          temperature: Math.round(current.temperature_2m),
          code: current.weather_code,
          cloudCover: current.cloud_cover,
          wind: current.wind_speed_10m,
          aqi: preview ? (preview.aqi ?? null) : (air?.current?.us_aqi ?? null),
          ...preview,
        });
      } catch {}
    };
    load();
    const id = window.setInterval(load, 15 * 60 * 1000);
    return () => {
      controller.abort();
      window.clearInterval(id);
    };
  }, []);

  const temperature = weather ? ` and ${weather.temperature}°F` : "";
  return (
    <>
      <SkyScene weather={weather} />
      <footer id="site-footer" className="w-full pt-56 pb-16 sm:pt-72 sm:pb-32">
        <div className="mx-auto w-full max-w-xl px-5 sm:px-8">
          <div className="footer-mix flex flex-col gap-1 text-center">
            <p className="pt-2 text-sm leading-[1.75] text-[var(--footer-fg)]">
              {site.location ? (
                <>
                  Right now I&apos;m in {site.location}, where it&apos;s{" "}
                  <time suppressHydrationWarning>{time || "––:––"}</time>
                  {temperature}.
                </>
              ) : (
                <>
                  Right now it&apos;s <time suppressHydrationWarning>{time || "––:––"}</time>
                  {temperature}.
                </>
              )}
            </p>
            <p className="text-sm text-[var(--footer-fg)]">
              You can also find me on
              {site.socials.map((social) => (
                <FooterLink key={social.label} href={social.href}>
                  {social.label}
                </FooterLink>
              ))}
              or
              <FooterLink href={`mailto:${site.email}`}>Email</FooterLink>
              me directly.
            </p>
            <p className="pt-12 text-sm text-[var(--footer-fg)]">
              © {year || "2026"}, {site.name}
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
