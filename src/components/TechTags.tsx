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
