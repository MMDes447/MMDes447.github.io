import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { profile } from '../profile';
import { getNotes, href } from '../lib/site';

export async function GET(context: APIContext) {
  const notes = (await getNotes()).filter(({ data }) => !data.draft);
  return rss({
    title: `Notes by ${profile.name}`,
    description: profile.notesIntro,
    site: new URL(href('/'), context.site),
    items: notes.map((note) => ({
      title: note.data.title,
      description: note.data.description,
      pubDate: note.data.date,
      categories: note.data.tags,
      link: new URL(href(`/notes/${note.id}/`), context.site).href,
    })),
    customData: '<language>en</language>',
  });
}
