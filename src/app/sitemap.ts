import { publicSiteUrl } from '@/lib/site-url';
import { getCuratedArchiveEntries } from '@/features/archive/archive-content';
import { shopPublicEnabled } from '@/features/shop/shop-public-gate';
import type { MetadataRoute } from 'next';
import { publicLocales, localeHref } from '@/lib/i18n/locale';
// Private account/cart, test raffles and unapproved fixture slugs are excluded.
export default function sitemap(): MetadataRoute.Sitemap {
  const base = publicSiteUrl;
  if (process.env.VERCEL_ENV !== 'production') return [];
  const paths = ['/', '/raffle', '/archive', '/commission', '/about', '/support'];
  if (shopPublicEnabled) paths.push('/shop');
  const records = getCuratedArchiveEntries()
    .filter(entry => entry.media.productionApproved && !entry.isPlaceholder)
    .map(entry => entry.href);
  paths.push(...records);
  return paths.flatMap(path => publicLocales.map(locale => ({
    url: new URL(localeHref(path, locale), base).href,
    alternates: { languages: { en: new URL(localeHref(path, locale), base).href } },
  })));
}
