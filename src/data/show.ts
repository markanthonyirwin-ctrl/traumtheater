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
  de: 'Live-Show jede Woche.',
  en: 'Live show every week.',
} as const;

/** Full YouTube channel URL, e.g. 'https://www.youtube.com/@traumtheater'. Empty hides the link. */
export const youtubeChannelUrl = 'https://www.youtube.com/@DreamTheatreLive';

/** Facebook Page URL. Empty hides the link. */
export const facebookPageUrl = '';

/**
 * ID of the episode to show on the homepage: the part after `v=` in a YouTube
 * link. Empty shows the "first episode this week" card instead.
 */
export const latestEpisodeId = '';

/** Mollie payment link for the written report (29 €). Empty hides the pay button. */
export const molliePaymentLink = 'https://payment-links.mollie.com/payment/Y5A8qebc8fWVrWDhnjNyv';

export const reportPrice = '29 €';
