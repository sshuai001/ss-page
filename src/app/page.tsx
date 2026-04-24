import Link from "next/link";
import AboutSection from "@/components/AboutSection";
import SocialLinks from "@/components/SocialLinks";
import ArticleCard from "@/components/ArticleCard";
import { getLatestPosts } from "@/lib/posts";

export default function Home() {
  const latestPosts = getLatestPosts(3);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero */}
      <div className="mb-20 animate-fade-up delay-1">
        <h1 className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight mb-3 leading-[1.1]">
          Hello, I&apos;m
          <br />
          <span className="text-ink-accent dark:text-navy-accent">SS</span>
          <span className="inline-block ml-1 text-3xl sm:text-4xl md:text-5xl align-middle">
            .
          </span>
        </h1>
        <p className="text-ink-muted dark:text-navy-muted text-base sm:text-lg md:text-xl mt-4 max-w-lg leading-relaxed">
          A graduate student focusing on Agent and full-stack development.
        </p>
      </div>

      {/* Gold accent line */}
      <div className="h-px bg-ink-accent dark:bg-navy-accent animate-line-in delay-2 mb-16" />

      {/* About section */}
      <div className="animate-fade-up delay-3">
        <AboutSection />
      </div>

      {/* Recent posts */}
      <div className="mb-16 animate-fade-up delay-5">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-serif text-2xl italic">Recent</h2>
          <Link
            href="/blog"
            className="text-sm text-ink-muted dark:text-navy-muted hover:text-ink-accent dark:hover:text-navy-accent transition-colors"
          >
            View all &rarr;
          </Link>
        </div>
        <div className="space-y-1">
          {latestPosts.map((post) => (
            <ArticleCard key={post.slug} post={post} />
          ))}
        </div>
      </div>

      {/* Contact */}
      <div className="mt-auto pt-12 animate-fade-up delay-6">
        <div className="h-px bg-ink-accent/30 dark:bg-navy-accent/20 mb-12" />
        <div className="flex items-baseline justify-between">
          <div>
            <p className="text-sm text-ink-muted dark:text-navy-muted mb-1">
              Get in touch
            </p>
            <SocialLinks />
          </div>
          <p className="text-xs text-ink-muted/50 dark:text-navy-muted/40 font-mono">
            &copy; {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}
