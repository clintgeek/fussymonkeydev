import type { Metadata } from "next";
import Link from "next/link";
import { getAllNotes } from "@/lib/notes";

export const metadata: Metadata = {
  title: "Engineering Notes",
  description:
    "Short operational and technical writing — deployment lessons, distributed systems tradeoffs, automation patterns, and engineering observations.",
};

export default function NotesPage() {
  const notes = getAllNotes();

  return (
    <section className="pt-32 pb-16 px-8 sm:px-12">
      <div className="mx-auto max-w-6xl">
        <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-primary mb-4 font-bold tracking-tight">
          Engineering Notes
        </h1>
        <p className="text-xs font-mono text-text-tertiary mb-20">
          operational observations and technical writing
        </p>

        {notes.length === 0 ? (
          <p className="text-sm text-text-tertiary">
            No notes yet. Check back soon.
          </p>
        ) : (
          <div className="space-y-0">
            {notes.map((note) => (
              <article
                key={note.slug}
                className="group border-b border-border-subtle py-10 first:pt-0"
              >
                <Link href={`/notes/${note.slug}`} className="block">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6 mb-3">
                    <time className="text-xs font-mono text-text-tertiary shrink-0 tabular-nums">
                      {formatDate(note.date)}
                    </time>
                    <h2 className="font-serif text-2xl sm:text-3xl text-text-primary group-hover:text-accent transition-colors duration-200">
                      {note.title}
                    </h2>
                  </div>

                  {note.summary && (
                    <p className="text-base text-text-secondary leading-relaxed mb-4 sm:pl-[calc(theme(spacing.6)+5.5rem)] max-w-3xl">
                      {note.summary}
                    </p>
                  )}

                  <div className="flex flex-wrap gap-3 sm:pl-[calc(theme(spacing.6)+5.5rem)]">
                    {note.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono text-text-tertiary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}
