/**
 * Client testimonials, in the language each client wrote in.
 *
 * These are shared by the German and English homepages rather than copied into
 * both, because they are evidence rather than copy: they are never edited
 * or tidied up (the English page has its own translated set, below). Monika's quote carries two em dashes
 * and a run of exclamation marks that would breach the house style anywhere
 * else on the site. They stay, because she wrote them.
 *
 * Monika wrote in Polish and Mark rendered it into German. Ciara Clarke and
 * Nicky E. originally wrote in English, and what appears here is Mark's German
 * rendering. If the English originals turn up they belong on the English page,
 * which is the one place the current text is a translation standing in for a
 * client's actual words.
 */
export const testimonials: [string, string][] = [
  ['Monika Dziatkiewicz', '„Hallo Mark. Ich habe deine E-Mail drei Mal gelesen und ins Polnische übersetzt — wow! Meine Güte. Vielen, vielen Dank!!!!!!! Es ist eine unglaubliche Deutung.“'],
  ['Ciara Clarke', '„Mark hat die Träume entschlüsselt, die in einer sehr stressigen Zeit zu mir kamen. Seine einfühlsamen und gekonnten Interpretationen gaben mir die Klarheit, Orientierung, das Verständnis und die Erleichterung, auf die mich meine Träume hinweisen wollten. Ich würde jedem, der die Botschaften in seinen eigenen Träumen verstehen möchte, Marks sehr hilfreiche Dienste wärmstens empfehlen.“'],
  ['Nicky E.', '„Marks Deutungen für mich und meinen 10-jährigen Sohn waren einfühlsam, präzise und stimmten vollkommen mit realen Lebenserfahrungen überein. Ich bin dankbar für sein Wissen, seine ausführlichen Antworten und die Sorgfalt, mit der er mit Menschen über ihre Träume spricht.“'],
  ['Lisa M.', '„Mark hat mir bereits mehrere meiner Träume interpretiert. Meist fand ich sie beim Aufwachen selbst nur verwirrend, zum Teil beängstigend. Durch Marks Übersetzungen wurden dann aber die Botschaften klar. Sie waren wunderschön. Deutlich. Liebevoll.“'],
  ['Sonja', '„Die Traumdeutung von Mark hat mich unerwartet sehr berührt. Ich hatte nicht erwartet, dass in den für uns oft so unsinnigen Träumen doch soviel Weisheit und Wahrheit steckt und sie mir soviel geben können. Vielen Dank, lieber Mark, für deine wertvolle Arbeit.“'],
];

/**
 * English versions for the English homepage. Mark asked for English reviews on
 * the English page (2026-12-17). Lisa M. and Sonja wrote in German; Nicky E.
 * wrote in English, but her original is not on file, so this is a rendering of
 * the German. The page says the quotes are translated. Swap in Nicky's original
 * if it turns up.
 */
export const testimonialsEn: [string, string][] = [
  ['Nicky E.', '“Mark’s interpretations for me and my 10-year-old son were sensitive, precise and matched our real-life experiences completely. I am grateful for his knowledge, his detailed answers and the care with which he talks to people about their dreams.”'],
  ['Lisa M.', '“Mark has interpreted several of my dreams. When I woke up I usually found them confusing, sometimes frightening. Through Mark’s translations the messages became clear. They were beautiful. Clear. Loving.”'],
  ['Sonja', '“Mark’s dream interpretation moved me deeply, which I had not expected. I had not thought that dreams, which so often seem meaningless to us, could hold so much wisdom and truth, or give me so much. Thank you, dear Mark, for your valuable work.”'],
];

/**
 * Short lines for the moving review strip under the hero (2026-12-17). Each is
 * cut word for word from the full review above, never reworded. The English
 * ones are cut from the English renderings; Monika and Ciara have none yet, so
 * theirs are translated here (the English page says the reviews are translated).
 */
export const reviewSnippets: Record<'de' | 'en', [string, string][]> = {
  de: [
    ['Lisa M.', '„Sie waren wunderschön. Deutlich. Liebevoll.“'],
    ['Monika Dziatkiewicz', '„Es ist eine unglaubliche Deutung.“'],
    ['Sonja', '„Die Traumdeutung von Mark hat mich unerwartet sehr berührt.“'],
    ['Nicky E.', '„Einfühlsam, präzise und stimmten vollkommen mit realen Lebenserfahrungen überein.“'],
    ['Ciara Clarke', '„Seine einfühlsamen und gekonnten Interpretationen gaben mir die Klarheit.“'],
  ],
  en: [
    ['Lisa M.', '“They were beautiful. Clear. Loving.”'],
    ['Monika Dziatkiewicz', '“It is an incredible interpretation.”'],
    ['Sonja', '“Mark’s dream interpretation moved me deeply.”'],
    ['Nicky E.', '“Sensitive, precise and matched our real-life experiences completely.”'],
    ['Ciara Clarke', '“His sensitive and skilful interpretations gave me clarity.”'],
  ],
};
