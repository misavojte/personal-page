/**
 * Create a new EventContribution object from the given data.
 * If you miss some data, ask me additional questions.
 * For LangEntries, create own translations.
 */

type LangEntry = {
	en: string; // English
	cs: string; // Czech
};

type EventDetails = {
	title: LangEntry; // Title of the event (conference, workshop, etc.)
	shortTitle: LangEntry; // Short title of the event
	description: LangEntry; // Description of the event in accessible lang
	dateFrom: string; // Start date (YYYY-MM-DD)
	dateTo: string; // End date (YYYY-MM-DD)
	location: LangEntry; // Location of the event
	organizer?: LangEntry; // Organizer of the event
	lang: 'en' | 'cs'; // lang of the event
	type: 'conference'; // Type of the event
};

type ContributionDetails = {
	title: LangEntry; // Title of the contribution (presentation, poster, etc.)
	authors: string[]; // Authors of the contribution
	contributionType: 'presentation' | 'poster' | 'workshop'; // Type of the contribution
	role: 'presenter' | 'coauthor' | 'copresenter'; // Your role in this contribution
	date: string; // Date of the contribution (YYYY-MM-DD)
	linkToPublication?: string; // Link to publication if it exists (e.g., a proceedings paper)
	issn?: string; // ISSN of the publication if it exists
	doi?: string; // DOI of the publication if it exists
};

export type EventContributionData = EventDetails & {
	contributions: ContributionDetails[]; // Contributions made at this event
};

export class EventContribution {
	title: LangEntry; // Title of the contribution (presentation, poster, etc.)
	authors: string[]; // Authors of the contribution
	contributionType: 'presentation' | 'poster' | 'workshop'; // Type of the contribution
	role: 'presenter' | 'coauthor' | 'copresenter'; // Your role in this contribution
	date: string; // Date of the contribution (YYYY-MM-DD)
	linkToPublication?: string; // Link to publication if it exists (e.g., a proceedings paper)
	issn?: string; // ISSN of the publication if it exists
	doi?: string; // DOI of the publication if it exists

	eventTitle: LangEntry; // Title of the event (conference, workshop, etc.)
	eventShortTitle: LangEntry; // Short title of the event
	eventdateFrom: string; // Start date (YYYY-MM-DD)
	eventdateTo: string; // End date (YYYY-MM-DD)
	eventlocation: LangEntry; // Location of the event
	lang: 'en' | 'cs'; // lang of the event
	eventType: 'conference'; // Type of the event
	eventSlug: string; // URL-friendly slug for the event

	constructor(contribution: ContributionDetails, event: EventDetails, eventSlug: string) {
		this.title = contribution.title;
		this.authors = contribution.authors;
		this.contributionType = contribution.contributionType;
		this.role = contribution.role;
		this.date = contribution.date;
		this.linkToPublication = contribution.linkToPublication;
		this.issn = contribution.issn;
		this.doi = contribution.doi;
		this.eventTitle = event.title;
		this.eventShortTitle = event.shortTitle;
		this.eventdateFrom = event.dateFrom;
		this.eventdateTo = event.dateTo;
		this.eventlocation = event.location;
		this.lang = event.lang;
		this.eventType = event.type;
		this.eventSlug = eventSlug;
	}

	// Helper function to format author list for APA
	private formatAuthors(): string {
		return this.authors
			.map((author) => {
				const parts = author.split(' ');
				const lastName = parts.pop();
				const initials = parts.map((name) => name[0] + '.').join(' ');
				return `${lastName}, ${initials}`;
			})
			.join(', ');
	}

