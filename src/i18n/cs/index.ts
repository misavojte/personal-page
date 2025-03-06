import type { Translation } from '../i18n-types';

const cs = {
	branding: {
		title: 'Vojtěchovská',
		subtitle: 'Eye-tracking & kartografie'
	},
	home: 'Domů',
	footer: {
		text: '©{0} Vojtěchovská. Všechna práva vyhrazena.',
		colleagues: 'Podívejte se na práci mých skvělých kolegů:',
		links: {
			1: 'Markéta Muczková (rozhodování, kognitivní zkreslení, EEG)',
			2: 'Stanislav Popelka (eye-tracking, kognitivní kartografie)'
		}
	},
	hero: {
		title: 'Michaela Vojtěchovská',
		subtitle: 'Eye-tracking výzkumnice',
		contact: 'Kontaktujte mě'
	},
	pagination: {
		title: 'Stránka {0} z {1}'
	},
	bibliography: {
		title: 'Bibliografie',
		more: 'Další publikace',
		latest: 'Nejnovější publikace',
		seeMore: 'Zobrazit více',
		subtitle: 'Seznam akademických publikací',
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
			originalLanguage: 'Původní jazyk',
			propertiesCatchphrase: 'O článku',
			otherPublicationsCatchphrase: 'Prozkoumejte další mé články',
			reference: 'Citace'
		},
		list: {
			title: 'Seznam publikací'
		}
	},
	contact: {
		title: 'Kontakt',
		address: {
			name: 'Jméno',
			street: 'Ulice',
			city: 'Město',
			zip: 'PSČ',
			country: 'Stát'
		},
		emailNow: 'Napište mi email',
		text: 'Ráda komunikuji přes email, ale můžete mě kontaktovat i přes různé sociální média pro rychlou odpověď. Těším se na Vaši zprávu!',
		howToReach: 'Jak mě kontaktovat',
		digitalCommunication: 'Digitální komunikace',
		physicalAddress: 'Fyzická adresa',
		connectWithThePerson: 'Napište Michaele Vojtěchovské',
		description:
			'Kontaktujte mě pro více informací o mé práci, spolupráci nebo jiné případné zájmy. Ráda Vám nabídnu více informací o případné spolupráci, zejména v oblasti eye-tracking výzkumu.'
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
			propertiesTitle: 'Detail konference',
			propertiesCatchphrase: 'Více o konferenci',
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
				title: 'Seznam výstupů',
				total: 'Celkem'
			}
		}
	},
	landing: {
		aboutme: {
			title: 'O mně',
			subtitle: 'Ovládání aplikací očima',
			content:
				'Specializuji se na výzkum eye-trackingu se zaměřením na vývoj webových aplikací vylepšených interakcemi na bázi pohledu. Tyto aplikace mohou být buď ovládány pohledem uživatele, nebo se mu přizpůsobovat. V psychologických experimentech mohou být využity ke studiu lidského chování a kognitivních procesů. V kartografii mohou zlepšit použitelnost map a dalších geoprostorových aplikací.',
			affiliation: {
				title: 'Afilace',
				'1': {
					title: 'Univerzita Palackého v Olomouci',
					content: 'Výzkumnice a doktorandka'
				},
				'2': {
					title: 'Masarykova univerzita v Brně',
					content: 'Výzkumnice a vývojářka softwaru'
				}
			},
			focus: {
				title: 'Výzkumné zaměření',
				'1': {
					title: 'Eye-tracking',
					content: 'Interakce na bázi pohledu, Diagnostický eye-tracking, Návrh experimentů'
				},
				'2': {
					title: 'Webové aplikace',
					content: 'Vývoj webových aplikací, Návrh uživatelského rozhraní, Uživatelská zkušenost'
				},
				'3': {
					title: 'Kartografie',
					content: 'Návrh map, Geoprostorové aplikace, Prostorová kognice'
				}
			}
		},
		other: {
			formalEducation: {
				title: 'Formální vzdělání',
				subtitle: 'Doktorské studium zaměřené na ovládání map pohledem'
			},
			other: {
				title: 'Další akademické aktivity'
			}
		}
	},
	LINK: '/cs{0}' // Prepend with language code
} satisfies Translation;

export default cs;
