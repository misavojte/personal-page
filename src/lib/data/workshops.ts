import { withCzechNbsp } from '../utils/czechTypography';
type LangEntry = {
	en: string;
	cs: string;
};

export type WorkshopData = {
	title: LangEntry;
	description: LangEntry;
	authors: string[];
	role: 'presenter' | 'coauthor' | 'copresenter';
	dateFrom: string; // YYYY-MM-DD
	dateTo: string; // YYYY-MM-DD
	location: LangEntry;
	organizer?: LangEntry;
	lang: 'en' | 'cs';
	heldAt?: string; // slug of the parent conference event; absent = standalone
	linkToPublication?: string;
	doi?: string;
	issn?: string;
};

export class Workshop {
	title: LangEntry;
	description: LangEntry;
	authors: string[];
	role: 'presenter' | 'coauthor' | 'copresenter';
	dateFrom: string;
	dateTo: string;
	location: LangEntry;
	organizer?: LangEntry;
	lang: 'en' | 'cs';
	heldAt?: string;
	linkToPublication?: string;
	doi?: string;
	issn?: string;
	slug: string;

	constructor(data: WorkshopData) {
		this.title = data.title;
		this.description = data.description;
		this.authors = data.authors;
		this.role = data.role;
		this.dateFrom = data.dateFrom;
		this.dateTo = data.dateTo;
		this.location = data.location;
		this.organizer = data.organizer;
		this.lang = data.lang;
		this.heldAt = data.heldAt;
		this.linkToPublication = data.linkToPublication;
		this.doi = data.doi;
		this.issn = data.issn;
		this.slug = `${data.title.en}-${data.dateFrom}`
			.toLowerCase()
			.replace(/[^a-z0-9]+/g, '-')
			.replace(/^-|-$/g, '');
	}
}

