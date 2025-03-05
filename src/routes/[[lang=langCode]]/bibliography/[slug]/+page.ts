import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { PageMetadata } from '$lib/types';
import { error } from '@sveltejs/kit';
import { getLatestPublications } from '$lib/service/bibliographyService';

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

	// Load the publication from the slug
	const bb = getLatestPublications();
	const publication = bb.find((pub) => pub.slug === params.slug);

	// If the publication doesn't exist, throw a 404
	if (!publication) {
		error(404, 'Publication not found');
	}

	// Get localized title and description
	const pubTitle = locale === 'en' ? publication.title.en : publication.title.cs;
	const pubDescription = publication.abstract
		? locale === 'en'
			? publication.abstract.en
			: publication.abstract.cs
		: locale === 'en'
			? 'Publicaion deails'
			: 'Detail publikace';

	// Define page metadata with strict validation
	const metadata: PageMetadata = validatePageMetadata(
		{
			title: pubTitle,
			breadcrumbName: pubTitle,
			description: pubDescription
		},
		route.id
	);

	return {
		...parentData,
		publication,
		metadata
	};
};

export const prerender = true;
