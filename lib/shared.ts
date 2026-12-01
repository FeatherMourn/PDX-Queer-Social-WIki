import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Rose Guardian Guide';
export const basePath = process.env.NODE_ENV === 'production' ? '/PDX-Queer-Social-WIki' : '';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const gitConfig = {
  user: 'FeatherMourn',
  repo: 'PDX-Queer-Social-WIki',
  branch: 'main',
};

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
