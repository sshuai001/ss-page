# Personal Homepage Design

## Overview

A minimal black-and-white personal homepage combining a name card and blog, built with Next.js. Designed for content display with future extensibility.

## Tech Stack

- **Next.js 14** (App Router)
- **Tailwind CSS** — utility-first styling
- **MDX** — blog posts with frontmatter
- **rehype-pretty-code** — syntax highlighting (monochrome theme)
- **Vercel** — deployment

No database. Blog content stored as `.mdx` files in the repository, managed via Git.

## Page Structure

```
/                 → Home (name card + latest articles)
/blog             → Article list
/blog/[slug]      → Article detail
```

### Home Page

Single-screen layout:

- **Top:** Name (large bold) + one-line description (small gray text)
- **Middle:** Tech stack tags (horizontal pill-shaped badges, black border, white fill)
- **Bottom, two columns:**
  - Left: Social link icons (GitHub / Twitter / Email)
  - Right: Latest 3 articles (title + date), "View all →" link at bottom

### Blog List Page

- Top bar: Page title "Blog" + home link
- Article cards: title, date, description
- No cover images

### Article Detail Page

- Top: Title + date
- Body: clean typography with syntax-highlighted code blocks
- Bottom: back to blog list link

## Content Model

Blog posts are `.mdx` files in `content/posts/`:

```mdx
---
title: "Article Title"
date: "2026-04-24"
description: "One-line summary for list page"
tags: ["Next.js", "Tailwind"]
---

Content...
```

**Data flow:**
1. Build time: read all `.mdx` files from `content/posts/`
2. Parse frontmatter (title, date, tags, description)
3. Sort by date descending, generate static pages (SSG)

## Style System

**Global rules:**
- Body font: system font stack (`-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`)
- Code font: JetBrains Mono or Fira Code
- Only three colors: black `#000`, white `#fff`, gray `#888`
- No shadows, gradients, or rounded buttons. Use whitespace and type scale for hierarchy
- Responsive: mobile single column, desktop `max-width: 640px` centered

**Home page:**
- Name: large bold text
- Tech tags: `border: 1px solid #000` pills, hover inverts to white text on black background
- Social links: SVG icons, opacity change on hover

**Blog list:**
- Thin divider lines between articles
- Title: black, date and description: gray
- Title underline on hover

**Article detail:**
- Body `max-width: 640px`, line-height `1.8`
- `h2` headings with spacing and thin divider above
- Code blocks: light gray background `#f5f5f5`

No dark mode for now. Add later if needed.

## Future Considerations

- Blog categories/tags filtering
- Search
- RSS feed
- CMS integration (if file-based workflow becomes limiting)
- Dark mode
