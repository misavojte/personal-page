import { error } from '@sveltejs/kit';
import { eventsArray } from '$lib/data/events';
import { localizedEntries } from '$lib/utils/researchPaths';
import { buildMetadata, findBySlug, getParentLocale } from '$lib/utils/routeHelpers';
import { pickLocale } from '$lib/utils/i18n';
import { eventImprint } from '$lib/service/imprintService';
import { i18nObject } from '../../../../../i18n/i18n-util';
import type { Locales } from '../../../../../i18n/i18n-types';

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

	const imprint = eventImprint(event, locale as 'en' | 'cs', i18nObject(locale as Locales));

	return { ...parentData, event, metadata, imprint };
};

// prerender is set at layout level

// Prerender every conference page in every locale
export const entries = () => localizedEntries(eventsArray.map((e) => e.slug));
