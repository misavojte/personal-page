import type { LangEntry } from './bibliography';

type ResearchProjectBase = {
	name: LangEntry;
	shortDescription: LangEntry;
	description: LangEntry; // full description of the project
	identificationNumber: string;
	// Project timeline
	startDate: string; // YYYY-MM-DD format
	endDate: string | 'present'; // YYYY-MM-DD format or 'present' for ongoing projects
	// Funding information
	fundingAgency: LangEntry; // e.g., "GA ČR", "TA ČR", etc.
	// Organization info
	organizationName: LangEntry;
	organizationUrl?: string;
	// My involvement metadata
	myRole: {
		title: LangEntry; // role title
		description: LangEntry; // detailed description of my role
		type: 'internal' | 'external'; // whether I worked internally within the organization or as an external collaborator
		startDate: string; // YYYY-MM-DD when I started on the project
		endDate: string | 'present'; // YYYY-MM-DD when I finished, or 'present' if ongoing
	};
	// Related resources
	relatedPublications?: number[]; // IDs of related publications
	projectUrl?: string;
	projectImageUrl?: string;
};

export type ResearchProject = ResearchProjectBase & {
	id: number;
};

// Example research projects
export const researchProjects: ResearchProject[] = [
	{
		id: 1,
		name: {
			en: 'Eye-Tracking for Map Interaction',
			cs: 'Eye-Tracking pro interakci s mapou'
		},
		shortDescription: {
			en: 'GA ČR funded research on developing gaze-based interactions for digital maps',
			cs: 'Výzkum financovaný GA ČR zaměřený na vývoj interakcí založených na pohledu pro digitální mapy'
		},
		description: {
			en: 'This research project, funded by the Czech Science Foundation (GA ČR), focuses on developing innovative ways to interact with digital maps using eye-tracking technology. The project explores how user gaze data can be leveraged to enhance the user experience when interacting with cartographic visualizations, including automatic zooming, interest-based information display, and attention-aware adaptations.',
			cs: 'Tento výzkumný projekt financovaný Grantovou agenturou České republiky (GA ČR) se zaměřuje na vývoj inovativních způsobů interakce s digitálními mapami pomocí technologie eye-trackingu. Projekt zkoumá, jak lze využít data o pohledu uživatele k vylepšení uživatelského zážitku při interakci s kartografickými vizualizacemi, včetně automatického zoomování, zobrazování informací na základě zájmu a adaptací reagujících na pozornost.'
		},
		identificationNumber: 'GA ČR 21-30571S',
		fundingAgency: {
			en: 'Czech Science Foundation (GA ČR)',
			cs: 'Grantová agentura České republiky (GA ČR)'
		},
		startDate: '2021-01-15',
		endDate: '2023-12-31',
		organizationName: {
			en: 'Palacky University Olomouc',
			cs: 'Univerzita Palackého v Olomouci'
		},
		myRole: {
			title: {
				en: 'Lead Researcher and Developer',
				cs: 'Hlavní výzkumník a vývojář'
			},
			description: {
				en: 'As the Lead Researcher, I was responsible for designing and implementing the eye-tracking integration with web-based map applications, conducting user studies, and analyzing gaze data patterns. I worked directly with the cartography team to develop novel interaction methods using gaze as an input modality.',
				cs: 'Jako hlavní výzkumník jsem byla zodpovědná za návrh a implementaci integrace eye-trackingu s webovými mapovými aplikacemi, provádění uživatelských studií a analýzu vzorců dat pohledu. Pracovala jsem přímo s kartografickým týmem na vývoji nových metod interakce využívajících pohled jako vstupní modalitu.'
			},
			type: 'internal',
			startDate: '2021-01-15',
			endDate: '2023-12-31'
		},
		projectUrl: 'https://example.com/eye-tracking-maps'
	},
	{
		id: 2,
		name: {
			en: 'Cognitive Load Assessment in Map Reading',
			cs: 'Hodnocení kognitivní zátěže při čtení map'
		},
		shortDescription: {
			en: 'TA ČR funded research using eye-tracking metrics to evaluate cognitive load during map tasks',
			cs: 'Výzkum financovaný TA ČR využívající metriky eye-trackingu k hodnocení kognitivní zátěže během mapových úloh'
		},
		description: {
			en: 'This project, supported by the Technology Agency of the Czech Republic (TA ČR), investigates how eye-tracking metrics can be used to assess cognitive load during different map reading and navigation tasks. By analyzing pupil dilation, fixation patterns, and saccade behavior, we aim to develop models that can predict when users are experiencing high cognitive load, allowing for adaptive interfaces that can adjust complexity based on user state.',
			cs: 'Tento projekt podpořený Technologickou agenturou České republiky (TA ČR) zkoumá, jak lze použít metriky sledování očí k posouzení kognitivní zátěže během různých úloh čtení map a navigace. Analýzou dilatace zornic, vzorců fixace a chování sakád se snažíme vyvinout modely, které mohou předpovědět, kdy uživatelé zažívají vysokou kognitivní zátěž, což umožňuje adaptivní rozhraní, která mohou upravit složitost na základě stavu uživatele.'
		},
		identificationNumber: 'TA ČR TJ04000464',
		fundingAgency: {
			en: 'Technology Agency of the Czech Republic (TA ČR)',
			cs: 'Technologická agentura České republiky (TA ČR)'
		},
		startDate: '2020-09-01',
		endDate: '2023-08-31',
		organizationName: {
			en: 'Masaryk University Brno',
			cs: 'Masarykova univerzita v Brně'
		},
		myRole: {
			title: {
				en: 'Co-investigator and Eye-Tracking Specialist',
				cs: 'Spoluřešitel a specialista na Eye-Tracking'
			},
			description: {
				en: 'As a Co-investigator and Eye-Tracking Specialist, I designed the experimental protocol, developed the testing software, and led the analysis of eye-tracking data to identify cognitive load indicators. I joined this project as an external collaborator from Palacky University, providing my expertise in eye-tracking methodologies.',
				cs: 'Jako spoluřešitel a specialista na Eye-Tracking jsem navrhla experimentální protokol, vyvinula testovací software a vedla analýzu dat ze sledování očí k identifikaci indikátorů kognitivní zátěže. K tomuto projektu jsem se připojila jako externí spolupracovník z Univerzity Palackého, poskytující mé odborné znalosti v metodologii eye-trackingu.'
			},
			type: 'external',
			startDate: '2021-02-01',
			endDate: '2023-06-30'
		},
		relatedPublications: [1, 2]
	}
];
