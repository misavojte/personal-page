import type { PageLoad } from './$types';
import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { PageMetadata } from '$lib/types';

export const load: PageLoad = async ({ parent, route }) => {
	const parentData = await parent();

	// Define page metadata with strict validation
	const metadata: PageMetadata = validatePageMetadata(
		{
			title: 'Conferences and Events',
			breadcrumbName: 'Conferences',
			description: 'Browse conferences, workshops, and other events'
		},
		route.id
	);

	return {
		...parentData,
		metadata
	};
};

export const prerender = true;
