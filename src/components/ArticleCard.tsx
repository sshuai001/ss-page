import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export default function ArticleCard({ post }: { post: PostMeta }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex items-baseline justify-between py-4
                 border-b border-ink/5 dark:border-white/5
                 hover:border-ink-accent dark:hover:border-navy-accent
                 transition-colors duration-300"
    >
      <h3 className="text-base group-hover:text-ink-accent dark:group-hover:text-navy-accent transition-colors duration-300">
        {post.title}
      </h3>
      <span className="text-xs text-ink-muted dark:text-navy-muted ml-4 shrink-0 font-mono">
        {post.date}
      </span>
    </Link>
  );
}
