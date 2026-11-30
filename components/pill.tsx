import Link from "next/link";

const base =
  "pill my-0.5 inline-block cursor-pointer rounded-sm bg-gray-50 px-1 pt-[5px] pb-1.5 font-medium whitespace-nowrap text-gray-800 duration-200 hover:duration-0";
const hover = "hover:bg-gray-100 hover:text-foreground";

export function Pill({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const classes = `${base} ${className ?? hover}`;

  if (href.startsWith("/") && !href.startsWith("//")) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  const external = href.startsWith("http");
  return (
    <a
      href={href}
      className={classes}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {children}
    </a>
  );
}
