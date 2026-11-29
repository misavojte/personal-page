import { withCzechNbsp } from '../utils/czechTypography';
type LangEntry = {
	en: string; // English
	cs: string; // Czech
};

export type SoftwareItem = {
	slug: string; // URL of the detail page: /research/software/<slug>/
	name: string;
	description: LangEntry; // one sentence: what it does and for whom
	about: LangEntry[]; // paragraphs for the detail page; inline links as [text](https://…)
	url?: string; // live app or project page
	openSource: boolean; // source code publicly available
	closedForNow?: boolean; // not public yet, planned to open after development
	repository?: string; // source code (e.g. GitHub)
	since: number; // year development started
	active: boolean; // still actively developed
	// The small facts table on the detail page ("At a glance"): only what the prose does not say.
	// Rows without data are left out; with no rows at all the table is not shown.
	stack?: string[]; // main technologies it is built with
	license?: { name: string; url: string }; // licence of the source code (SPDX name)
	package?: { name: string; registry: string; url: string }; // e.g. npm package
	docs?: string; // documentation or user guide
	facts?: { label: LangEntry; value: LangEntry }[]; // further rows specific to the tool
	images?: { src: string; width: number; height: number; alt: LangEntry }[]; // screenshots in /static, first = main
	relatedPublications?: number[]; // IDs from bibliography.ts describing the tool
	featured?: boolean; // pin as the highlighted software on the home page (only one item)
};

