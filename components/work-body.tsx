import type { Work } from "@/lib/content";
import { RichText } from "@/components/rich-text";
import { TextLink } from "@/components/text-link";

export function WorkBody({ work }: { work: Work }) {
  return (
    <>
      <RichText blocks={work.notes} />
      {work.links?.length ? (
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
      ) : null}
    </>
  );
}
