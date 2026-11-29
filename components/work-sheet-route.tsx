"use client";

import { notFound, useParams } from "next/navigation";
import { WorkSheet } from "@/components/work-sheet";
import { getWork } from "@/lib/content";

export function WorkSheetRoute() {
  const params = useParams<{ slug: string }>();
  const slug = typeof params.slug === "string" ? params.slug : "";
  const work = getWork(slug);
  if (!work) notFound();
  return <WorkSheet work={work} />;
}
