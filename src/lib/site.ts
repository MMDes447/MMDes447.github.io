import { getCollection, type CollectionEntry } from 'astro:content';

/** Turns "/notes/" into a path that also works under /repository-name/. */
export function href(path: string): string {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

export type Note = CollectionEntry<'notes'>;
export type Publication = CollectionEntry<'publications'>;

/** Notes, newest first. Drafts are included only in the local dev server. */
export async function getNotes(): Promise<Note[]> {
  const notes = await getCollection('notes', ({ data }) => import.meta.env.DEV || !data.draft);
  return notes.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf() || a.id.localeCompare(b.id));
}

/** Papers, newest first. */
export async function getPublications(): Promise<Publication[]> {
  const papers = await getCollection('publications');
  return papers.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function paperUrl({ data }: Publication): string | undefined {
  return data.doi ? `https://doi.org/${data.doi}` : data.url;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
}

export function formatMonth(date: Date): string {
  return date.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}

/** Minutes at 200 words a minute. Code and equations count as words. */
export function readingTime(markdown = ''): string {
  return `${Math.max(1, Math.round(markdown.split(/\s+/).length / 200))} min read`;
}

export function tagSlug(tag: string): string {
  return tag.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
}
