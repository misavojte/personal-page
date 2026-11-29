/**
 * Imprints of item pages: the short lines under the title that say where, when and by whom,
 * like the title page of a book. They replace the old fact tables. Built in the page loaders,
 * because the page head is drawn by the layout.
 */
import type { Imprint, ImprintPart } from '$lib/types';
import type { TranslationFunctions } from '../../i18n/i18n-types';
import type { BibliographyItemParsed } from './bibliographyService';
import type { EventDetail } from '$lib/data/events';
import type { Workshop } from '$lib/data/workshops';
import type { SoftwareItem } from '$lib/data/software';
import type { ResearchProjectParsed } from './researchProjectsService';
import { dateSpanFormatter, monthYearFormatter } from '$lib/utils/dateFormatter';

type Lang = 'en' | 'cs';

const isMe = (name: string) => /Vojt[eě]chovsk[aá]/.test(name);

/** "Michaela Vojtechovska" -> "M. Vojtechovska" */
export const shortName = (full: string) => {
	const [first, ...rest] = full.trim().split(' ');
	return rest.length ? `${first[0]}. ${rest.join(' ')}` : first;
};

export const authorNames = (authors: string[]) =>
	authors.map((a) => ({ name: shortName(a), me: isMe(a) }));

/** The language of the item, said only when it differs from the language of the page */
const language = (itemLang: Lang, pageLang: Lang, LL: TranslationFunctions): ImprintPart[] =>
	itemLang === pageLang ? [] : [{ text: `. ${LL.research.inLanguage[itemLang]()}` }];

export function publicationImprint(
	p: BibliographyItemParsed,
	lang: Lang,
	LL: TranslationFunctions
): Imprint {
	const kind =
		p.type === 'journal-article'
			? LL.bibliography.item.journalArticleIn()
			: LL.bibliography.item.conferencePaperIn();
	return {
		lines: [
			[
				{ text: `${kind} ` },
				{ text: p.journal, italic: true },
				{ text: `, ${p.year}` },
				...language(p.lang, lang, LL)
			]
		],
		names: p.shortAuthors.map((a) => ({ name: a.name, me: a.isMe }))
	};
}

export function eventImprint(e: EventDetail, lang: Lang, LL: TranslationFunctions): Imprint {
	return {
		lines: [
			[
				{ text: `${e.location[lang]}, ${dateSpanFormatter(e.dateFrom, e.dateTo, lang)}` },
				...language(e.lang, lang, LL)
			]
		]
	};
}

export function workshopImprint(w: Workshop, lang: Lang, LL: TranslationFunctions): Imprint {
	return {
		lines: [
			[
				{ text: `${w.location[lang]}, ${dateSpanFormatter(w.dateFrom, w.dateTo, lang)}` },
				...language(w.lang, lang, LL)
			],
			...(w.organizer ? [[{ text: w.organizer[lang] }]] : [])
		],
		names: authorNames(w.authors)
	};
}

export function projectImprint(
	p: ResearchProjectParsed,
	lang: Lang,
	LL: TranslationFunctions
): Imprint {
	const end = (d: string) =>
		d === 'present' ? LL.education.present() : monthYearFormatter(d, lang);
	return {
		lines: [
			[{ text: p.fundingAgency[lang] }],
			[{ text: `${p.identificationNumber}, ${monthYearFormatter(p.startDate, lang)} – ${end(p.endDate)}` }],
			[{ text: p.organizationName[lang], href: p.organizationUrl }]
		]
	};
}

export function softwareImprint(s: SoftwareItem, LL: TranslationFunctions): Imprint {
	const status = s.active ? LL.research.software.active() : LL.research.software.inactive();
	const source = s.openSource
		? LL.research.software.openSource()
		: s.closedForNow
			? LL.research.software.closedForNow()
			: LL.research.software.closedSource();
	return {
		lines: [[{ text: `${LL.research.software.sinceYear(s.since)}. ${status}. ${source}.` }]]
	};
}
