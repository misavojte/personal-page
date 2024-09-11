import { getLatestPublications } from '$lib/service/bibliographyService';
import type { ParamMatcher } from '@sveltejs/kit';

export const match: ParamMatcher = (param) => {
	const publications = getLatestPublications();
	/**
	 * Param must be a slug of a publication
	 */
	return param === (publications.some((publication) => publication.slug === param) ? param : '');
};
