import type { PageLoad } from './$types';
import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { PageMetadata } from '$lib/types';
import { i18nObject } from '../../../i18n/i18n-util';
import type { Locales } from '../../../i18n/i18n-types';

export const load: PageLoad = async ({ parent, route }) => {
	const parentData = await parent();
	const { locale } = parentData;

	// Get the LL object for the current locale
	const LL = i18nObject(locale as Locales);

	// Define page metadata with strict validation
	const metadata: PageMetadata = validatePageMetadata(
		{
			title: LL.events.title(),
			breadcrumbName: LL.events.title(),
			description: LL.events.description()
		},
		route.id
	);

	return {
		...parentData,
		metadata
	};
};

export const prerender = true;
