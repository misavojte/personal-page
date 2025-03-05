import type { PageLoad } from './$types';

export const prerender = true;

export const load: PageLoad = async ({ parent }) => {
	const { locale } = await parent();

	// These strings will be replaced with the right translations when rendered
	const notFound = locale === 'en' ? 'Page Not Found' : 'Stránka nenalezena';

	return {
		pageTitle: notFound,
		breadcrumbs: [{ label: 'Home', href: '/' }, { label: notFound }]
	};
};
