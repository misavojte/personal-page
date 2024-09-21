import type { Translation } from '../i18n-types';

const cs = {
	branding: {
		title: 'Vojtěchovská',
		subtitle: 'Eye-tracking & kartografie'
	},
	home: 'Domů',
	footer: {
		text: '©{0} Vojtěchovská. Všechna práva vyhrazena.'
	},
	hero: {
		title: 'Michaela Vojtěchovská',
		subtitle:
			'Výzkumnice a programátorka v oblasti kognitivních věd se zaměřením na eye-tracking a ovládání aplikací zrakem'
	},
	bibliography: {
		title: 'Bibliografie',
		more: 'Další publikace',
		latest: 'Nejnovější publikace',
		seeMore: 'Zobrazit více',
		description:
			'Akademické publikace, od konferenčních příspěvků po články ve vědeckých časopisech, kde jsem autorkou nebo spoluautorkou. Zaměřuji se především na eye-tracking a technologické aspekty kognitivních věd.',
		item: {
			detail: 'Detail publikace',
			abstract: 'Abstrakt',
			authors: 'Autoři',
			year: 'Rok',
			journal: 'Časopis',
			links: 'Odkazy na plný text',
			originalSource: 'Původní zdroj',
			propertiesTitle: 'Vlastnosti publikace',
			otherPublications: 'Prohlédnout ostatní',
			originalLanguage: 'Původní jazyk'
		},
		list: {
			title: 'Seznam publikací'
		}
	},
	contact: {
		title: 'Kontakt',
		emailNow: 'Napište mi email'
	},
	education: {
		title: 'Vzdělání',
		present: 'současnost',
		more: 'Vzdělávání podrobněji',
		phd: {
			title: 'Real-time eye-tracking analýza v mapových aplikacích',
			description: 'Využití eye-trackingu v webových aplikacích pro jejich ovládání zrakem',
			degree: 'Ph.D.',
			field: 'Geoinformatika a kartografie',
			at: 'Univerzita Palackého v Olomouci',
			location: 'Česko, EU'
		},
		msc: {
			title: 'Tvorba nástroje pro generování sekvenčních grafů z eye-tracking dat',
			description: 'Programování webového nástroje pro vizualizaci eye-tracking dat',
			field: 'Geoinformatika a kartografie',
			degree: 'Mgr.',
			at: 'Univerzita Palackého v Olomouci',
			location: 'Česko, EU'
		},
		erasmus: {
			title: 'Erasmus+ studijní pobyt na Univerzitě v Oslu',
			degree: 'Erasmus+',
			field: 'Geovědy',
			description: 'Terénní práce a analýza dat v oblasti glaciologie a geologie',
			at: 'Univerzita v Oslu',
			location: 'Norsko, EU'
		},
		bsc: {
			title: 'Modelování distribuce evropských druhů travinných porostů',
			description: 'Prostorové modelování rozšíření rostlin v Evropě',
			field: 'Aplikovaná geografie',
			degree: 'Bc.',
			at: 'Masarykova univerzita v Brně',
			location: 'Česko, EU'
		}
	},
	error: {
		label: 'Chyba',
		notFound: {
			title: 'Stránka nenalezena',
			text: 'Omlouváme se, ale stránka, kterou hledáte, nebyla nalezena.',
			goBack: 'Zpět na domovskou stránku'
		},
		other: {
			title: 'Došlo k chybě',
			text: 'Při zpracování vašeho požadavku došlo k chybě.',
			goBack: 'Zpět na domovskou stránku'
		}
	},
	locale: {
		cs: 'Čeština',
		en: 'Angličtina'
	},
	events: {
		title: 'Konference',
		listTitle: 'Seznam konferencí',
		description:
			'Seznam konferencí, kde jsem já a moji kolegové prezentovali náš výzkum. V uvedených konferencích jsem buď řečnice, nebo spoluatorka prezentované práce.',
		item: {
			detail: 'Detail konference',
			propertiesTitle: 'O konferenci',
			organizer: 'Organizátor',
			from: 'Datum od',
			to: 'Datum do',
			location: 'Místo konání',
			originalLanguage: 'Jazyk',
			role: {
				presenter: 'Prezentující',
				coauthor: 'Spoluautorka',
				copresenter: 'Spoluprezentující'
			},
			type: {
				poster: 'Poster',
				presentation: 'Prezentace',
				workshop: 'Workshop'
			}
		},
		output: {
			goTo: 'Zobrazit všechny výstupy z konference',
			title: 'Výstupy z konference',
			description:
				'Seznam výstupů ode mě a mých kolegů, většinou prezentace a postery, z akademických konferencí. Některé z nich jsou dostupné jako sborníkové příspěvky.',
			table: {
				apa: 'Položka výstupu',
				conference: 'Konference',
				publication: 'Publikace',
				conferenceAvailable: 'Konference',
				publicationAvailable: 'Publikace',
				nonExisting: 'Není',
				title: 'Seznam výstupů'
			}
		}
	},
	LINK: '/cs{0}' // Prepend with language code
} satisfies Translation;

export default cs;