// Software I develop (open-source or not, e.g. map applications), most important first.
// Each item counts towards the number on the home page; add new tools as new entries.
export const software: SoftwareItem[] = [
	{
		slug: 'gazeplotter',
		name: 'GazePlotter',
		description: {
			en: 'Free browser app for visualising and analysing AOI-based eye-tracking data.',
			cs: 'Bezplatná webová aplikace pro vizualizaci a analýzu eye-trackingových dat podle oblastí zájmu.'
		},
		about: [
			{
				en: 'GazePlotter is a free, open-source [web application](https://gazeplotter.com) for visualising and analysing eye-tracking data based on areas of interest (AOIs). I develop it so that anyone can explore their gaze data straight in the browser: no installation, registration or coding is needed, and the data never leave the computer, because everything is processed locally.',
				cs: 'GazePlotter je bezplatná open-source [webová aplikace](https://gazeplotter.com) pro vizualizaci a analýzu eye-trackingových dat podle oblastí zájmu (AOI). Vyvíjím ji proto, aby si kdokoli mohl svá data o pohledu prozkoumat přímo v prohlížeči: bez instalace, registrace i programování, a data přitom nikdy neopustí počítač, protože se vše zpracovává lokálně.'
			},
			{
				en: 'It reads raw exports from six eye-tracking programs (Tobii Pro Lab, SMI BeGaze, Pupil Cloud, Gazepoint Analysis, OGAMA and Varjo XR) and turns them into an interactive dashboard: scarf plots showing who looked where and when, AOI transition matrices, bar charts of common metrics such as dwell time or time to first fixation, and time-binned AOI occupancy charts for whole groups of participants. It also handles dynamic AOIs that move or appear and disappear over time.',
				cs: 'Načte surové exporty ze šesti eye-trackingových programů (Tobii Pro Lab, SMI BeGaze, Pupil Cloud, Gazepoint Analysis, OGAMA a Varjo XR) a vytvoří z nich interaktivní dashboard: scarf ploty ukazující, kdo se kam a kdy díval, přechodové matice mezi oblastmi zájmu, sloupcové grafy běžných metrik, jako je doba pohledu nebo čas do první fixace, a grafy časově členěné obsazenosti oblastí za celé skupiny účastníků. Zvládá i dynamické oblasti zájmu, které se v čase pohybují nebo objevují a mizí.'
			},
			{
				en: 'Plots can be arranged by drag and drop and exported as images, and the computed metrics can be downloaded as CSV for further statistics. Step-by-step guides are in the [documentation](https://gazeplotter.com/docs). GazePlotter is also available as an npm package for embedding in Svelte applications.',
				cs: 'Grafy lze libovolně rozmístit přetažením a exportovat jako obrázky, vypočtené metriky pak stáhnout do CSV pro další statistické zpracování. Návody krok za krokem najdete v [dokumentaci](https://gazeplotter.com/docs). GazePlotter je k dispozici také jako npm balíček, který lze vložit do aplikací ve Svelte.'
			}
		],
		url: 'https://gazeplotter.com',
		openSource: true,
		repository: 'https://github.com/misavojte/GazePlotter',
		since: 2023,
		active: true,
		stack: ['Svelte', 'TypeScript'],
		license: { name: 'GPL-3.0', url: 'https://www.gnu.org/licenses/gpl-3.0.html' },
		package: {
			name: 'gazeplotter',
			registry: 'npm',
			url: 'https://www.npmjs.com/package/gazeplotter'
		},
		docs: 'https://gazeplotter.com/docs',
		images: [
			{
				src: '/gazeplotter.jpg',
				width: 1117,
				height: 725,
				alt: { en: 'GazePlotter dashboard', cs: 'Dashboard aplikace GazePlotter' }
			}
		],
		relatedPublications: [8, 9],
		featured: true
	},
	{
		slug: 'gazedeck',
		name: 'GazeDeck',
		description: {
			en: 'Gaze interaction on any surface using mobile eye-tracking glasses.',
			cs: 'Ovládání pohledem na libovolné ploše pomocí mobilních eye-tracking brýlí.'
		},
		about: [
			{
				en: 'GazeDeck is a proof-of-concept application that brings gaze-based interaction beyond the desktop screen. AprilTag markers placed around a surface (a monitor or a projection wall, for example) let mobile eye-tracking glasses (Pupil Neon and Tobii Pro Glasses 3) map gaze onto that surface, and several pairs of glasses can connect at once.',
				cs: 'GazeDeck je prototypová aplikace, která přenáší ovládání pohledem z obrazovky počítače i na jiné plochy. Díky značkám AprilTag umístěným kolem plochy (třeba monitoru nebo projekční stěny) mobilní eye-tracking brýle (Pupil Neon a Tobii Pro Glasses 3) určí, kam se člověk na ploše dívá, a připojit se může i několik brýlí najednou.'
			},
			{
				en: 'Gaze data are streamed over WebSockets to any web application. A web map can then be zoomed with gaze gestures, scrolled by looking past its edge, or shared: each person’s gaze appears as a coloured dot and a short dwell sends a ping to the others. The same stream drives a game in which the Earth shoots down asteroids wherever the player looks.',
				cs: 'Data o pohledu se přes WebSockety posílají do libovolné webové aplikace. Webovou mapu pak lze přibližovat gesty očí, posouvat pohledem za její okraj nebo sdílet: pohled každého účastníka se zobrazuje jako barevná tečka a krátkým zahleděním lze ostatní upozornit na zajímavé místo. Stejná data pohánějí i hru, ve které Země sestřeluje asteroidy tam, kam se hráč podívá.'
			}
		],
		openSource: false,
		closedForNow: true,
		since: 2025,
		active: true,
		stack: ['AprilTag', 'WebSockets'],
		facts: [
			{
				label: { en: 'Eye trackers', cs: 'Eye-trackery' },
				value: { en: 'Pupil Neon, Tobii Pro Glasses 3', cs: 'Pupil Neon, Tobii Pro Glasses 3' }
			}
		],
		images: [
			{
				src: '/gazedeck.png',
				width: 401,
				height: 264,
				alt: {
					en: 'Two people wearing eye-tracking glasses look at a web map on a monitor framed by AprilTag markers, with coloured circles marking their gaze',
					cs: 'Dva lidé s eye-tracking brýlemi se dívají na webovou mapu na monitoru lemovaném značkami AprilTag, barevné kruhy ukazují, kam se dívají'
				}
			}
		]
	},
	{
		slug: 'geodata-collector',
		name: 'Geodata Collector',
		description: {
			en: 'Open-source web tool for digitising historical and georeferenced maps: points, lines and areas drawn right in the browser.',
			cs: 'Open-source webový nástroj pro digitalizaci historických a georeferencovaných map: body, linie a plochy zakreslené přímo v prohlížeči.'
		},
		about: [
			{
				en: 'Geodata Collector is a web tool developed at the Department of Geoinformatics, Faculty of Science, Palacký University Olomouc, for historians from the Department of History, Faculty of Arts, Palacký University. It runs entirely in the browser with no installation or GIS skills needed. Its source code is open under the MIT licence, so any team can run it on its own server with its own form fields. It suits digital humanities, heritage care and any team that needs to vectorise old maps together.',
				cs: 'Geodata Collector je webový nástroj, který vznikl na Katedře geoinformatiky Přírodovědecké fakulty Univerzity Palackého v Olomouci pro odborníky z Katedry historie Filozofické fakulty UP. Funguje celý v prohlížeči, bez instalace a bez znalosti GIS. Jeho zdrojový kód je otevřený pod licencí MIT, takže si ho může kterýkoli tým spustit na vlastním serveru s vlastními poli formuláře. Hodí se pro digitální humanitní vědy, památkovou péči i pro kohokoli, kdo potřebuje společně vektorizovat staré mapy.'
			},
			{
				en: 'Historians layer historical and georeferenced maps over current base maps (with adjustable transparency), draw points, lines and areas, and describe each object in a short guided form. Shapes can be refined at any time by dragging, adding or removing vertices, and every change is saved automatically.',
				cs: 'Historici si přes současné podkladové mapy překrývají historické a georeferencované mapy (s nastavitelnou průhledností), zakreslují body, linie a plochy a každý objekt popíšou v krátkém formuláři, který je provede krok za krokem. Tvar lze kdykoli doladit přetažením, přidáním či odebráním vrcholů a každá změna se uloží automaticky.'
			},
			{
				en: 'Behind the simple interface, an administrator can manage map layers, the descriptive fields of the form and user accounts without touching the code; every edit is versioned, so earlier states of a record can be compared and restored, and the data can be exported to GeoJSON.',
				cs: 'Za jednoduchým rozhraním stojí správa pro administrátora: mapové vrstvy, pole formuláře i uživatelské účty lze měnit bez zásahu do kódu. Každá úprava se verzuje, takže starší stav záznamu lze porovnat a obnovit, a data jdou exportovat do GeoJSON.'
			},
			{
				en: 'The tool belongs to the project Castles in the Landscape of the Moravian-Silesian Borderland (NAKI III, Ministry of Culture of the Czech Republic, 2023–2027), led by the National Heritage Institute together with the Silesian University in Opava and Palacký University. The project looks for new ways to present castle estates whose development was disrupted after 1945, and the collected geometries serve as a basis for its specialist interactive maps.',
				cs: 'Nástroj vznikl v rámci projektu Zámky v krajině moravskoslezského pomezí (NAKI III, Ministerstvo kultury ČR, 2023–2027), který vede Národní památkový ústav spolu se Slezskou univerzitou v Opavě a Univerzitou Palackého. Projekt hledá nové způsoby prezentace zámeckých panství, jejichž vývoj byl po roce 1945 přerušen, a zakreslené geometrie slouží jako podklad pro jeho interaktivní odborné mapy.'
			}
		],
		openSource: true,
		repository: 'https://github.com/misavojte/GeodataCollector',
		since: 2026,
		active: true,
		stack: ['SvelteKit', 'OpenLayers', 'PHP', 'MySQL'],
		license: { name: 'MIT', url: 'https://opensource.org/license/mit' },
		images: [
			{
				src: '/zamky-v-krajine.png',
				width: 1257,
				height: 793,
				alt: {
					en: 'Web map with drawn points, lines and areas next to a form for adding a new object',
					cs: 'Webová mapa se zakreslenými body, liniemi a plochami vedle formuláře pro přidání nového objektu'
				}
			}
		]
	},
	{
		slug: 'trinity-3d-viewer',
		name: 'Trinity 3D Viewer',
		description: {
			en: 'Web 3D viewer linking a model of the Holy Trinity Column in Olomouc with conservation survey data.',
			cs: 'Webový 3D prohlížeč, který propojuje model sloupu Nejsvětější Trojice v Olomouci s daty restaurátorského průzkumu.'
		},
		about: [
			{
				en: 'Trinity 3D Viewer is a web application that the National Heritage Institute uses in caring for the Holy Trinity Column in Olomouc, developed in cooperation with Palacký University and its Department of Geoinformatics. It shows a detailed textured 3D model of the column, a UNESCO World Heritage Site, directly in the browser, using the 3DHOP framework.',
				cs: 'Trinity 3D Viewer je webová aplikace, kterou Národní památkový ústav využívá při péči o sloup Nejsvětější Trojice v Olomouci. Vznikla ve spolupráci s Univerzitou Palackého a její Katedrou geoinformatiky. Přímo v prohlížeči zobrazuje podrobný texturovaný 3D model sloupu, památky UNESCO, s využitím frameworku 3DHOP.'
			},
			{
				en: 'Survey sampling points are placed on the model as markers, grouped by campaign: salt content and surface crusts from 2024 and gilding from 2025. Clicking a point shows a photo of the spot and its measurements, colour-coded relative to the other points. For salts, these are chloride, nitrate and sulphate contents at several depths, so conservators can see at a glance where salt levels in the stone are high. For gilding, they are the estimated thickness of the gold layer and the elemental composition of the alloy.',
				cs: 'Na modelu jsou vyznačena místa odběru vzorků, rozdělená podle průzkumů: zasolení a krusty z roku 2024 a zlacení z roku 2025. Po kliknutí na místo se zobrazí jeho fotografie a naměřené hodnoty, barevně odlišené vzhledem k ostatním místům. U zasolení jde o obsah chloridů, dusičnanů a síranů v několika hloubkách, takže památkáři na první pohled vidí, kde je obsah solí v kameni vysoký. U zlacení jde o odhad tloušťky zlaté vrstvy a prvkové složení slitiny.'
			},
			{
				en: 'Groups of points can be shown or hidden and recoloured, and the expert reports are available as PDFs. Access is password-protected.',
				cs: 'Skupiny odběrných míst lze zapínat, vypínat i přebarvit a k dispozici jsou také odborné zprávy v PDF. Přístup je chráněný heslem.'
			}
		],
		openSource: false,
		since: 2025,
		active: true,
		stack: ['3DHOP'],
		images: [
			{
				src: '/trinity.png',
				width: 799,
				height: 785,
				alt: {
					en: '3D model of the Holy Trinity Column in Olomouc with coloured sampling points and a panel of point groups',
					cs: '3D model sloupu Nejsvětější Trojice v Olomouci s barevnými odběrnými body a panelem skupin bodů'
				}
			},
			{
				src: '/trinity-detail.png',
				width: 1090,
				height: 837,
				alt: {
					en: 'Close-up of a gilded statue on the column with a highlighted sampling point and a panel showing gilding thickness and alloy composition',
					cs: 'Detail zlacené sochy na sloupu se zvýrazněným odběrným bodem a panelem s tloušťkou zlacení a složením slitiny'
				}
			}
		]
	}
];

// Czech typesetting: one-letter words bind to the next word
withCzechNbsp(software);
