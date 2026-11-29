"use client";

import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { WorkSheet } from "@/components/work-sheet";
import { getWork } from "@/lib/content";
import { getCard } from "@/lib/sheet-cards";

function workSlug(href: string) {
  let url: URL;
  try {
    url = new URL(href, location.href);
  } catch {
    return null;
  }
  if (url.origin !== location.origin) return null;
  const match = url.pathname.match(/^\/works\/([^/]+)\/?$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export function WorkSheetHost() {
  const [slug, setSlug] = useState<string | null>(null);
  const slugRef = useRef<string | null>(null);
  const returnTo = useRef("/");

  useEffect(() => {
    slugRef.current = slug;
  }, [slug]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = (event.target as Element | null)?.closest("a");
      if (!anchor?.href) return;
      const next = workSlug(anchor.href);
      if (next && getCard(next) && getWork(next)) {
        event.preventDefault();
        const card = getCard(next);
        if (card) card.root.style.transform = "";
        const already = slugRef.current;
        if (!already) returnTo.current = `${location.pathname}${location.search}`;
        slugRef.current = next;
        flushSync(() => setSlug(next));
        const path = `/works/${next}`;
        if (!already) history.pushState({ sheet: next }, "", path);
        else if (already !== next) history.replaceState({ sheet: next }, "", path);
        return;
      }
      if (!slugRef.current) return;
      history.replaceState(history.state, "", returnTo.current || "/");
      slugRef.current = null;
      setSlug(null);
    };

    const onPop = () => {
      slugRef.current = null;
      setSlug(null);
    };

    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  const work = slug ? getWork(slug) : undefined;
  if (!work) return null;
  return <WorkSheet work={work} onDismiss={() => history.back()} />;
}
