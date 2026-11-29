import type { Metadata } from "next";
import { aboutLead, aboutMore } from "@/lib/content";
import { Breadcrumb } from "@/components/breadcrumb";
import { Column } from "@/components/column";
import { Portrait } from "@/components/covers";
import { RichText } from "@/components/rich-text";

export const metadata: Metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <Column>
      <Breadcrumb crumbs={[{ label: "About" }]} />
      <div className="mt-8 w-28 overflow-hidden rounded-xl border border-gray-500/7 bg-gray-50">
        <Portrait />
      </div>
      <div className="pt-5">
        <RichText blocks={aboutLead} />
      </div>
      <div className="pt-24">
        <RichText blocks={aboutMore} />
      </div>
    </Column>
  );
}
