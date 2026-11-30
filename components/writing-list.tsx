import Link from "next/link";
import type { Post } from "@/lib/content";
import { formatMonthYear } from "@/lib/format";

export function WritingList({ posts }: { posts: Post[] }) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            href={`/writing/${post.slug}`}
            className="group flex items-baseline justify-between gap-6 border-t border-gray-50 py-3 text-sm"
          >
            <span className="min-w-0 flex-1 truncate text-gray-900 underline decoration-transparent underline-offset-[3px] duration-200 group-hover:decoration-gray-200 group-hover:duration-0">
              {post.title}
            </span>
            <span className="shrink-0 text-right text-gray-500 tabular-nums">
              {formatMonthYear(post.date)}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
