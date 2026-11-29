import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { PageMetadata } from '$lib/types';
import { i18nObject } from '../../../i18n/i18n-util';
import type { Locales } from '../../../i18n/i18n-types';
import { getLatestPublications } from '$lib/service/bibliographyService';
import { getLatestResearchProjects } from '$lib/service/researchProjectsService';
import { email, orcid } from '$lib/data/socials';
import { getCvData, getSkills } from './cvData';
import { workshopsArray } from '$lib/data/workshops';
import { eventsArray } from '$lib/data/events';
import { awardsArray } from '$lib/data/awards';
import { teachingArray } from '$lib/data/teaching';

interface ParentData {
	locale: string;
	[key: string]: unknown;
}

export const load = async ({ parent }: { parent: () => Promise<ParentData> }) => {
	const parentData = await parent();
	const { locale } = parentData;

	const LL = i18nObject(locale as Locales);

	const publications = getLatestPublications();
	// Newest involvement first, same order as on the research page
	const projects = getLatestResearchProjects();

	const { educationItems, mobilityItems, focusAreas } = getCvData(LL);
	const skills = getSkills(locale as 'en' | 'cs');

	const workshops = workshopsArray.map((w) => {
		const parent = w.heldAt ? eventsArray.find((e) => e.slug === w.heldAt) ?? null : null;
		return {
			slug: w.slug,
			title: w.title,
			location: w.location,
			organizer: w.organizer,
			role: w.role,
			dateFrom: w.dateFrom,
			dateTo: w.dateTo,
			heldAt: w.heldAt,
			parentShortTitle: parent ? parent.shortTitle : null
		};
	});

	const metadata: PageMetadata = validatePageMetadata({
		title: LL.about.pageTitle(),
		breadcrumbName: LL.about.title(),
		description: LL.landing.aboutme.content()
	});

	return {
		...parentData,
		metadata,
		publications,
		projects,
		email,
		orcid,
		educationItems,
		mobilityItems,
		focusAreas,
		skills,
		workshops,
		awards: awardsArray,
		teaching: teachingArray
	};
};
