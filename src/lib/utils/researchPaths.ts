// Single source of truth for URLs inside the Research section.
// Paths are locale-less; wrap them with $LL.LINK() when rendering.

export const researchPaths = {
	root: '/research/',
	/** The research list filtered to one category, e.g. /research/?filter=publications */
	list: (filter: string) => `/research/?filter=${filter}`,
	publication: (slug: string) => `/research/publications/${slug}/`,
	conference: (slug: string) => `/research/conferences/${slug}/`,
	workshop: (slug: string) => `/research/workshops/${slug}/`,
	project: (slug: string) => `/research/projects/${slug}/`,
	software: (slug: string) => `/research/software/${slug}/`
};

import { locales, baseLocale } from '../../i18n/i18n-util';

/**
 * Prerender entries for a detail route under [[lang=langCode]]: every slug in every locale.
 * Detail pages are linked from the paginated research list only partly, so they list themselves.
 */
export const localizedEntries = (slugs: string[]) =>
	slugs.flatMap((slug) => [
		{ slug },
		...locales.filter((l) => l !== baseLocale).map((lang) => ({ lang, slug }))
	]);
