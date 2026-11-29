import type { Metadata } from "next";
import { posts } from "@/lib/content";
import { Breadcrumb } from "@/components/breadcrumb";
import { Column } from "@/components/column";
import { TextLink } from "@/components/text-link";
import { WritingList } from "@/components/writing-list";

export const metadata: Metadata = {
  title: "Writing",
};

export default function WritingPage() {
  return (
    <Column>
      <Breadcrumb crumbs={[{ label: "Writing" }]} />
      <p className="pt-5 text-sm leading-[1.75] text-gray-600">
        A collection of notes on design, software, and the things I use. It also
        has <TextLink href="/feed.xml">RSS</TextLink>.
      </p>
      <section className="pt-6" aria-label="Writing">
        <WritingList posts={posts} />
      </section>
    </Column>
  );
}
