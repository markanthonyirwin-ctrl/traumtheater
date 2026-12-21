// Two-language UI strings. German is the primary language and the default;
// English exists for the expat market in DE/AT/CH.
//
// Everything that is *chrome* lives here: nav, footer, layout headings, button
// labels, aria-labels. Page *content* lives in the pages themselves, because it
// is prose rather than strings and translating it in a lookup table would be
// unreadable.
//
// Voice rules for the English side come from the tone-of-voice kit: Mark is
// Irish, so British spelling, never American. First person singular, never
// "we". No em dashes. No exclamation marks. "the Aisling Method" in English,
// "die Aisling-Methode" in German.

export const languages = { de: 'Deutsch', en: 'English' } as const;
export type Lang = keyof typeof languages;

export const defaultLang: Lang = 'de';
export const site = 'https://traum-theater.de';

/** og:locale. en_GB rather than en_US: Mark is from Cork. */
export const ogLocale: Record<Lang, string> = { de: 'de_DE', en: 'en_GB' };

/** Passed to toLocaleDateString for blog post dates. */
export const dateLocale: Record<Lang, string> = { de: 'de-DE', en: 'en-GB' };

/** Where "home" is in each language. Used by the language switcher fallback. */
export const homePath: Record<Lang, string> = { de: '/', en: '/en/' };

/**
 * The German and English versions of one page. Passed to Base, which emits
 * reciprocal hreflang from it and points the language switcher at the
 * counterpart. Omit on pages that exist in one language only (the four legal
 * pages), and no hreflang is emitted for them.
 */
export interface Alternates {
  de: string;
  en: string;
}

/**
 * Every page that exists in both languages, in one table.
 *
 * Both sides import from here rather than each hard-coding the other's URL,
 * because hreflang only works if it is reciprocal: if /en/blog points at /blog
 * but /blog does not point back, Google discards the pair entirely. Keeping
 * one entry per page makes that impossible to get half-right.
 *
 * The four legal pages are deliberately absent. They exist in German only, so
 * they claim no alternates.
 *
 * Blog posts are not here either: their pairing is per-post and comes from the
 * `altSlug` field in the markdown front matter.
 */
export const pairs = {
  home: { de: '/', en: '/en/' },
  dreams: { de: '/traumdeutungen/', en: '/en/dream-interpretations/' },
  support: { de: '/unterstuetzen/', en: '/en/support/' },
} satisfies Record<string, Alternates>;

interface Strings {
  nav: { href: string; label: string }[];
  navCta: string;
  navCtaHref: string;
  navBrandHref: string;
  menuOpen: string;
  menuClose: string;
  /** Label on the language switcher: the language it switches *to*. */
  switchTo: string;
  switchToAria: string;
  footerService: { href: string; label: string }[];
  footerLegal: { href: string; label: string }[];
  footerLegalNote: string;
  footerTagline: string;
  // Service page chrome
  offerLabel: string;
  faqHeading: string;
  ctaHeading: string;
  ctaBody: string;
  ctaSubline: string;
  relatedLabel: string;
  relatedAria: string;
  exampleLink: string;
  exampleBlurb: string;
  backHome: string;
  services: { href: string; label: string; blurb: string }[];
  /** schema.org serviceType for the service pages. */
  serviceType: string;
  /** schema.org Offer description. The §19 UStG reference stays in both
   *  languages: it is German tax law and applies whoever is reading. */
  offerDescription: string;
  // Components
  waButton: string;
  emailButton: string;
  testiAria: string;
  testiDotsAria: string;
  /** Takes the client's name. */
  testiDotAria: (name: string) => string;
  // Blog
  blogEmpty: string;
  blogBack: string;
  postCtaHeading: string;
  postCtaBody: string;
  // Dream interpretations (listing + detail)
  dreamBase: string;
  dreamsBack: string;
  dreamLabel: string;
  dreamSubject: string;
  dreamIAm: string;
  dreamINeed: string;
  dreamInterpretation: string;
  dreamRead: string;
  dreamSample: string;
  dreamsEmpty: string;
  clipPlay: string;
  clipReplay: string;
  /**
   * Supporter contributions via Mollie. Wording stays "voluntary contribution"
   * / "freiwilliger Unterstützungsbeitrag": this is business income, not a
   * charitable donation, so nothing here may read as tax-deductible.
   */
  supportHeading: string;
  supportBody: string;
  supportChoose: string;
  supportCta: string;
  supportNoSub: string;
  supportSecure: string;
  supportThanks: string;
  supportLink: string;
  supportHref: string;
  supportMore: string;
  supportSoon: string;
  /** Takes the minimum amount, e.g. '3 €'. */
  supportMin: (amount: string) => string;
}

