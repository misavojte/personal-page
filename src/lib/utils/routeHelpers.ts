import type { PageMetadata } from '$lib/types';
import { validatePageMetadata } from '$lib/utils/pageMetadata';
import type { Locales } from '../../i18n/i18n-types';

export type ParentData = { locale: Locales; [key: string]: unknown };

export async function getParentLocale(
	parent: () => Promise<{ locale: string; [key: string]: unknown }>
): Promise<{
	parentData: ParentData;
	locale: Locales;
}> {
	const parentData = (await parent()) as ParentData;
	return { parentData, locale: parentData.locale };
}

export function findBySlug<T extends { slug: string }>(items: T[], slug: string): T | null {
	return items.find((i) => i.slug === slug) ?? null;
}

export function buildMetadata(args: {
	title: string;
	breadcrumbName: string;
	description: string;
}): PageMetadata {
	return validatePageMetadata(args);
}
