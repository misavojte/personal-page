import type { Translation } from '../i18n-types';
import { withCzechNbspAll } from '../../lib/utils/czechTypography';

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
		subtitle: 'Výzkumnice v oblasti eye-trackingu',
		summary:
			'Zkoumám eye-tracking. Kam se lidé dívají, když čtou mapu, a jak jde věci na obrazovce ovládat pouhým pohledem. Chci, aby nástroje, které tvořím, zvládl i úplný začátečník.',
		contact: 'Kontaktujte mě',
		selectedPublication: 'Vybraná publikace',
		affiliation: 'Univerzita Palackého v Olomouci',
		cta: {
			email: 'Napsat e-mail'
		}
	},
	pagination: {
		label: 'Stránkování',
		title: 'Stránka {0} z {1}',
		page: 'Stránka {0}',
		previous: 'Předchozí',
		next: 'Další'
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
			otherPublications: 'Další publikace',
			originalLanguage: 'Původní jazyk',
			reference: 'Jak citovat',
			contribution: 'Co přináší oboru',
			questionsAddressed: 'Na co odpovídá',
			otherPublicationsCount: '{0} dalších publikací',
			read: 'Číst článek',
			type: 'Typ',
			proceedings: 'Sborník',
			copy: 'Kopírovat citaci',
			copied: 'Zkopírováno',
			paperItself: 'Samotný článek',
			asPublished: 'v původním znění',
			translatedFrom: {
				en: 'přeloženo z angličtiny',
				cs: 'přeloženo z češtiny'
			},
			journalArticleIn: 'Článek v časopise',
			conferencePaperIn: 'Příspěvek ve sborníku'
		},
		noPublications: 'Žádné publikace k dispozici.',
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
		primaryContact: 'Hlavní kontakt',
		writeMessage: 'Napsat zprávu',
		digitalCommunication: 'Akademické a profesní profily',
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
		more: 'Vzdělání podrobněji',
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
			degree: 'Erasmus+, studijní pobyt',
			field: 'Geovědy',
			description:
				'Zaměřeno na glaciální geomorfologii, mapování a analýzu environmentálních dat v severském prostředí',
			at: 'Univerzita v Oslu',
			location: 'Norsko'
		},
		blendedMobility: {
			title: 'Geoparticipace a řešení environmentálních problémů v inovativní pedagogice',
			degree: 'Erasmus+, kombinovaná mobilita',
			field: 'Geovědy',
			description:
				'Intenzivní kurz zaměřený na geoparticipaci, řešení environmentálních problémů a inovativní pedagogické metody',
			at: 'Maltská univerzita',
			location: 'Malta, EU'
		},
		salzburg: {
			title: 'Interakce pohledem s geovizualizacemi',
			degree: 'mobilita CEEPUS',
			field: 'Geoinformatika',
			description:
				'Výzkumná mobilita na Z_GIS zaměřená na interakce pohledem s geovizualizacemi',
			at: 'Univerzita Parise Lodrona v Salcburku',
			location: 'Rakousko, EU'
		},
		lithuania: {
			title: 'Implementace eye-trackingových metod ve výzkumu didaktiky kartografie',
			degree: 'Zvaný výzkumný pobyt',
			field: 'Kartografie',
			description:
				'Konzultace a praktická implementace eye-trackingu pro výzkum v oblasti didaktiky kartografie',
			at: 'Kaunaská technická univerzita',
			location: 'Litva, EU'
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
	locale: {
		cs: 'čeština',
		en: 'angličtina'
	},
	header: {
		mainNavigation: 'Hlavní navigace',
		skip: 'Přeskočit na obsah'
	},
	footer: {
		lastRevised: 'Naposledy upraveno {0}',
		about: 'Výzkumnice v oblasti eye-trackingu na Katedře geoinformatiky Univerzity Palackého v Olomouci.',
		profiles: 'Akademické profily',
		licence: 'Texty a kresby na tomto webu: CC BY 4.0'
	},
	workshops: {
		title: 'Workshopy',
		listTitle: 'Seznam workshopů',
		description:
			'Seznam workshopů, které jsem organizovala nebo spoluvedla, včetně samostatných akcí i workshopů konaných v rámci konferencí.',
		item: {
			detail: 'Detail workshopu',
			propertiesTitle: 'Podrobnosti o workshopu',
			propertiesCatchphrase: 'O workshopu',
			heldAt: 'Konáno v rámci'
		}
	},
	teaching: {
		title: 'Výuka'
	},
	awards: {
		title: 'Ocenění',
		listTitle: 'Seznam ocenění',
		description:
			'Seznam ocenění, cen a nominací, které jsem získala za akademickou a kartografickou práci.',
		item: {
			awardedBy: 'Uděluje',
			forWork: 'Za',
			with: 'Spoluautoři'
		}
	},
	events: {
		title: 'Konference',
		listTitle: 'Seznam konferencí',
		description:
			'Seznam konferencí, na kterých jsme s kolegy prezentovali svůj výzkum. Jsem buď přednášející, nebo spoluautorka prezentované práce.',
		item: {
			detail: 'Detail konference',
			propertiesTitle: 'Podrobnosti o konferenci',
			propertiesCatchphrase: 'O konferenci',
			organizer: 'Organizátor',
			date: 'Datum',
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
			},
			// One small line above each of my contributions: what it was and what I did
			kind: {
				presentation: 'Přednáška',
				poster: 'Poster'
			},
			myRole: {
				presenter: 'prezentovala jsem',
				coauthor: 'spoluautorka',
				copresenter: 'prezentovala jsem s kolegy'
			},
			myPart: 'S čím jsem přijela'
		},
		output: {
			goTo: 'Zobrazit všechny výstupy z konference',
			title: 'Výstupy z konference',
			outputs: 'Výstupy',
			description:
				'Seznam výstupů ode mě a mých kolegů, většinou prezentací a posterů, z konference. Některé z nich jsou dostupné jako sborníkové příspěvky.',
			table: {
				apa: 'Položka výstupu',
				conference: 'Konference',
				publication: 'Publikace',
				conferenceAvailable: 'Konference',
				publicationAvailable: 'Publikace',
				nonExisting: 'Není',
				title: 'Příspěvky',
				total: 'Celkem'
			}
		}
	},
	research: {
		title: 'Výzkum',
		description:
			'Publikace, software, konference a další výstupy mého výzkumu v oblasti eye-trackingu.',
		filters: {
			label: 'Filtrovat podle kategorie',
			all: 'Vše',
			publications: 'Publikace',
			software: 'Software',
			conferences: 'Konference',
			contributions: 'Konferenční příspěvky',
			awards: 'Ocenění',
			projects: 'Výzkumné projekty',
			workshops: 'Workshopy'
		},
		types: {
			publications: 'Publikace',
			software: 'Software',
			conferences: 'Konference',
			contributions: 'Konferenční příspěvek',
			awards: 'Ocenění',
			projects: 'Zapojení do projektu',
			workshops: 'Workshop'
		},
		empty: 'Zatím tu nic není.',
		software: {
			since: 'Od roku',
			status: 'Stav',
			active: 'Aktivně vyvíjeno',
			inactive: 'Už se nevyvíjí',
			source: 'Zdrojový kód',
			openSource: 'Open source',
			closedSource: 'Neveřejný',
			closedForNow: 'Zatím uzavřený (aktivní vývoj)',
			open: 'Otevřít {0}',
			repository: 'Zdrojový kód',
			related: 'Související publikace',
			sinceYear: 'Od roku {0}',
			details: 'V kostce',
			stack: 'Technologie',
			license: 'Licence',
			package: 'Balíček',
			docs: 'Dokumentace',
			project: 'Projekt'
		},
		// Imprint: the language of an item, said only when it differs from the page
		inLanguage: {
			cs: 'V češtině',
			en: 'V angličtině'
		},
		subFilters: {
			open: 'Další filtry: {0}',
			kind: 'Typ',
			authorship: 'Autorství',
			venue: 'Místo konání',
			international: 'Zahraniční konference',
			journalArticle: 'Článek v časopise',
			conferencePaper: 'Konferenční článek',
			firstAuthor: 'Prvoautorská publikace'
		}
	},
	landing: {
		eyeTracking: {
			title: 'Co je eye-tracking?',
			intro:
				'Eye-tracking (sledování pohybu očí) měří, kam se člověk dívá, jak dlouho a v jakém pořadí. Kamera zaznamenává pohyb očí desítkykrát až stokrát za sekundu a z dat je pak vidět, čeho si lidé všimnou, co přehlédnou a kde váhají.',
			photoAlt: 'Dítě s eye-tracking brýlemi hraje hru na monitoru: usměvavá Země sestřeluje asteroidy tam, kam se dítě podívá.',
			photoCaption: 'Ve hře Země sestřeluje asteroidy tam, kam se hráč podívá. Hra i propojení brýlí s počítačem jsou vlastní vývoj.',
			photoCredit: 'Foto: Pevnost poznání',
			usesLead: 'Využívá se tam, kde záleží na pozornosti:',
			uses: {
				maps: {
					title: 'Mapy a vizualizace',
					text: 'Jak čteme mapy a grafy a jak je navrhnout srozumitelněji.'
				},
				web: {
					title: 'Weby a aplikace',
					text: 'Kde uživatelé hledají ovládání a co jim uniká.'
				},
				education: {
					title: 'Vzdělávání a čtení',
					text: 'Například při rozpoznávání a nápravě dyslexie.'
				},
				gaze: {
					title: 'Ovládání pohledem',
					text: 'Aplikace, které reagují na to, kam se díváte.'
				}
			},
			outro: 'Já vyvíjím metody a nástroje, které tahle data pomáhají analyzovat a vizualizovat.'
		},
		tools: {
			title: 'Nástroje, které tvořím',
			lead: 'Chci, aby analýza eye-trackingových dat byla dostupná každému, i úplným začátečníkům.',
			gazeplotter:
				'Zdarma a open source. Bez licence, bez instalace, bez programování: otevřete svá data v prohlížeči a můžete začít. Data přitom neopustí váš počítač.',
			loopAlt:
				'GazePlotter přehrává heatmapu fixací nad obrazem: teplé skvrny ukazují, kam se v čase dívalo třináct diváků.',
			openApp: 'Otevřít gazeplotter.com',
			sourceCode: 'Zdrojový kód',
			details: 'Více o GazePlotteru',
			otherTitle: 'Další software'
		},
		outputs: {
			publications: 'Recenzované publikace',
			software: 'Software',
			conferences: 'Konference',
			projects: 'Výzkumné projekty',
			awards: 'Ocenění',
			conferenceOutputs: 'Konferenční příspěvky'
		},
		aboutme: {
			title: 'Tahák na smalltalk',
			subtitle: 'Ovládání aplikací pohledem',
			content:
				'Jak jste si mohli všimnout výše, specializuji se na výzkum eye-trackingu a vývoj aplikací ovládaných pohledem. Kromě akademického působení na Univerzitě Palackého a Masarykově univerzitě jsem také spoluzaložila studentský spolek Faktory, z.s. zaměřený na marketing. Volný čas nejraději trávím na horských stezkách nebo na dlouhých cestách vlakem.',
			more: 'Zobrazit CV',
			items: {
				geography: 'Měřila jsem tání norských ledovců',
				hiking: 'Pěší turistika',
				trains: 'Kolejová doprava: vlaky, tramvaje, metro',
				ghibli: 'Ghibli a Wes Anderson',
				rpg: "RPG hry, hlavně Baldur’s Gate 3",
				archery: 'Lukostřelba',
				animals: 'Kočky a krkavcovití'
			},
			cta: {
				writeMe: 'Napište mi',
				moreContacts: 'Všechny kontakty',
				viewCv: 'Curriculum vitae'
			},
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
					content: 'Interakce pohledem, diagnostický eye-tracking, návrh experimentů'
				},
				'2': {
					title: 'UX',
					content:
						'Pragmatická a hedonická kvalita, návrh uživatelského rozhraní, uživatelské testování'
				},
				'3': {
					title: 'Kartografie',
					content:
						'Návrh interaktivních map, prostorová kognice, vizuální analytika prostorových dat'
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
		soWhat: {
			title: 'A co dál?',
			writeEmail: 'Napsat e-mail',
			goToContact: 'Přejít na kontakt',
			seeCv: 'Zobrazit životopis'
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
			internal: 'členka týmu',
			external: 'externí spolupracovnice',
			involvementPeriod: 'Období zapojení',
			involvementDuration: 'Délka zapojení',
			fundingInfo: 'Informace o financování',
			fundingAgency: 'Financující agentura',
			fundingAmount: 'Výše podpory',
			projectUrl: 'URL projektu',
			visitProject: 'Navštívit webové stránky projektu',
			relatedPublications: 'Související publikace',
			relatedSoftware: 'Software vytvořený v projektu',
			publicationsCount: '# publikací',
			viewAllPublications: 'Zobrazit všechny publikace'
		}
	},
	LINK: '/cs{0}' // Prepend with language code
} satisfies Translation;

// Czech typesetting: one-letter words bind to the next word (non-breaking space)
export default withCzechNbspAll(cs);
