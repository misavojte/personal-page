import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { PageMetadata } from '$lib/types';
import { i18nObject } from '../../../../i18n/i18n-util';
import type { Locales } from '../../../../i18n/i18n-types';

interface ParentData {
	locale: string;
	[key: string]: unknown;
}

export const load = async ({
	parent,
	route
}: {
	parent: () => Promise<ParentData>;
	route: { id: string };
}) => {
	const parentData = await parent();
	const { locale } = parentData;

	// Get the LL object for the current locale
	const LL = i18nObject(locale as Locales);

	// Define page metadata with strict validation
	const metadata: PageMetadata = validatePageMetadata(
		{
			title: LL.bibliography.parser.title(),
			breadcrumbName: LL.bibliography.parser.title(),
			description: LL.bibliography.parser.description()
		},
		route.id
	);

	return {
		...parentData,
		metadata
	};
};

export const prerender = true;
