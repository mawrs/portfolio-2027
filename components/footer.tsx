"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/content";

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
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      className="pill mx-1 my-0.5 inline-block rounded-sm bg-[var(--footer-link-bg)] px-1 pt-[5px] pb-1.5 text-[var(--footer-fg)] duration-200 hover:bg-[var(--footer-link-hover-bg)] hover:text-[var(--footer-link-hover-fg)] hover:duration-0"
    >
      {children}
    </a>
  );
}

export function Footer() {
  const [time, setTime] = useState("");
  const [year, setYear] = useState("");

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

  return (
    <footer id="site-footer" className="w-full pt-4 pb-16 sm:pt-24 sm:pb-32">
      <div className="mx-auto w-full max-w-xl px-5 sm:px-8">
        <div className="footer-mix flex flex-col gap-1 text-center">
          <p className="pt-2 text-sm leading-[1.75] text-[var(--footer-fg)]">
            {site.location ? (
              <>
                Right now I&apos;m in {site.location}, where it&apos;s{" "}
                <time suppressHydrationWarning>{time || "––:––"}</time>.
              </>
            ) : (
              <>
                Right now it&apos;s <time suppressHydrationWarning>{time || "––:––"}</time>.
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
  );
}
