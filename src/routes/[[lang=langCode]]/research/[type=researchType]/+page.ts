import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { PageMetadata } from '$lib/types';
import { researchItemTypes, type ResearchItemType } from '$lib/service/researchItemsService';
import { researchPaths } from '$lib/utils/researchPaths';
import { i18nObject, locales, baseLocale } from '../../../../i18n/i18n-util';
import type { Locales } from '../../../../i18n/i18n-types';

interface ParentData {
	locale: string;
	[key: string]: unknown;
}

// A category has no page of its own: /research/publications/ sends the visitor to
// /research/?filter=publications (see +page.svelte). SvelteKit's redirect() can't be used here,
// because prerendering would try to save the target URL including its query string.
export const load = async ({
	parent,
	params
}: {
	parent: () => Promise<ParentData>;
	params: { lang?: string; type: string };
}) => {
	const parentData = await parent();
	const LL = i18nObject(parentData.locale as Locales);
	const type = params.type as ResearchItemType;

	const metadata: PageMetadata = validatePageMetadata({
		title: LL.research.title(),
		breadcrumbName: LL.research.filters[type](),
		description: LL.research.description()
	});

	return {
		...parentData,
		metadata,
		redirectTo: `${params.lang ? `/${params.lang}` : ''}${researchPaths.list(type)}`
	};
};

// Prerender the redirect for every category in every locale
export const entries = () =>
	researchItemTypes.flatMap((type) => [
		{ type },
		...locales.filter((l) => l !== baseLocale).map((lang) => ({ lang, type }))
	]);
