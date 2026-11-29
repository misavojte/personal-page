import { withCzechNbsp } from '../utils/czechTypography';
type LangEntry = {
	en: string;
	cs: string;
};

export type AwardData = {
	name: LangEntry;
	awardingBody: LangEntry;
	category?: LangEntry;
	position: LangEntry; // free text per locale, e.g., "Winner" / "Vítězství", "1st place" / "1. místo"
	year: string;
	forWork: LangEntry;
	coRecipients?: string[];
	announcementUrl?: string;
};

export class Award {
	name: LangEntry;
	awardingBody: LangEntry;
	category?: LangEntry;
	position: LangEntry;
	year: string;
	forWork: LangEntry;
	coRecipients?: string[];
	announcementUrl?: string;
	slug: string;

	constructor(data: AwardData) {
		this.name = data.name;
		this.awardingBody = data.awardingBody;
		this.category = data.category;
		this.position = data.position;
		this.year = data.year;
		this.forWork = data.forWork;
		this.coRecipients = data.coRecipients;
		this.announcementUrl = data.announcementUrl;
		this.slug = `${data.name.en}-${data.position.en}-${data.year}`
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-|-$/g, '');
	}
}

const POSITION_PRIORITY: Record<string, number> = {
	winner: 0,
	'1st place': 1,
	'2nd place': 2,
	'3rd place': 3,
	nomination: 4
};

function positionRank(position: string): number {
	return POSITION_PRIORITY[position.toLowerCase()] ?? 99;
}

export const awards: Record<string, AwardData> = {
	mapaRoku2025: {
		name: { en: 'Map of the Year 2025', cs: 'Mapa roku 2025' },
		awardingBody: {
			en: 'Czech Cartographic Society',
			cs: 'Kartografická společnost ČR'
		},
		category: {
			en: 'Cartographic Achievement',
			cs: 'Kartografický počin'
		},
		position: { en: 'Winner', cs: 'Vítězství' },
		year: '2025',
		forWork: {
			en: 'Kartografové v rozjezdu',
			cs: 'Kartografové v rozjezdu'
		},
		coRecipients: ['Gabriela Godišková', 'Dajana Snopková', 'Markéta Beitlová']
	},
	gisacek2023: {
		name: { en: 'GISáček 2023', cs: 'GISáček 2023' },
		awardingBody: {
			en: 'VSB – Technical University of Ostrava',
			cs: 'Vysoká škola báňská – Technická univerzita Ostrava'
		},
		category: { en: 'MSc category', cs: 'Magisterská kategorie' },
		position: { en: '1st place', cs: '1. místo' },
		year: '2023',
		forWork: {
			en: 'GazePlotter, a tool for generating sequence charts from eye-tracking data (MSc thesis)',
			cs: 'GazePlotter, nástroj pro generování sekvenčních grafů z eye-trackingových dat (diplomová práce)'
		}
	},
	cenaDekana2023: {
		name: {
			en: 'Dean\'s Prize 2023',
			cs: 'Cena děkana 2023'
		},
		awardingBody: {
			en: 'Faculty of Science, Palacký University Olomouc',
			cs: 'Přírodovědecká fakulta Univerzity Palackého v Olomouci'
		},
		category: {
			en: 'MSc category, Earth Sciences section',
			cs: 'Magisterská kategorie, sekce Vědy o Zemi'
		},
		position: { en: '2nd place', cs: '2. místo' },
		year: '2023',
		forWork: {
			en: 'GazePlotter, a tool for generating sequence charts from eye-tracking data (MSc thesis)',
			cs: 'GazePlotter, nástroj pro generování sekvenčních grafů z eye-trackingových dat (diplomová práce)'
		}
	},
	mapaRoku2023: {
		name: { en: 'Map of the Year 2023', cs: 'Mapa roku 2023' },
		awardingBody: {
			en: 'Czech Cartographic Society',
			cs: 'Kartografická společnost ČR'
		},
		category: {
			en: 'Student Cartographic Works',
			cs: 'Studentské kartografické práce'
		},
		position: { en: 'Nomination', cs: 'Nominace' },
		year: '2023',
		forWork: {
			en: 'GazePlotter, a tool for generating sequence charts from eye-tracking data (MSc thesis)',
			cs: 'GazePlotter, nástroj pro generování sekvenčních grafů z eye-trackingových dat (diplomová práce)'
		}
	}
};

// Czech typesetting: one-letter words bind to the next word
withCzechNbsp(awards);

export const awardsArray = Object.keys(awards)
	.map((key) => new Award(awards[key]))
	.sort((a, b) => {
		if (a.year !== b.year) return a.year < b.year ? 1 : -1;
		return positionRank(a.position.en) - positionRank(b.position.en);
	});