export const workshops: Record<string, WorkshopData> = {
	ktu2025: {
		title: {
			en: 'The application possibilities of eye-tracking technologies in education, cartography, and the analysis of interactive maps',
			cs: 'Možnosti využití eye-trackingových technologií ve vzdělávání, kartografii a analýze interaktivních map'
		},
		description: {
			en: 'Three-day international workshop hosted at the Faculty of Social Sciences, Arts and Humanities at Kaunas University of Technology (KTU), led by researchers from Palacký University Olomouc. The programme covered eye-tracking applications in education, cartography, and interactive-map analysis: innovative data analysis tools (GazePlotter, ScanGraph, EyetRack, ET2Spatial, BiSigma Software Suite), comparison of professional and low-cost eye-trackers, hands-on experiments with Tobii Pro Glasses 3 and Pupil Labs, and a showcase of student research projects (Covid dashboards, visual-analytics tools, weather web maps, gaze-controlled maps).',
			cs: 'Třídenní mezinárodní workshop na Fakultě sociálních, humanitních a uměleckých věd Kaunaské technické univerzity (KTU), vedený výzkumníky z Univerzity Palackého v Olomouci. Program pokryl využití eye-trackingových technologií ve vzdělávání, kartografii a analýze interaktivních map: inovativní nástroje pro analýzu dat (GazePlotter, ScanGraph, EyetRack, ET2Spatial, BiSigma Software Suite), porovnání profesionálních a levných eye-trackerů, praktické experimenty s brýlemi Tobii Pro Glasses 3 a Pupil Labs a přehlídku studentských výzkumných projektů (Covid dashboardy, vizuálně-analytické nástroje, webové mapové služby pro počasí, mapy ovládané pohledem).'
		},
		authors: ['Stanislav Popelka', 'Markéta Beitlová', 'Tomáš Vaníček', 'Michaela Vojtechovska'],
		role: 'copresenter',
		dateFrom: '2025-10-06',
		dateTo: '2025-10-08',
		location: {
			en: 'Kaunas, Lithuania',
			cs: 'Kaunas, Litva'
		},
		organizer: {
			en: 'Kaunas University of Technology',
			cs: 'Kaunaská technická univerzita'
		},
		lang: 'en'
	},
	zLaboratoreCAL25: {
		title: {
			en: 'From the lab to the field: eye-tracking glasses for evaluation and interaction in cartography',
			cs: 'Z laboratoře do terénu: Eye-trackingové brýle pro evaluaci a interakci v kartografii'
		},
		description: {
			en: 'Two-part workshop on mobile eye-tracking in cartography. The first part covered field evaluation with Tobii Pro Glasses 3, from calibration and data collection over a physical map to processing in Tobii Pro Lab and visualisation in GazePlotter. The second part presented real-time interaction scenarios with Pupil Labs Neon, in which gaze becomes an interaction modality, enabling multi-user gaze sharing over a large-format map using AprilTag markers at the edges of the map.',
			cs: 'Dvoudílný workshop o mobilním eye-trackingu v kartografii. První část se věnovala evaluaci v terénu pomocí brýlí Tobii Pro Glasses 3, od kalibrace a sběru dat nad fyzickou mapou přes zpracování v Tobii Pro Lab až po vizualizaci v GazePlotteru. Druhá část představila interaktivní scénáře v reálném čase s brýlemi Pupil Labs Neon, ve kterých eye-trackingová data fungují jako interakční modalita a umožňují sdílení pohledu více uživatelů nad velkoformátovou mapou pomocí značek AprilTag umístěných u okrajů mapy.'
		},
		authors: ['Michaela Vojtechovska', 'Stanislav Popelka'],
		role: 'copresenter',
		dateFrom: '2025-09-10',
		dateTo: '2025-09-10',
		location: {
			en: 'Brno, Czechia',
			cs: 'Brno, Česko'
		},
		lang: 'cs',
		heldAt: '26.-kk'
	},
	develexCal24: {
		title: {
			en: 'Introduction to the current state of dyslexia intervention, the possibilities of eye-tracking technology and the needs of target users',
			cs: 'Úvod do současného stavu intervence dyslexie, možností eye-trackingových technologií a potřeb cílových uživatelů'
		},
		description: {
			en: 'Introduction to the DeveLex system, a comprehensive eye-tracking-based platform for dyslexia intervention built around adaptability, scalability, and interactivity. The workshop presented the underlying principles, demonstrated practical eye-tracking applications, and opened a discussion on the needs of dyslexic children, parents, libraries and counselling centres.',
			cs: 'Představení systému DeveLex, komplexní platformy pro intervenci dyslexie založené na sledování pohybu očí, postavené na principech adaptability, škálovatelnosti a interaktivity. Workshop představil základní principy systému, prakticky předvedl možnosti eye-trackingu a otevřel diskuzi o potřebách dyslektických dětí, rodičů, knihoven a poradenských center.'
		},
		authors: [
			'Čeněk Šašinka',
			'Nicol Dostálová',
			'Michaela Vojtechovska',
			'Kateřina Jochecová',
			'David Košatka',
			'Stanislav Ježek',
			'Petra Pátková Daňsová'
		],
		role: 'copresenter',
		dateFrom: '2024-05-16',
		dateTo: '2024-05-16',
		location: {
			en: 'Olomouc, Czechia',
			cs: 'Olomouc, Česko'
		},
		lang: 'en',
		heldAt: 'cal-24'
	},
	possibilitiesCal24: {
		title: {
			en: 'Possibilities of Eye-tracking Data Visualization and Analyses',
			cs: 'Možnosti vizualizace a analýzy dat ze sledování pohybu očí'
		},
		description: {
			en: 'Hands-on introduction to eye-tracking technology and its use for analysing behaviour in response to visual stimuli. The workshop covered foundational principles, demonstrated cartographic case studies, and introduced three tools developed at Palacký University Olomouc (GazePlotter for visualising the distribution of attention, ScanGraph for scanpath comparison and the new eyetRack R package featuring recurrence quantification analysis) as well as the compositional data analysis (CoDA) method.',
			cs: 'Praktický úvod do eye-trackingových technologií a jejich využití pro analýzu chování při interakci s vizuálními podněty. Workshop pokryl základní principy, představil kartografické případové studie a tři nástroje vyvinuté na Univerzitě Palackého v Olomouci (GazePlotter pro vizualizaci distribuce pozornosti, ScanGraph pro porovnávání scanpathů a nový R balíček eyetRack využívající rekurentní kvantifikační analýzu) a také metodu kompoziční analýzy dat (CoDA).'
		},
		authors: ['Stanislav Popelka', 'Kamila Fačevicová', 'Michaela Vojtechovska'],
		role: 'copresenter',
		dateFrom: '2024-05-17',
		dateTo: '2024-05-17',
		location: {
			en: 'Olomouc, Czechia',
			cs: 'Olomouc, Česko'
		},
		lang: 'en',
		heldAt: 'cal-24'
	}
};

// Czech typesetting: one-letter words bind to the next word
withCzechNbsp(workshops);

export const workshopsArray = Object.keys(workshops)
	.map((key) => new Workshop(workshops[key]))
	.sort((a, b) => (a.dateFrom < b.dateFrom ? 1 : a.dateFrom > b.dateFrom ? -1 : 0));
