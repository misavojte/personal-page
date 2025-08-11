import type { RequestHandler } from '@sveltejs/kit';
import { domain } from '$lib/data/domain';
import { locales, baseLocale } from '../../i18n/i18n-util';
import { getLatestPublications } from '$lib/service/bibliographyService';
import { eventsArray } from '$lib/data/events';
import { getLatestResearchProjects } from '$lib/service/researchProjectsService';

type Locale = (typeof locales)[number];

const ensureTrailingSlash = (url: string): string => (url.endsWith('/') ? url : `${url}/`);

const withLocalePrefix = (path: string, locale: Locale): string => {
	const normalized = path.replace(/^\/+/, '').replace(/\/+$/, '');
	if (locale === baseLocale) {
		return ensureTrailingSlash(`/${normalized}`.replace(/^\/$/, '/'));
	}
	const prefixed = normalized ? `/${locale}/${normalized}` : `/${locale}`;
	return ensureTrailingSlash(prefixed);
};

const absoluteUrl = (path: string): string =>
	ensureTrailingSlash(`${domain}${path.startsWith('/') ? path : `/${path}`}`);

const isoDate = (date: Date) => date.toISOString().split('T')[0];
const todayIso = isoDate(new Date());

export const GET: RequestHandler = async () => {
	// Static listing pages
	const staticPages = [
		'',
		'bibliography',
		'conferences',
		'conferences/outputs',
		'research-grants',
		'contact'
	];

	// Dynamic data
	const allPublications = getLatestPublications();
	const top3Slugs = new Set(getLatestPublications(3).map((p) => p.slug));
	const conferenceSlugs = eventsArray.map((e) => e.slug);
	const researchProjects = getLatestResearchProjects();

	type UrlEntry = { loc: string; lastmod?: string; changefreq?: string; priority?: string };
	const urlEntries: UrlEntry[] = [];

	for (const locale of locales) {
		// Static pages with priorities
		for (const p of staticPages) {
			const path = withLocalePrefix(p, locale as Locale);
			const priority =
				p === '' || p === 'bibliography' || p === 'contact'
					? '1.0'
					: p === 'research-grants'
						? '0.3'
						: '0.6';
			urlEntries.push({
				loc: path,
				lastmod: todayIso,
				changefreq: 'weekly',
				priority
			});
		}

		// Publications — all; last three higher priority
		for (const pub of allPublications) {
			const path = withLocalePrefix(`bibliography/${pub.slug}`, locale as Locale);
			urlEntries.push({
				loc: path,
				lastmod: isoDate(new Date(`${pub.year}-01-01`)),
				changefreq: 'yearly',
				priority: top3Slugs.has(pub.slug) ? '0.9' : '0.6'
			});
		}

		// Conferences — items
		for (const slug of conferenceSlugs) {
			const path = withLocalePrefix(`conferences/${slug}`, locale as Locale);
			urlEntries.push({ loc: path, changefreq: 'yearly', priority: '0.5' });
		}

		// Research grants — lowest
		for (const proj of researchProjects) {
			const path = withLocalePrefix(`research-grants/${proj.slug}`, locale as Locale);
			const last = proj.endDate === 'present' ? todayIso : isoDate(new Date(proj.endDate));
			urlEntries.push({ loc: path, lastmod: last, changefreq: 'monthly', priority: '0.3' });
		}
	}

	const urlset =
		`<?xml version="1.0" encoding="UTF-8"?>\n` +
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
		urlEntries
			.map((u) => {
				const url = absoluteUrl(u.loc.startsWith('/') ? u.loc : `/${u.loc}`);
				const loc = encodeURI(url);
				const lastmod = u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : '';
				const changefreq = u.changefreq ? `<changefreq>${u.changefreq}</changefreq>` : '';
				const priority = u.priority ? `<priority>${u.priority}</priority>` : '';
				// hreflang alternates for all locales + x-default
				const alternates = locales
					.map((alt) => {
						const href = absoluteUrl(withLocalePrefix(u.loc, alt as Locale));
						return `<xhtml:link rel="alternate" hreflang="${alt}" href="${encodeURI(href)}" />`;
					})
					.concat(
						(() => {
							const hrefDefault = absoluteUrl(withLocalePrefix(u.loc, baseLocale));
							return `<xhtml:link rel="alternate" hreflang="x-default" href="${encodeURI(hrefDefault)}" />`;
						})()
					)
					.join('');
				return `  <url><loc>${loc}</loc>${alternates}${lastmod}${changefreq}${priority}</url>`;
			})
			.join('\n') +
		`\n</urlset>`;

	return new Response(urlset, {
		headers: {
			'Content-Type': 'application/xml; charset=utf-8',
			'Cache-Control': 'max-age=0, s-maxage=3600'
		}
	});
};

export const prerender = true;
