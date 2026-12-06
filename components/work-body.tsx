import type { Work } from "@/lib/content";
import { TextLink } from "@/components/text-link";

export function WorkBody({ work }: { work: Work }) {
  return (
    <>
      <div className="flex flex-col gap-6">
        {work.notes.map((note) => (
          <div key={note.label}>
            <p className="text-sm font-medium text-gray-900">{note.label}</p>
            <p className="pt-1 text-sm leading-[1.75] text-gray-600">{note.text}</p>
          </div>
        ))}
      </div>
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
