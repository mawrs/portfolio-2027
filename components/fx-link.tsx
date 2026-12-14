import { Anchor } from "@/components/text-link";

export function FxLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Anchor
      href={href}
      className="text-gray-900 underline decoration-transparent underline-offset-[3px] duration-200 hover:decoration-gray-200 hover:duration-0"
    >
      {children}
    </Anchor>
  );
}
