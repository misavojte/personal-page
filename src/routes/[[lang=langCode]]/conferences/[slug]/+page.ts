import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { PageMetadata } from '$lib/types';
import { error } from '@sveltejs/kit';
import { eventsArray } from '$lib/data/events';

interface ParentData {
	locale: string;
	[key: string]: unknown;
}

export const load = async ({
	parent,
	params,
	route
}: {
	parent: () => Promise<ParentData>;
	params: { slug: string };
	route: { id: string };
}) => {
	const parentData = await parent();
	const { locale } = parentData;

	// Load the event from the slug
	const event = eventsArray.find((evt) => evt.slug === params.slug);

	// If the event doesn't exist, throw a 404
	if (!event) {
		error(404, 'Event not found');
	}

	// Get localized title and description
	const eventTitle = locale === 'en' ? event.title.en : event.title.cs;
	const eventDescription = event.description
		? locale === 'en'
			? event.description.en
			: event.description.cs
		: locale === 'en'
			? 'Conference details'
			: 'Detaily konference';

	// Define page metadata with strict validation
	const metadata: PageMetadata = validatePageMetadata(
		{
			title: eventTitle,
			breadcrumbName: eventTitle,
			description: eventDescription
		},
		route.id
	);

	return {
		...parentData,
		event,
		metadata
	};
};

export const prerender = true;
