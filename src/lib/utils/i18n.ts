import type { Locales } from '../../i18n/i18n-types';

export function pickLocale<T extends Record<'en' | 'cs', string>>(obj: T, locale: Locales): string {
	return obj[locale];
}
