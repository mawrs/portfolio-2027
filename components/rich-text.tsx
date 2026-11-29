import type { Inline } from "@/lib/content";
import { Pill } from "@/components/pill";
import { TextLink } from "@/components/text-link";

export function RichText({
  blocks,
  className = "pt-2 text-sm leading-[1.75] text-gray-600 first:pt-0",
}: {
  blocks: Inline[][];
  className?: string;
}) {
  return (
    <>
      {blocks.map((line, index) => (
        <p key={index} className={className}>
          {line.map((part, partIndex) => {
            if (part.kind === "text") {
              return <span key={partIndex}>{part.value}</span>;
            }
            if (part.kind === "pill") {
              return (
                <Pill key={partIndex} href={part.href}>
                  {part.label}
                </Pill>
              );
            }
            return (
              <TextLink key={partIndex} href={part.href}>
                {part.label}
              </TextLink>
            );
          })}
        </p>
      ))}
    </>
  );
}
