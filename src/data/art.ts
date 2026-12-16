/**
 * The paintings used on the homepage ("Oneiric Realism", December 2026).
 *
 * To swap a painting: replace the file in src/assets/art/ (any size, keep the
 * name) and, if the scene changes, its alt text and title here. The build makes
 * the AVIF/WebP sizes itself. Each hero painting has a second, portrait crop
 * (`-portrait`) that phones get instead of a squeezed landscape: crop it by
 * hand so the focal point survives.
 */
import encounter from '../assets/art/encounter.jpg';
import encounterPortrait from '../assets/art/encounter-portrait.jpg';
import orchid from '../assets/art/orchid.jpg';
import orchidPortrait from '../assets/art/orchid-portrait.jpg';
import emblem from '../assets/art/emblem.jpg';
import type { Lang } from '../i18n/ui';

export interface Art {
  landscape: ImageMetadata;
  portrait?: ImageMetadata;
  /** CSS object-position used when the art is cropped to fill a box. */
  focus: string;
  /** The same for the portrait crop, on phones. */
  portraitFocus?: string;
  title: Record<Lang, string>;
  alt: Record<Lang, string>;
}

export const art = {
  encounter: {
    landscape: encounter,
    portrait: encounterPortrait,
    focus: '62% 50%',
    portraitFocus: '88% 50%',
    title: { de: 'Die unausweichliche Begegnung', en: 'The Inevitable Encounter' },
    alt: {
      de: 'Gemälde: Ein junger Mann rennt eine verfallene Gartentreppe hinunter, ein Gepard steigt ihm langsam entgegen.',
      en: 'Painting: a young man runs down a ruined garden staircase while a cheetah slowly climbs towards him.',
    },
  },
  orchid: {
    landscape: orchid,
    portrait: orchidPortrait,
    focus: '57% 45%',
    portraitFocus: '50% 40%',
    title: { de: 'Das Geschenk der Orchidee', en: 'The Hidden Orchid’s Gift' },
    alt: {
      de: 'Gemälde: Eine Frau mit gesenktem Kopf reicht einer anderen eine weiße Orchidee in einer gravierten Holzschale.',
      en: 'Painting: a woman with her head bowed hands another a white orchid in an engraved wooden bowl.',
    },
  },
  /** The painted emblem with its lettering cropped off: the name stays live text. */
  emblem: {
    landscape: emblem,
    focus: '50% 50%',
    title: { de: 'Traumtheater', en: 'Traumtheater' },
    alt: {
      de: 'Das Traumtheater-Emblem: tanzende Figuren in einem Steinkreis unter dem Vollmond, davor ein Stein mit Dreifachspirale.',
      en: 'The Traumtheater emblem: figures dancing in a stone circle under a full moon, a triple-spiral stone in front.',
    },
  },
} satisfies Record<string, Art>;

export type ArtKey = keyof typeof art;
