import { buildPageMetadata } from './metadata';
import { SITE_URL } from './site';
import { siteText } from './site-copy';
import { PLATFORM_COUNT } from './platforms';
import { SITE_LANGUAGES, languageAlternates, localizedHref } from './site-language';

// Bindings shared by every core page's translated copy. Meta descriptions are
// plain siteText, so substitute here rather than at each page component.
const METADATA_BINDINGS = { PLATFORM_COUNT: String(PLATFORM_COUNT) };

function resolveMetadataText(id, language) {
  return siteText(id, language).replace(/\{\{([A-Z_]+)\}\}/g, (_, key) => {
    if (!(key in METADATA_BINDINGS)) throw new Error(`Unknown ${id} metadata binding: ${key}`);
    return METADATA_BINDINGS[key];
  });
}

export function corePageMetadata(page, language) {
  const prefix = page === 'privacy-policy' ? 'privacy' : page;
  const base = buildPageMetadata({
    title: siteText(`${prefix}.metaTitle`, language),
    description: resolveMetadataText(`${prefix}.metaDescription`, language),
    canonicalPath: localizedHref(`/${page}`, language)
  });
  return { ...base, alternates: { ...base.alternates, languages: languageAlternates(SITE_URL, `/${page}`) },
    openGraph: { ...base.openGraph, locale: SITE_LANGUAGES.find(item => item.code === language).locale } };
}
