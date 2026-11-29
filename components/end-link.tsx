import Link from "next/link";

export function EndLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-4 pt-12">
      <hr className="flex-1 border-gray-50" />
      <Link
        href={href}
        className="px-2 py-1 text-sm text-gray-600 underline decoration-transparent underline-offset-2 duration-100 hover:text-gray-900 hover:decoration-gray-200 hover:duration-0"
      >
        {children}
      </Link>
      <hr className="flex-1 border-gray-50" />
    </div>
  );
}
