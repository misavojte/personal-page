import { error } from '@sveltejs/kit';
import { software } from '$lib/data/software';
import { localizedEntries } from '$lib/utils/researchPaths';
import { buildMetadata, findBySlug, getParentLocale } from '$lib/utils/routeHelpers';
import { pickLocale } from '$lib/utils/i18n';
import { softwareImprint } from '$lib/service/imprintService';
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

	const item = findBySlug(software, params.slug);
	if (!item) error(404, 'Software not found');

	const metadata = buildMetadata({
		title: item.name,
		breadcrumbName: item.name,
		description: pickLocale(item.description, locale)
	});

	const imprint = softwareImprint(item, i18nObject(locale as Locales));

	return { ...parentData, item, metadata, imprint };
};

// prerender is set at layout level

// Prerender every software page in every locale
export const entries = () => localizedEntries(software.map((s) => s.slug));