export const ui: Record<Lang, Strings> = {
  de: {
    nav: [
      { href: '/#show', label: 'Die Sendung' },
    ],
    navCta: 'Traum einsenden ✦',
    navCtaHref: '/#traum',
    navBrandHref: '/',
    menuOpen: 'Menü öffnen',
    menuClose: 'Menü schließen',
    switchTo: 'English',
    switchToAria: 'Switch to English',
    footerService: [
      { href: '/traeume-von-verstorbenen/', label: 'Träume von Verstorbenen' },
      { href: '/traumdeutungen/', label: 'Gedeutete Träume' },
      { href: '/unterstuetzen/', label: 'Unterstützen' },
    ],
    footerLegal: [
      { href: '/impressum/', label: 'Impressum' },
      { href: '/datenschutz/', label: 'Datenschutz' },
      { href: '/agb/', label: 'AGB' },
      { href: '/widerruf/', label: 'Widerruf' },
    ],
    footerLegalNote: '',
    footerTagline:
      '© Traumtheater · Persönliche Traumdeutung nach der Aisling-Methode · Alle Inhalte vertraulich',
    offerLabel: 'Angebot',
    faqHeading: 'Häufige Fragen',
    ctaHeading: 'Schick mir deinen Traum',
    ctaBody:
      'Den Traum, so genau du ihn erinnerst, und ein paar Sätze zu deiner aktuellen Lebenssituation. Mehr brauche ich nicht. Kostenlos in der Sendung, oder schriftlich für 29 €.',
    ctaSubline: 'Vertraulich · Persönlich · Anonym, wenn du magst',
    relatedLabel: 'Auch interessant',
    relatedAria: 'Weitere Seiten',
    exampleLink: 'Eine Deutung im Original',
    exampleBlurb: 'Eine vollständige Deutung, von Anfang bis Ende.',
    backHome: '← Zurück zur Startseite',
    services: [
      // German only for now. The English mirror is not built yet, so there is
      // deliberately no counterpart in the `en` list below.
      {
        href: '/traeume-von-verstorbenen/',
        label: 'Im Traum mit Verstorbenen sprechen',
        blurb: 'Wenn ein Traum von einem verstorbenen Menschen dich nicht loslässt.',
      },
    ],
    serviceType: 'Traumdeutung',
    offerDescription:
      '§19 UStG, keine Umsatzsteuer.',
    waButton: '💬 Via WhatsApp',
    emailButton: '✉ Via E-Mail',
    testiAria: 'Stimmen von Klientinnen und Klienten',
    testiDotsAria: 'Stimme auswählen',
    testiDotAria: (name: string) => `Stimme von ${name}`,
    blogEmpty: 'Noch keine Beiträge.',
    blogBack: '← Alle Beiträge',
    postCtaHeading: 'Möchtest du deinen Traum gedeutet haben?',
    postCtaBody:
      'Ich lese deinen Traum persönlich und schriftlich, nach der Aisling-Methode. Kostenlos in meiner wöchentlichen Sendung.',
    dreamBase: '/traumdeutungen',
    dreamsBack: '← Alle gedeuteten Träume',
    dreamLabel: 'Der Traum',
    dreamSubject: 'Worum es geht',
    dreamIAm: 'Ich bin',
    dreamINeed: 'Ich brauche',
    dreamInterpretation: 'Die Deutung',
    dreamRead: 'Zur Deutung',
    dreamSample:
      'Beispielseite: Das Gemälde ist echt. Traumtext und Deutung sind Platzhalter und werden noch ersetzt.',
    dreamsEmpty: 'Noch keine gedeuteten Träume.',
    clipPlay: 'Bild bewegen',
    clipReplay: 'Noch einmal',
    supportHeading: 'Unterstütze meine Arbeit',
    supportBody:
      'Wenn dir meine Traumdeutungen, Videos oder Gespräche neue Erkenntnisse geschenkt haben, kannst du mich dabei unterstützen, meine Arbeit weiterhin frei zugänglich zu machen.',
    supportChoose: 'Wähle deinen Unterstützungsbetrag',
    supportCta: 'Traumtheater unterstützen',
    supportNoSub: 'Einmalige, freiwillige Unterstützung. Kein Abo.',
    supportSecure: 'Sichere Zahlung über Mollie.',
    supportThanks:
      'Vielen Dank für deine Unterstützung. Deine Zahlung wird über Mollie abgewickelt.',
    supportLink: 'Unterstützen',
    supportHref: '/unterstuetzen/',
    supportMore: 'Mehr dazu',
    supportSoon:
      'Der Zahlungslink wird gerade eingerichtet. Schau in ein paar Tagen wieder vorbei. Träume einsenden kannst du jederzeit kostenlos.',
    supportMin: (amount: string) => `Ab ${amount}. Den Betrag wählst du selbst.`,
  },

  en: {
    nav: [
      { href: '/en/#show', label: 'The show' },
    ],
    navCta: 'Send your dream ✦',
    navCtaHref: '/en/#traum',
    navBrandHref: '/en/',
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    switchTo: 'Deutsch',
    switchToAria: 'Auf Deutsch wechseln',
    footerService: [
      { href: '/en/dream-interpretations/', label: 'Interpreted dreams' },
      { href: '/en/support/', label: 'Support' },
    ],
    // These point at the German legal pages on purpose. The German text is the
    // binding version; a translation would be a second legal representation.
    footerLegal: [
      { href: '/impressum/', label: 'Impressum' },
      { href: '/datenschutz/', label: 'Privacy policy' },
      { href: '/agb/', label: 'Terms' },
      { href: '/widerruf/', label: 'Right of withdrawal' },
    ],
    footerLegalNote: 'The legal pages are in German, as required for a business based in Germany.',
    footerTagline:
      '© Traumtheater · Personal dream interpretation with the Aisling Method · Everything you send stays confidential',
    offerLabel: 'Offer',
    faqHeading: 'Common questions',
    ctaHeading: 'Send me your dream',
    ctaBody:
      'The dream, as closely as you remember it, and a few sentences about where you are in your life right now. That is all I need. Free on the show, or in writing for 29 €.',
    ctaSubline: 'Confidential · Personal · Anonymous if you like',
    relatedLabel: 'Also worth reading',
    relatedAria: 'More pages',
    exampleLink: 'A full interpretation',
    exampleBlurb: 'One complete interpretation, from beginning to end.',
    backHome: '← Back to the homepage',
    services: [],
    serviceType: 'Dream interpretation',
    offerDescription:
      'Small business under §19 UStG, so no VAT is charged.',
    waButton: '💬 Via WhatsApp',
    emailButton: '✉ Via email',
    testiAria: 'What clients say',
    testiDotsAria: 'Choose a quote',
    testiDotAria: (name: string) => `Quote from ${name}`,
    blogEmpty: 'No posts yet.',
    blogBack: '← All posts',
    postCtaHeading: 'Would you like your dream interpreted?',
    postCtaBody:
      'I read your dream personally and write it up for you, using the Aisling Method. Free on my weekly show.',
    dreamBase: '/en/dream-interpretations',
    dreamsBack: '← All interpreted dreams',
    dreamLabel: 'The dream',
    dreamSubject: 'Subject matter',
    dreamIAm: 'I am',
    dreamINeed: 'I need',
    dreamInterpretation: 'The interpretation',
    dreamRead: 'Read the interpretation',
    dreamSample:
      'Sample page: the painting is real. The dream text and the interpretation are placeholders and will be replaced.',
    dreamsEmpty: 'No interpreted dreams yet.',
    clipPlay: 'Bring it to life',
    clipReplay: 'Once more',
    supportHeading: 'Support my work',
    supportBody:
      'If my dream interpretations, videos or conversations have brought you insight, you can help me continue creating and sharing them freely.',
    supportChoose: 'Choose your contribution',
    supportCta: 'Support Dream Theatre',
    supportNoSub: 'One-time, voluntary contribution. No subscription.',
    supportSecure: 'Secure payment via Mollie.',
    supportThanks: 'Thank you for supporting my work. Your payment is processed by Mollie.',
    supportLink: 'Support',
    supportHref: '/en/support/',
    supportMore: 'More about this',
    supportSoon:
      'The payment link is being set up. Do come back in a few days. Sending a dream is free and open as always.',
    supportMin: (amount: string) => `From ${amount}. You choose the amount yourself.`,
  },
};

/** Shorthand: `const t = useTranslations(lang)` then `t.faqHeading`. */
export function useTranslations(lang: Lang): Strings {
  return ui[lang];
}
