import { error } from '@sveltejs/kit';
import { eventsArray } from '$lib/data/events';
import { buildMetadata, findBySlug, getParentLocale } from '$lib/utils/routeHelpers';
import { pickLocale } from '$lib/utils/i18n';

export const load = async ({
	parent,
	params
}: {
	parent: () => Promise<{ locale: string }>;
	params: { slug: string };
}) => {
	const { parentData, locale } = await getParentLocale(parent);

	const event = findBySlug(eventsArray, params.slug);
	if (!event) error(404, 'Event not found');

	const title = pickLocale(event.title, locale);
	const description = event.description
		? pickLocale(event.description, locale)
		: pickLocale({ en: 'Conference details', cs: 'Detaily konference' }, locale);

	const metadata = buildMetadata({ title, breadcrumbName: title, description });

	return { ...parentData, event, metadata };
};

// prerender is set at layout level
