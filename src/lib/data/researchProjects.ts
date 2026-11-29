import { withCzechNbsp } from '../utils/czechTypography';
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
	relatedSoftware?: string[]; // slugs from software.ts developed within the project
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
			en: 'TAČR – Re-education of dyslexia and development of reading skills using eye-tracking',
			cs: 'TAČR – Reedukace dyslexie a rozvoj čtenářských dovedností s využitím eye-trackingu'
		},
		shortDescription: {
			en: 'Research and development of methods for dyslexia intervention using eye-tracking technology',
			cs: 'Výzkum a vývoj metod pro reedukaci dyslexie s využitím eye-trackingové technologie'
		},
		description: {
			en: 'The project set out to develop interactive adaptive software and a battery of intervention tasks for dyslexia intervention and the development of reading skills. The DeveLex system is based on eye-tracking and, thanks to an advanced computational module (cognitive modelling), was designed to adapt in real time to the child’s current level of ability, following the principle of the zone of proximal development. Besides the IT solution and the battery of tasks, the project also covered the modification and development of the whole system of care and services in the field of dyslexia intervention. It aimed to foster cooperation between educational-psychological counselling centres, library networks and parents. The project built on current knowledge from pedagogy, statistics, psychology, optometry and IT.',
			cs: 'Cílem projektu byl vývoj interaktivního adaptivního softwaru a baterie intervenčních úloh pro reedukaci dyslexie a rozvoj čtenářských dovedností. Systém DeveLex je založen na sledování očních pohybů (eye-tracking) a díky pokročilému výpočetnímu modulu (kognitivní modelování) byl navržen tak, aby se v reálném čase přizpůsoboval aktuální úrovni schopností dítěte; vychází přitom z principu zóny proximálního vývoje. Součástí projektu bylo nejen IT řešení a baterie úloh pro reedukaci a rozvoj čtenářských dovedností, ale i úprava a rozvoj celého systému péče a služeb v oblasti intervence dyslexie. Projekt usiloval o spolupráci mezi pedagogicko-psychologickými poradnami (PPP), sítí knihoven a rodiči. Stavěl na propojení současných poznatků z pedagogiky, statistiky, psychologie, optometrie a informatiky.'
		},
		identificationNumber: 'TQ01000037',
		relatedPublications: [3],
		startDate: '2023-01-01', // Approximate based on "2023 - současnost"
		endDate: '2025-12-31',
		fundingAgency: {
			en: 'Technology Agency of the Czech Republic (TAČR)',
			cs: 'Technologická agentura České republiky (TAČR)'
		},
		organizationName: {
			en: 'Masaryk University / Faculty of Arts',
			cs: 'Masarykova univerzita / Filozofická fakulta'
		},
		projectUrl: 'https://starfos.tacr.cz/cs/project/TQ01000037',
		myRole: {
			title: {
				en: 'Programmer and Researcher',
				cs: 'Programátorka a výzkumnice'
			},
			description: {
				en: 'Development of eye-tracking software components for the DeveLex system, implementation of cognitive modelling algorithms, and participation in research activities related to dyslexia intervention methods.',
				cs: 'Vývoj eye-trackingových softwarových komponent pro systém DeveLex, implementace algoritmů kognitivního modelování a účast na výzkumných aktivitách souvisejících s metodami intervence dyslexie.'
			},
			type: 'internal',
			startDate: '2023-01-01', // Approximate
			endDate: '2025-12-31'
		}
	},
	{
		id: 2,
		name: {
			en: 'OP JAK – Excellence in research in the field of digital technologies and wellbeing (DigiWELL)',
			cs: 'OP JAK – Excelentní výzkum v oblasti digitálních technologií a wellbeingu (DigiWELL)'
		},
		shortDescription: {
			en: 'Research on digital technologies and their impact on well-being',
			cs: 'Výzkum digitálních technologií a jejich vlivu na wellbeing'
		},
		description: {
			en: 'DigiWELL (Excellence in research in the field of digital technologies and well-being) is led by Steriani Elavsky from the University of Ostrava. It connects scientists from eight partner institutions and various disciplines who work on the broad area of digital technology use in the context of well-being, that is, the physical, mental and social well-being of the population. The project maps and analyses the impacts of digital technology use on individuals and society and develops new methods and tools to improve well-being (e.g. new applications and interventions). Together with technology companies and governmental and non-profit organisations, it then aims to translate the new findings into forms with practical impact and benefits for society as a whole.',
			cs: 'DigiWELL (Excelentní výzkum v oblasti digitálních technologií a wellbeingu) vede Steriani Elavsky z Ostravské univerzity. Projekt propojuje vědce z osmi partnerských institucí a různých oborů, kteří se zabývají širokou oblastí používání digitálních technologií v kontextu wellbeingu, tedy fyzické, psychické a sociální životní pohody obyvatel. Mapuje a analyzuje dopady používání digitálních technologií na jednotlivce i společnost a zaměřuje se také na vývoj nových metod a nástrojů pro zlepšení wellbeingu (např. nových aplikací a intervencí). Ve spolupráci s technologickými firmami a vládními i neziskovými organizacemi pak chce nové poznatky převést do podoby, která bude mít praktické dopady a přínos pro celou společnost.'
		},
		identificationNumber: 'CZ.02.01.01/00/22_008/0004583',
		startDate: '2024-01-01',
		endDate: '2028-12-31', // Based on "2024 - 2028"
		fundingAgency: {
			en: 'Operational Programme Jan Amos Comenius (OP JAK)',
			cs: 'Operační program Jan Amos Komenský (OP JAK)'
		},
		organizationName: {
			en: 'Masaryk University',
			cs: 'Masarykova univerzita'
		},
		myRole: {
			title: {
				en: 'Programmer and Researcher',
				cs: 'Programátorka a výzkumnice'
			},
			description: {
				en: 'Programming interactive digital stimuli for psychological experiments within the project. Developing specialised software tools that enable researchers to study the impacts of digital technology use on well-being through controlled experimental conditions. Creating responsive and engaging digital interfaces that incorporate eye-tracking methodologies to precisely measure user interactions and responses.',
				cs: 'Programování interaktivních digitálních stimulů pro psychologické experimenty v rámci projektu. Vývoj specializovaných softwarových nástrojů, které umožňují výzkumníkům studovat dopady používání digitálních technologií na wellbeing prostřednictvím kontrolovaných experimentálních podmínek. Tvorba responzivních a poutavých digitálních rozhraní, která zahrnují eye-trackingové metodologie pro přesné měření interakcí a reakcí uživatelů.'
			},
			type: 'external',
			startDate: '2024-01-01',
			endDate: 'present'
		}
	},
	{
		id: 3,
		name: {
			en: 'GAČR – Identification of barriers in the process of communicating spatial socio-demographic information',
			cs: 'GAČR – Identifikace bariér v procesu komunikace prostorových sociodemografických informací'
		},
		shortDescription: {
			en: 'Research on barriers in communicating spatial socio-demographic information',
			cs: 'Výzkum bariér v komunikaci prostorových sociodemografických informací'
		},
		description: {
			en: 'Maps are a common way to communicate spatial information, but their effectiveness depends on the visualisation methods used. While the process of interpreting static maps is already well understood, new technologies have brought advanced interactive approaches that have not yet been sufficiently verified. To make cartographic communication more efficient, the project set out to investigate the impact of interactive geovisualisation methods on users, and in particular to verify how effectively information flows between the author of a visualisation and its users in social sciences such as sociology and demography. It aimed to identify the barriers that disrupt this process and lead to a loss of information through qualitative testing, followed by a quantitative approach to verify the existence of these barriers in large populations. The results were intended to help uncover the mechanisms of the cartographic communication process.',
			cs: 'Mapy jsou běžným způsobem komunikace prostorových informací, jejich účinnost však závisí na použitých metodách vizualizace. Proces interpretace statických map je už dobře popsán, s rozvojem nových technologií se však objevují pokročilé interaktivní přístupy, které dosud nebyly dostatečně ověřeny. Pro zefektivnění kartografické komunikace si projekt kladl za cíl zkoumat dopad interaktivních geovizualizačních metod na uživatele, a zejména ověřit efektivitu toku informací mezi autorem vizualizace a jejími uživateli v sociálních vědách, jako je sociologie a demografie. Bariéry, které tento proces narušují a vedou ke ztrátě informací, měly být identifikovány kvalitativním testováním a jejich existence následně ověřena kvantitativním přístupem na velkých souborech. Výsledky měly pomoci odhalit mechanismy kartografického komunikačního procesu.'
		},
		identificationNumber: '23-06187S',
		relatedPublications: [10, 7, 8, 4],
		relatedSoftware: ['gazeplotter'],
		startDate: '2023-01-01', // Approximate based on "2023 - současnost"
		endDate: '2025-12-31', // Based on "01/2023—12/2025"
		fundingAgency: {
			en: 'Czech Science Foundation (GAČR)',
			cs: 'Grantová agentura České republiky (GAČR)'
		},
		organizationName: {
			en: 'Palacký University Olomouc',
			cs: 'Univerzita Palackého v Olomouci'
		},
		myRole: {
			title: {
				en: 'Eye-Tracking Analyst',
				cs: 'Eye-trackingová analytička'
			},
			description: {
				en: 'Specialised in eye-tracking analysis, developing methods for collecting and visualising eye movement data in relation to other interaction modalities, such as user clicks. Created new approaches to understanding how users perceive and interact with spatial socio-demographic visualisations, helping to identify communication barriers in cartographic information processing.',
				cs: 'Specializace na analýzu eye-trackingových dat, vývoj metod pro sběr a vizualizaci dat o pohybu očí ve vztahu k dalším modalitám interakce, jako jsou kliknutí uživatele. Vytváření nových přístupů k pochopení toho, jak uživatelé prostorové sociodemografické vizualizace vnímají a jak s nimi pracují, což pomáhalo identifikovat komunikační bariéry v kartografickém zpracování informací.'
			},
			type: 'external',
			startDate: '2023-01-01', // Approximate
			endDate: '2025-12-31'
		}
	},
	{
		id: 4,
		name: {
			en: 'IGA UP – AI visionaries: Innovative testing methodology for examining religious beliefs',
			cs: 'IGA UP – AI vizionáři: Inovativní metodika testování pro zkoumání náboženských představ'
		},
		shortDescription: {
			en: 'Development of innovative testing methodologies using technology and eye-tracking for examining religious beliefs',
			cs: 'Vývoj inovativních testovacích metodik s využitím technologie a eye-trackingu pro zkoumání náboženských představ'
		},
		description: {
			en: 'This project presents a novel methodology combining artificial intelligence (AI) with eye-tracking to gain deeper insights into religious imagination. The approach examines how participants visualise spiritual ideas through AI-generated images, aiming to identify the religious concepts that significantly influence individuals. Such concepts include anthropomorphism (the tendency to envision the supernatural in human-like forms), holism (the view of the divine as an interconnected essence pervading the universe) and others. Participants answer questions such as “How do you imagine God?” by choosing from AI-generated images shown in random order. Experts in religious studies weight the images for each concept. Using eye-tracking, we analyse participants’ choices, deliberation, interest and patterns of return to images through AOI-based metrics. Statistical analysis reveals the influence of each concept on how different demographic and religious groups imagine these ideas.',
			cs: 'Tento projekt představuje novou metodiku kombinující umělou inteligenci (AI) s eye-trackingem k získání hlubších poznatků o náboženské představivosti. Přístup zkoumá, jak účastníci vizualizují duchovní myšlenky prostřednictvím obrázků generovaných AI, s cílem identifikovat náboženské koncepty, které významně ovlivňují jednotlivce. Mezi tyto koncepty patří antropomorfismus (tendence představovat si nadpřirozeno v lidské podobě), holismus (pohled na božské jako na propojenou esenci prostupující vesmír) a další. Účastníci odpovídají na otázky jako „Jak si představujete Boha?“ výběrem z obrázků generovaných AI v náhodném pořadí. Obrázky jsou pro každý koncept váženy odborníky na religionistiku. Pomocí eye-trackingu analyzujeme volby účastníků, jejich rozvažování, zájem a vzorce návratu k obrázkům prostřednictvím metrik založených na oblastech zájmu (AOI). Statistická analýza odhaluje, jak jednotlivé koncepty ovlivňují to, jak si tyto myšlenky představují různé demografické a náboženské skupiny.'
		},
		identificationNumber: 'IGA_FF_2024_032',
		startDate: '2024-01-01', // Approximate based on "2024"
		endDate: '2025-12-31',
		fundingAgency: {
			en: 'Internal Grant Agency of Palacký University (IGA UP)',
			cs: 'Interní grantová agentura Univerzity Palackého (IGA UP)'
		},
		organizationName: {
			en: 'Palacký University Olomouc',
			cs: 'Univerzita Palackého v Olomouci'
		},
		myRole: {
			title: {
				en: 'Technology and Eye-Tracking Co-Investigator',
				cs: 'Spoluřešitelka technologické a eye-trackingové části'
			},
			description: {
				en: 'I implemented an eye-tracking methodology using a Tobii Pro Fusion eye-tracker to analyse how participants visually engage with AI-generated religious imagery. I set up AOI-based metrics to measure deliberation patterns, areas of interest and how participants returned to specific images. I created dynamic radar charts that visualise participants’ choices in real time, comparing the influence of different religious concepts. I integrated eye-tracking data with AI-generated visual stimuli to build a comprehensive methodology for studying religious imagination.',
				cs: 'Implementovala jsem eye-trackingovou metodiku s využitím eye-trackeru Tobii Pro Fusion ke sledování toho, jak účastníci vizuálně interagují s náboženskými obrazy generovanými AI. Nastavila jsem metriky založené na oblastech zájmu (AOI) pro měření vzorců rozhodování, oblastí zájmu a způsobů, jakými se účastníci vraceli k určitým obrázkům. Vytvořila jsem dynamické radarové grafy, které v reálném čase vizualizují volby účastníků a porovnávají vliv různých náboženských konceptů. Integrovala jsem eye-trackingová data s vizuálními podněty generovanými AI pro vytvoření komplexní metodiky studia náboženské představivosti.'
			},
			type: 'internal',
			startDate: '2024-01-01', // Approximate
			endDate: '2025-12-31'
		}
	},
	{
		id: 5,
		name: {
			en: 'NAKI III – Castles in the Landscape of the Moravian-Silesian Borderland',
			cs: 'NAKI III – Zámky v krajině moravskoslezského pomezí'
		},
		shortDescription: {
			en: 'New forms of presenting unused castle estates in the Moravian-Silesian borderland',
			cs: 'Nové formy prezentace nevyužitých zámeckých objektů na moravskoslezském pomezí'
		},
		description: {
			en: 'The full title of the project is Castles in the Landscape of the Moravian-Silesian Borderland – New Forms of Presenting Unused Historical Objects. It develops tools for the protection and appropriate use of castle estates whose historical development was disrupted after 1945, and looks for sustainable ways to restore their significance as the region’s cultural centres. Model exhibitions with critical catalogues are being prepared for three selected sites, using heritage research methods together with modern survey, documentation and analytical techniques, which are also applied to the cultural and historical values of the surrounding landscape. The outputs include two specialist interactive maps, one documenting the castle sites of the region and one cataloguing the cultural and historical values of the Janovice estate, as well as audiovisual works and guidelines for owners of similar properties. The project is led by the National Heritage Institute together with the Silesian University in Opava and Palacký University Olomouc.',
			cs: 'Celý název projektu zní Zámky v krajině moravskoslezského pomezí – nové formy prezentace nevyužitých historických objektů. Projekt vytváří nástroje pro ochranu a adekvátní využití zámeckých sídel, jejichž historický vývoj byl po roce 1945 přerušen, a hledá udržitelné způsoby, jak jim vrátit význam přirozených kulturních center regionu. Na třech vybraných objektech vznikají modelové výstavy s kritickými katalogy, při nichž se uplatňují metody památkového výzkumu spolu s moderními metodami průzkumu, dokumentace a analýzy, a to i pro kulturně-historické hodnoty okolní krajiny. Mezi výstupy patří dvě interaktivní odborné mapy, jedna dokumentující zámecké objekty v regionu a druhá zachycující kulturně-historické hodnoty Janovického panství, dále audiovizuální díla a doporučení pro vlastníky obdobných objektů. Projekt vede Národní památkový ústav spolu se Slezskou univerzitou v Opavě a Univerzitou Palackého v Olomouci.'
		},
		identificationNumber: 'DH23P03OVV035',
		startDate: '2023-03-01',
		endDate: '2027-12-31',
		fundingAgency: {
			en: 'Ministry of Culture of the Czech Republic (NAKI III)',
			cs: 'Ministerstvo kultury ČR (NAKI III)'
		},
		organizationName: {
			en: 'Palacký University Olomouc',
			cs: 'Univerzita Palackého v Olomouci'
		},
		projectUrl: 'https://zamkyvkrajine.cz',
		relatedSoftware: ['geodata-collector'],
		myRole: {
			title: {
				en: 'Software Developer and UX Designer',
				cs: 'Vývojářka softwaru a UX designérka'
			},
			description: {
				en: 'Development of Geodata Collector, an open-source web tool in which historians from the Department of History, Faculty of Arts, Palacký University, draw and describe objects over historical and georeferenced maps. Preparation of UX design guidelines for the public web application that presents the project results.',
				cs: 'Vývoj nástroje Geodata Collector, open-source webové aplikace, ve které historici z Katedry historie Filozofické fakulty UP zakreslují a popisují objekty nad historickými a georeferencovanými mapami. Příprava zásad UX designu pro veřejnou webovou aplikaci prezentující výsledky projektu.'
			},
			type: 'external',
			startDate: '2025-01-01', // Approximate, involved since 2025
			endDate: 'present'
		}
	}
];

// Czech typesetting: one-letter words bind to the next word
withCzechNbsp(researchProjects);
