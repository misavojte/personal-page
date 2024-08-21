import type { BaseTranslation } from '../i18n-types';

const en = {
	// TODO: your translations go here
	HI: 'Hi {name:string}! Please leave a star if you like this project: https://github.com/ivanhofer/typesafe-i18n',
	branding: {
		title: 'Vojtechovska',
		subtitle: 'Eye-tracking & cartography'
	},
	footer: {
		text: '© 2021 Vojtechovska. All rights reserved.'
	},
	hero: {
		title: 'Michaela Vojtechovska',
		subtitle:
			'Researcher and software engineer in cognitive sciences with focus on eye-tracking and gaze-based interactions'
	}
} satisfies BaseTranslation;

export default en;
