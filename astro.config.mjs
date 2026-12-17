// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync } from 'node:fs';

// Dream posts marked `sample: true` carry placeholder text: they are noindex
// and stay out of the sitemap. Read straight from the markdown, since content
// collections are not available in the config.
const samplePaths = [
  ['src/content/dreams', '/traumdeutungen/'],
  ['src/content/dreams-en', '/en/dream-interpretations/'],
].flatMap(([dir, base]) =>
  readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .filter((f) => /^sample:\s*true\s*$/m.test(readFileSync(`${dir}/${f}`, 'utf8')))
    .map((f) => `${base}${f.replace(/\.md$/, '')}/`),
);
// While every dream is a sample, the listing pages are noindex too.
const allSamples = ['src/content/dreams', 'src/content/dreams-en'].every((dir) =>
  readdirSync(dir).filter((f) => f.endsWith('.md')).every((f) =>
    /^sample:\s*true\s*$/m.test(readFileSync(`${dir}/${f}`, 'utf8'))),
);

// Static output. Every page must ship complete HTML in the raw response —
// that is the entire reason this site moved off client-side React.
export default defineConfig({
  site: 'https://traum-theater.de',
  output: 'static',
  // 'always' matches what Netlify actually serves with format: 'directory'.
  // Under 'ignore', canonical and hreflang were emitted without the slash while
  // the server 301'd to the slash form, so every canonical pointed at a
  // redirect. See the withSlash helper in Base.astro.
  trailingSlash: 'always',
  build: {
    // /impressum/index.html rather than /impressum.html, so URLs stay clean
    format: 'directory',
  },
  integrations: [
    sitemap({
      filter: (page) =>
        !page.includes('/404') &&
        !page.includes('/danke/') &&
        !page.includes('/en/thanks/') &&
        !samplePaths.some((p) => page.endsWith(p)) &&
        !(allSamples && /\/(traumdeutungen|dream-interpretations)\/$/.test(page)),
    }),
  ],
});
