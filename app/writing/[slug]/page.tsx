import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/content";
import { Breadcrumb } from "@/components/breadcrumb";
import { Column } from "@/components/column";
import { EndLink } from "@/components/end-link";
import { RichText } from "@/components/rich-text";

export const instant = false;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <Column>
      <Breadcrumb
        crumbs={[{ label: "Writing", href: "/writing" }, { label: post.title }]}
      />
      <header className="pt-10">
        <h1 className="pb-1 text-lg font-medium leading-tight text-gray-900">
          {post.title}
        </h1>
        <time dateTime={post.date} className="block text-xs text-gray-600">
          {post.date}
        </time>
      </header>
      <div className="pt-6">
        <RichText blocks={post.body} />
      </div>
      <EndLink href="/writing">Go to writing</EndLink>
    </Column>
  );
}
