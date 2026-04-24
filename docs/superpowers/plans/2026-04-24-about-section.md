# About Section Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a structured self-introduction section to the homepage, containing About Me, Tech Skills, and Interests subsections.

**Architecture:** New `AboutSection` component with three subsections separated by dividers. TechSkills sub-section reuses existing `TechTags` component. Integrated into `page.tsx` between the name header and the bottom section.

**Tech Stack:** React, Tailwind CSS

---

### Task 1: Create AboutSection component

**Files:**
- Create: `src/components/AboutSection.tsx`

- [ ] **Step 1: Write the AboutSection component**

```tsx
import TechTags from "./TechTags";

export default function AboutSection() {
  return (
    <div className="mb-12 divide-y divide-mono-light">
      <div className="py-6 first:pt-0">
        <h2 className="text-sm font-bold mb-3 text-mono-gray uppercase tracking-wider">
          关于我
        </h2>
        <p className="leading-relaxed text-base">
          我是 SS，目前在读研究生，专注于 Agent 与全栈开发。
        </p>
      </div>

      <div className="py-6">
        <h2 className="text-sm font-bold mb-3 text-mono-gray uppercase tracking-wider">
          技术能力
        </h2>
        <TechTags />
      </div>

      <div className="py-6">
        <h2 className="text-sm font-bold mb-3 text-mono-gray uppercase tracking-wider">
          兴趣爱好
        </h2>
        <p className="leading-relaxed text-base">读书、运动、游戏</p>
      </div>
    </div>
  );
}
```

### Task 2: Integrate AboutSection into homepage

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Add import and replace old layout**

Update `src/app/page.tsx` — add `AboutSection` import and place it between the name header and the bottom section, removing the standalone `TechTags` div since it's now inside `AboutSection`.

```tsx
import Link from "next/link";
import AboutSection from "@/components/AboutSection";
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

      {/* About section */}
      <AboutSection />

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
```

- [ ] **Step 2: Verify the homepage renders correctly**

Run: `npm run dev` and open `http://localhost:3000`

Expected: Homepage shows name, then About section (关于我 / 技术能力 / 兴趣爱好), then social links and recent posts. Style consistent with rest of page.

- [ ] **Step 3: Commit**

```bash
git add src/components/AboutSection.tsx src/app/page.tsx
git commit -m "feat: add About section to homepage with self-intro, tech skills, and interests"
```
