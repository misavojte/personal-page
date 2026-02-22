import type { Translation } from '../i18n-types';

const cs = {
	home: 'Domů',
	about: {
		title: 'CV',
		pageTitle: 'Curriculum Vitae',
		printCV: 'Tisk / Uložit jako PDF'
	},
	branding: {
		title: 'Vojtěchovská',
		subtitle: 'Eye-tracking & kartografie'
	},
	common: {
		actions: {
			explore: 'Prozkoumat'
		},
		readMore: 'Číst dále'
	},
	hero: {
		title: 'Michaela Vojtěchovská',
		subtitle: 'Eye-tracking výzkumnice',
		contact: 'Kontaktujte mě',
		selectedPublication: 'Vybraná publikace',
		areas: {
			apps: 'Aplikace ovládané pohledem',
			tools: 'Analytické a vizualizační nástroje',
			integration: 'Integrace eye-trackingu'
		},
		affiliation: 'Působí na Univerzitě Palackého v Olomouci',
		explore: 'Zobrazit publikace a nástroje'
	},
	pagination: {
		title: 'Strana {0} z {1}',
		page: 'Strana {0}'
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
			authors: 'Autoři a autorky',
			year: 'Rok',
			journal: 'Časopis',
			links: 'Odkazy na plný text',
			originalSource: 'Zdroj',
			propertiesTitle: 'Detail publikace',
			otherPublications: 'Prohlédnout ostatní',
			originalLanguage: 'Původní jazyk',
			reference: 'Citace',
			contribution: 'Přínos',
			questionsAddressed: 'Řešené otázky',
			otherPublicationsCount: '{0} dalších publikací'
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
			country: 'Země'
		},
		emailNow: 'Poslat e-mail',
		howToReach: 'Kontaktujte Michaelu Vojtěchovskou',
		primaryContact: 'Primární kontakt',
		writeMessage: 'Napsat zprávu',
		digitalCommunication: 'Profesní sítě',
		physicalAddress: 'Adresa kanceláře',
		connectWithThePerson: 'Spojte se se mnou'
	},
	error: {
		label: 'Chyba',
		notFound: {
			title: 'Stránka nenalezena',
			text: 'Stránka, kterou hledáte, neexistuje.',
			goBack: 'Zpět na hlavní stránku'
		},
		other: {
			title: 'Došlo k chybě',
			text: 'Při zpracování vašeho požadavku došlo k chybě.',
			goBack: 'Zpět na hlavní stránku'
		}
	},
	education: {
		title: 'Vzdělání',
		description: 'Akademická kvalifikace a vzdělávací cesta',
		present: 'současnost',
		more: 'Vzdělávání podrobněji',
		phd: {
			title: 'Real-time eye-tracking in map applications',
			description: 'Využití eye-trackingu ve webových aplikacích pro interakci pohledem',
			degree: 'Ph.D.',
			field: 'Geoinformatika a kartografie',
			at: 'Univerzita Palackého v Olomouci',
			location: 'Česko, EU'
		},
		msc: {
			title: 'Vývoj nástroje pro generování sekvenčních grafů z eye-trackingových dat',
			description: 'Programování webového nástroje pro vizualizaci eye-trackingových dat',
			field: 'Geoinformatika a kartografie',
			degree: 'Mgr.',
			at: 'Univerzita Palackého v Olomouci',
			location: 'Česko, EU'
		},
		erasmus: {
			title: 'Glaciologický terénní výzkum a analýza dat ve fyzické geografii',
			degree: 'Erasmus+ Study Exchange Programme',
			field: 'Geovědy',
			description:
				'Zaměřeno na glaciální geomorfologii, mapování a analýzu environmentálních dat v severském prostředí',
			at: 'Univerzita v Oslu',
			location: 'Norsko, EU'
		},
		blendedMobility: {
			title: 'Geoparticipace a řešení environmentálních problémů v inovativní pedagogice',
			degree: 'Erasmus+ Blended Mobility Programme',
			field: 'Geovědy',
			description:
				'Intenzivní kurz zaměřený na geoparticipaci, řešení environmentálních problémů a inovativní pedagogické metody',
			at: 'Univerzita Malty',
			location: 'Malta, EU'
		},
		lithuania: {
			title: 'Implementace eye-tracking metod ve výzkumu didaktiky kartografie',
			degree: 'Pozvání na výzkumný pobyt',
			field: 'Kartografie',
			description:
				'Konzultace a praktická implementace eye-trackingu pro výzkum v oblasti didaktiky kartografie',
			at: 'Kaunas University of Technology',
			location: 'Litva, EU'
		},
		bsc: {
			title: 'Bakalářská práce: Modelování distribuce evropských druhů travinných porostů',
			description: 'Prostorové modelování rozšíření rostlin v Evropě',
			field: 'Aplikovaná geografie',
			degree: 'Bc.',
			at: 'Masarykova univerzita v Brně',
			location: 'Česko, EU'
		}
	},
	locale: {
		cs: 'Česky',
		en: 'Anglicky'
	},
	footer: {
		lastRevised: 'Naposledy upraveno {0}'
	},
	events: {
		title: 'Konference',
		listTitle: 'Seznam konferencí',
		description:
			'Seznam konferencí, na kterých jsme s kolegy prezentovali náš výzkum. Jsem buď přednášející, nebo spoluautorkou prezentované práce.',
		item: {
			detail: 'Detail konference',
			propertiesTitle: 'Podrobnosti o konferenci',
			propertiesCatchphrase: 'O konferenci',
			organizer: 'Organizátor',
			from: 'Datum od',
			to: 'Datum do',
			location: 'Místo',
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
			outputs: 'Výstupy',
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
			title: 'O Michaele Vojtěchovské',
			subtitle: 'Ovládání aplikací pohledem',
			content:
				'Jak jste si mohli všimnout výše, specializuji se na výzkum eye-trackingu a vývoj aplikací ovládaných pohledem. Kromě akademického působení na Univerzitě Palackého a Masarykově univerzitě jsem také spoluzaložila studentský spolek Faktory, z.s. zaměřený na marketing. Volný čas nejraději trávím na horských stezkách nebo na dlouhých cestách vlakem.',
			more: 'Zobrazit CV',
			affiliation: {
				title: 'Afilace',
				description: 'Současné akademické a profesní vztahy',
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
				description: 'Oblasti odbornosti a vědeckého zkoumání',
				'1': {
					title: 'Eye-tracking',
					content: 'Interakce na bázi pohledu, Diagnostický eye-tracking, Návrh experimentů'
				},
				'2': {
					title: 'UX',
					content:
						'Pragmatická a hedonická kvalita, Návrh uživatelského rozhraní, Uživatelská testování'
				},
				'3': {
					title: 'Kartografie',
					content:
						'Návrh interaktivních map, Prostorová kognice, Vizuální analytika prostorových dat'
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
			},
			academicResources: {
				description: 'Další zdroje a akademické aktivity'
			}
		},
		gazeplotter: {
			title: 'GazePlotter: webová eye-tracking analýza',
			description:
				'Vyvinula jsem a otestovala GazePlotter, open-source webovou aplikaci navrženou tak, aby zpřístupnila analýzu eye-trackingových dat i začátečníkům. Nástroj umožňuje rychlou inspekci sekvencí fixací, AOI statistik a časových vzorců přímo v prohlížeči, bez nutnosti instalace placeného softwaru (nebo kódování).',
			visit: 'Navštívit GazePlotter'
		}
	},
	researchProjects: {
		title: 'Výzkumné granty',
		latest: 'Nejnovější granty',
		more: 'Více grantů',
		seeMore: 'Zobrazit více',
		subtitle: 'Seznam výzkumných grantů',
		description:
			'Výzkumné granty, na kterých se podílím nebo jsem se podílela, od národních agentur jako GA ČR a TA ČR až po mezinárodní spolupráce. Zaměřují se na oblasti eye-trackingu, webových aplikací a kartografie.',
		filterStatus: 'Zobrazeny všechny výzkumné granty v chronologickém pořadí',
		item: {
			detail: 'Detail projektu',
			propertiesTitle: 'Detail projektu',
			propertiesCatchphrase: 'O projektu',
			metadata: 'Metadata',
			projectId: 'ID grantu',
			organization: 'Hostitelská organizace',
			dateRange: 'Časový rámec projektu',
			duration: 'Trvání projektu',
			basicInfo: 'Základní informace',
			description: 'Popis projektu',
			role: 'Moje role',
			myInvolvement: 'Moje zapojení',
			involvementType: 'Typ zapojení',
			involvementPeriod: 'Období zapojení',
			involvementDuration: 'Délka zapojení',
			fundingInfo: 'Informace o financování',
			fundingAgency: 'Financující agentura',
			fundingAmount: 'Výše podpory',
			projectUrl: 'URL projektu',
			visitProject: 'Navštívit webové stránky projektu',
			relatedPublications: 'Související publikace',
			publicationsCount: '# publikací',
			viewAllPublications: 'Zobrazit všechny publikace'
		}
	},
	LINK: '/cs{0}' // Prepend with language code
} satisfies Translation;

export default cs;
