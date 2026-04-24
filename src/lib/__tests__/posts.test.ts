import { describe, it, expect, vi } from "vitest";

// Use vi.hoisted so these are available inside vi.mock factories
const { mockFiles } = vi.hoisted(() => {
  const cwd = process.cwd();
  const base = `${cwd}/content/posts`;
  const mockFiles: Record<string, string> = {
    [`${base}/a.mdx`]: "---\ntitle: \"Post A\"\ndate: \"2026-04-20\"\ndescription: \"First post\"\ntags: [\"React\"]\n---\nContent A",
    [`${base}/b.mdx`]: "---\ntitle: \"Post B\"\ndate: \"2026-04-24\"\ndescription: \"Second post\"\ntags: [\"Next.js\", \"TypeScript\"]\n---\nContent B",
    [`${base}/c.mdx`]: "---\ntitle: \"Post C\"\ndate: \"2026-04-22\"\ndescription: \"Third post\"\ntags: [\"CSS\"]\n---\nContent C",
  };
  return { mockFiles };
});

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
        } else if (
          (value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))
        ) {
          value = value.slice(1, -1);
        }
        frontmatter[key.trim()] = value;
      }
    });
    return { data: frontmatter, content: match[2] };
  },
}));

// Mock fs - provide both default and named exports
vi.mock("fs", () => {
  const mockFs = {
    readdirSync: () => ["a.mdx", "b.mdx", "c.mdx"],
    readFileSync: (p: string) => {
      if (mockFiles[p]) return mockFiles[p];
      throw new Error(`ENOENT: no such file, ${p}`);
    },
  };
  return {
    default: mockFs,
    ...mockFs,
  };
});

// Mock path - simple join
vi.mock("path", () => {
  const mockPath = {
    join: (...args: string[]) => args.join("/"),
  };
  return {
    default: mockPath,
    ...mockPath,
  };
});

import { getAllPosts, getPostBySlug, getLatestPosts } from "../posts";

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
