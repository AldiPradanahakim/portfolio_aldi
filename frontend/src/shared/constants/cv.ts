import type { Lang } from '../../content';

/** One latest CV serves both languages: only an Indonesian PDF exists, so the English page
 *  must not hand out an outdated English sheet. */
export const CV_HREF: Record<Lang, string> = {
  en: '/cv/aldi-pradana-hakim-cv.pdf',
  id: '/cv/aldi-pradana-hakim-cv.pdf',
};

export const CV_FILENAME: Record<Lang, string> = {
  en: 'CV_Aldi_Pradana_Hakim.pdf',
  id: 'CV_Aldi_Pradana_Hakim.pdf',
};
