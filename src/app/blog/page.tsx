import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function BlogList() {
  const posts = getAllPosts();

  return (
    <div className="max-w-prose mx-auto">
      <div className="flex items-baseline justify-between mb-16">
        <h1 className="font-serif text-5xl italic tracking-tight">Blog</h1>
        <Link
          href="/"
          className="text-sm text-ink-muted dark:text-navy-muted hover:text-ink-accent dark:hover:text-navy-accent transition-colors"
        >
          &larr; Home
        </Link>
      </div>

      <div className="space-y-1">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group flex items-baseline justify-between py-5
                       border-b border-ink/5 dark:border-white/5
                       hover:border-ink-accent dark:hover:border-navy-accent
                       transition-colors duration-300"
          >
            <div>
              <h2 className="text-lg group-hover:text-ink-accent dark:group-hover:text-navy-accent transition-colors duration-300">
                {post.title}
              </h2>
              <p className="text-ink-muted dark:text-navy-muted text-sm mt-1">
                {post.description}
              </p>
            </div>
            <span className="text-xs text-ink-muted dark:text-navy-muted ml-4 shrink-0 font-mono">
              {post.date}
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
