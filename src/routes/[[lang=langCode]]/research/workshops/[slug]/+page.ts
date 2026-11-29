import { error } from '@sveltejs/kit';
import {
	findWorkshopBySlug,
	findParentEvent,
	getAllWorkshops
} from '$lib/service/workshopsService';
import { localizedEntries } from '$lib/utils/researchPaths';
import { buildMetadata, getParentLocale } from '$lib/utils/routeHelpers';
import { pickLocale } from '$lib/utils/i18n';
import { workshopImprint } from '$lib/service/imprintService';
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
	const LL = i18nObject(locale as Locales);

	const workshop = findWorkshopBySlug(params.slug);
	if (!workshop) error(404, 'Workshop not found');

	const parentEvent = findParentEvent(workshop);

	const title = pickLocale(workshop.title, locale);
	const description = pickLocale(workshop.description, locale);
	const metadata = buildMetadata({
		title,
		breadcrumbName: LL.workshops.item.detail(),
		description
	});

	const imprint = workshopImprint(workshop, locale as 'en' | 'cs', LL);

	return { ...parentData, workshop, parentEvent, metadata, imprint };
};

// Prerender every workshop page in every locale
export const entries = () => localizedEntries(getAllWorkshops().map((w) => w.slug));
