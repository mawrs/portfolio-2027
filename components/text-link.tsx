import Link from "next/link";

const className =
  "inline cursor-pointer text-gray-600 underline decoration-gray-200 underline-offset-2 duration-150 hover:text-gray-800 hover:decoration-gray-700 hover:duration-0";

export function TextLink({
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
