import Link from "next/link";

const className =
  "pill my-0.5 inline-block cursor-pointer rounded-sm bg-gray-50 px-1 pt-[5px] pb-1.5 font-medium whitespace-nowrap text-gray-800 duration-200 hover:bg-gray-100 hover:text-foreground hover:duration-0";

export function Pill({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={className}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
