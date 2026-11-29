/**
 * Date formatter from the YYYY-MM-DD format to either Czech or English format
 */

export const dateFormatter = (date: string, locale: 'cs' | 'en') => {
	const [year, month, day] = date.split('-').map(Number);

	if (isNaN(year) || isNaN(month) || isNaN(day)) {
		throw new Error('Invalid date format. Expected format is YYYY-MM-DD.');
	}

	const monthNames = {
		cs: [
			'ledna',
			'února',
			'března',
			'dubna',
			'května',
			'června',
			'července',
			'srpna',
			'září',
			'října',
			'listopadu',
			'prosince'
		],
		en: [
			'January',
			'February',
			'March',
			'April',
			'May',
			'June',
			'July',
			'August',
			'September',
			'October',
			'November',
			'December'
		]
	};

	if (locale === 'cs') {
		// Czech format: 16. května 2024
		return `${day}. ${monthNames.cs[month - 1]} ${year}`;
	} else if (locale === 'en') {
		// English format: May 16th, 2024
		const ordinalSuffix = (n: number) => {
			if (n >= 11 && n <= 13) return 'th';
			switch (n % 10) {
				case 1:
					return 'st';
				case 2:
					return 'nd';
				case 3:
					return 'rd';
				default:
					return 'th';
			}
		};

		return `${monthNames.en[month - 1]} ${day}${ordinalSuffix(day)}, ${year}`;
	} else {
		throw new Error('Unsupported locale. Please use "cs" for Czech or "en" for English.');
	}
};

/** "10.–12. září 2025"-style range; a single date when both days are the same */
export const dateRangeFormatter = (from: string, to: string, locale: 'cs' | 'en') =>
	from === to
		? dateFormatter(from, locale)
		: `${dateFormatter(from, locale)} – ${dateFormatter(to, locale)}`;

/**
 * A short span of days as a book would print it:
 * "8–11 September 2026", "30 May – 2 June 2026" / "8.–11. září 2026", "30. května – 2. června 2026"
 */
export const dateSpanFormatter = (from: string, to: string, locale: 'cs' | 'en') => {
	const [y1, m1, d1] = from.split('-').map(Number);
	const [y2, m2, d2] = to.split('-').map(Number);
	const cs = locale === 'cs';
	const months = cs ? monthsGenitiveCs : monthsNominative.en;
	const day = (d: number) => (cs ? `${d}.` : `${d}`);
	const full = (y: number, m: number, d: number) => `${day(d)} ${months[m - 1]} ${y}`;

	if (from === to) return full(y1, m1, d1);
	if (y1 === y2 && m1 === m2) return `${day(d1)}–${full(y2, m2, d2)}`;
	if (y1 === y2) return `${day(d1)} ${months[m1 - 1]} – ${full(y2, m2, d2)}`;
	return `${full(y1, m1, d1)} – ${full(y2, m2, d2)}`;
};

const monthsGenitiveCs = [
	'ledna',
	'února',
	'března',
	'dubna',
	'května',
	'června',
	'července',
	'srpna',
	'září',
	'října',
	'listopadu',
	'prosince'
];

const monthsNominative = {
	cs: [
		'leden',
		'únor',
		'březen',
		'duben',
		'květen',
		'červen',
		'červenec',
		'srpen',
		'září',
		'říjen',
		'listopad',
		'prosinec'
	],
	en: [
		'January',
		'February',
		'March',
		'April',
		'May',
		'June',
		'July',
		'August',
		'September',
		'October',
		'November',
		'December'
	]
};

/** "leden 2023" / "January 2023" from YYYY-MM-DD */
export const monthYearFormatter = (date: string, locale: 'cs' | 'en') => {
	const [year, month] = date.split('-').map(Number);
	return `${monthsNominative[locale][month - 1]} ${year}`;
};
