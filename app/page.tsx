import { homeIntro, works } from "@/lib/content";
import { Breadcrumb } from "@/components/breadcrumb";
import { Column } from "@/components/column";
import { RichText } from "@/components/rich-text";
import { WorkCard } from "@/components/work-card";

export default function Home() {
  return (
    <Column>
      <Breadcrumb />
      <div className="pt-5">
        <RichText blocks={homeIntro} className="pt-2 text-sm leading-[1.75] text-gray-600" />
      </div>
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
