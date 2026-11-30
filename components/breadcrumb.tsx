import Link from "next/link";
import { Pill } from "@/components/pill";
import { site } from "@/lib/content";

type Crumb = { label: string; href?: string };

export function Breadcrumb({ crumbs = [] }: { crumbs?: Crumb[] }) {
  const home = crumbs.length === 0;

  return (
    <nav aria-label="Breadcrumb">
      <div className="flex flex-row items-center gap-1.5 whitespace-nowrap">
        {home ? (
          <span className="shrink-0 text-sm font-medium text-gray-900">
            {site.name}
          </span>
        ) : (
          <Link
            href="/"
            className="shrink-0 text-sm font-medium text-gray-900 underline decoration-transparent underline-offset-2 hover:decoration-gray-200"
          >
            {site.name}
          </Link>
        )}
        <span className="shrink-0 text-sm text-gray-500" aria-hidden="true">
          —
        </span>
        {home ? (
          <div className="flex min-w-0 flex-1 items-center overflow-hidden text-sm text-gray-600">
            <span className="truncate">{site.role}</span>
            <span className="ml-1 shrink-0">
              <Pill
                href={site.roleLink.href}
                className="hover:bg-[#1f2123] hover:text-[#d5fd51]"
              >
                {site.roleLink.label}
              </Pill>
            </span>
          </div>
        ) : (
          <div className="flex min-w-0 flex-1 items-center overflow-hidden text-sm text-gray-600">
            {crumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`} className="flex min-w-0 items-center">
                {index > 0 && (
                  <span className="shrink-0 px-1.5 text-gray-500">/</span>
                )}
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="shrink-0 underline decoration-transparent underline-offset-2 hover:text-gray-800 hover:decoration-gray-200"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="truncate">{crumb.label}</span>
                )}
              </span>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
}
