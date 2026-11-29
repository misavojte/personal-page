import { bibliography, type BibliographyItem } from '$lib/data/bibliography';

export type BibliographyAuthor = {
	name: string;
	isMe: boolean;
};

export type BibliographyItemParsed = BibliographyItem & {
	slug: string;
	shortAuthors: BibliographyAuthor[];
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
 * Create a short author array from an array of authors
 * @param authors array of authors ['John Doe', 'Jane Doe']
 * @returns array of { name: 'Doe, J.', isMe: boolean }
 */
const createShortAuthors = (authors: string[]): BibliographyAuthor[] => {
	return authors.map((author) => {
		const [firstName, ...lastNames] = author.split(' ');
		// Non-breaking spaces: an initial never ends a line apart from its surname
		const name = `${firstName[0]}. ${lastNames.join(' ')}`;
		return {
			name,
			isMe: author === 'Michaela Vojtechovska'
		};
	});
};
