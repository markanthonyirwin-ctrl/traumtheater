/**
 * Settings for the weekly show and the paid report. Edit these, push, and
 * Netlify rebuilds. Nothing else needs to change.
 */

/**
 * Show name per language. "Dream Theatre" in British spelling on purpose: it
 * matches Mark's English and keeps clear of the US band "Dream Theater".
 */
export const showNames = { de: 'Traumtheater', en: 'Dream Theatre' } as const;

/** The quirky line under the show name. */
export const showTaglines = {
  de: 'Live-Show jede Woche. Keine Generalprobe.',
  en: 'Live show every week. No dress rehearsal.',
} as const;

/** Full YouTube channel URL, e.g. 'https://www.youtube.com/@traumtheater'. Empty hides the link. */
export const youtubeChannelUrl = '';

/** Facebook Page URL. Empty hides the link. */
export const facebookPageUrl = '';

/**
 * ID of the episode to show on the homepage: the part after `v=` in a YouTube
 * link. Empty shows the "first episode this week" card instead.
 */
export const latestEpisodeId = '';

/** Mollie payment link for the written report (29 €). Empty hides the pay button. */
export const molliePaymentLink = '';

export const reportPrice = '29 €';

/* ------------------------------------------------------------------------
 * Look of the homepage hero (December 2026, "Oneiric Realism" art).
 * Still in design: change these two lines, push, and the homepages follow.
 * Deploy previews also build /vorschau/a/, /vorschau/b/ (and /en/preview/…)
 * so both layouts can be compared side by side. Production never builds them.
 * --------------------------------------------------------------------- */

/**
 * 'banner': full-width painting, the stone-circle emblem and the live
 *           wordmark sit on top of it, headline and button over the art.
 * 'split':  headline and button on one side, painting on the other, the
 *           simple stone-circle mark and the live wordmark in the top bar.
 */
export type HeroLayout = 'banner' | 'split';
export const heroLayout: HeroLayout = 'banner';

/** Which painting leads the hero. Files live in src/assets/art/. */
export type HeroArt = 'encounter' | 'orchid';
export const heroArt: HeroArt = 'encounter';
