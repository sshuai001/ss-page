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
    <article>
      <div className="mb-8">
        <Link
          href="/blog"
          className="text-sm text-mono-gray hover:text-mono hover:underline"
        >
          &larr; Blog
        </Link>
      </div>

      <header className="mb-10">
        <h1 className="text-3xl font-bold mb-2">{post.title}</h1>
        <p className="text-mono-gray text-sm">{post.date}</p>
      </header>

      <div className="leading-relaxed text-base [&_h2]:mt-10 [&_h2]:mb-4 [&_h2]:pt-6 [&_h2]:border-t [&_h2]:border-mono-light [&_pre]:bg-mono-light [&_pre]:p-4 [&_pre]:rounded [&_pre]:overflow-x-auto [&_pre]:font-mono [&_pre]:text-sm [&_code]:font-mono [&_p]:mb-4">
        <MDXContent source={post.content} />
      </div>
    </article>
  );
}
