import { bibliography, type BibliographyItem } from '$lib/data/bibliography';

export type BibliographyItemParsed = BibliographyItem & {
	slug: string;
	shortAuthors: string;
};

export const getLatestPublications = (limit?: number): BibliographyItemParsed[] => {
	// sort by year, descending
	// const sortedEntries = bibliography.sort((a, b) => b.id - a.id);
	// slice the array to get the latest publications
	const latestEntries = limit ? bibliography.slice(0, limit) : bibliography;
	// convert to ParsedItem
	return latestEntries.map((entry) => {
		return {
			...entry,
			shortAuthors: createShortAuthors(entry.authors),
			slug: createSlug(entry.title.en, entry.year.toString())
		};
	});
};

const createSlug = (title: string, year: string): string => {
	const slug = `${title}-${year}`.toLowerCase().replace(/[^a-z0-9]/g, '-');
	return slug;
};

/**
 * Create a short author string from an array of authors
 * @param authors array of authors ['John Doe', 'Jane Doe']
 * @returns string 'Doe, J., Doe, J.'
 */
const createShortAuthors = (authors: string[]): string => {
	const shortAuthors = authors
		.map((author) => {
			const [firstName, ...lastNames] = author.split(' ');
			return `${firstName[0]}. ${lastNames.join(' ')}`;
		})
		.join(', ');
	return shortAuthors;
};
