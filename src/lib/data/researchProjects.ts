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
			en: 'TAČR – Re-education of dyslexia and development of reading skills using eye-tracking',
			cs: 'TAČR – Reedukace dyslexie a rozvoj čtenářských dovedností s využitím eye-trackingu'
		},
		shortDescription: {
			en: 'Research and development of methods for dyslexia re-education using eye-tracking technology',
			cs: 'Výzkum a vývoj metod pro reedukaci dyslexie s využitím eye-trackingové technologie'
		},
		description: {
			en: "The goal of this project is to develop an interactive automated adaptive software and a battery of intervention tasks for dyslexia re-education and reading skills development. The presented DeveLex system is based on eye movement tracking (eye tracking) and, thanks to an advanced computational module (cognitive modeling), enables real-time adaptation to the current level of the child's abilities, utilizing the principle of the zone of proximal development. The project includes not only an IT solution and a battery for re-education and development of reading skills but also the modification and development of the entire system of care and services in the field of dyslexia intervention. The project aims to create cooperation between psychological counseling centers, library networks, and parents. The project is built on connecting current knowledge from pedagogy, statistics, psychology, optometry, and IT.",
			cs: 'Cílem projektu je vývoj interaktivního automatizovaného adaptivního softwaru a baterie intervenčních úloh pro reedukaci dyslexie a rozvoj čtenářských dovedností. Představený systém DeveLex je založen na principu sledování očních pohybů (eye-tracking) a díky pokročilému výpočetnímu modulu (kognitivní modelování) umožní adaptaci v reálném čase na aktuální úroveň schopností dítěte, díky čemuž řešení využívá principu zóny proximálního vývoje. Součástí projektu je nejen IT řešení, baterie pro reedukaci a rozvoj čtenářských dovedností, ale i úprava a rozvoj celého systému péče a služeb v oblasti intervence dyslexie. Projekt cílí na vytvoření spolupráce mezi PPP, sítí knihoven a rodiči. Projekt je postaven na propojení současných poznatků z oblasti pedagogiky, statistiky, psychologie, optometrie a informatiky.'
		},
		identificationNumber: 'TQ01000037',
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
				en: 'Development of eye-tracking software components for the DeveLex system, implementation of cognitive modeling algorithms, and participation in research activities related to dyslexia intervention methods.',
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
			en: 'Research on digital technologies and their impact on wellbeing',
			cs: 'Výzkum digitálních technologií a jejich vlivu na wellbeing'
		},
		description: {
			en: 'DigiWELL, or Excellence in research in the field of digital technologies and wellbeing, is a project led by Steriani Elavsky from the University of Ostrava, who has been our long-time colleague at IRTIS - we collaborated, for example, on the project "A Look into the Future: Understanding the Impact of Technologies on Adolescent Wellbeing." The goal of DigiWELL is to connect top scientists from eight partner institutions and various disciplines who will focus on the broad area of digital technology use in the context of wellbeing - physical, mental, and social well-being of the population. In the project, we will map and analyze the impacts of digital technology use on individuals and society, and we will also focus on developing new methods and tools to improve wellbeing (e.g., new applications and interventions). Subsequently, we will collaborate with technology companies and governmental and non-profit organizations to jointly translate our new findings into forms that will have practical impacts and benefits for the entire society.',
			cs: 'DigiWELL, neboli Excelentní výzkum v oblasti digitálních technologií a wellbeingu, je projekt řešitelky Steriani Elavsky z Ostravské univerzity, která je naší dlouholetou kolegyní také v IRTIS – spolupracovali jsme například v projektu Pohled do budoucnosti: porozumění vlivu technologií na wellbeing adolescentů. Cílem DigiWELLu je propojit špičkové vědce z osmi partnerských institucí a z různých oborů, kteří se zaměří na širokou oblast používání digitálních technologií v kontextu wellbeingu – fyzické, psychické a sociální životní pohody obyvatel. V projektu budeme mapovat a analyzovat dopady používání digitálních technologií na jednotlivce i společnost a zaměříme se také na vývoj nových metod a nástrojů pro zlepšení wellbeingu (např. nových aplikací a intervencí). Posléze budeme spolupracovat s technologickými firmami a vládními i neziskovými organizacemi, abychom společně přenesli naše nové poznatky do podoby, která bude mít praktické dopady a přínos pro celou společnost.'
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
				en: 'Programming interactive digital stimuli for psychological experiments within the project. Developing specialized software tools that enable researchers to study the impacts of digital technology use on wellbeing through controlled experimental conditions. Creating responsive and engaging digital interfaces that incorporate eye-tracking methodologies to precisely measure user interactions and responses.',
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
			cs: 'GAČR – Identifikace bariér v procesu komunikace prostorových sociálně-demografických informací'
		},
		shortDescription: {
			en: 'Research on barriers in communicating spatial socio-demographic information',
			cs: 'Výzkum bariér v komunikaci prostorových sociálně-demografických informací'
		},
		description: {
			en: 'The most efficient way to communicate spatial information is through visualization using maps, but the effectiveness of these maps is dependent on the visualization methods used. The process of interpreting static maps is already well-understood; with the development of new technology, advanced interactive approaches which have not yet been sufficiently verified are emerging. To streamline the cartographic communication process, it is necessary to investigate the impact of interactive geovisualization methods on users. It is key to verify the effectiveness of the flow of information between the author of visualization and its users in social disciplines like sociology and demography. Barriers disrupting this process and leading to the loss of information will be identified by qualitative testing. Subsequently, a quantitative approach will be used to verify the existence of these barriers on large populations. The results will help to uncover the mechanisms of the cartographic communication process.',
			cs: 'Nejefektivnějším způsobem komunikace prostorových informací je vizualizace pomocí map, ale účinnost těchto map závisí na použitých metodách vizualizace. Proces interpretace statických map je již dobře pochopen; s vývojem nových technologií se objevují pokročilé interaktivní přístupy, které dosud nebyly dostatečně ověřeny. Pro zefektivnění kartografického komunikačního procesu je nutné zkoumat dopad interaktivních geovizualizačních metod na uživatele. Klíčové je ověřit efektivitu toku informací mezi autorem vizualizace a jejími uživateli v sociálních disciplínách jako sociologie a demografie. Bariéry narušující tento proces a vedoucí ke ztrátě informací budou identifikovány kvalitativním testováním. Následně bude použit kvantitativní přístup k ověření existence těchto bariér na velkých populacích. Výsledky pomohou odhalit mechanismy kartografického komunikačního procesu.'
		},
		identificationNumber: '23-06187S',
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
				en: 'Eye-tracking Analyst',
				cs: 'Eye-tracking analytička'
			},
			description: {
				en: 'Specialized in eye-tracking analysis, developing innovative methods for collecting and visualizing eye movement data in relation to other interaction modalities, such as user clicks. Creating new approaches to understand how users perceive and interact with spatial socio-demographic visualizations, helping to identify communication barriers in cartographic information processing.',
				cs: 'Specializace na analýzu eye-trackingových dat, vývoj inovativních metod pro sběr a vizualizaci dat o pohybu očí ve vztahu k dalším modalitám interakce, jako jsou kliknutí uživatele. Vytváření nových přístupů k pochopení toho, jak uživatelé vnímají a interagují s prostorovými socio-demografickými vizualizacemi, což pomáhá identifikovat komunikační bariéry v kartografickém zpracování informací.'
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
			cs: 'IGA UP – AI vizionáři: Inovativní testování metodiky pro zkoumání náboženských představ'
		},
		shortDescription: {
			en: 'Development of innovative testing methodologies using technology and eye-tracking for examining religious beliefs',
			cs: 'Vývoj inovativních testovacích metodik s využitím technologie a eye-trackingu pro zkoumání náboženských představ'
		},
		description: {
			en: 'This project presents a novel methodology combining artificial intelligence (AI) with eye-tracking to gain deeper insights into religious imagination. The approach examines how participants visualize spiritual ideas through AI-generated images, aiming to identify the religious concepts that significantly influence individuals. Such concepts include anthropomorphism—the tendency to envision the supernatural in human-like forms, holism—the view of the divine as an interconnected essence pervading the universe, and others. Participants answer questions such as "How do you imagine God?" by choosing from AI-generated images in randomized order. Images are weighted for each concept by experts in religious studies. Using eye-tracking technology, we analyze participants\' choices, deliberation, interest, and return patterns to images through AOI-based metrics. Statistical analysis reveals the influence of each concept on the imagination of different ideas between specific demographic and religious groups.',
			cs: 'Tento projekt představuje novou metodiku kombinující umělou inteligenci (AI) s eye-trackingem k získání hlubších poznatků o náboženské představivosti. Přístup zkoumá, jak účastníci vizualizují duchovní myšlenky prostřednictvím obrázků generovaných AI, s cílem identifikovat náboženské koncepty, které významně ovlivňují jednotlivce. Mezi tyto koncepty patří antropomorfismus – tendence představovat si nadpřirozeno v lidské podobě, holismus – pohled na božské jako na propojenou esenci prostupující vesmír, a další. Účastníci odpovídají na otázky jako "Jak si představujete Boha?" výběrem z obrázků generovaných AI v náhodném pořadí. Obrázky jsou váženy pro každý koncept odborníky na religionistiku. Pomocí eye-trackingové technologie analyzujeme volby účastníků, jejich rozvažování, zájem a vzorce návratu k obrázkům prostřednictvím metrik založených na oblastech zájmu (AOI). Statistická analýza odhaluje vliv každého konceptu na představivost různých myšlenek mezi specifickými demografickými a náboženskými skupinami.'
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
				en: 'Technology and Eye-tracking Co-investigator',
				cs: 'Spoluřešitelka technologické a eye-tracking části'
			},
			description: {
				en: "I implemented eye-tracking methodology using Tobii Pro Fusion eye-tracker to analyze how participants visually engage with AI-generated religious imagery. I developed AOI-based metrics to measure deliberation patterns, areas of interest, and how participants returned to specific images. I created dynamic radar charts that visualize participants' choices in real-time, comparing the influence of different religious concepts. I integrated eye-tracking data with AI-generated visual stimuli to build a comprehensive methodology for studying religious imagination.",
				cs: 'Implementovala jsem eye-trackingovou metodiku s využitím eye-trackeru Tobii Pro Fusion ke sledování toho, jak účastníci vizuálně interagují s náboženskými obrazy generovanými AI. Vyvinula jsem metriky založené na oblastech zájmu (AOI) pro měření vzorců rozhodování, oblastí zájmu a způsobů, jakými se účastníci vraceli k určitým obrázkům. Vytvořila jsem dynamické radarové grafy, které v reálném čase vizualizují volby účastníků a porovnávají vliv různých náboženských konceptů. Integrovala jsem eye-trackingová data s vizuálními podněty generovanými AI pro vytvoření komplexní metodiky studia náboženské představivosti.'
			},
			type: 'internal',
			startDate: '2024-01-01', // Approximate
			endDate: '2025-12-31'
		}
	}
];
