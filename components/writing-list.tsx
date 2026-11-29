import Link from "next/link";
import type { Post } from "@/lib/content";
import { formatMonthDay, formatYear } from "@/lib/format";

export function WritingList({ posts }: { posts: Post[] }) {
  return (
    <ul>
      {posts.map((post, index) => {
        const year = formatYear(post.date);
        const showYear =
          index === 0 || year !== formatYear(posts[index - 1].date);

        return (
          <li key={post.slug}>
            <Link
              href={`/writing/${post.slug}`}
              className={`group grid grid-cols-1 items-baseline gap-6 text-sm sm:grid-cols-[50px_1fr] ${
                showYear ? "border-t border-gray-50" : ""
              }`}
            >
              <span className="hidden text-gray-500 tabular-nums sm:block">
                {showYear ? year : ""}
              </span>
              <span
                className={`flex min-w-0 items-baseline justify-between gap-6 py-3 ${
                  showYear ? "" : "border-t border-gray-50"
                }`}
              >
                <span className="min-w-0 flex-1 truncate text-gray-900 underline decoration-transparent underline-offset-[3px] duration-200 group-hover:decoration-gray-200 group-hover:duration-0">
                  {post.title}
                </span>
                <span className="shrink-0 text-right text-gray-500 tabular-nums">
                  {formatMonthDay(post.date)}
                </span>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
