import Link from "next/link";
import { getAllPosts } from "@/lib/posts";

export default function BlogList() {
  const posts = getAllPosts();

  return (
    <div>
      <div className="flex items-center justify-between mb-12">
        <h1 className="text-2xl font-bold">Blog</h1>
        <Link
          href="/"
          className="text-sm text-mono-gray hover:text-mono hover:underline"
        >
          ← Home
        </Link>
      </div>

      <div className="divide-y divide-mono-light">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="block py-6 first:pt-0"
          >
            <h2 className="text-lg font-bold hover:underline">{post.title}</h2>
            <p className="text-mono-gray text-sm mt-1">{post.date}</p>
            <p className="text-mono-gray text-sm mt-2">{post.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
