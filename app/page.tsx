import Link from "next/link";
import { homeIntro, posts, works } from "@/lib/content";
import { Breadcrumb } from "@/components/breadcrumb";
import { Column } from "@/components/column";
import { RichText } from "@/components/rich-text";
import { WorkCard } from "@/components/work-card";
import { WritingList } from "@/components/writing-list";

export default function Home() {
  return (
    <Column>
      <Breadcrumb />
      <div className="pt-5">
        <RichText blocks={homeIntro} className="pt-2 text-sm leading-[1.75] text-gray-600" />
      </div>
      <div className="flex items-baseline justify-between pt-15">
        <h2 className="text-sm font-normal leading-[1.75] text-gray-600">
          Recent writing
        </h2>
        <Link
          href="/writing"
          className="text-xs text-gray-600 underline decoration-transparent underline-offset-[3px] duration-200 hover:text-gray-800 hover:decoration-gray-200 hover:duration-0"
        >
          All writing
        </Link>
      </div>
      <section className="pt-3" aria-label="Recent writing">
        <WritingList posts={posts.slice(0, 3)} />
      </section>
      <div className="flex items-baseline justify-between pt-15">
        <h2 className="text-sm font-normal leading-[1.75] text-gray-600">
          Selected Works
        </h2>
      </div>
      <section id="works" className="pt-4">
        {works.map((work) => (
          <WorkCard key={work.slug} work={work} />
        ))}
      </section>
    </Column>
  );
}
