import { error } from '@sveltejs/kit';
import { getLatestPublications } from '$lib/service/bibliographyService.js';

/** @type {import('./$types').PageLoad} */
export function load({ params }) {
	/*if (params.slug === 'hello-world') {
		return {
			title: 'Hello world!',
			content: 'Welcome to our blog. Lorem ipsum dolor sit amet...'
		};
	}*/
	const publications = getLatestPublications();
	const publication = publications.find((publication) => publication.slug === params.slug);

	if (!publication) {
		error(404, 'Publication not found');
	}

	return {
		publication,
		title: publication.title
	};
}
