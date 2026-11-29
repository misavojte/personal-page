import { error } from '@sveltejs/kit';
import { getLatestResearchProjects } from '$lib/service/researchProjectsService';
import { localizedEntries } from '$lib/utils/researchPaths';
import { i18nObject } from '../../../../../i18n/i18n-util';
import type { Locales } from '../../../../../i18n/i18n-types';
import { buildMetadata, findBySlug, getParentLocale } from '$lib/utils/routeHelpers';
import { pickLocale } from '$lib/utils/i18n';
import { projectImprint } from '$lib/service/imprintService';

export const load = async ({
	parent,
	params
}: {
	parent: () => Promise<{ locale: string }>;
	params: { slug: string };
}) => {
	const { parentData, locale } = await getParentLocale(parent);

	const project = findBySlug(getLatestResearchProjects(), params.slug);
	if (!project) error(404, 'Research project not found');

	const LL = i18nObject(locale as Locales);
	const title = pickLocale(project.name, locale);
	const breadcrumbName = LL.researchProjects.item.detail();
	const description = pickLocale(project.shortDescription, locale);

	const metadata = buildMetadata({ title, breadcrumbName, description });

	const imprint = projectImprint(project, locale as 'en' | 'cs', LL);

	return { ...parentData, project, metadata, imprint };
};

// prerender is set at layout level

// Prerender every project page in every locale
export const entries = () => localizedEntries(getLatestResearchProjects().map((p) => p.slug));
