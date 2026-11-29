import type { RequestHandler } from '@sveltejs/kit';
import { domain } from '$lib/data/domain';
import { locales, baseLocale } from '../../i18n/i18n-util';
import { getLatestPublications } from '$lib/service/bibliographyService';
import { eventsArray } from '$lib/data/events';
import { workshopsArray } from '$lib/data/workshops';
import { software } from '$lib/data/software';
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
	const staticPages = ['', 'research'];

	// Dynamic data
	const allPublications = getLatestPublications();
	const top3Slugs = new Set(getLatestPublications(3).map((p) => p.slug));
	const conferenceSlugs = eventsArray.map((e) => e.slug);
	const researchProjects = getLatestResearchProjects();

	type UrlEntry = {
		path: string;
		locale: Locale;
		lastmod?: string;
		changefreq?: string;
		priority?: string;
	};
	const urlEntries: UrlEntry[] = [];

	const localeOrder: Locale[] = [
		baseLocale as Locale,
		...locales.filter((l) => l !== baseLocale)
	] as Locale[];

	for (const locale of localeOrder) {
		// Static pages with priorities
		for (const p of staticPages) {
			const priority =
				p === '' || p === 'research' ? '1.0' : '0.6';
			urlEntries.push({
				path: p,
				locale: locale as Locale,
				lastmod: todayIso,
				changefreq: 'weekly',
				priority
			});
		}

		// Publications — all; last three higher priority
		for (const pub of allPublications) {
			const path = `research/publications/${pub.slug}`;
			urlEntries.push({
				path,
				locale: locale as Locale,
				lastmod: isoDate(new Date(`${pub.year}-01-01`)),
				changefreq: 'yearly',
				priority: top3Slugs.has(pub.slug) ? '0.9' : '0.6'
			});
		}

		// Conferences — items
		for (const slug of conferenceSlugs) {
			const path = `research/conferences/${slug}`;
			urlEntries.push({ path, locale: locale as Locale, changefreq: 'yearly', priority: '0.5' });
		}

		// Workshops — items
		for (const w of workshopsArray) {
			const path = `research/workshops/${w.slug}`;
			urlEntries.push({
				path,
				locale: locale as Locale,
				lastmod: isoDate(new Date(w.dateTo)),
				changefreq: 'yearly',
				priority: '0.5'
			});
		}

		// Research grants — lowest
		// Software
		for (const sw of software) {
			urlEntries.push({
				path: `research/software/${sw.slug}`,
				locale: locale as Locale,
				changefreq: 'monthly',
				priority: '0.8'
			});
		}

		for (const proj of researchProjects) {
			const path = `research/projects/${proj.slug}`;
			const last = proj.endDate === 'present' ? todayIso : isoDate(new Date(proj.endDate));
			urlEntries.push({
				path,
				locale: locale as Locale,
				lastmod: last,
				changefreq: 'monthly',
				priority: '0.3'
			});
		}
	}

	const safeUrl = (u: string) => encodeURI(u).replace(/'/g, '%27');

	const urlset =
		`<?xml version="1.0" encoding="UTF-8"?>\n` +
		`<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
		urlEntries
			.map((u) => {
				const primaryPath = withLocalePrefix(u.path, u.locale);
				const url = absoluteUrl(primaryPath);
				const loc = safeUrl(url);
				const lastmod = u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : '';
				const changefreq = u.changefreq ? `<changefreq>${u.changefreq}</changefreq>` : '';
				const priority = u.priority ? `<priority>${u.priority}</priority>` : '';
				// hreflang alternates for all locales + x-default
				const alternateOrder: Locale[] = [
					baseLocale as Locale,
					...locales.filter((l) => l !== baseLocale)
				] as Locale[];
				const alternates = alternateOrder
					.map((alt) => {
						const href = absoluteUrl(withLocalePrefix(u.path, alt as Locale));
						return `<xhtml:link rel="alternate" hreflang="${alt}" href="${safeUrl(href)}" />`;
					})
					.concat(
						(() => {
							const hrefDefault = absoluteUrl(withLocalePrefix(u.path, baseLocale));
							return `<xhtml:link rel="alternate" hreflang="x-default" href="${safeUrl(hrefDefault)}" />`;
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
