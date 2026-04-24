# About Section Design

## Overview

Add a structured self-introduction section (`AboutSection` component) to the homepage, placed between the name header and the tech tags.

## Content

### About Me
"我是 SS，目前在读研究生，专注于 Agent 与全栈开发。"

### Tech Skills
Reuse existing `TechTags` component. Tags: TypeScript, React, Next.js, Node.js, Tailwind.

### Interests
读书、运动、游戏

### Current Projects
Omit for now. Add back when projects are available.

## Layout

New homepage flow:
1. Name + identity ("SS" / "Developer / Writer")
2. **AboutSection** (new)
   - 关于我
   - 技术能力 (TechTags)
   - 兴趣爱好
3. Bottom: Social links + Recent posts

## Component Design

- New file: `src/components/AboutSection.tsx`
- Each section: small uppercase heading (`text-sm uppercase tracking-wider text-mono-gray`) + content
- Sections separated by `border-t border-mono-light` dividers
- Style consistent with existing monochromatic minimalist design
- TechSkills sub-section renders the existing `TechTags` component

## Files Changed

- `src/components/AboutSection.tsx` — new component
- `src/app/page.tsx` — import and place AboutSection
