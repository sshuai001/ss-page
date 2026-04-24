import Link from "next/link";
import { notFound } from "next/navigation";
import { getAllPosts, getPostBySlug } from "@/lib/posts";
import MDXContent from "@/components/MDXContent";

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export default function ArticlePage({ params }: Props) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  return (
    <article className="max-w-prose mx-auto">
      <div className="mb-12">
        <Link
          href="/blog"
          className="text-sm text-ink-muted dark:text-navy-muted hover:text-ink-accent dark:hover:text-navy-accent transition-colors"
        >
          &larr; Blog
        </Link>
      </div>

      <header className="mb-12">
        <h1 className="font-serif text-4xl sm:text-5xl tracking-tight mb-3 leading-tight">
          {post.title}
        </h1>
        <p className="text-ink-muted dark:text-navy-muted text-sm font-mono">
          {post.date}
        </p>
      </header>

      <div
        className="leading-relaxed text-base
        [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:pt-8 [&_h2]:border-t [&_h2]:border-ink/10 [&_h2]:dark:border-white/10
        [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:italic [&_h2]:tracking-tight
        [&_pre]:bg-[#f4f1eb] [&_pre]:dark:bg-navy-surface [&_pre]:p-5 [&_pre]:rounded-lg [&_pre]:overflow-x-auto [&_pre]:font-mono [&_pre]:text-sm [&_pre]:dark:text-gray-300
        [&_code]:font-mono [&_code]:text-[0.9em]
        [&_p]:mb-5 [&_p]:text-ink/80 [&_p]:dark:text-[#e8e6e1]/80
        [&_a]:text-ink-accent [&_a]:dark:text-navy-accent [&_a]:underline [&_a]:underline-offset-2
        [&_a]:hover:opacity-70 [&_a]:transition-opacity
        [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1
        [&_li]:text-ink/80 [&_li]:dark:text-[#e8e6e1]/80
        [&_blockquote]:border-l-2 [&_blockquote]:border-ink-accent [&_blockquote]:dark:border-navy-accent
        [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-ink-muted [&_blockquote]:dark:text-navy-muted
        [&_img]:rounded-lg [&_img]:my-6"
      >
        <MDXContent source={post.content} />
      </div>
    </article>
  );
}
