import { notFound } from "next/navigation";
import { getNoteBySlug, getAllNoteSlugs } from "@/lib/notes";
import { MDXContent } from "@/components/MDXContent";
import Link from "next/link";

interface NotePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllNoteSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    return { title: "Note not found" };
  }

  return {
    title: note.title,
    description: note.summary || `Engineering note: ${note.title}`,
  };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = getNoteBySlug(slug);

  if (!note) {
    notFound();
  }

  return (
    <article className="pt-32 pb-16 px-8 sm:px-12">
      <div className="mx-auto max-w-4xl">
        {/* Back link */}
        <Link
          href="/notes"
          className="text-xs font-mono text-text-tertiary hover:text-text-secondary transition-colors duration-200 mb-10 block"
        >
          ← Engineering Notes
        </Link>

        {/* Header */}
        <header className="mb-12 max-w-3xl">
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-text-primary mb-6 font-bold tracking-tight leading-tight">
            {note.title}
          </h1>

          <div className="flex flex-wrap items-center gap-4">
            <time className="text-xs font-mono text-text-tertiary tabular-nums">
              {formatDate(note.date)}
            </time>
            <div className="flex flex-wrap gap-3">
              {note.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-xs font-mono text-text-tertiary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="prose-fm max-w-3xl">
          <MDXContent source={note.content} />
        </div>
      </div>
    </article>
  );
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}
