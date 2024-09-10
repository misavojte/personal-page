import { Breadcrumb } from 'flowbite-svelte';
import type { BaseTranslation } from '../i18n-types';

const en = {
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
	},
	bibliography: {
		title: 'Bibliography',
		item: {
			detail: 'Publication detail',
			abstract: 'Abstract',
			authors: 'Authors',
			year: 'Year',
			journal: 'Journal',
			links: 'Links to the full text',
			originalSource: 'Original source'
		}
	}
} satisfies BaseTranslation;

export default en;
