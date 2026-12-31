import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const NOTES = 'src/content/notes';

/** Paths, relative to the notes folder, of every note marked `draft: true`. */
export function draftFiles() {
  // Git drops empty folders, so this one is missing if every note was deleted.
  if (!existsSync(NOTES)) return [];

  return readdirSync(NOTES, { recursive: true })
    .map((name) => String(name).replaceAll('\\', '/'))
    .filter((name) => name.endsWith('.md'))
    .filter((name) => {
      const frontmatter = readFileSync(join(NOTES, name), 'utf8').match(/^---\r?\n([\s\S]*?)\r?\n---/);
      return /^draft:\s*true\s*(#.*)?$/im.test(frontmatter?.[1] ?? '');
    });
}
