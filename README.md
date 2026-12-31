# Personal website and notes

A static website built with Astro and hosted free on GitHub Pages. It needs no backend, database, or tracking.

It has two sections: **About** (introduction, research, publications, education) and **Notes** (anything you want to write).

| To change | Edit |
| --- | --- |
| Name, introduction, links, education | `src/profile.ts` |
| Papers | `src/data/publications.yaml` |
| Research text | `src/content/research.md` |
| Notes | `src/content/notes/*.md` |
| Colors and fonts | `src/styles/global.css` (top of the file) |

## Preview on your computer

You need [Node.js](https://nodejs.org) 24.

```sh
npm ci
npm run dev
```

Open <http://localhost:4321>. This preview shows drafts, marked "Draft". To see the site as visitors will, without drafts:

```sh
npm run build
npm run preview
```

While there are no published notes, the build prints a warning that the `notes` collection is empty. It's harmless.

## Put it online the first time

1. Create an empty **public** repository on GitHub.
   - Named `your-username.github.io`, the site appears at `https://your-username.github.io/`.
   - With any other name, it appears at `https://your-username.github.io/repository-name/`.
2. In the repository, open **Settings → Pages** and set **Source** to **GitHub Actions**. Do this before you push, or the first deployment fails.
3. In this folder, run:

   ```sh
   git init -b main
   git add .
   git commit -m "Add website"
   git remote add origin https://github.com/MMDes447/MMDes447.github.io.git
   git push -u origin main
   ```

The **Actions** tab shows the progress. You don't have to enter your username or the address anywhere, because the workflow reads both from the Pages settings. A custom domain set there works too.

If you turned on Pages after pushing, open **Actions → Deploy to GitHub Pages** and choose **Run workflow**.

## Publish a note

1. Copy `templates/note.md` to `src/content/notes/my-first-note.md`. The file name becomes the address, `/notes/my-first-note/`, so use lowercase words with hyphens and don't rename it later.
2. Fill in the title, description, date, and tags. Write the note, and check it with `npm run dev`.
3. Change `draft: true` to `draft: false`.
4. Commit and push:

   ```sh
   git add .
   git commit -m "Publish my first note"
   git push
   ```

The archive, tag pages, RSS feed, and sitemap update themselves. The About page shows your three latest notes at the bottom.

### Drafts are not private

A note with `draft: true` never appears on the website, in the feed, or in the sitemap. But **anyone can read every file in a public repository, including drafts, images, and the history of deleted files.** Keep anything confidential, such as unpublished results, out of this folder until you're ready to share it.

### Writing in Markdown

`templates/note.md` shows equations, code, figures, footnotes, and references.

- Put images in `src/content/notes/images/`. The text in quotation marks after an image's path becomes its caption. The page is dark, so give plots a solid background. A plot with a transparent background and black text can't be read.
- Link to a page of this site as `/notes/`, and to another note as `./its-file-name.md`. Both work at any address.

## Add a paper

Add an entry near the top of `src/data/publications.yaml`. Comments in the file explain each field. Papers are grouped by year, and within a year they follow the order of the file.

If you don't have the DOI or BibTeX yet, leave the line out. The page then shows no link or button for it.

## Change your profile

Edit `src/profile.ts`. An empty link stays hidden, so you can fill in GitHub or ORCID later. If your name or position changes, also replace `public/og.png`, the 1200 × 630 image shown when someone shares a link.

## If a deployment fails

Open the failed run in the **Actions** tab. The message names the file. The usual causes are a missing field at the top of a note, a broken link, or a missing image. You can run the same checks yourself:

```sh
npm run build
npm run verify
```

The live site stays as it was until a deployment succeeds.
