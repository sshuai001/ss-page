# Personal Homepage Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a minimal black-and-white personal homepage with name card and blog using Next.js.

**Architecture:** Next.js 14 App Router with static generation. Blog posts are `.mdx` files parsed at build time via `gray-matter` + `next-mdx-remote`. Three routes: home (`/`), blog list (`/blog`), article detail (`/blog/[slug]`). No database, no API routes.

**Tech Stack:** Next.js 14, Tailwind CSS 3, next-mdx-remote, gray-matter, rehype-pretty-code, shiki

## File Structure

```
ss-page/
├── content/
│   └── posts/
│       └── hello-world.mdx              # sample post
├── src/
│   ├── app/
│   │   ├── layout.tsx                   # root layout (fonts, metadata)
│   │   ├── page.tsx                     # home page
│   │   ├── globals.css                  # Tailwind directives + base styles
│   │   └── blog/
│   │       ├── page.tsx                 # blog list page
│   │       └── [slug]/
│   │           └── page.tsx             # article detail page
│   ├── lib/
│   │   └── posts.ts                     # MDX file reading, parsing, sorting
│   └── components/
│       ├── TechTags.tsx                 # tech stack pill badges
│       ├── SocialLinks.tsx              # GitHub/Twitter/Email SVG icons
│       └── ArticleCard.tsx              # article preview (title + date)
├── tailwind.config.ts
├── tsconfig.json
├── next.config.mjs
├── package.json
├── postcss.config.mjs
└── vitest.config.ts                     # test config for posts utility
```

---

### Task 1: Initialize Next.js Project

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.mjs`, `postcss.config.mjs`, `tailwind.config.ts`, `src/app/globals.css`, `src/app/layout.tsx` (via `create-next-app`)
- Create: `vitest.config.ts`

- [ ] **Step 1: Create Next.js project**

Run:
```bash
cd /Users/ss/Desktop/project/ss-page
npx create-next-app@14 . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --no-turbo --use-npm
```

Accept overwriting the empty directory if prompted.

- [ ] **Step 2: Install additional dependencies**

```bash
npm install next-mdx-remote gray-matter rehype-pretty-code shiki
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @vitejs/plugin-react
```

- [ ] **Step 3: Create vitest config**

Create `vitest.config.ts`:

```ts
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
```

- [ ] **Step 4: Verify project runs**

```bash
npm run dev
```

Expected: server starts on `http://localhost:3000`, shows default Next.js page. Stop with Ctrl+C.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: initialize Next.js 14 project with Tailwind and MDX dependencies"
```

---

### Task 2: Configure Tailwind Theme

**Files:**
- Modify: `tailwind.config.ts`

- [ ] **Step 1: Update Tailwind config with custom colors and fonts**

Replace `tailwind.config.ts` with:

```ts
import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.mdx",
  ],
  theme: {
    extend: {
      colors: {
        mono: "#000",
        "mono-gray": "#888",
        "mono-light": "#f5f5f5",
      },
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"Segoe UI"',
          "Roboto",
          "sans-serif",
        ],
        mono: ['"JetBrains Mono"', '"Fira Code"', "monospace"],
      },
      maxWidth: {
        prose: "640px",
      },
      lineHeight: {
        relaxed: "1.8",
      },
    },
  },
  plugins: [],
};
export default config;
```

- [ ] **Step 2: Verify Tailwind builds**

```bash
npm run build 2>&1 | tail -5
```

Expected: build succeeds.

- [ ] **Step 3: Commit**

```bash
git add tailwind.config.ts
git commit -m "feat: configure Tailwind theme with monochrome colors and fonts"
```

---

### Task 3: Global Styles and Root Layout

**Files:**
- Modify: `src/app/globals.css`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Write global styles**

Replace `src/app/globals.css` with:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  body {
    @apply bg-white text-mono font-sans;
  }
}
```

- [ ] **Step 2: Update root layout**

Replace `src/app/layout.tsx` with:

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SS",
  description: "Personal homepage",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="max-w-prose mx-auto px-6 py-16">
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Verify**

```bash
npm run dev
```

Expected: blank white page with no errors. Stop with Ctrl+C.

- [ ] **Step 4: Commit**

```bash
git add src/app/globals.css src/app/layout.tsx
git commit -m "feat: set up global styles and root layout"
```

---

