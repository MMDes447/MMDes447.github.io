// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { rehypeNotes } from './src/lib/rehype-notes.mjs';

// The deployment workflow sets both values from your GitHub Pages settings, so the
// same code works at username.github.io, at /repository-name/, and on a custom domain.
const site = process.env.SITE_URL || 'http://localhost:4321';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  output: 'static',
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  integrations: [sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, [rehypeNotes, { base }]],
      remarkRehype: { footnoteLabelProperties: {}, footnoteBackLabel: 'Back to text' },
    }),
    // Colors for code come from src/styles/global.css.
    shikiConfig: { theme: 'css-variables' },
  },
});
