import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { PageMetadata } from '$lib/types';
import { error } from '@sveltejs/kit';
import { getLatestResearchProjects } from '$lib/service/researchProjectsService';
import { LL } from '../../../../i18n/i18n-svelte';
import { get } from 'svelte/store';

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

	// Load the project from the slug
	const projects = getLatestResearchProjects();
	const project = projects.find((proj) => proj.slug === params.slug);

	// If the project doesn't exist, throw a 404
	if (!project) {
		error(404, 'Research project not found');
	}

	// Get localized title and description
	const projTitle = locale === 'en' ? project.name.en : project.name.cs;
	const breadcrumbName = get(LL).researchProjects.item.detail();
	const projDescription =
		locale === 'en' ? project.shortDescription.en : project.shortDescription.cs;

	// Define page metadata with strict validation
	const metadata: PageMetadata = validatePageMetadata(
		{
			title: projTitle,
			breadcrumbName: breadcrumbName,
			description: projDescription
		},
		route.id
	);

	return {
		...parentData,
		project,
		metadata
	};
};

export const prerender = true;
