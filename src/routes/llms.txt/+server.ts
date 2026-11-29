import type { RequestHandler } from '@sveltejs/kit';
import { domain } from '$lib/data/domain';
import { personal } from '$lib/data/personal';
import { email, orcid, googleScholar, researchGate, github, linkedin } from '$lib/data/socials';
import { bibliography } from '$lib/data/bibliography';
import { software } from '$lib/data/software';
import { eventsArray } from '$lib/data/events';
import { getResearchItems, researchItemTypes } from '$lib/service/researchItemsService';
import { getLatestPublications } from '$lib/service/bibliographyService';
import { researchPaths } from '$lib/utils/researchPaths';
import { i18nObject } from '../../i18n/i18n-util';
import { loadLocale } from '../../i18n/i18n-util.sync';

// llms.txt (https://llmstxt.org): a plain-text map of the site for LLMs and AI agents.
// Everything about the person comes from the same data and texts as the website,
// so changing a position, the hero text or a pinned output updates this file on the next build.

loadLocale('en');
const LL = i18nObject('en');

const absolute = (href: string) => (href.startsWith('http') ? href : `${domain}${href}`);
const link = (title: string, href: string) => (href ? `[${title}](${absolute(href)})` : title);
const sentence = (text: string) => text.trim().replace(/\.$/, '') + '.';

// Who she is: the home page hero
const header = () =>
	[
		`# ${personal.name.en}`,
		`> ${LL.hero.subtitle()}, ${LL.hero.affiliation()}.`,
		`In her own words: "${LL.hero.summary()}"`
	].join('\n\n');

// Positions and studies
const positions = () => {
	const roles = personal.affiliations.map(
		(a) => `- ${a.role.en}, ${link(a.title.en, a.url)}`
	);
	const studies = personal.education.map((e) => {
		const period =
			e.period.from === e.period.to ? e.period.from : `${e.period.from}–${e.period.to}`;
		const thesis = e.type === 'erasmus' ? e.description.en : `thesis "${e.title.en}"`;
		return `- ${e.degree.en} in ${e.field.en}, ${link(e.at.en, e.at.url)} (${period}): ${thesis}`;
	});
	return `## Positions\n\n${roles.join('\n')}\n\n## Education\n\n${studies.join('\n')}`;
};

// Highlights: the same pinned items as on the home page (marked `featured`, otherwise the newest)
const highlights = () => {
	const publications = getLatestPublications().filter((p) =>
		['journal-article', 'conference-paper'].includes(p.type)
	);
	const pub = publications.find((p) => p.featured) ?? publications[0];
	const sw = software.find((s) => s.featured) ?? software[0];
	const event = eventsArray.find((e) => e.featured) ?? eventsArray[0];
	const lines = [
		pub &&
			`- Selected publication: ${link(pub.title.en, researchPaths.publication(pub.slug))} (${pub.journal}, ${pub.year})`,
		sw && `- Main software: ${link(sw.name, researchPaths.software(sw.slug))}: ${sentence(sw.description.en)}`,
		event &&
			`- Selected conference: ${link(event.title.en, researchPaths.conference(event.slug))} (${event.location.en}, ${event.dateFrom.slice(0, 4)})`
	].filter(Boolean);

	// Counts per category, computed like the research page
	const items = getResearchItems('en');
	const counts = researchItemTypes
		.map((t) => ({ t, n: items.filter((i) => i.type === t).length }))
		.filter(({ n }) => n > 0)
		.map(({ t, n }) => `${LL.research.filters[t]()}: ${n}`);

	return `## Highlights\n\n${lines.join('\n')}\n- In total: ${counts.join(', ')}`;
};

const profile = () =>
	`## Profile

- ${link('Home', '/')}: overview, selected outputs and contact
- ${link(LL.research.title(), researchPaths.root)}: all research outputs in one list
- ${link('CV', '/cv/')}: education, positions, teaching and full record
- E-mail: ${email}
- [ORCID](${orcid}), [Google Scholar](${googleScholar}), [ResearchGate](${researchGate}), [GitHub](${github}), [LinkedIn](${linkedin})

Her name is also written with diacritics as ${personal.name.cs}. Czech versions of all pages are under /cs/. The lists below include every output on this website. Publication pages also contain the abstract, main contributions and a Q&A summary, which helps with papers behind a paywall.`;

const describePublication = (id: number | undefined) => {
	const pub = bibliography.find((p) => p.id === id);
	if (!pub) return '';
	const doi = pub.doi ? ` DOI: ${pub.doi}.` : '';
	return ` Authors: ${pub.authors.join(', ')}. ${sentence(pub.description.en)}${doi}`;
};

// All outputs, grouped like the filters on the research page
const outputs = () => {
	const items = getResearchItems('en');
	return researchItemTypes
		.map((type) => {
			const ofType = items.filter((i) => i.type === type);
			if (ofType.length === 0) return '';
			const lines = ofType.map((item) => {
				const extra = type === 'publications' ? describePublication(item.publicationId) : '';
				return `- ${link(item.title, item.href)} (${item.year}): ${sentence(item.meta)}${extra}`;
			});
			return `## ${LL.research.filters[type]()}\n\n${lines.join('\n')}`;
		})
		.filter(Boolean)
		.join('\n\n');
};

export const GET: RequestHandler = () => {
	const body = [header(), positions(), highlights(), profile(), outputs()].join('\n\n') + '\n';
	return new Response(body, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' }
	});
};

export const prerender = true;
