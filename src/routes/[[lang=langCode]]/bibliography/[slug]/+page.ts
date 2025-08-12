import { error } from '@sveltejs/kit';
import { getLatestPublications } from '$lib/service/bibliographyService';
import { i18nObject } from '../../../../i18n/i18n-util';
import type { Locales } from '../../../../i18n/i18n-types';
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

	const publication = findBySlug(getLatestPublications(), params.slug);
	if (!publication) error(404, 'Publication not found');

	const LL = i18nObject(locale as Locales);
	const title = pickLocale(publication.title, locale);
	const breadcrumbName = LL.bibliography.item.detail();
	const description = publication.abstract
		? pickLocale(publication.abstract, locale)
		: breadcrumbName;

	const metadata = buildMetadata({ title, breadcrumbName, description });

	return { ...parentData, publication, metadata };
};

// prerender is set at layout level
