import { defineCollection, z, type SchemaContext } from 'astro:content';
import { glob } from 'astro/loaders';

// Both languages share one schema. Adding a post = add a .md file and push;
// Netlify rebuilds automatically.
const postSchema = z.object({
  title: z.string(),
  description: z.string(),
  pubDate: z.coerce.date(),
  updatedDate: z.coerce.date().optional(),
  // Set to true to keep a post out of the build entirely.
  draft: z.boolean().default(false),
  // Filename (without .md) of the same post in the other language. This is what
  // drives reciprocal hreflang between /blog/… and /en/blog/…, and it is needed
  // because the two slugs deliberately differ: each is written for keywords in
  // its own language. Set it on BOTH posts or neither. Leave it off for a post
  // that exists in one language only, and no hreflang is claimed for it.
  altSlug: z.string().optional(),
});

// German posts.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: postSchema,
});

// English posts. Separate collection rather than a `lang` field so that
// neither language's index can ever accidentally list the other's posts.
const blogEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog-en' }),
  schema: postSchema,
});

// Dream interpretations: one illustrated post per dream. A new dream is one
// markdown file plus one painting in src/assets/dreams/. The markdown body is
// the interpretation; the dream itself and the Aisling fields sit in the front
// matter so every page lays them out the same way. See CLAUDE.md.
const dreamSchema = ({ image }: SchemaContext) =>
  z.object({
    title: z.string(),
    // One or two sentences: meta description, listing summary, social preview.
    summary: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    draft: z.boolean().default(false),
    // Sample posts show a visible "sample" notice and are kept out of search
    // engines (noindex, and left out of the sitemap). Set to false once the
    // text is a real interpretation.
    sample: z.boolean().default(false),
    // The painting, 3:2 landscape, path relative to the markdown file.
    image: image(),
    imageAlt: z.string(),
    // The dream as the dreamer told it.
    dream: z.string(),
    subject: z.string(),
    iAm: z.string(),
    iNeed: z.string(),
    // Optional "living painting": a short silent clip, played only on request.
    // Paths under public/, e.g. /assets/dreams/name.webm.
    clip: z
      .object({ webm: z.string(), mp4: z.string(), poster: z.string(), alt: z.string() })
      .optional(),
    // Filename (without .md) of the same dream in the other language.
    // Set it on BOTH or neither, as with the blog.
    altSlug: z.string().optional(),
  });

const dreams = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dreams' }),
  schema: dreamSchema,
});

const dreamsEn = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dreams-en' }),
  schema: dreamSchema,
});

export const collections = { blog, blogEn, dreams, dreamsEn };
