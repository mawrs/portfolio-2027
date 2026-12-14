import { homeIntro, works } from "@/lib/content";
import { Breadcrumb } from "@/components/breadcrumb";
import { RichText } from "@/components/rich-text";
import { WorkCard } from "@/components/work-card";

export default function Home() {
  return (
    <div className="flex min-h-[120svh] flex-col items-center sm:min-h-screen">
      <div className="w-full max-w-xl px-5 pt-12 sm:px-8 sm:pt-32">
        <Breadcrumb />
        <div className="pt-5">
          <RichText blocks={homeIntro} fx className="pt-2 text-sm leading-[1.75] text-gray-600" />
        </div>
      </div>
      <div className="w-full max-w-4xl px-5 pb-32 sm:px-8 sm:pb-48">
        <section id="works" className="grid grid-cols-1 gap-x-8 gap-y-12 pt-20 sm:grid-cols-2">
          {works.map((work) => (
            <WorkCard key={work.slug} work={work} />
          ))}
        </section>
      </div>
    </div>
  );
}
