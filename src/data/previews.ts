/**
 * Design previews of the homepage hero, so both layouts and both paintings can
 * be compared on a Netlify deploy preview. Built everywhere except the live
 * site: Netlify sets CONTEXT=production only for the real deploy. The pages are
 * noindex and left out of the sitemap as well.
 */
import type { HeroLayout, HeroArt } from './show';

const combos: { slug: string; layout: HeroLayout; hero: HeroArt }[] = [
  { slug: 'a', layout: 'banner', hero: 'encounter' },
  { slug: 'b', layout: 'split', hero: 'encounter' },
  { slug: 'a-orchidee', layout: 'banner', hero: 'orchid' },
  { slug: 'b-orchidee', layout: 'split', hero: 'orchid' },
];

export const previewPaths = () =>
  process.env.CONTEXT === 'production'
    ? []
    : combos.map(({ slug, layout, hero }) => ({ params: { variant: slug }, props: { layout, hero } }));
