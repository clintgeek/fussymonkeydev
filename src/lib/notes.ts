import fs from "fs";
import path from "path";
import matter from "gray-matter";

const NOTES_DIR = path.join(process.cwd(), "content", "notes");

export interface NoteMeta {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  summary: string;
}

export interface Note extends NoteMeta {
  content: string;
}

/**
 * Get all notes metadata, sorted by date (newest first).
 */
export function getAllNotes(): NoteMeta[] {
  if (!fs.existsSync(NOTES_DIR)) {
    return [];
  }

  const files = fs
    .readdirSync(NOTES_DIR)
    .filter((f) => f.endsWith(".mdx"));

  const notes: NoteMeta[] = files.map((filename) => {
    const slug = filename.replace(/\.mdx$/, "");
    const filePath = path.join(NOTES_DIR, filename);
    const fileContents = fs.readFileSync(filePath, "utf-8");
    const { data } = matter(fileContents);

    return {
      slug,
      title: (data.title as string) || slug,
      date: (data.date as string) || "",
      tags: (data.tags as string[]) || [],
      summary: (data.summary as string) || "",
    };
  });

  return notes.sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

/**
 * Get a single note by slug, including raw MDX content.
 */
export function getNoteBySlug(slug: string): Note | null {
  const filePath = path.join(NOTES_DIR, `${slug}.mdx`);

  if (!fs.existsSync(filePath)) {
    return null;
  }

  const fileContents = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: (data.title as string) || slug,
    date: (data.date as string) || "",
    tags: (data.tags as string[]) || [],
    summary: (data.summary as string) || "",
    content,
  };
}

/**
 * Get all note slugs for static generation.
 */
export function getAllNoteSlugs(): string[] {
  if (!fs.existsSync(NOTES_DIR)) {
    return [];
  }

  return fs
    .readdirSync(NOTES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}
