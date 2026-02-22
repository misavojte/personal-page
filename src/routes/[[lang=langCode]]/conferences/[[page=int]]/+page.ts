import type { PageLoad } from './$types';
import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { PageMetadata } from '$lib/types';
import { i18nObject } from '../../../../i18n/i18n-util';
import type { Locales } from '../../../../i18n/i18n-types';

export const load: PageLoad = async ({ parent, params }) => {
	const parentData = await parent();
	const { locale } = parentData;

	// Get the LL object for the current locale
	const LL = i18nObject(locale as Locales);

	// Define page metadata
	const pageNum = parseInt(params.page || '1', 10);
	const title = LL.events.title();

	const metadata: PageMetadata = validatePageMetadata({
		title,
		breadcrumbName: pageNum > 1 ? LL.pagination.page(pageNum) : undefined,
		description: LL.events.description()
	});

	return {
		...parentData,
		metadata
	};
};

// prerender is set at layout level
