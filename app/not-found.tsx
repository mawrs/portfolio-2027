import { Breadcrumb } from "@/components/breadcrumb";
import { Column } from "@/components/column";
import { TextLink } from "@/components/text-link";

export default function NotFound() {
  return (
    <Column>
      <Breadcrumb crumbs={[{ label: "Not found" }]} />
      <p className="pt-5 text-sm leading-[1.75] text-gray-600">
        That page isn&apos;t here. Head back <TextLink href="/">home</TextLink>.
      </p>
    </Column>
  );
}