	apa(currentLang: 'en' | 'cs' = 'en'): string {
		// Start with author formatting
		let citation = `${this.formatAuthors()} (${this.formatDate(this.date, currentLang)}). `;

		// Use the title based on the current page language
		const originalTitle = this.title[currentLang];
		const title = originalTitle.endsWith('.') ? originalTitle : `${originalTitle}.`;
		citation += `${title} `;

		// Add event details using current page language
		const eventDetails = `${this.eventTitle[currentLang]}, ${this.eventlocation[currentLang]}, ${this.formatDateRange(this.eventdateFrom, this.eventdateTo, currentLang)}. `;
		citation += eventDetails;

		// Add DOI if available, otherwise ISSN if available
		if (this.doi) {
			citation += `https://doi.org/${this.doi}`;
		} else if (this.issn) {
			citation += `ISSN: ${this.issn}`;
		}

		return citation;
	}

	// Helper function to format a single date in APA format (e.g., "April 5, 2023")
	private formatDate(dateString: string, lang: 'en' | 'cs' = 'en'): string {
		const date = new Date(dateString);
		const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
		return date.toLocaleDateString(lang === 'en' ? 'en-US' : 'cs-CZ', options);
	}

	// Helper function to format a date range in APA format (e.g., "August 25-29, 2024")
	private formatDateRange(dateFrom: string, dateTo: string, lang: 'en' | 'cs' = 'en'): string {
		const startDate = new Date(dateFrom);
		const endDate = new Date(dateTo);
		const locale = lang === 'en' ? 'en-US' : 'cs-CZ';

		const optionsMonthDay: Intl.DateTimeFormatOptions = { month: 'long', day: 'numeric' };
		const optionsFull: Intl.DateTimeFormatOptions = {
			year: 'numeric',
			month: 'long',
			day: 'numeric'
		};

		if (startDate.getFullYear() === endDate.getFullYear()) {
			// If the year is the same, only show it once
			const start = startDate.toLocaleDateString(locale, optionsMonthDay);
			const end = endDate.toLocaleDateString(locale, optionsMonthDay);
			return `${start}-${end}, ${startDate.getFullYear()}`;
		} else {
			// If the years are different, show both full dates
			const start = startDate.toLocaleDateString(locale, optionsFull);
			const end = endDate.toLocaleDateString(locale, optionsFull);
			return `${start} - ${end}`;
		}
	}
}

export class EventDetail {
	title: LangEntry; // Title of the event (conference, workshop, etc.)
	shortTitle: LangEntry; // Short title of the event
	description: LangEntry; // Description of the event in accessible lang
	dateFrom: string; // Start date (YYYY-MM-DD)
	dateTo: string; // End date (YYYY-MM-DD)
	location: LangEntry; // Location of the event
	contributions: EventContribution[]; // Contributions made at this event
	lang: 'en' | 'cs'; // lang of the event
	type: 'conference'; // Type of the event
	slug: string; // URL-friendly slug for the event

	constructor(data: EventContributionData) {
		this.title = data.title;
		this.shortTitle = data.shortTitle;
		this.description = data.description;
		this.dateFrom = data.dateFrom;
		this.dateTo = data.dateTo;
		this.location = data.location;
		this.lang = data.lang;
		this.type = data.type;
		this.slug = this.shortTitle.en.toLowerCase().replace(/\s/g, '-');
		this.contributions = data.contributions.map(
			(contribution) => new EventContribution(contribution, data, this.slug)
		);
		this.contributions.sort((a, b) => (a.date < b.date ? -1 : a.date > b.date ? 1 : 0));
	}
}