### Task 4: Posts Utility Library

**Files:**
- Create: `src/lib/posts.ts`
- Create: `src/lib/__tests__/posts.test.ts`

- [ ] **Step 1: Write tests for posts utility**

Create `src/lib/__tests__/posts.test.ts`:

```ts
import { describe, it, expect, vi, beforeEach } from "vitest";
import { getAllPosts, getPostBySlug, getLatestPosts } from "../posts";

// Mock gray-matter
vi.mock("gray-matter", () => ({
  default: (content: string) => {
    const match = content.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    if (!match) return { data: {}, content };
    const frontmatter: Record<string, unknown> = {};
    match[1].split("\n").forEach((line) => {
      const [key, ...rest] = line.split(": ");
      if (key && rest.length) {
        let value: unknown = rest.join(": ").trim();
        if (value.startsWith("[") && value.endsWith("]")) {
          value = value
            .slice(1, -1)
            .split(", ")
            .map((s) => s.replace(/"/g, ""));
        }
        frontmatter[key.trim()] = value;
      }
    });
    return { data: frontmatter, content: match[2] };
  },
}));

// Mock fs
const mockFiles: Record<string, string> = {
  "/fake/content/posts/a.mdx": "---\ntitle: \"Post A\"\ndate: \"2026-04-20\"\ndescription: \"First post\"\ntags: [\"React\"]\n---\nContent A",
  "/fake/content/posts/b.mdx": "---\ntitle: \"Post B\"\ndate: \"2026-04-24\"\ndescription: \"Second post\"\ntags: [\"Next.js\", \"TypeScript\"]\n---\nContent B",
  "/fake/content/posts/c.mdx": "---\ntitle: \"Post C\"\ndate: \"2026-04-22\"\ndescription: \"Third post\"\ntags: [\"CSS\"]\n---\nContent C",
};

vi.mock("fs", () => ({
  default: {
    readdirSync: () => ["a.mdx", "b.mdx", "c.mdx"],
    readFileSync: (path: string) => mockFiles[path] || "",
  },
}));

vi.mock("path", () => ({
  default: {
    join: (...args: string[]) => args.join("/"),
  },
}));

describe("getAllPosts", () => {
  it("returns all posts sorted by date descending", () => {
    const posts = getAllPosts();
    expect(posts).toHaveLength(3);
    expect(posts[0].title).toBe("Post B");
    expect(posts[1].title).toBe("Post C");
    expect(posts[2].title).toBe("Post A");
  });

  it("parses frontmatter fields correctly", () => {
    const posts = getAllPosts();
    const postB = posts[0];
    expect(postB.slug).toBe("b");
    expect(postB.title).toBe("Post B");
    expect(postB.date).toBe("2026-04-24");
    expect(postB.description).toBe("Second post");
    expect(postB.tags).toEqual(["Next.js", "TypeScript"]);
  });
});

describe("getPostBySlug", () => {
  it("returns the correct post", () => {
    const post = getPostBySlug("a");
    expect(post).not.toBeNull();
    expect(post!.title).toBe("Post A");
    expect(post!.content).toBe("Content A");
  });

  it("returns null for nonexistent slug", () => {
    const post = getPostBySlug("nonexistent");
    expect(post).toBeNull();
  });
});

describe("getLatestPosts", () => {
  it("returns only the requested number of posts", () => {
    const latest = getLatestPosts(2);
    expect(latest).toHaveLength(2);
    expect(latest[0].title).toBe("Post B");
    expect(latest[1].title).toBe("Post C");
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

```bash
npx vitest run src/lib/__tests__/posts.test.ts
```

Expected: FAIL — module `../posts` not found.

- [ ] **Step 3: Write posts utility implementation**

Create `src/lib/posts.ts`:

```ts
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/posts");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  description: string;
  tags: string[];
}

export interface Post extends PostMeta {
  content: string;
}

