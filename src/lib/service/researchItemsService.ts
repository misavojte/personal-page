import { getLatestPublications } from './bibliographyService';
import { getLatestResearchProjects } from './researchProjectsService';
import { eventsArray } from '$lib/data/events';
import { software } from '$lib/data/software';
import { awardsArray } from '$lib/data/awards';
import { workshopsArray } from '$lib/data/workshops';
import { researchPaths } from '$lib/utils/researchPaths';

export type ResearchItemType =
	| 'publications'
	| 'software'
	| 'conferences'
	| 'contributions'
	| 'awards'
	| 'projects'
	| 'workshops';

// Filter order on the research page
export const researchItemTypes: ResearchItemType[] = [
	'publications',
	'software',
	'conferences',
	'contributions',
	'awards',
	'projects',
	'workshops'
];

type Lang = 'en' | 'cs';

// Sub-filters for categories that support them (opened via the ⋮ column).
// Options in one group combine with OR, groups combine with AND.
// Selected sub-filters are stored as `${type}.${option}`, e.g. 'publications.firstAuthor'.
export type SubFilterOption = 'journalArticle' | 'conferencePaper' | 'firstAuthor' | 'international';
export type SubFilterGroup = { group: 'kind' | 'authorship' | 'venue'; options: SubFilterOption[] };

export const subFilters: Partial<Record<ResearchItemType, SubFilterGroup[]>> = {
	publications: [
		{ group: 'kind', options: ['journalArticle', 'conferencePaper'] },
		{ group: 'authorship', options: ['firstAuthor'] }
	],
	contributions: [
		{ group: 'authorship', options: ['firstAuthor'] },
		{ group: 'venue', options: ['international'] }
	]
};

export const subFilterKey = (type: ResearchItemType, option: SubFilterOption) =>
	`${type}.${option}`;

const ME = 'Michaela Vojtechovska';

export type ResearchItem = {
	type: ResearchItemType;
	title: string;
	meta: string; // one line under the title (venue, place, role…)
	year: string;
	href: string; // path without locale prefix, an absolute URL, or '' when there is nothing to open
	sortKey: string; // YYYY-MM-DD, newest first
	tags?: SubFilterOption[]; // matched by sub-filters
	publicationId?: number; // bibliography.ts id, for publications
};

const peerReviewedTypes = ['journal-article', 'conference-paper'];

/**
 * All research outputs as one list, newest first.
 * Hrefs are locale-less paths; wrap them with $LL.LINK() when rendering.
 */
export const getResearchItems = (l: Lang): ResearchItem[] => {
	const items: ResearchItem[] = [
		...getLatestPublications()
			.filter((p) => peerReviewedTypes.includes(p.type))
			.map((p) => ({
				type: 'publications' as const,
				title: p.title[l],
				meta: p.journal,
				year: String(p.year),
				href: researchPaths.publication(p.slug),
				publicationId: p.id,
				sortKey: `${p.year}-12-31`,
				tags: [
					p.type === 'journal-article' ? 'journalArticle' : 'conferencePaper',
					...(p.authors[0] === ME ? ['firstAuthor' as const] : [])
				] as SubFilterOption[]
			})),
		...software.map((s) => ({
			type: 'software' as const,
			title: s.name,
			meta: s.description[l],
			// Placed by the year development started, like projects by their start date
			year: String(s.since),
			href: researchPaths.software(s.slug),
			sortKey: `${s.since}-01-01`
		})),
		...eventsArray.map((e) => ({
			type: 'conferences' as const,
			title: e.title[l],
			meta: e.location[l],
			year: e.dateFrom.slice(0, 4),
			href: researchPaths.conference(e.slug),
			sortKey: e.dateFrom
		})),
		...eventsArray.flatMap((e) =>
			e.contributions.map((c) => ({
				type: 'contributions' as const,
				title: c.title[l],
				meta: c.eventTitle[l],
				year: c.date.slice(0, 4),
				href: researchPaths.conference(c.eventSlug),
				sortKey: c.date,
				tags: [
					...(c.authors[0] === ME ? ['firstAuthor' as const] : []),
					// Anything held outside Czechia counts as international
					...(!/czech/i.test(c.eventlocation.en) ? ['international' as const] : [])
				] as SubFilterOption[]
			}))
		),
		...awardsArray.map((a) => ({
			type: 'awards' as const,
			title: a.name[l],
			meta: `${a.position[l]} · ${a.awardingBody[l]}`,
			year: a.year,
			// Awards have no detail page; link to the announcement when there is one
			href: a.announcementUrl ?? '',
			sortKey: `${a.year}-12-31`
		})),
		...getLatestResearchProjects().map((p) => ({
			type: 'projects' as const,
			title: p.name[l],
			meta: p.myRole.title[l],
			// Placed by when I joined, not when the project started
			year: p.myRole.startDate.slice(0, 4),
			href: researchPaths.project(p.slug),
			sortKey: p.myRole.startDate
		})),
		...workshopsArray.map((w) => ({
			type: 'workshops' as const,
			title: w.title[l],
			meta: w.location[l],
			year: w.dateFrom.slice(0, 4),
			href: researchPaths.workshop(w.slug),
			sortKey: w.dateFrom
		}))
	];

	return items.sort((a, b) => (a.sortKey < b.sortKey ? 1 : a.sortKey > b.sortKey ? -1 : 0));
};

/** Does an item pass the sub-filters selected for its category? (`selected` holds type.option keys) */
export const matchesSubFilters = (item: ResearchItem, selected: string[]): boolean => {
	const groups = subFilters[item.type];
	if (!groups || selected.length === 0) return true;
	return groups.every((g) => {
		const chosen = g.options.filter((o) => selected.includes(subFilterKey(item.type, o)));
		return chosen.length === 0 || chosen.some((o) => item.tags?.includes(o));
	});
};
