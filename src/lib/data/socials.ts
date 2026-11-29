export const github = 'https://github.com/misavojte/';
export const linkedin = 'https://linkedin.com/in/vojtechovska/';
export const researchGate = 'https://researchgate.net/profile/Michaela-Vojtechovska';
export const email = 'mail@vojtechovska.com';
export const orcid = 'https://orcid.org/0009-0003-6881-1758';
export const googleScholar = 'https://scholar.google.com/citations?user=9-3pXmMAAAAJ';
export const wikidata = 'https://www.wikidata.org/wiki/Q124651665';
export const scopusAuthorId = '59180818400';
export const wosResearcherId = 'LCD-9558-2024';

const filterOutHttps = (url: string) => url.replace('https://', '');

export const socials = [
	{
		label: 'Email',
		href: `mailto:${email}`,
		shortHref: email
	},
	{
		label: 'ResearchGate',
		href: researchGate,
		shortHref: filterOutHttps(researchGate)
	},
	{
		label: 'ORCID',
		href: orcid,
		shortHref: filterOutHttps(orcid)
	},
	{
		label: 'GitHub',
		href: github,
		shortHref: filterOutHttps(github)
	},
	{
		label: 'LinkedIn',
		href: linkedin,
		shortHref: filterOutHttps(linkedin)
	},
	{
		label: 'Bluesky',
		href: 'https://bsky.app/profile/vojtechovska.com',
		shortHref: 'bsky.app/profile/vojtechovska.com'
	},
	{
		label: 'Google Scholar',
		href: googleScholar,
		shortHref: filterOutHttps(googleScholar)
	}
] as const;
