import type { Block } from "@/lib/content";
import { TextLink } from "@/components/text-link";

export function RichText({
  blocks,
  className = "pt-2 text-sm leading-[1.75] text-gray-600 first:pt-0",
}: {
  blocks: Block[];
  className?: string;
}) {
  return (
    <>
      {blocks.map((block, index) => (
        <p key={index} className={className}>
          {typeof block === "string"
            ? block
            : block.map((part, partIndex) =>
                part.kind === "text" ? (
                  <span key={partIndex}>{part.value}</span>
                ) : (
                  <TextLink key={partIndex} href={part.href}>
                    {part.label}
                  </TextLink>
                ),
              )}
        </p>
      ))}
    </>
  );
}
