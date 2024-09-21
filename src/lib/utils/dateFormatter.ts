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
