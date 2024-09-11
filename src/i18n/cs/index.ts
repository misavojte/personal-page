import type { Translation } from '../i18n-types';

const cs = {
	branding: {
		title: 'Vojtěchovská',
		subtitle: 'Eye-tracking & kartografie'
	},
	footer: {
		text: '© 2021 Vojtěchovská. Všechna práva vyhrazena.'
	},
	hero: {
		title: 'Michaela Vojtěchovská',
		subtitle:
			'Výzkumnice a programátorka v oblasti kognitivních věd se zaměřením na eye-tracking a interakci s aplikacemi pomocí zraku'
	},
	bibliography: {
		title: 'Bibliografie',
		item: {
			detail: 'Detail publikace',
			abstract: 'Abstrakt',
			authors: 'Autoři',
			year: 'Rok',
			journal: 'Časopis',
			links: 'Odkazy na plný text',
			originalSource: 'Původní zdroj'
		}
	}
} satisfies Translation;

export default cs;