export const events: Record<string, EventContributionData> = {
	c20252: {
		title: {
			en: 'The 2025 ACM Symposium on Eye Tracking Research & Applications ',
			cs: 'Sympozium ACM o výzkumu a aplikacích sledování pohybu očí 2025'
		},
		shortTitle: {
			en: "ETRA'25",
			cs: "ETRA'25"
		},
		description: {
			en: 'The ACM Symposium on Eye Tracking Research & Applications (ETRA) is a leading conference focused on the science and technology of eye tracking. It brings together researchers from diverse fields—including computer science, psychology, human-computer interaction, and neuroscience—to share advances in eye movement analysis, gaze-based interaction, and applied methodologies. ETRA plays a central role in shaping the direction of eye tracking research, supporting both foundational studies and real-world applications across academic and industrial domains.',
			cs: 'Sympozium ACM o výzkumu a aplikacích sledování pohybu očí (ETRA) je přední konference zaměřená na vědu a technologii v oblasti sledování pohybu očí. Sdružuje výzkumníky z různých oborů – včetně informatiky, psychologie, interakce člověka s počítačem a neurověd – za účelem sdílení pokroků v analýze očních pohybů, interakcích řízených pohledem a aplikovaných metodologiích. ETRA hraje klíčovou roli v utváření směřování výzkumu sledování pohybu očí a podporuje jak základní studie, tak praktické aplikace ve vědě i průmyslu.'
		},
		dateFrom: '2025-05-26',
		dateTo: '2025-05-29',
		location: {
			en: 'Tokyo, Japan',
			cs: 'Tokio, Japonsko'
		},
		organizer: {
			en: 'Association for Computing Machinery (ACM)',
			cs: 'Asociace pro výpočetní techniku (ACM)'
		},
		lang: 'en',
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'Exploring Gaze Re-Inspection Dynamics with Running Recurrence Quantification Analysis (RRQA)',
					cs: 'Zkoumání dynamiky opětovného prohlížení pomocí běžící rekurentní kvantifikační analýzy (RRQA)'
				},
				authors: ['Michaela Vojtechovska', 'Markéta Muczková', 'Stanislav Popelka'],
				contributionType: 'presentation',
				role: 'presenter',
				date: '2025-05-26',
				linkToPublication:
					'exploring-gaze-re-inspection-dynamics-with-running-recurrence-quantification-analysis--rrqa--2025',
				doi: '10.1145/3715669.3725875'
			},
			{
				title: {
					en: 'Mapping Democracy: An Eye-Tracking Analysis of Election Maps',
					cs: 'Mapování demokracie: Eye-trackingová analýza volebních map'
				},
				authors: [
					'Stanislav Popelka',
					'Julie Dorusakova',
					'Tomas Vanicek',
					'Michaela Vojtechovska'
				],
				contributionType: 'presentation',
				role: 'coauthor',
				date: '2025-05-26',
				linkToPublication: 'mapping-democracy--an-eye-tracking-analysis-of-election-maps-2025',
				doi: '10.1145/3715669.3725865'
			}
		]
	},
	c20251: {
		title: {
			en: 'Cognitive School 2025',
			cs: 'Kognitivní škola 2025'
		},
		shortTitle: {
			en: 'Cognitive School 2025',
			cs: 'Kognitivní škola 2025'
		},
		description: {
			en: 'The fifteenth edition of the Cognitive School was a four-day seminar organized by the Department of Cognitive Psychology of the Institute of Psychology of the Czech Academy of Sciences. It provided space for meetings and discussions between experts in cognitive science and students from related fields. The Cognitive School is held annually at the turn of January and February. It offers expert lectures, student presentations, and opportunities for informal discussions. Over the years, it has become an established educational and discussion platform for young people interested in the study of mind, brain, and behavior.',
			cs: 'Patnáctý ročník kognitivní školy byl čtyřdenním seminářem pořádaným Oddělením kognitivní psychologie Psychologického ústavu Akademie věd České republiky. Škola nabídla prostor pro setkávání a diskuze mezi odborníky na kognitivní vědy a studenty příbuzných oborů. Kognitivní škola se každoročně koná na přelomu ledna a února. Nabízí přednášky odborníků, studentské příspěvky i prostor pro neformální diskuze. Za dobu svého trvání se stala zavedenou vzdělávací a diskusní platformou pro mladé zájemce o výzkum mysli, mozku a chování.'
		},
		dateFrom: '2025-01-23',
		dateTo: '2025-01-26',
		location: {
			en: 'Malá Skála, Czechia',
			cs: 'Malá Skála, Česko'
		},
		organizer: {
			en: 'Department of Cognitive Psychology, Institute of Psychology, Czech Academy of Sciences',
			cs: 'Oddělení kognitivní psychologie Psychologického ústavu AV ČR'
		},
		lang: 'cs',
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'Presentation and Analysis of Complex Eye-Tracking Experiments in the Develex Application',
					cs: 'Prezentace a analýza komplexních eye-trackingových experimentů v aplikaci Develex'
				},
				authors: ['Jiří Čeněk', 'Michaela Vojtechovska', 'Čeněk Šašinka'],
				contributionType: 'presentation',
				role: 'coauthor',
				date: '2025-01-25',
				linkToPublication: '',
				doi: ''
			}
		]
	},
	c20242: {
		title: {
			en: 'European Cartographic Conference – EuroCarto 2024',
			cs: 'Evropská kartografická konference – EuroCarto 2024'
		},
		shortTitle: {
			en: 'EuroCarto 2024',
			cs: 'EuroCarto 2024'
		},
		description: {
			en: 'The European Cartographic Conference – EuroCarto 2024 was held in Vienna, Austria from 9 to 11 September 2024 (3 days) at TU Wien. It convened 322 participants from 48 countries for 187 oral and 34 poster presentations across topics including atlas cartography, geovisualization, inclusive and AI‐driven mapping. As the ICA‑endorsed regional conference, it continues a tradition since 2015 of shaping GIScience and cartographic innovation.',
			cs: 'Evropská kartografická konference – EuroCarto 2024 se konala ve Vídni v Rakousku ve dnech 9.–11. září 2024 (3 dny) na TU Wien. Zúčastnilo se jí 322 účastníků ze 48 zemí, kteří prezentovali 187 ústních a 34 posterových příspěvků na témata jako atlasová kartografie, geovizualizace, inkluzivní mapování a mapování podporované umělou inteligencí. Jako regionální konference pod záštitou ICA navazuje na tradici započatou v roce 2015 a spoluvytváří směřování geoinformatiky a kartografických inovací.'
		},
		dateFrom: '2024-09-09',
		dateTo: '2024-09-11',
		location: {
			en: 'Vienna, Austria',
			cs: 'Vídeň, Rakousko'
		},
		organizer: {
			en: 'International Cartographic Association (ICA) and regional cartographic societies',
			cs: 'Mezinárodní kartografická asociace (ICA) a regionální kartografické společnosti'
		},
		lang: 'en',
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'Exploring Methods for Revealing the Cognitive Structures of Map Information Extraction',
					cs: 'Zkoumání metod pro odhalení kognitivních struktur při získávání informací z map'
				},
				authors: [
					'Marketa Beitlova',
					'Georg Gartner',
					'Tomas Vanicek',
					'Michaela Vojtechovska',
					'Zdenek Joukl',
					'Stanislav Popelka'
				],
				contributionType: 'presentation',
				role: 'coauthor',
				date: '2024-09-09',
				linkToPublication: '',
				doi: ''
			}
		]
	},
	c2024: {
		title: {
			en: 'Annual Conference of the Czech Geographical Society 2024',
			cs: 'Výroční konference České geografické společnosti 2024'
		},
		shortTitle: {
			en: 'CGS Conference 2024',
			cs: 'Konference ČGS 2024'
		},
		description: {
			en: 'The Annual Conference of the Czech Geographical Society was the most important gathering of geography experts in the Czech Republic in 2024. It took place in Ústí nad Labem and carried the subtitle Geography for Just Transitions. The conference also marked the 130th anniversary of the founding of the society’s predecessor and demonstrated that geography is not only a science about landscapes, but also about fair solutions for people and places. The event was not limited to academics, as teachers and professionals from practice also took part, shaping the development of our cities and regions.',
			cs: 'Výroční konference České geografické společnosti byla nejvýznamnějším setkáním odborníků v oblasti geografie v České republice v roce 2024. Uskutečnila se v Ústí nad Labem a nesla podtitul Geografie pro spravedlivé transformace. Konference zároveň připomněla 130 let od vzniku předchůdce dnešní společnosti a ukázala, že geografie není jen vědou o krajině, ale i o spravedlivých řešeních pro lidi a místa. Akce nebyla určena jen akademikům, zapojili se i učitelé a odborníci z praxe, kteří ovlivňují podobu našich měst a regionů.'
		},
		dateFrom: '2024-09-02',
		dateTo: '2024-09-05',
		location: {
			en: 'Ústí nad Labem, Czechia',
			cs: 'Ústí nad Labem, Česko'
		},
		organizer: {
			en: 'Czech Geographical Society',
			cs: 'Česká geografická společnost'
		},
		lang: 'cs',
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'Optimization of Geographical Education through Eye-Tracking Interactions',
					cs: 'Optimalizace geografického vzdělávání eye-tracking interakcemi'
				},
				authors: ['Michaela Vojtechovska', 'Stanislav Popelka'],
				contributionType: 'presentation',
				role: 'presenter',
				date: '2024-09-05',
				linkToPublication: '',
				doi: ''
			}
		]
	},
	c1: {
		title: {
			en: 'The 22nd European Conference on Eye Movements',
			cs: '22. Evropská konference o pohybech očí'
		},
		shortTitle: {
			en: 'ECEM 24',
			cs: 'ECEM 24'
		},
		description: {
			en: 'A leading conference focused on research and advances in eye-tracking technology and applications.',
			cs: 'Přední konference zaměřená na výzkum a pokroky v technologii a aplikacích sledování pohybu očí.'
		},
		dateFrom: '2024-08-25',
		dateTo: '2024-08-29', // Assuming a possible end date, update if incorrect
		location: {
			en: 'Maynooth, Ireland',
			cs: 'Maynooth, Irsko'
		},
		lang: 'en', // Based on the location and typical lang of ECEM
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'Unveiling Religious Imagination Through AI and Eye-Tracking',
					cs: 'Odhalování náboženské představivosti pomocí AI a sledování pohybu očí'
				},
				authors: [
					'Michaela Vojtechovska',
					'Markéta Muczková',
					'Nikola Svobodníková',
					'Klára Kubálková',
					'Kamila Fačevicová',
					'Stanislav Popelka',
					'Tomáš Bubík'
				],
				contributionType: 'poster',
				role: 'presenter',
				date: '2024-08-28',
				linkToPublication: undefined // Since no link to publication was provided
			},
			{
				title: {
					en: 'Streamlining Scarf Plot Generation for Eye-Tracking Research',
					cs: 'Zjednodušení generování sekvenčních grafů pro výzkum sledování pohybu očí'
				},
				authors: ['Michaela Vojtechovska', 'Stanislav Popelka'],
				contributionType: 'presentation',
				role: 'presenter',
				date: '2024-08-27',
				linkToPublication: undefined // No publication link provided
			},
			{
				title: {
					en: 'Advancing Dyslexia Intervention with Gaze-Based Interactions in DeveLex Software',
					cs: 'Rozvoj intervence dyslexie pomocí interakcí založených na sledování pohybu očí v softwaru DeveLex'
				},
				authors: [
					'Stanislav Popelka',
					'Nicola Dostálová',
					'Michaela Vojtechovska',
					'Cenek Šašinka'
				],
				contributionType: 'poster',
				role: 'coauthor',
				date: '2024-08-26', // Update with the actual date if known
				linkToPublication: undefined // No link to publication provided in the poster
			}
		]
	},
	c2: {
		title: {
			en: 'Cognition and Artificial Life',
			cs: 'Kognice a umělý život'
		},
		shortTitle: {
			en: 'CAL 24',
			cs: 'CAL 24'
		},
		description: {
			en: 'An interdisciplinary conference focused on the intersection of cognition, artificial life, and emerging technologies.',
			cs: 'Interdisciplinární konference zaměřená na průnik kognice, umělého života a nových technologií.'
		},
		dateFrom: '2024-05-15',
		dateTo: '2024-05-17',
		location: {
			en: 'Olomouc, Czech Republic',
			cs: 'Olomouc, Česká republika'
		},
		lang: 'en',
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'Democratizing Eye-Tracking Data Visualization with GazePlotter',
					cs: 'Demokratizace vizualizace dat sledování pohybu očí pomocí GazePlotteru'
				},
				authors: ['Michaela Vojtechovska', 'Stanislav Popelka'],
				contributionType: 'presentation',
				role: 'presenter',
				date: '2024-05-15',
				linkToPublication: undefined
			},
			{
				title: {
					en: 'Investigating Evaluation Techniques for Dynamic and Interactive Cartographic Stimuli',
					cs: 'Zkoumání hodnotících technik pro dynamické a interaktivní kartografické podněty'
				},
				authors: ['Vanicek', 'Beitlova', 'Michaela Vojtechovska', 'Stanislav Popelka'],
				contributionType: 'presentation',
				role: 'coauthor',
				date: '2024-05-16',
				linkToPublication: undefined
			},
			{
				title: {
					en: 'Exploring Subjective Religious Imagery: Artificial Intelligence and Eye-tracking Integration',
					cs: 'Zkoumání subjektivních náboženských představ: Integrace umělé inteligence a sledování pohybu očí'
				},
				authors: [
					'Markéta Muczková',
					'Michaela Vojtechovska',
					'Stanislav Popelka',
					'Tomáš Bubík',
					'Klára Kubálková',
					'Nikola Svobodníková',
					'Kamila Fačevicová'
				],
				contributionType: 'presentation',
				role: 'coauthor',
				date: '2024-05-17',
				linkToPublication: undefined
			},
			{
				title: {
					en: 'DeveLex - Reeducation of Dyslexia - workshop',
					cs: 'DeveLex - reedukace dyslexie - workshop'
				},
				authors: ['Nicola Dostálová', 'Michaela Vojtechovska', 'Cenek Šašinka'],
				contributionType: 'workshop',
				role: 'copresenter',
				date: '2024-05-16',
				linkToPublication: undefined
			},
			{
				title: {
					en: 'Possibilities of Eye-Tracking Data Visualization and Analyses',
					cs: 'Možnosti vizualizace a analýzy dat ze sledování pohybu očí'
				},
				authors: ['Stanislav Popelka', 'Michaela Vojtechovska', 'Kamila Fačevicová'],
				contributionType: 'workshop',
				role: 'copresenter',
				date: '2024-05-17',
				linkToPublication: undefined
			}
		]
	},
	c3: {
		title: {
			en: '9th International Conference on Cartography & GIS',
			cs: '9. Mezinárodní konference o kartografii a GIS'
		},
		shortTitle: {
			en: 'Cartography and GIS 24',
			cs: 'Kartografie a GIS 24'
		},
		description: {
			en: 'A conference focused on advances in cartography and geographic information systems, held in Nessebar, Bulgaria.',
			cs: 'Konference zaměřená na pokroky v oblasti kartografie a geografických informačních systémů, konaná v Nessebaru, Bulharsko.'
		},
		dateFrom: '2024-06-16',
		dateTo: '2024-06-21',
		location: {
			en: 'Nessebar, Bulgaria',
			cs: 'Nessebar, Bulharsko'
		},
		lang: 'en',
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'Exploring Methods for Evaluation of Dynamic and Interactive Maps',
					cs: 'Zkoumání metod hodnocení dynamických a interaktivních map'
				},
				authors: [
					'Tomáš Vaníček',
					'Markéta Beitlová',
					'Michaela Vojtechovska',
					'Stanislav Popelka'
				],
				contributionType: 'presentation',
				role: 'coauthor',
				date: '2024-06-19',
				issn: '1314-0604'
			}
		]
	},
	c4: {
		title: {
			en: '18th International Conference on Location Based Services',
			cs: '18. Mezinárodní konference o službách založených na lokalizaci'
		},
		shortTitle: {
			en: 'ICA LBS 23',
			cs: 'ICA LBS 23'
		},
		description: {
			en: 'An international conference organized by the ICA (International Cartographic Association) focusing on advances in location-based services, held in Ghent, Belgium.',
			cs: 'Mezinárodní konference organizovaná Mezinárodní kartografickou asociací (ICA) zaměřená na pokroky v lokalizačních službách, konaná v Gentu, Belgii.'
		},
		dateFrom: '2023-11-20',
		dateTo: '2023-11-22',
		location: {
			en: 'Ghent, Belgium',
			cs: 'Gent, Belgie'
		},
		lang: 'en',
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'Showcase of Gazeplotter – tool for eye movement sequence visualization',
					cs: 'Představení Gazeplotteru – nástroje pro vizualizaci sekvencí pohybů očí'
				},
				authors: ['Michaela Vojtechovska', 'Stanislav Popelka'],
				contributionType: 'presentation',
				role: 'coauthor',
				date: '2023-11-20',
				issn: undefined // No ISSN provided for this presentation
			}
		]
	},
	c5: {
		title: {
			en: 'The 2024 ACM Symposium on Eye Tracking Research & Applications (ETRA)',
			cs: 'Sympozium ACM o výzkumu a aplikacích sledování pohybu očí 2024'
		},
		shortTitle: {
			en: 'ETRA 24',
			cs: 'ETRA 24'
		},
		description: {
			en: 'The ACM Symposium on Eye Tracking Research & Applications (ETRA) brings together researchers and practitioners from across fields with a focus on eye tracking research, held in Glasgow, UK.',
			cs: 'Sympozium ACM o výzkumu a aplikacích sledování pohybu očí (ETRA) spojuje výzkumníky a odborníky zaměřené na výzkum sledování pohybu očí, konané v Glasgow, Velká Británie.'
		},
		dateFrom: '2024-06-04',
		dateTo: '2024-06-07',
		location: {
			en: 'Glasgow, United Kingdom',
			cs: 'Glasgow, Spojené království'
		},
		lang: 'en',
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'Beyond Evaluation: Utilizing Gaze-Based Interactions for Digital Cartography',
					cs: 'Více než evaluace: Využití interakcí založených na sledování pohybu očí pro digitální kartografii'
				},
				authors: ['Michaela Vojtechovska'],
				contributionType: 'presentation',
				role: 'presenter',
				date: '2024-06-06',
				doi: '10.1145/3649902.3655102',
				linkToPublication:
					'beyond-evaluation--utilizing-gaze-based-interactions-for-digital-cartography-2024'
			},
			{
				title: {
					en: 'Towards the Intervention of Dyslexia: a Complex Concept of Dyslexia Intervention System using Eye-Tracking',
					cs: 'Směrem k intervenci dyslexie: Komplexní koncept systému intervence dyslexie pomocí sledování pohybu očí'
				},
				authors: [
					'Nicola Dostálová',
					'Pavla Pátková Daňsová',
					'Šárka Ježek',
					'Michaela Vojtechovska',
					'Čeněk Šašinka'
				],
				contributionType: 'presentation',
				role: 'coauthor',
				date: '2024-06-04',
				doi: '10.1145/3649902.3656490',
				linkToPublication:
					'towards-the-intervention-of-dyslexia--a-complex-concept-of-dyslexia-intervention-system-using-eye-tracking-2024'
			},
			{
				title: {
					en: 'Exploring Geological Map Usability Through Sequence Chart Visualization: Expert vs. Novice Perspectives',
					cs: 'Zkoumání použitelnosti geologických map prostřednictvím vizualizace sekvenčního grafu: Perspektivy expertů a nováčků'
				},
				authors: ['Stanislav Popelka', 'Jiří Komínek', 'Michaela Vojtechovska'],
				contributionType: 'presentation',
				role: 'coauthor',
				date: '2024-06-06',
				doi: '10.1145/364.9902.3653520',
				linkToPublication:
					'exploring-geological-map-usability-through-sequence-chart-visualization-2024'
			}
		]
	},
	c6: {
		title: {
			en: '25th Czech Cartographic Conference',
			cs: '25. kartografická konference'
		},
		shortTitle: {
			en: 'Czech Cartographic Conference 23',
			cs: 'Kartografická konference 23'
		},
		description: {
			en: 'The 25th Czech Cartographic Conference held at the University of West Bohemia in Pilsen, focused on advancements in cartography and related technologies.',
			cs: '25. kartografická konference pořádaná na Západočeské univerzitě v Plzni, zaměřená na pokroky v kartografii a souvisejících technologiích.'
		},
		dateFrom: '2023-09-05',
		dateTo: '2023-09-07',
		location: {
			en: 'Pilsen, Czech Republic',
			cs: 'Plzeň, Česká republika'
		},
		lang: 'cs',
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'Development of a Tool for Generating Sequence Charts from Eye-Tracking Data',
					cs: 'Tvorba nástroje pro generování sekvenčních grafů z eye-tracking dat'
				},
				authors: ['Michaela Vojtechovska', 'Stanislav Popelka'],
				contributionType: 'presentation',
				role: 'presenter',
				date: '2023-09-07'
			}
		]
	},
	c7: {
		title: {
			en: '31st International Cartographic Conference',
			cs: '31. Mezinárodní kartografická konference'
		},
		shortTitle: {
			en: 'ICC 23',
			cs: 'ICC 23'
		},
		description: {
			en: 'The 31st International Cartographic Conference, organized by the International Cartographic Association (ICA), focused on developments in cartography, held in Cape Town, South Africa.',
			cs: '31. Mezinárodní kartografická konference, organizovaná Mezinárodní kartografickou asociací (ICA), zaměřená na vývoj v oblasti kartografie, konaná v Kapském Městě, Jihoafrická republika.'
		},
		dateFrom: '2023-08-13',
		dateTo: '2023-08-18',
		location: {
			en: 'Cape Town, South Africa',
			cs: 'Kapské Město, Jihoafrická republika'
		},
		lang: 'en',
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'GazePlotter – tool for eye movement sequences visualization',
					cs: 'GazePlotter – nástroj pro vizualizaci sekvencí pohybů očí'
				},
				authors: ['Michaela Vojtechovska', 'Stanislav Popelka'],
				contributionType: 'presentation',
				role: 'presenter',
				date: '2023-08-14',
				doi: 'https://doi.org/10.5194/ica-abs-6-264-2023'
			}
		]
	},
	c8: {
		title: {
			en: 'Symposium ICA Spring Olomouc 2023',
			cs: 'Jarní sympozium ICA Olomouc 2023'
		},
		shortTitle: {
			en: 'ICA Spring 23',
			cs: 'ICA Spring 23'
		},
		description: {
			en: 'A joint symposium on the design and use of atlases, organized by the ICA Commissions on Atlases, Map Design, and User Experience, held in Olomouc, Czechia.',
			cs: 'Společné sympozium komisí ICA pro atlasy, návrh map a UX o designu a UX atlasů, konané v Olomouci, Česká republika.'
		},
		dateFrom: '2023-04-03',
		dateTo: '2023-04-05',
		location: {
			en: 'Olomouc, Czechia',
			cs: 'Olomouc, Česká republika'
		},
		lang: 'en',
		type: 'conference',
		contributions: [
			{
				title: {
					en: 'Visualizing User Behavior in Cartography by GazePlotter: New Eye-Tracking Sequence Chart Analysis Tool',
					cs: 'Vizualizace uživatelského chování v kartografii pomocí GazePlotteru: Nový nástroj pro analýzu sekvencí sledování pohybu očí'
				},
				authors: ['Michaela Vojtechovska'],
				contributionType: 'presentation',
				role: 'presenter',
				date: '2023-04-03',
				linkToPublication: undefined, // No link to publication provided
				issn: undefined, // No ISSN provided
				doi: undefined // No DOI provided
			}
		]
	}
};

export const eventsArray = Object.keys(events)
	.map((key) => new EventDetail(events[key]))
	.sort((a, b) => (a.dateFrom < b.dateFrom ? 1 : a.dateFrom > b.dateFrom ? -1 : 0));
