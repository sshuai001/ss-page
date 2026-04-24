import Link from "next/link";
import TechTags from "@/components/TechTags";
import SocialLinks from "@/components/SocialLinks";
import ArticleCard from "@/components/ArticleCard";
import { getLatestPosts } from "@/lib/posts";

export default function Home() {
  const latestPosts = getLatestPosts(3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Name + intro */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-2">SS</h1>
        <p className="text-mono-gray">Developer / Writer</p>
      </div>

      {/* Tech tags */}
      <div className="mb-12">
        <TechTags />
      </div>

      {/* Bottom section: social + latest posts */}
      <div className="flex flex-col sm:flex-row sm:justify-between gap-8 mt-auto">
        <SocialLinks />

        <div>
          <h2 className="text-sm font-bold mb-3 text-mono-gray uppercase tracking-wider">
            Recent
          </h2>
          <div className="space-y-3">
            {latestPosts.map((post) => (
              <ArticleCard key={post.slug} post={post} />
            ))}
          </div>
          <Link
            href="/blog"
            className="inline-block mt-4 text-sm text-mono-gray hover:text-mono hover:underline"
          >
            View all →
          </Link>
        </div>
      </div>
    </div>
  );
}
