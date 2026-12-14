import { Anchor } from "@/components/text-link";

export function FxLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Anchor
      href={href}
      className="pill mx-1 my-0.5 inline-block rounded-sm bg-[color-mix(in_oklab,#111110_10%,transparent)] px-1 pt-[5px] pb-1.5 text-[#111110] duration-200 hover:bg-[#111110] hover:text-[#f2f0e5] hover:duration-0"
    >
      {children}
    </Anchor>
  );
}
