import { bibliography } from '$lib/data/bibliography';

// Define types for a BibTeX Entry
type BibTexEntry = {
	entryType: string;
	citationKey: string;
	fields: Record<string, string>;
};

function removeBracedCharacters(input: string): string {
	// Remove characters enclosed in curly braces with various patterns
	const replacedSpecialCharacters = Object.entries(LaTexSpecialCharacters).reduce(
		(acc, [regex, replacement]) => {
			const re = new RegExp(regex, 'g');
			return acc.replace(re, replacement);
		},
		input
	);
	return replacedSpecialCharacters
		.replace(/\v\{(\w)\}/g, '$1') // Handles special characters with single alphanumeric inside braces
		.replace(/'\{(\w)\}/g, '$1') // Handles single alphanumeric with special cases like apostrophes
		.replace(/\{(\w)\}/g, '$1'); // Handles simple single alphanumeric characters
}

const LaTexSpecialCharacters = {
	'\v{z}': 'ž',
	'\v{r}': 'ř',
	'\v{s}': 'š',
	'\v{c}': 'č',
	'\v{d}': 'ď',
	'\v{t}': 'ť',
	'\v{n}': 'ň',
	'\v{e}': 'ě',
	'\v{Z}': 'Ž',
	'\v{R}': 'Ř',
	'\v{S}': 'Š',
	'\v{C}': 'Č',
	'\v{D}': 'Ď',
	'\v{T}': 'Ť',
	'\v{N}': 'Ň',
	'\v{E}': 'Ě',
	"'{a}": 'á',
	"'{c}": 'ć',
	"'{e}": 'é',
	"'{l}": 'ĺ',
	"'{n}": 'ń',
	"'{o}": 'ó',
	"'{s}": 'ś',
	"'{z}": 'ź',
	"'{A}": 'Á',
	"'{C}": 'Ć',
	"'{E}": 'É',
	"'{L}": 'Ĺ',
	"'{N}": 'Ń',
	"'{O}": 'Ó',
	"'{S}": 'Ś',
	"'{Z}": 'Ź'
};

// Convert BibTeX string to a BibTexEntry object
export function parseBibTex(bibtex: string): BibTexEntry[] {
	// Convert BibTeX string to a list of BibTexEntry objects
	const decodedBibtex = removeBracedCharacters(bibtex);

	const entries: BibTexEntry[] = [];

	// Regex to match a BibTeX entry
	const entryRegex = /@(\w+)\s*{\s*([^,]+),([^@]+)\s*}/g;
	let match: RegExpExecArray | null;

	while ((match = entryRegex.exec(decodedBibtex)) !== null) {
		const entryType = match[1].trim();
		const citationKey = match[2].trim();
		const fieldsPart = match[3].trim();

		// Parse fields into a key-value map
		const fields: Record<string, string> = {};
		const fieldRegex = /(\w+)\s*=\s*{([^}]+)}/g;
		let fieldMatch: RegExpExecArray | null;

		while ((fieldMatch = fieldRegex.exec(fieldsPart)) !== null) {
			const fieldName = fieldMatch[1].trim();
			const fieldValue = fieldMatch[2].trim();
			fields[fieldName] = fieldValue;
		}

		entries.push({ entryType, citationKey, fields });
	}

	return entries;
}

type ParsedItem = {
	title: string;
	authorsShort: string;
	year: string;
	journal: string;
	abstract?: string;
	doi?: string;
};

type BibliographyItem = ParsedItem & {
	id: number;
	researchGate: string;
	bibtex: string;
	slug: string;
};

export function convertToParsedItems(entries: BibTexEntry[]): ParsedItem[] {
	return entries.map((entry) => {
		const title = entry.fields['title'] || 'Unknown Title';
		const year = entry.fields['year'] || 'Unknown Year';
		const id = entry.citationKey;
		const journal = entry.fields['journal'] || entry.fields['booktitle'] || 'Unknown Journal';
		const abstract = entry.fields['abstract'] || 'No abstract available';
		const doi = entry.fields['doi'] || '';

		// Process authors to create authorsShort (e.g., "J. Smith, A. Doe")
		const authorsFull = entry.fields['author'] || 'Unknown Author';
		const authorsShort = authorsFull
			.split(' and ')
			.map((name) => {
				const [lastName, firstName] = name.split(',').map((s) => s.trim());
				return firstName ? `${firstName[0]}. ${lastName}` : lastName;
			})
			.join(', ');

		return {
			title,
			authorsShort,
			year,
			id,
			journal,
			abstract,
			doi
		};
	});
}

export const getLatestPublications = (limit?: number): BibliographyItem[] => {
	// sort by year, descending
	// const sortedEntries = bibliography.sort((a, b) => b.id - a.id);
	// slice the array to get the latest publications
	const latestEntries = limit ? bibliography.slice(0, limit) : bibliography;
	// convert to ParsedItem
	return latestEntries.map((entry) => {
		const { bibtex } = entry;
		const parsedBibTex = parseBibTex(bibtex);
		const convertedBibTex = convertToParsedItems(parsedBibTex)[0];
		return {
			...convertedBibTex,
			...entry,
			slug: createSlug(convertedBibTex.title, convertedBibTex.year)
		};
	});
};

const createSlug = (title: string, year: string): string => {
	const slug = `${title}-${year}`.toLowerCase().replace(/[^a-z0-9]/g, '-');
	return slug;
};
