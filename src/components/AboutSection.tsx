import TechTags from "./TechTags";

export default function AboutSection() {
  return (
    <div className="mb-16 space-y-12">
      {/* Technical Skills */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted dark:text-navy-muted mb-4 flex items-center gap-2">
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current text-ink-accent dark:text-navy-accent">
            <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0l4.6-4.6-4.6-4.6L16 6l6 6-6 6-1.4-1.4z" />
          </svg>
          Technical Skills
        </h3>
        <TechTags />
      </div>

      {/* Interests */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-[0.2em] text-ink-muted dark:text-navy-muted mb-4">
          Interests
        </h3>
        <div className="flex gap-3">
          {["Reading", "Sports", "Gaming"].map((item) => (
            <span
              key={item}
              className="px-4 py-2 text-sm border border-ink/10 dark:border-white/10
                         rounded-full transition-all duration-300
                         hover:border-ink-accent dark:hover:border-navy-accent
                         hover:text-ink-accent dark:hover:text-navy-accent"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
