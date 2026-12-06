import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getPost, posts } from "@/lib/content";
import { Breadcrumb } from "@/components/breadcrumb";
import { Column } from "@/components/column";
import { EndLink } from "@/components/end-link";
import { RichText } from "@/components/rich-text";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return { title: post.title, description: post.description };
}

async function PostContent({ params }: { params: Params }) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  return (
    <>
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
    </>
  );
}

export default function PostPage({ params }: { params: Params }) {
  return (
    <Column>
      <Suspense fallback={null}>
        <PostContent params={params} />
      </Suspense>
    </Column>
  );
}
