import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getWork, works } from "@/lib/content";
import { Breadcrumb } from "@/components/breadcrumb";
import { Column } from "@/components/column";
import { EndLink } from "@/components/end-link";
import { Gallery } from "@/components/gallery";
import { InProgressTag } from "@/components/in-progress-tag";
import { RichText } from "@/components/rich-text";
import { TextLink } from "@/components/text-link";

export const instant = false;

export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) return {};
  return {
    title: work.title,
    description: work.summary,
  };
}

export default async function WorkPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const work = getWork(slug);
  if (!work) notFound();

  return (
    <Column>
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
        <p className="pt-2 text-sm leading-[1.75] text-gray-600">{work.summary}</p>
        <div className="pt-8">
          <RichText blocks={work.body} />
        </div>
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
        <EndLink href="/#works">Go to works</EndLink>
      </div>
    </Column>
  );
}