export function getAllPosts(): PostMeta[] {
  const fileNames = fs.readdirSync(postsDirectory);

  const posts = fileNames
    .filter((name) => name.endsWith(".mdx"))
    .map((fileName) => {
      const slug = fileName.replace(/\.mdx$/, "");
      const fullPath = path.join(postsDirectory, fileName);
      const fileContents = fs.readFileSync(fullPath, "utf8");
      const { data } = matter(fileContents);

      return {
        slug,
        title: data.title as string,
        date: data.date as string,
        description: data.description as string,
        tags: (data.tags as string[]) ?? [],
      };
    });

  return posts.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function getPostBySlug(slug: string): Post | null {
  try {
    const fullPath = path.join(postsDirectory, `${slug}.mdx`);
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const { data, content } = matter(fileContents);

    return {
      slug,
      title: data.title as string,
      date: data.date as string,
      description: data.description as string,
      tags: (data.tags as string[]) ?? [],
      content,
    };
  } catch {
    return null;
  }
}

export function getLatestPosts(count: number): PostMeta[] {
  return getAllPosts().slice(0, count);
}
```

- [ ] **Step 4: Run tests to verify they pass**

```bash
npx vitest run src/lib/__tests__/posts.test.ts
```

Expected: All tests PASS.

- [ ] **Step 5: Commit**

```bash
git add src/lib/posts.ts src/lib/__tests__/posts.test.ts
git commit -m "feat: add posts utility with tests for reading and parsing MDX files"
```

---

### Task 5: TechTags Component

**Files:**
- Create: `src/components/TechTags.tsx`

- [ ] **Step 1: Create TechTags component**

Create `src/components/TechTags.tsx`:

```tsx
const tags = ["TypeScript", "React", "Next.js", "Node.js", "Tailwind"];

export default function TechTags() {
  return (
    <div className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span
          key={tag}
          className="px-3 py-1 border border-mono text-sm rounded-full
                     hover:bg-mono hover:text-white transition-colors cursor-default"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Verify**

```bash
npm run build 2>&1 | tail -3
```

Expected: build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/TechTags.tsx
git commit -m "feat: add TechTags component with hover invert effect"
```

---

### Task 6: SocialLinks Component

**Files:**
- Create: `src/components/SocialLinks.tsx`

- [ ] **Step 1: Create SocialLinks component**

Create `src/components/SocialLinks.tsx`:

```tsx
interface SocialLink {
  name: string;
  href: string;
  icon: React.ReactNode;
}

const links: SocialLink[] = [
  {
    name: "GitHub",
    href: "https://github.com/ss",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "https://twitter.com/ss",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:hello@example.com",
    icon: (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-8.928 5.493a3 3 0 01-3.144 0L1.5 8.67z" />
        <path d="M22.5 6.908V6.75a3 3 0 00-3-3h-15a3 3 0 00-3 3v.158l9.714 5.978a1.5 1.5 0 001.572 0L22.5 6.908z" />
      </svg>
    ),
  },
];

export default function SocialLinks() {
  return (
    <div className="flex gap-4">
      {links.map((link) => (
        <a
          key={link.name}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-mono-gray hover:text-mono transition-colors"
          aria-label={link.name}
        >
          {link.icon}
        </a>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Verify build**

```bash
npm run build 2>&1 | tail -3
```

Expected: build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/SocialLinks.tsx
git commit -m "feat: add SocialLinks component with GitHub, Twitter, and Email icons"
```

---

### Task 7: ArticleCard Component

**Files:**
- Create: `src/components/ArticleCard.tsx`

- [ ] **Step 1: Create ArticleCard component**

Create `src/components/ArticleCard.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify build**

```bash
npm run build 2>&1 | tail -3
```

Expected: build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/ArticleCard.tsx
git commit -m "feat: add ArticleCard component for blog list preview"
```

---

### Task 8: Home Page

**Files:**
- Modify: `src/app/page.tsx`

- [ ] **Step 1: Build home page**

Replace `src/app/page.tsx` with:

```tsx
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
```

- [ ] **Step 2: Verify dev server renders**

```bash
npm run dev &
sleep 3
curl -s http://localhost:3000 | head -50
kill %1
```

Expected: page renders with name, tags, and recent posts sections (posts will be empty until Task 11).

- [ ] **Step 3: Commit**

```bash
git add src/app/page.tsx
git commit -m "feat: build home page with name card, tech tags, and latest posts"
```

---

### Task 9: Blog List Page

**Files:**
- Create: `src/app/blog/page.tsx`

- [ ] **Step 1: Create blog list page**

Create `src/app/blog/page.tsx`:

```tsx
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
```

- [ ] **Step 2: Verify build**

```bash
npm run build 2>&1 | tail -5
```

Expected: build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/app/blog/page.tsx
git commit -m "feat: build blog list page with article cards and dividers"
```

---

### Task 10: Article Detail Page

**Files:**
- Create: `src/app/blog/[slug]/page.tsx`
- Create: `src/components/MDXContent.tsx`

- [ ] **Step 1: Create MDXContent component**

Create `src/components/MDXContent.tsx`:

```tsx
"use client";

import { MDXRemote } from "next-mdx-remote/rsc";

interface MDXContentProps {
  source: string;
}

export default function MDXContent({ source }: MDXContentProps) {
  return (
    <div className="prose-custom">
      <MDXRemote source={source} />
    </div>
  );
}
```

- [ ] **Step 2: Create article detail page**

Create `src/app/blog/[slug]/page.tsx`:

```tsx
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
          ← Blog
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
```

- [ ] **Step 3: Verify build**

```bash
npm run build 2>&1 | tail -5
```

Expected: build succeeds (posts directory is empty so no static params generated yet).

- [ ] **Step 4: Commit**

```bash
git add src/app/blog/\[slug\]/page.tsx src/components/MDXContent.tsx
git commit -m "feat: build article detail page with MDX rendering"
```

---

### Task 11: Sample Blog Posts

**Files:**
- Create: `content/posts/hello-world.mdx`
- Create: `content/posts/building-with-nextjs.mdx`
- Create: `content/posts/minimal-design.mdx`

- [ ] **Step 1: Create three sample posts**

Create `content/posts/hello-world.mdx`:

```mdx
---
title: "Hello World"
date: "2026-04-20"
description: "My first post on this site."
tags: ["General"]
---

Welcome to my blog. This is the first post — a small hello to mark the beginning.

```ts
console.log("Hello, world!");
```

Nothing fancy, just a start.
```

Create `content/posts/building-with-nextjs.mdx`:

```mdx
---
title: "Building With Next.js"
date: "2026-04-24"
description: "Why I chose Next.js for my personal site."
tags: ["Next.js", "React"]
---

Next.js provides a great developer experience for building static sites with React.

The App Router makes file-based routing intuitive:

```ts
// app/page.tsx
export default function Home() {
  return <h1>Hello</h1>;
}
```

Combined with Tailwind CSS, styling becomes a breeze.
```

Create `content/posts/minimal-design.mdx`:

```mdx
---
title: "Minimal Design Principles"
date: "2026-04-22"
description: "Less is more — thoughts on reducing visual noise."
tags: ["Design", "CSS"]
---

Good design is as little design as possible. A few principles I follow:

1. Use only what you need
2. Whitespace is not wasted space
3. Typography does the heavy lifting

```css
body {
  color: #000;
  background: #fff;
  /* that's it */
}
```

The constraints of black and white force you to rely on hierarchy and spacing.
```

- [ ] **Step 2: Verify build generates static pages**

```bash
npm run build 2>&1 | tail -10
```

Expected: build succeeds, shows 3 routes generated (`/blog/building-with-nextjs`, `/blog/hello-world`, `/blog/minimal-design`).

- [ ] **Step 3: Verify dev server shows content**

```bash
npm run dev &
sleep 3
curl -s http://localhost:3000 | grep -o "Recent\|Building With\|Minimal Design\|Hello World"
kill %1
```

Expected: output shows "Recent" and all three post titles.

- [ ] **Step 4: Commit**

```bash
git add content/posts/
git commit -m "feat: add three sample blog posts"
```

---

### Task 12: Final Verification and Polish

**Files:**
- Modify: `src/app/layout.tsx` (if needed for cleanup)

- [ ] **Step 1: Clean up default Next.js boilerplate**

Remove `src/app/favicon.ico` default if it exists, and any leftover default files (e.g. `src/app/page.module.css`). Only keep files we created or modified.

```bash
rm -f src/app/page.module.css src/app/favicon.ico
```

- [ ] **Step 2: Run full test suite**

```bash
npx vitest run
```

Expected: All tests pass.

- [ ] **Step 3: Run production build**

```bash
npm run build
```

Expected: Build succeeds with no warnings. All pages statically generated.

- [ ] **Step 4: Run linter**

```bash
npx next lint
```

Expected: No errors.

- [ ] **Step 5: Final commit**

```bash
git add -A
git commit -m "chore: clean up boilerplate and final polish"
```
