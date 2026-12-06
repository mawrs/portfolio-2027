import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getWork, works } from "@/lib/content";
import { Breadcrumb } from "@/components/breadcrumb";
import { Column } from "@/components/column";
import { EndLink } from "@/components/end-link";
import { Gallery } from "@/components/gallery";
import { InProgressTag } from "@/components/in-progress-tag";
import { WorkBody } from "@/components/work-body";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const work = getWork((await params).slug);
  if (!work) return {};
  return { title: work.title, description: work.summary };
}

async function WorkContent({ params }: { params: Params }) {
  const work = getWork((await params).slug);
  if (!work) notFound();

  return (
    <>
      <Breadcrumb
        crumbs={[{ label: "Works", href: "/#works" }, { label: work.title }]}
      />
      <div className="pt-8">
        <Gallery id={work.slug} title={work.title} frames={work.frames} />
        <div className="flex items-baseline justify-between gap-6 pt-6">
          <div className="flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1">
            <h1 className="min-w-0 text-base font-medium leading-snug text-gray-900">
              {work.title}
              <span className="font-normal text-gray-600"> — {work.role}</span>
            </h1>
            {work.inProgress ? <InProgressTag /> : null}
          </div>
          <span className="shrink-0 text-sm text-gray-500 tabular-nums">
            {work.year}
          </span>
        </div>
        {work.omitLead ? (
          <div className="pt-2">
            <WorkBody work={work} />
          </div>
        ) : (
          <>
            <p className="pt-2 text-sm leading-[1.75] text-gray-600">{work.summary}</p>
            <WorkBody work={work} />
          </>
        )}
        <EndLink href="/#works">Go to works</EndLink>
      </div>
    </>
  );
}

export default function WorkPage({ params }: { params: Params }) {
  return (
    <Column>
      <Suspense fallback={null}>
        <WorkContent params={params} />
      </Suspense>
    </Column>
  );
}
