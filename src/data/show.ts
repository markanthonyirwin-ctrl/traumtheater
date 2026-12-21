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

/**
 * Mollie payment link for the voluntary supporter contributions
 * ("Unterstütze meine Arbeit" / "Support my work"). This is a public hosted
 * checkout URL, not a secret: no API key belongs in this repo.
 *
 * PLACEHOLDER — Mark still has to create the reusable payment link in the
 * Mollie dashboard (EUR, "customer enters the price", no expiry date, redirect
 * to https://traum-theater.de/unterstuetzen/danke/). Paste the link here, push,
 * and the support section, the footer link and the two support pages switch on
 * by themselves. While it is empty, the buttons stay hidden and the support
 * pages say the link is being set up.
 */
export const mollieSupportUrl = '';

/**
 * Minimum contribution as shown in the copy, e.g. '3 €'. Mollie enforces its
 * own minimum on the link itself; this is only what the page says. Empty
 * leaves the sentence about a minimum out entirely.
 */
export const supportMinAmount = '';
