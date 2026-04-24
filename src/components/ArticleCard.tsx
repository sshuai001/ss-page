import Link from "next/link";
import type { PostMeta } from "@/lib/posts";

export default function ArticleCard({ post }: { post: PostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} className="block">
      <h3 className="text-mono hover:underline">{post.title}</h3>
      <p className="text-mono-gray text-sm">{post.date}</p>
    </Link>
  );
}
