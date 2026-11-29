// Define custom type for breadcrumb items
export interface BreadcrumbItem {
	label: string;
	href?: string;
}

/**
 * The imprint of an item page: a few short lines under the title, like the title page of a book
 * (where it was published, when, by whom). Parts marked `italic` are titles of journals;
 * parts with `href` are links. `names` is the author line, with my own name set in ink.
 */
export interface ImprintPart {
	text: string;
	italic?: boolean;
	href?: string;
}
export interface Imprint {
	lines: ImprintPart[][];
	names?: { name: string; me: boolean }[];
}

// Define page metadata structure
export interface PageMetadata {
	title: string; // Mandatory title for all pages
	breadcrumbName?: string; // Optional alternative name to use in breadcrumbs
	description?: string; // Optional meta description
	canonical?: string; // Optional canonical URL override
}
