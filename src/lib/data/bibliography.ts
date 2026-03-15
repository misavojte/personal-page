export type LangEntry = {
	en: string; // English
	cs: string; // Czech
};

type BibliographyItemFirst = {
	authors: string[]; // ["First Name Family Name", "First Name Family Name", ...]
	lang: 'en' | 'cs';
	title: LangEntry;
	abstract: LangEntry;
	description: LangEntry; // description of the publication in circa 50 words in accessible language for general public
	year: number;
	journal: string;
	doi: string;
	contribution?: LangEntry[];
	questions?: { q: LangEntry; a: LangEntry }[];
	citation: {
		bibtex: string; // original bibtex for parsing
		apacite: string; // citation in APA styles
	};
};

export type BibliographyItem = BibliographyItemFirst & {
	id: number;
	researchGate: string;
};

export const bibliography: BibliographyItem[] = [
	{
		id: 8,
		researchGate: 'https://www.researchgate.net/publication/401958673_GazePlotter_An_open-source_solution_for_the_automatic_generation_of_scarf_plots_from_eye-tracking_data',
		authors: ['Michaela Vojtechovska', 'Stanislav Popelka'],
		lang: 'en',
		title: {
			en: 'GazePlotter: An open-source solution for the automatic generation of scarf plots from eye-tracking data',
			cs: 'GazePlotter: Open-source řešení pro automatické generování scarf plotů z dat eye-trackingu'
		},
		abstract: {
			en: 'Eye-tracking is widely used to study perception, learning, and decision-making, yet visualising temporally structured gaze behaviour remains challenging. Scarf plots (also known as sequence charts) help illustrate when and where participants focus attention, but existing tools are often proprietary, static, or require programming expertise. GazePlotter is an open-source, browser-based application designed to lower these barriers. GazePlotter automatically processes raw exports from six eye-tracking software tools, including Tobii Pro Lab and GazePoint Analysis, and generates interactive, customisable scarf plots. It supports dynamic areas of interest (AOIs), multiple timeline modes (absolute, relative, ordinal), and enables side-by-side comparisons across participants, groups, or stimuli. Complementary visualisations—such as bar charts and transition matrices—can be combined within interactive dashboards. The application runs entirely in the browser (available at https://gazeplotter.com), preserving data privacy and requiring no installation or registration. Its data pipeline—from import through parsing, AOI aggregation, and export—was validated against proprietary software outputs, with high agreement across key metrics. Parsing is memory-efficient and tested on multi-gigabyte datasets, with consistent functionality across Chrome, Firefox, Safari, and Edge. A task-based usability evaluation demonstrated successful task completion and positive perceived pragmatic and hedonic quality among participants with prior experience in eye-tracking methodology. By enabling non-programmers to create exploratory visualisations directly from raw exports, GazePlotter makes temporally structured gaze data accessible for reproducible, shareable visual analysis. Beyond eye-tracking, the same workflow generalises to any temporally ordered categorical sequence from a compatible CSV input.',
			cs: 'Eye-tracking je široce využíván ke studiu vnímání, učení a rozhodování, avšak vizualizace časově strukturovaného chování pohledu zůstává náročná. Scarf ploty (označované také jako sekvenční grafy) pomáhají ilustrovat, kdy a kde účastníci soustředí pozornost, ale existující nástroje jsou často proprietární, statické nebo vyžadují programátorské znalosti. GazePlotter je open-source, prohlížečová aplikace navržená ke snižování těchto bariér. GazePlotter automaticky zpracovává surové exporty ze šesti softwarových nástrojů pro eye-tracking, včetně Tobii Pro Lab a GazePoint Analysis, a generuje interaktivní, přizpůsobitelné scarf ploty. Podporuje dynamické oblasti zájmu (AOI), více módů časové osy (absolutní, relativní, ordinální) a umožňuje srovnávání účastníků, skupin nebo stimulů vedle sebe. Doplňkové vizualizace—jako sloupcové grafy a přechodové matice—lze kombinovat v interaktivních dashboardech. Aplikace běží zcela v prohlížeči (dostupná na https://gazeplotter.com), zachovává soukromí dat a nevyžaduje instalaci ani registraci. Datový pipeline—od importu přes parsování a agregaci AOI až po export—byl validován vůči výstupům proprietárního softwaru s vysokou shodou klíčových metrik. Parsování je paměťově efektivní a testováno na vícegibabajtových datasetech s konzistentní funkčností napříč prohlížeči Chrome, Firefox, Safari a Edge. Uživatelské hodnocení prokázalo úspěšné splnění úloh a pozitivní vnímanou pragmatickou a hedonickou kvalitu mezi účastníky se zkušenostmi v metodologii eye-trackingu. Tím, že umožňuje neprogramátorům vytvářet průzkumné vizualizace přímo ze surových exportů, GazePlotter zpřístupňuje časově strukturovaná data pohledu pro reprodukovatelnou, sdílitelnou vizuální analýzu.'
		},
		description: {
			en: 'GazePlotter is a free, browser-based tool that turns raw eye-tracking exports into interactive scarf plots without any programming. It supports six software formats, handles moving areas of interest in videos and dynamic stimuli, keeps all data private by processing everything locally, and was verified to match professional tools within one millisecond accuracy.',
			cs: 'GazePlotter je bezplatný, prohlížečový nástroj, který přeměňuje surové exporty eye-trackingu na interaktivní scarf ploty bez jakéhokoli programování. Podporuje šest softwarových formátů, pracuje s pohybujícími se oblastmi zájmu ve videích a dynamických stimulech, zachovává soukromí veškerých dat lokálním zpracováním a byl ověřen s přesností jedné milisekundy vůči profesionálním nástrojům.'
		},
		year: 2026,
		journal: 'Behavior Research Methods',
		doi: '10.3758/s13428-026-02959-5',
		contribution: [
			{
				en: 'Introduces a browser-based, installation-free platform that automatically recognises and parses raw exports from six major eye-tracking software tools—removing the need for custom preprocessing scripts or programming expertise.',
				cs: 'Představuje prohlížečovou platformu bez nutnosti instalace, která automaticky rozpoznává a parsuje surové exporty ze šesti hlavních softwarových nástrojů pro eye-tracking—čímž odstraňuje potřebu vlastních skriptů nebo programátorských znalostí.'
			},
			{
				en: 'Provides full support for dynamic AOIs that change position or visibility over time, with per-participant visibility layers, directly addressing a gap in all existing open-source scarf plot tools.',
				cs: 'Poskytuje plnou podporu dynamických AOI, které v průběhu času mění polohu nebo viditelnost, s vrstvami viditelnosti pro jednotlivé účastníky, čímž přímo řeší mezeru všech existujících open-source nástrojů pro scarf ploty.'
			},
			{
				en: 'Implements three timeline modes—absolute (ms), relative (normalised duration), and ordinal (segment order)—enabling flexible temporal interpretation without data re-export.',
				cs: 'Implementuje tři módy časové osy—absolutní (ms), relativní (normalizovaná délka) a ordinální (pořadí segmentů)—umožňující flexibilní časovou interpretaci bez nutnosti nového exportu dat.'
			},
			{
				en: 'Ensures privacy-preserving, fully client-side computation with no data transmission, supporting use in clinical, educational, and institutional contexts where gaze data must remain within trusted environments.',
				cs: 'Zajišťuje ochranu soukromí prostřednictvím plně klientského zpracování bez přenosu dat, což podporuje využití v klinických, vzdělávacích a institucionálních kontextech, kde musí data pohledu zůstat v důvěryhodném prostředí.'
			},
			{
				en: 'Validates AOI-level metrics against SMI BeGaze and Tobii Pro Lab within ±1 ms tolerance for temporal measures and exact match for fixation counts, confirming quantitative reliability alongside exploratory utility.',
				cs: 'Validuje metriky na úrovni AOI vůči SMI BeGaze a Tobii Pro Lab s tolerancí ±1 ms pro časové míry a přesnou shodou pro počty fixací, čímž potvrzuje kvantitativní spolehlivost vedle průzkumné využitelnosti.'
			},
			{
				en: 'Demonstrates positive user experience across 35 participants with a UEQ-S Overall score in the "Excellent" category and Hedonic Quality placing GazePlotter in the top 10% of the global benchmark dataset.',
				cs: 'Demonstruje pozitivní uživatelskou zkušenost u 35 účastníků s celkovým skóre UEQ-S v kategorii „Vynikající" a hedonickou kvalitou řadící GazePlotter do 10 % nejlepších v globálním benchmarkovém datasetu.'
			}
		],
		questions: [
			{
				q: {
					en: 'What is a scarf plot and what analytical problem does it solve in eye-tracking research?',
					cs: 'Co je scarf plot a jaký analytický problém řeší ve výzkumu eye-trackingu?'
				},
				a: {
					en: 'A scarf plot (or sequence chart) represents gaze as colour-coded AOI segments aligned on a shared timeline and stacked by participant. It was introduced by Richardson and Dale (2005) to address limitations of heatmaps and aggregate metrics, which erase the chronological structure of attention. The article frames scarf plots as tools for first-pass interpretation—revealing when participants attend to specific elements, who does so, and in what order—making them particularly informative for process-oriented studies where the sequence and rhythm of information acquisition matter more than cumulative exposure.',
					cs: 'Scarf plot (nebo sekvenční graf) zobrazuje pohled jako barevně kódované segmenty AOI seřazené na společné časové ose a vrstvené podle účastníků. Zavedli jej Richardson a Dale (2005) k překonání omezení heatmap a souhrnných metrik, které stírají chronologickou strukturu pozornosti. Článek rámuje scarf ploty jako nástroje pro prvotní interpretaci—odhalují, kdy účastníci věnují pozornost konkrétním prvkům, kdo tak činí a v jakém pořadí—což je činí zvláště informativními pro procesně orientované studie, kde sekvence a rytmus získávání informací hrají větší roli než kumulativní expozice.'
				}
			},
			{
				q: {
					en: 'How can a remote usability study be instrumented directly inside a web application?',
					cs: 'Jak lze vzdálenou studii použitelnosti instrumentovat přímo uvnitř webové aplikace?'
				},
				a: {
					en: 'The article describes embedding a full evaluation protocol—informed consent, ten task prompts, and a UEQ-S questionnaire—into the application itself. Task success and completion times were captured in real time by hooking into the undo/redo event pipeline, so every logged action corresponded to a verified functional operation rather than self-reported behaviour. This instrumented approach eliminated the need for screen-sharing, external survey tools, or facilitator presence, enabling unmoderated remote collection of both behavioural and attitudinal data within a single session.',
					cs: 'Článek popisuje vložení kompletního evaluačního protokolu—informovaného souhlasu, deseti úkolových výzev a dotazníku UEQ-S—přímo do aplikace. Úspěšnost a časy plnění úkolů byly zachyceny v reálném čase napojením na pipeline událostí undo/redo, takže každá zaznamenaná akce odpovídala ověřené funkční operaci, nikoliv sebehodnocení. Tento instrumentovaný přístup eliminoval potřebu sdílení obrazovky, externích dotazníkových nástrojů či přítomnosti facilitátora a umožnil nemoderovaný vzdálený sběr behaviorálních i postojových dat v rámci jediné relace.'
				}
			},
			{
				q: {
					en: 'Why does temporal flattening in heatmaps misrepresent cognitive strategy?',
					cs: 'Proč temporální zploštění v heatmapách zkresluje kognitivní strategii?'
				},
				a: {
					en: 'Heatmaps compress the full chronological sequence of gaze into a single static density field, erasing the distinction between early orienting fixations and late evaluative ones. Spatial smoothing further masks individual variability—an outlier\'s intense focus can propagate as apparent group consensus. The article argues that without a temporal dimension, researchers cannot recover the order, rhythm, or phase structure of attention, which is precisely the information needed to infer strategy differences, learning progressions, or decision-stage transitions.',
					cs: 'Heatmapy komprimují celou chronologickou sekvenci pohledu do jediného statického pole hustoty, čímž stírají rozdíl mezi počátečními orientačními fixacemi a pozdními hodnotícími. Prostorové vyhlazování dále maskuje individuální variabilitu—intenzivní zaměření jednoho odlehlého účastníka se může projevit jako zdánlivý skupinový konsensus. Článek argumentuje, že bez temporální dimenze nelze rekonstruovat pořadí, rytmus ani fázovou strukturu pozornosti, tedy právě informaci potřebnou k odvození rozdílů ve strategiích, průběhu učení nebo přechodech mezi rozhodovacími fázemi.'
				}
			},
			{
				q: {
					en: 'How can browser-based streaming parse multi-gigabyte eye-tracking files without exhausting memory?',
					cs: 'Jak může prohlížečové streamování parsovat vícegibabajtové soubory eye-trackingu bez vyčerpání paměti?'
				},
				a: {
					en: 'Rather than loading entire exports into memory, the article describes a chunk-by-chunk processing pipeline built on the JavaScript ReadableStream API. Each chunk is parsed, transformed, and aggregated incrementally before the next is read. Parsing routines run in parallel Web Workers to avoid blocking the main thread. On a mid-range laptop, a 12.76 GB file (38 participants, 1 320 AOIs) was parsed in under four minutes with heap usage staying below 30 MB—demonstrating that processing time scales with file size while memory remains bounded.',
					cs: 'Místo načítání celých exportů do paměti článek popisuje pipeline zpracovávající data po blocích, postavený na JavaScript ReadableStream API. Každý blok je parsován, transformován a agregován inkrementálně před načtením dalšího. Parsovací rutiny běží v paralelních Web Workerech, aby neblokovaly hlavní vlákno. Na notebooku střední třídy byl soubor o velikosti 12,76 GB (38 účastníků, 1 320 AOI) rozparsován za necelé čtyři minuty, přičemž využití haldy zůstalo pod 30 MB—to dokládá, že doba zpracování roste s velikostí souboru, zatímco paměť zůstává ohraničená.'
				}
			},
			{
				q: {
					en: 'What validation strategy can confirm that an open-source eye-tracking tool produces metrics equivalent to proprietary software?',
					cs: 'Jaká validační strategie může potvrdit, že open-source nástroj pro eye-tracking produkuje metriky ekvivalentní proprietárnímu softwaru?'
				},
				a: {
					en: 'The article applies a four-layer validation pipeline: (1) exploratory inspection of raw parsed segments to catch format-specific edge cases such as off-by-one boundaries and overlapping AOI assignments; (2) unit tests formalising discovered edge cases for regression detection; (3) cross-browser end-to-end tests verifying interface fidelity across Chrome, Firefox, Safari, and Edge; and (4) metric-level benchmarking against SMI BeGaze and Tobii Pro Lab using strict tolerances (±1 ms for temporal metrics, exact match for counts). This layered approach isolates errors from low-level parsing through to high-level aggregation.',
					cs: 'Článek aplikuje čtyřvrstvou validační pipeline: (1) explorativní inspekce surových parsovaných segmentů pro zachycení edge cases specifických pro formát, jako jsou chyby o jedničku nebo překrývající se přiřazení AOI; (2) unit testy formalizující objevené edge cases pro detekci regresí; (3) end-to-end testy napříč prohlížeči ověřující věrnost rozhraní v Chrome, Firefox, Safari a Edge; a (4) benchmarking metrik vůči SMI BeGaze a Tobii Pro Lab s přísnými tolerancemi (±1 ms pro časové metriky, přesná shoda pro počty). Tento vrstvený přístup izoluje chyby od nízkoúrovňového parsování až po vysokoúrovňovou agregaci.'
				}
			},
			{
				q: {
					en: 'How do exportable dashboard states support reproducibility in exploratory gaze analysis?',
					cs: 'Jak exportovatelné stavy dashboardu podporují reprodukovatelnost v explorativní analýze pohledu?'
				},
				a: {
					en: 'The article highlights that exploratory no-code tools risk interpretive bias if analytic configurations are not documented. GazePlotter addresses this by exporting lightweight JSON files that capture the full analytic state—loaded data, layout positions, filter settings, visualisation parameters, and the software version. Collaborators can reopen the exact configuration on any device without reprocessing the original dataset. The article argues this state-level portability moves beyond static figure sharing toward verifiable, reproducible visual analysis, and recommends that researchers share dashboard files or explicitly report configurations when publishing results.',
					cs: 'Článek zdůrazňuje, že explorativní no-code nástroje riskují interpretační zkreslení, pokud nejsou analytické konfigurace dokumentovány. GazePlotter to řeší exportem lehkých JSON souborů zachycujících kompletní analytický stav—načtená data, pozice rozložení, nastavení filtrů, parametry vizualizací a verzi softwaru. Spolupracovníci mohou znovu otevřít přesnou konfiguraci na libovolném zařízení bez opětovného zpracování původního datasetu. Článek argumentuje, že tato přenositelnost na úrovni stavu překračuje sdílení statických obrázků směrem k ověřitelné, reprodukovatelné vizuální analýze, a doporučuje výzkumníkům sdílet soubory dashboardů nebo explicitně reportovat konfigurace při publikování výsledků.'
				}
			}
		],
		citation: {
			bibtex: `@article{Vojtechovska2026GazePlotter,
  title   = {GazePlotter: An open-source solution for the automatic generation of scarf plots from eye-tracking data},
  author  = {Vojtechovska, Michaela and Popelka, Stanislav},
  journal = {Behavior Research Methods},
  year    = {2026},
  volume  = {58},
  pages   = {85},
  doi     = {10.3758/s13428-026-02959-5}
}`,
			apacite:
				'Vojtechovska, M., & Popelka, S. (2026). GazePlotter: An open-source solution for the automatic generation of scarf plots from eye-tracking data. *Behavior Research Methods*, 58, 85. https://doi.org/10.3758/s13428-026-02959-5'
		}
	},
	{
		id: 7,
		researchGate:
			'https://www.researchgate.net/publication/400394735_A_Scoping_Review_of_Eye-Tracking_Studies_on_the_Usability_Evaluation_of_Interactive_Geovisualisations',
		authors: ['Tomas Vanicek', 'Michaela Vojtechovska', 'Stanislav Popelka'],
		lang: 'en',
		title: {
			en: 'A Scoping Review of Eye-Tracking Studies on the Usability Evaluation of Interactive Geovisualisations',
			cs: 'Scoping review eye-tracking studií hodnotících použitelnost interaktivních geovizualizací'
		},
		abstract: {
			en: 'This scoping review synthesizes how eye-tracking has been used to evaluate the usability of interactive geovisualisations, addressing the lack of structured overviews in this field. Following the PRISMA-ScR framework, a systematic search was conducted in Web of Science, Scopus and the ACM Digital Library for publications from 2005 to early 2025. The search yielded 727 records; after removing duplicates, 685 entries were screened, and 87 studies met all eligibility criteria. The review analyses visualization types, usability task categories, participant characteristics, study designs and applied eye-tracking metrics. Results show a dominant focus on interactive 2D maps, widespread use of fixation-based measures and persistent methodological challenges linked to dynamic content, changing map scales and limited ecological validity. Most studies rely on small, homogeneous samples and lack standardized usability metrics. The review identifies key research gaps and provides methodological recommendations to support more robust, comparable and user-centred evaluations of interactive cartographic interfaces.',
			cs: 'Tento scoping review shrnuje, jak se eye-tracking používá k hodnocení použitelnosti interaktivních geovizualizací, a reaguje na chybějící strukturované přehledy v této oblasti. Podle rámce PRISMA-ScR proběhlo systematické vyhledávání ve Web of Science, Scopus a ACM Digital Library pro publikace z let 2005 až začátku 2025. Vyhledávání přineslo 727 záznamů; po odstranění duplicit bylo prověřeno 685 položek a 87 studií splnilo kritéria. Review analyzuje typy vizualizací, kategorie úloh použitelnosti, charakteristiky účastníků, design studií a použité eye-tracking metriky. Výsledky ukazují dominanci interaktivních 2D map, časté používání metrik založených na fixacích a přetrvávající metodické problémy spojené s dynamickým obsahem, změnami měřítka a omezenou ekologickou validitou. Většina studií pracuje s malými, homogenními vzorky a postrádá standardizované metriky použitelnosti. Review identifikuje klíčové mezery a nabízí metodická doporučení pro robustnější, lépe porovnatelné a uživatelsky orientované evaluace interaktivních kartografických rozhraní.'
		},
		description: {
			en: 'Interactive maps change while people use them, which makes usability testing harder than for static graphics. This paper reviews 87 eye-tracking studies (2005–early 2025) that evaluated interactive geovisualisations. It shows what map types and tasks were tested, what gaze metrics were used, and where methods fall short—especially with dynamic content, zoom changes, small samples, and weak standardization.',
			cs: 'Interaktivní mapy se během používání mění, takže jejich testování použitelnosti je složitější než u statické grafiky. Článek shrnuje 87 eye-tracking studií (2005–začátek 2025), které hodnotily interaktivní geovizualizace. Ukazuje, jaké typy map a úloh se testovaly, jaké metriky pohledu se používaly a kde jsou slabiny metod—hlavně u dynamického obsahu, změn přiblížení, malých vzorků a nízké míry standardizace.'
		},
		year: 2026,
		journal: 'International Journal of Human–Computer Interaction',
		doi: '10.1080/10447318.2026.2618556',
		contribution: [
			{
				en: 'Integrates cartography, human–computer interaction, and visual attention research by linking usability evaluation, interactive map design, and eye-movement analysis within a single analytical structure.',
				cs: 'Propojuje výzkum kartografie, interakce člověk-počítač a vizuální pozornosti propojením hodnocení použitelnosti, designu interaktivních map a analýzy očních pohybů do jediné analytické struktury.'
			},
			{
				en: 'Defines a domain-specific classification of interactive geovisualisation stimuli (2D maps, 3D environments, GIS platforms, mobile interfaces, immersive VR, and absent AR cases) and relates each category to observed usability and attention patterns.',
				cs: 'Definuje doménově specifickou klasifikaci podnětů interaktivních geovizualizací (2D mapy, 3D prostředí, platformy GIS, mobilní rozhraní, imerzivní VR a chybějící případy AR) a vztahuje každou kategorii k pozorovaným vzorcům použitelnosti a pozornosti.'
			},
			{
				en: 'Organizes task types in spatial usability experiments—navigation, search, exploration, analysis, comparison, planning, memory, and scenario-based workflows—and connects them to distinct cognitive and interaction demands.',
				cs: 'Organizuje typy úloh v experimentech prostorové použitelnosti – navigace, vyhledávání, explorace, analýza, srovnání, plánování, paměť a scénářové pracovní postupy – a propojuje je s odlišnými kognitivními a interakčními nároky.'
			},
			{
				en: 'Documents dominant analytical practices in gaze-based usability research, showing reliance on fixation metrics, static AOIs, and heatmaps, with limited use of trajectory analysis, dynamic regions, and multimodal data.',
				cs: 'Dokumentuje dominantní analytické postupy ve výzkumu použitelnosti založeném na pohledu, ukazující závislost na metrikách fixací, statických AOI a heatmapách, s omezeným využitím analýzy trajektorií, dynamických regionů a multimodálních dat.'
			},
			{
				en: 'Identifies recurring methodological constraints—homogeneous participant samples, short laboratory sessions, inconsistent demographic reporting, and weak usability standardization—that restrict cross-study comparison and generalization.',
				cs: 'Identifikuje opakující se metodologická omezení – homogenní vzorky účastníků, krátké laboratorní sezení, nekonzistentní reportování demografických údajů a slabá standardizace použitelnosti – která omezují srovnání mezi studiemi a zobecnění.'
			},
			{
				en: 'Traces the shift from desktop-based 2D experiments to mobile and immersive environments, showing how hardware changes affect research scope, analytical precision, and ecological validity.',
				cs: 'Sleduje posun od 2D experimentů na desktopu k mobilním a imerzivním prostředím a ukazuje, jak změny hardwaru ovlivňují rozsah výzkumu, analytickou přesnost a ekologickou validitu.'
			}
		],
		questions: [
			{
				q: {
					en: 'What qualifies as an interactive geovisualisation in usability research?',
					cs: 'Co se považuje za interaktivní geovizualizaci ve výzkumu použitelnosti?'
				},
				a: {
					en: 'Interactive geovisualisations are digital spatial interfaces that allow users to manipulate maps through functions such as zooming, panning, filtering, layer control, and object selection. Such systems support user-driven exploration and task-oriented spatial analysis.',
					cs: 'Interaktivní geovizualizace jsou digitální prostorová rozhraní, která umožňují uživatelům manipulovat s mapami pomocí funkcí jako přibližování, posun, filtrování, ovládání vrstev a výběr objektů. Takové systémy podporují uživatelem řízenou exploraci a úkolově orientovanou prostorovou analýzu.'
				}
			},
			{
				q: {
					en: 'Which eye-tracking metrics are most commonly used to evaluate interactive maps?',
					cs: 'Které eye-tracking metriky se nejčastěji používají k hodnocení interaktivních map?'
				},
				a: {
					en: 'The most frequently used metrics are fixation count and duration, scanpaths, Areas of Interest, Time to First Fixation, and saccadic measures. Heatmaps and gaze distribution visualizations are commonly applied to summarize attention patterns.',
					cs: 'Nejčastěji používanými metrikami jsou počet a trvání fixací, scanpaths, oblasti zájmu (AOI), čas do první fixace a sakadické metriky. Heatmapy a vizualizace rozložení pohledu se běžně používají ke shrnutí vzorců pozornosti.'
				}
			},
			{
				q: {
					en: 'Why is eye-tracking analysis difficult in dynamic geovisualisation environments?',
					cs: 'Proč je analýza eye-tracking obtížná v dynamických prostředích geovizualizací?'
				},
				a: {
					en: 'Interactive maps continuously change scale, content, and layout, which complicates stable definition of analytical regions. Individual interaction paths often require manual alignment and annotation, increasing analytical effort.',
					cs: 'Interaktivní mapy neustále mění měřítko, obsah a rozvržení, což komplikuje stabilní definici analytických regionů. Individuální interakční cesty často vyžadují manuální zarovnání a anotaci, což zvyšuje analytické úsilí.'
				}
			},
			{
				q: {
					en: 'What types of tasks are typically used in usability evaluation of geovisualisations?',
					cs: 'Jaké typy úloh se typicky používají při hodnocení použitelnosti geovizualizací?'
				},
				a: {
					en: 'Common task categories include navigation, focused search, free exploration, analytical interpretation, comparison, planning, and memory-based orientation. Task selection determines which cognitive and interaction processes are examined.',
					cs: 'Mezi běžné kategorie úloh patří navigace, cílené vyhledávání, volná explorace, analytická interpretace, srovnání, plánování a orientace založená na paměti. Výběr úlohy určuje, které kognitivní a interakční procesy jsou zkoumány.'
				}
			},
			{
				q: {
					en: 'How are participant samples usually structured in eye-tracking studies of interactive maps?',
					cs: 'Jak jsou obvykle strukturovány vzorky účastníků ve studiích eye-tracking interaktivních map?'
				},
				a: {
					en: 'Most studies rely on small to medium laboratory samples, commonly composed of university students or domain specialists. Demographic diversity and long-term participation are limited and inconsistently reported.',
					cs: 'Většina studií spoléhá na malé až střední laboratorní vzorky, běžně složené z vysokoškolských studentů nebo doménových specialistů. Demografická diverzita a dlouhodobá účast jsou omezené a nekonzistentně reportované.'
				}
			},
			{
				q: {
					en: 'How is eye-tracking typically combined with other usability evaluation methods?',
					cs: 'Jak se eye-tracking typicky kombinuje s jinými metodami hodnocení použitelnosti?'
				},
				a: {
					en: 'Eye-tracking is frequently combined with interaction logging, quantitative analysis, and task performance measures such as completion time and success rate. Standardized questionnaires such as SUS and NASA-TLX are used in only a small minority of studies.',
					cs: 'Eye-tracking je často kombinován s logováním interakcí, kvantitativní analýzou a měřením výkonu v úloze, jako je čas dokončení a míra úspěšnosti. Standardizované dotazníky jako SUS a NASA-TLX jsou používány jen v malé menšině studií.'
				}
			}
		],
		citation: {
			bibtex: `@article{Vanicek2026ScopingReviewGeovisualisations,
  title   = {A Scoping Review of Eye-Tracking Studies on the Usability Evaluation of Interactive Geovisualisations},
  author  = {Vanicek, Tomas and Vojtechovska, Michaela and Popelka, Stanislav},
  journal = {International Journal of Human--Computer Interaction},
  year    = {2026},
  doi     = {10.1080/10447318.2026.2618556}
}`,
			apacite:
				'Vanicek, T., Vojtechovska, M., & Popelka, S. (2026). A scoping review of eye-tracking studies on the usability evaluation of interactive geovisualisations. *International Journal of Human–Computer Interaction*. https://doi.org/10.1080/10447318.2026.2618556'
		}
	},
	{
		id: 6,
		authors: ['Michaela Vojtechovska', 'Stanislav Popelka', 'Petr Kubíček'],
		lang: 'en',
		title: {
			en: 'Gaze controlled maps: scoping review of gaze-based interactions in geovisualisations',
			cs: 'Mapy ovládané pohledem: scoping review interakcí založených na pohledu v geovizualizacích'
		},
		abstract: {
			en: 'Gaze-based interactions (GBIs) allow hands-free control and richer user experiences across domains. Yet, despite eye-tracking’s diagnostic use in geospatial visualisations, its potential for interactive spatial data exploration is underexplored. By providing a scoping review of the integration of GBIs into geospatial visualisations, we aim to lay the foundation for further research, as no comprehensive review has yet been carried out. Using the PRISMA-ScR framework, we assessed 26 studies employing 54 GBIs. We developed an open-source web dashboard to simplify the interpretation of multiple data items across GBIs. Most GBIs (74.1\\%) relied solely on gaze, with 68.5\\% using remote eye-trackers. Active interactions dominated (64.2\\%), primarily for discrete commands concerning zooming, panning, or selecting map elements. Meanwhile, passive interactions focused on gaze-informed adaptations, such as automatically updating legend content based on in-map attention. Although there were accuracy and unintended activation issues, GBIs often improved the hedonic and pragmatic quality of geovisualisations. Studies would benefit from robust user evaluations that use standardised questionnaires. Broader GBI research solutions, such as combining gaze with other modalities in extended reality, could transform how we interact with geospatial data.',
			cs: 'Interakce založené na pohledu (GBI) umožňují bezdotykové ovládání a obohacují uživatelskou zkušenost napříč doménami. Přestože se sledování pohybu očí běžně využívá k diagnostice v geovizualizacích, jeho interaktivní potenciál pro průzkum prostorových dat zůstává málo prozkoumán. Tato přehledová studie (scoping review) poskytuje přehled o integraci GBI do geovizualizací a zakládá půdu pro další výzkum, neboť dosud chyběl ucelený přehled. Na základě rámce PRISMA-ScR bylo hodnoceno 26 studií využívajících 54 typů GBI. Vytvořili jsme open-source webový dashboard pro zjednodušení interpretace vícero datových položek napříč GBI. Většina interakcí (74,1 %) byla založena čistě na pohledu, 68,5 % využívalo stacionární eye-trackery. Aktivní interakce převažovaly (64,2 %), zejména pro diskrétní příkazy jako přiblížení, posun nebo výběr prvků mapy. Pasivní interakce se zaměřovaly na adaptace řízené pozorností, například automatickou aktualizaci legendy podle sledovaných oblastí. Ačkoliv se objevily problémy s přesností a nechtěnou aktivací, GBI často zvyšovaly hedonickou i pragmatickou kvalitu vizualizací. Studie by měly více využívat robustní uživatelská hodnocení a standardizované dotazníky. Kombinace pohledu s dalšími modalitami v prostředích rozšířené reality může zásadně proměnit způsob interakce s prostorovými daty.'
		},
		description: {
			en: 'Study reviews 26 works on gaze-based interactions in geovisualisations, classifying 54 GBIs and proposing future research directions.',
			cs: 'Studie shrnuje 26 prací o očních interakcích v geovizualizacích, třídí 54 GBI a navrhuje směry dalšího výzkumu.'
		},
		year: 2025,
		journal: 'International Journal of Digital Earth',
		doi: '10.1080/17538947.2025.2510563',
		citation: {
			bibtex:
				'@article{Vojtechovska31122025,\nauthor = {Michaela Vojtechovska and Stanislav Popelka and Petr Kubíček},\ntitle = {Gaze controlled maps: scoping review of gaze-based interactions in geovisualisations},\njournal = {International Journal of Digital Earth},\nvolume = {18},\nnumber = {1},\npages = {2510563},\nyear = {2025},\npublisher = {Taylor \\& Francis},\ndoi = {10.1080/17538947.2025.2510563},\n\n\nURL = { \n    \n        https://doi.org/10.1080/17538947.2025.2510563\n    \n    \n\n},\neprint = { \n    \n        https://doi.org/10.1080/17538947.2025.2510563\n    \n    \n\n}\n,\n    abstract = { Gaze-based interactions (GBIs) allow hands-free control and richer user experiences across domains. Yet, despite eye-tracking’s diagnostic use in geospatial visualisations, its potential for interactive spatial data exploration is underexplored. By providing a scoping review of the integration of GBIs into geospatial visualisations, we aim to lay the foundation for further research, as no comprehensive review has yet been carried out. Using the PRISMA-ScR framework, we assessed 26 studies employing 54 GBIs. We developed an open-source web dashboard to simplify the interpretation of multiple data items across GBIs. Most GBIs (74.1\\%) relied solely on gaze, with 68.5\\% using remote eye-trackers. Active interactions dominated (64.2\\%), primarily for discrete commands concerning zooming, panning, or selecting map elements. Meanwhile, passive interactions focused on gaze-informed adaptations, such as automatically updating legend content based on in-map attention. Although there were accuracy and unintended activation issues, GBIs often improved the hedonic and pragmatic quality of geovisualisations. Studies would benefit from robust user evaluations that use standardised questionnaires. Broader GBI research solutions, such as combining gaze with other modalities in extended reality, could transform how we interact with geospatial data. }\n}',
			apacite:
				'Vojtechovska, M., Popelka, S., & Kubíček, P. (2025). Gaze controlled maps: scoping review of gaze-based interactions in geovisualisations. International Journal of Digital Earth, 2510563. https://doi.org/10.1080/17538947.2025.2510563'
		},
		researchGate:
			'https://www.researchgate.net/publication/392165410_Gaze_controlled_maps_scoping_review_of_gaze-based_interactions_in_geovisualisations',
		contribution: [
			{
				en: 'Systematic operationalization of gaze-based interactions in geovisualisation through a dual-axis classification framework based on input modality (gaze-only vs. combined) and intent–response relation (active vs. passive).',
				cs: 'Systematická operacionalizace interakcí založených na pohledu v geovizualizaci prostřednictvím klasifikačního rámce s dvěma osami založeného na vstupní modalitě (pouze pohled vs. kombinovaná) a vztahu záměr–odpověď (aktivní vs. pasivní).'
			},
			{
				en: 'Application of the PRISMA-ScR protocol to map cartographic gaze-based interaction research using explicitly defined inclusion criteria, iterative query refinement, and task-level data extraction.',
				cs: 'Aplikace protokolu PRISMA-ScR pro mapování výzkumu kartografických interakcí založených na pohledu s využitím explicitně definovaných kritérií pro zařazení, iterativního zpřesňování dotazů a extrakce dat na úrovni úloh.'
			},
			{
				en: 'Development of a structured typology of cartographic gaze-based interaction patterns (e.g., dwell activation, gaze-contingent rendering, gaze-informed adaptation) grounded in comparative synthesis across heterogeneous implementations.',
				cs: 'Vývoj strukturované typologie vzorců kartografických interakcí založených na pohledu (např. aktivace prodlením, vykreslování závislé na pohledu, adaptace informovaná pohledem) založené na komparativní syntéze napříč heterogenními implementacemi.'
			},
			{
				en: 'Integration of multi-level data coding (article-level and interaction-level) to enable parallel analysis of hardware, eye-movement mechanisms, interaction techniques, and evaluation practices.',
				cs: 'Integrace víceúrovňového kódování dat (na úrovni článku a na úrovni interakce) umožňující paralelní analýzu hardwaru, mechanismů očních pohybů, interakčních technik a hodnoticích postupů.'
			},
			{
				en: 'Design of an open-source, browser-based analytical dashboard for interactive exploration of categorized gaze-based interactions and associated methodological attributes.',
				cs: 'Návrh open-source analytického dashboardu v prohlížeči pro interaktivní průzkum kategorizovaných interakcí založených na pohledu a souvisejících metodologických atributů.'
			},
			{
				en: 'Identification of recurring limitations in map-based gaze-based interfaces, including tracking inaccuracy, calibration drift, unintended activation (Midas touch), visual fatigue, and disruption of natural gaze flow.',
				cs: 'Identifikace opakujících se omezení v rozhraních map ovládaných pohledem, včetně nepřesnosti sledování, odchylky kalibrace, neúmyslné aktivace (Midas touch), vizuální únavy a narušení přirozeného toku pohledu.'
			}
		],
		questions: [
			{
				q: {
					en: 'What are gaze-based interactions in geospatial visualisation?',
					cs: 'Co jsou gaze-based interactions v geovizualizaci?'
				},
				a: {
					en: 'Gaze-based interactions use eye movement data as an input channel to control or adapt interactive maps and spatial visualisations. Eye movements such as point-of-gaze, fixations, or gaze direction can trigger commands or drive interface changes without relying on manual input.',
					cs: 'Gaze-based interactions (interakce založené na pohledu) využívají data o pohybu očí jako vstupní kanál pro ovládání nebo adaptaci interaktivních map a prostorových vizualizací. Oční pohyby, jako je point-of-gaze (aktuální bod pohledu), fixace nebo směr pohledu, mohou sloužit ke spouštění příkazů nebo k řízení změn uživatelského rozhraní bez nutnosti manuálního vstupu.'
				}
			},
			{
				q: {
					en: 'How do active and passive gaze-based interactions differ?',
					cs: 'Jaký je rozdíl mezi aktivními a pasivními gaze-based interactions?'
				},
				a: {
					en: 'Active gaze-based interactions treat eye movements as intentional commands used to directly manipulate a map, such as zooming or selecting features. Passive gaze-based interactions monitor visual attention and adapt the interface automatically, for example by changing displayed detail or contextual information.',
					cs: 'Aktivní gaze-based interactions chápou oční pohyby jako záměrné příkazy uživatele, které přímo slouží k manipulaci s mapou, například k přibližování, oddalování nebo výběru mapových prvků. Naproti tomu pasivní gaze-based interactions sledují vizuální pozornost uživatele a automaticky přizpůsobují rozhraní, například změnou úrovně detailu nebo zobrazovaného kontextového obsahu.'
				}
			},
			{
				q: {
					en: 'What role does dwell time play in gaze-controlled interfaces?',
					cs: 'Jakou roli hraje dwell time v rozhraních ovládaných pohledem?'
				},
				a: {
					en: 'Dwell time refers to a minimum fixation duration required before a gaze-triggered action occurs. The technique helps reduce unintended activations but can introduce delays and visual fatigue if thresholds are not well balanced.',
					cs: 'Dwell time (doba setrvání pohledu) označuje minimální délku fixace, která musí být splněna, aby došlo k aktivaci akce vyvolané pohledem. Tato technika pomáhá omezit neúmyslné aktivace, avšak při nevhodně nastavených prahových hodnotách může vést ke zpoždění interakce a ke zvýšené vizuální únavě.'
				}
			},
			{
				q: {
					en: 'Which eye-tracking modalities are commonly used in gaze-enhanced maps?',
					cs: 'Jaké modality eye-trackingu se nejčastěji používají v gaze-enhanced mapách?'
				},
				a: {
					en: 'Most gaze-enhanced map systems rely on point-of-gaze data captured by remote eye-trackers, with fewer implementations using head-mounted or extended reality devices. Combined-modality setups may pair gaze with mouse, touch, foot input, or speech to improve control precision.',
					cs: 'Většina systémů pro gaze-enhanced maps (mapy rozšířené o interakci pohledem) využívá point-of-gaze data získaná pomocí bezkontaktních (stolních) eye-trackerů, zatímco menší část implementací pracuje s head-mounted zařízeními nebo systémy pro extended reality (XR). Kombinované modality často propojují pohled s myší, dotykem, nožním ovládáním nebo řečí s cílem zvýšit přesnost a spolehlivost ovládání.'
				}
			},
			{
				q: {
					en: 'What methodological challenges arise when evaluating gaze-based map interactions?',
					cs: 'Jaké metodologické problémy se objevují při hodnocení gaze-based map interactions?'
				},
				a: {
					en: 'Common challenges include tracker accuracy, calibration stability, unintended activations, and limited comparability across studies. Evaluation practices often vary, with many relying on informal feedback rather than standardised performance and user experience measures.',
					cs: 'Mezi nejčastější metodologické výzvy patří přesnost eye-trackerů, stabilita kalibrace, neúmyslné aktivace a omezená srovnatelnost mezi jednotlivými studiemi. Hodnoticí postupy se výrazně liší a řada prací se opírá spíše o neformální zpětnou vazbu než o standardizovaná měření výkonu a uživatelské zkušenosti.'
				}
			}
		]
	},
	{
		id: 5,
		authors: ['Michaela Vojtechovska', 'Markéta Muczková', 'Stanislav Popelka'],
		lang: 'en',
		title: {
			en: 'Exploring Gaze Re-Inspection Dynamics with Running Recurrence Quantification Analysis (RRQA)',
			cs: 'Zkoumání dynamiky opětovného prohlížení pomocí běžící rekurentní kvantifikační analýzy (RRQA)'
		},
		abstract: {
			en: 'Gaze behavior provides key insights into cognitive processes such as attention, perception, and decision-making. Traditional eye-tracking metrics—such as fixation durations—capture meaningful patterns but overlook re-fixation dynamics, which signal shifts in gaze strategies. Recurrence Quantification Analysis (RQA) detects such patterns but aggregates data across entire tasks, obscuring temporal variations. Sliding Window RQA (SWRQA) tracks recurrence over time, yet fixed window sizes struggle with short fixation sequences and long-span recurrences, limiting suitability for gaze data. To address these limitations, we present Running RQA (RRQA). This proof-of-concept computes standard RQA metrics at each fixation, enabling fine-grained temporal tracking of Recurrence Rate (REC), Determinism (DET), Laminarity (LAM), and Center of Recurrence Mass (CORM). We introduce three visualization techniques to map changes in RRQA metrics for per-fixation, multi-participant comparisons. An open-source web application enables researchers to upload, analyze, and explore gaze data with RRQA visualizations interactively, facilitating detailed investigations of re-examination behavior: https://osf.io/ptfe7/.',
			cs: 'Chování pohledu poskytuje klíčové poznatky o kognitivních procesech, jako je pozornost, vnímání a rozhodování. Tradiční metriky eye-trackingu – například délka fixací – zachycují významné vzorce, ale přehlížejí dynamiku opětovného prohlížení, které signalizují změny ve strategiích pohledu. Rekurentní kvantifikační analýza (RQA) takové vzorce detekuje, ale agreguje data napříč celým úkolem, čímž skrytě potlačuje časové změny. RQA s posuvným oknem (SWRQA) sice sleduje rekurence v čase, ale pevná velikost okna si obtížně poradí s krátkými fixacemi a dlouhými návraty, což omezuje využití u dat o pohybu očí. Pro překonání těchto omezení představujeme běžící RQA (RRQA). Tento proof-of-concept počítá standardní RQA metriky při každé fixaci, což umožňuje detailní časové sledování Recurrence Rate (REC), Determinismu (DET), Laminarity (LAM) a Centra rekurentní hmoty (CORM). Zavádíme tři vizualizační techniky pro zobrazení změn RRQA metrik při porovnání více účastníků na úrovni jednotlivých fixací. Open-source webová aplikace umožňuje výzkumníkům nahrávat, analyzovat a interaktivně zkoumat data o pohybu očí pomocí RRQA vizualizací a usnadňuje tak detailní studium opětovného prohlížení: https://osf.io/ptfe7/.'
		},
		description: {
			en: 'Paper introduces RRQA to track gaze re-inspection dynamics per fixation, improving temporal resolution of RQA for complex gaze behavior analysis.',
			cs: 'Studie představuje RRQA pro sledování dynamiky opětovného prohlížení při každé fixaci a zvyšuje časové rozlišení analýzy chování pohledu.'
		},
		year: 2025,
		journal: 'Proceedings of the 2025 Symposium on Eye Tracking Research and Applications',
		doi: '10.1145/3715669.3725875',
		citation: {
			bibtex:
				"@inproceedings{10.1145/3715669.3725875,\nauthor = {Vojtechovska, Michaela and Muczková, Markéta and Popelka, Stanislav},\ntitle = {Exploring Gaze Re-Inspection Dynamics with Running Recurrence Quantification Analysis (RRQA)},\nyear = {2025},\nisbn = {9798400714870},\npublisher = {Association for Computing Machinery},\naddress = {New York, NY, USA},\nurl = {https://doi.org/10.1145/3715669.3725875},\ndoi = {10.1145/3715669.3725875},\nabstract = {Gaze behavior provides key insights into cognitive processes such as attention, perception, and decision-making. Traditional eye-tracking metrics—such as fixation durations—capture meaningful patterns but overlook re-fixation dynamics, which signal shifts in gaze strategies. Recurrence Quantification Analysis (RQA) detects such patterns but aggregates data across entire tasks, obscuring temporal variations. Sliding Window RQA (SWRQA) tracks recurrence over time, yet fixed window sizes struggle with short fixation sequences and long-span recurrences, limiting suitability for gaze data. To address these limitations, we present Running RQA (RRQA). This proof-of-concept computes standard RQA metrics at each fixation, enabling fine-grained temporal tracking of Recurrence Rate (REC), Determinism (DET), Laminarity (LAM), and Center of Recurrence Mass (CORM). We introduce three visualization techniques to map changes in RRQA metrics for per-fixation, multi-participant comparisons. An open-source web application enables researchers to upload, analyze, and explore gaze data with RRQA visualizations interactively, facilitating detailed investigations of re-examination behavior: https://osf.io/ptfe7/.},\nbooktitle = {Proceedings of the 2025 Symposium on Eye Tracking Research and Applications},\narticleno = {97},\nnumpages = {7},\nkeywords = {Recurrence Quantification Analysis, Recurrence Plot, Eye-tracking, Visualization},\nlocation = {\n},\nseries = {ETRA '25}\n}",
			apacite:
				'Vojtechovska, M., Muczková, M., & Popelka, S. (2025). Exploring Gaze Re-Inspection Dynamics with Running Recurrence Quantification Analysis (RRQA). Proceedings of the 2025 Symposium on Eye Tracking Research and Applications, 7. https://doi.org/10.1145/3715669.3725875'
		},
		researchGate:
			'https://www.researchgate.net/publication/392080584_Exploring_Gaze_Re-Inspection_Dynamics_with_Running_Recurrence_Quantification_Analysis_RRQA',
		contribution: [
			{
				en: 'Formalization of Running Recurrence Quantification Analysis (RRQA) as an incremental (fixation-by-fixation) extension of Recurrence Quantification Analysis (RQA) for modeling temporal re-inspection dynamics in eye-movement sequences.',
				cs: 'Formalizace Running Recurrence Quantification Analysis (RRQA) jako inkrementálního (fixace po fixaci) rozšíření RQA pro modelování dynamiky temporální re-inspekce v sekvencích očních pohybů.'
			},
			{
				en: 'Definition of an algorithmic framework for continuously updating recurrence plots and standard RQA metrics (REC, DET, LAM, CORM) as growing vectors rather than aggregate descriptors, enabling time-resolved characterization of gaze structure.',
				cs: 'Definice algoritmického rámce pro průběžnou aktualizaci rekurentních grafů a standardních metrik RQA (REC, DET, LAM, CORM) jako rostoucích vektorů namísto souhrnných deskriptorů, umožňující časově rozlišenou charakterizaci struktury pohledu.'
			},
			{
				en: 'Integration of multiple recurrence definitions—fixed spatial distance and Areas of Interest (AOI-based recurrence)—to support both fine-grained spatial similarity and task-driven region-based analysis within a unified RRQA pipeline.',
				cs: 'Integrace více definic rekurence – fixní prostorová vzdálenost a rekurence založená na oblastech zájmu (AOI) – pro podporu detailní prostorové podobnosti i úkolově orientované analýzy regionů v rámci sjednocené RRQA pipeline.'
			},
			{
				en: 'Design of complementary visualization paradigms (Worm, Fence, and Horizon plots) for comparative and exploratory analysis of temporally evolving recurrence metrics across participants and stimuli.',
				cs: 'Návrh doplňkových vizualizačních paradigmat (Worm, Fence a Horizon plots) pro komparativní a explorativní analýzu časově se vyvíjejících metrik rekurence napříč účastníky a stimuly.'
			},
			{
				en: 'Conceptual framework for interpreting joint trajectories of recurrence metrics (e.g., DET×LAM, LAMₕ×LAMᵥ) as indicators of evolving gaze strategies and re-engagement patterns under varying task constraints.',
				cs: 'Konceptuální rámec pro interpretaci společných trajektorií metrik rekurence (např. DET×LAM, LAMₕ×LAMᵥ) jako indikátorů vyvíjejících se strategií pohledu a vzorců opětovného zapojení pod různými úkolovými omezeními.'
			},
			{
				en: 'Implementation of a browser-based analytical system architecture for local, privacy-preserving RRQA computation and interactive parameter control, supporting reproducible exploratory analysis of fixation sequences.',
				cs: 'Implementace architektury analytického systému v prohlížeči pro lokální výpočet RRQA s ochranou soukromí a interaktivní kontrolou parametrů, podporující reprodukovatelnou explorativní analýzu sekvencí fixací.'
			}
		],
		questions: [
			{
				q: {
					en: 'What is recurrence quantification analysis in eye-tracking research?',
					cs: 'Co je analýza kvantifikace rekurence (RQA) ve výzkumu sledování očí?'
				},
				a: {
					en: 'Recurrence quantification analysis (RQA) is a nonlinear time-series method that quantifies how often and in what temporal structures gaze returns to previously viewed locations. In eye-tracking, RQA captures re-fixation patterns that are not visible through standard metrics such as fixation duration or transition counts.',
					cs: 'Analýza kvantifikace rekurence (RQA) je nelineární metoda analýzy časových řad, která kvantifikuje, jak často a v jakých temporálních strukturách se pohled vrací na dříve prohlížená místa. Při sledování očí RQA zachycuje vzorce re-fixací, které nejsou patrné prostřednictvím standardních metrik, jako je doba trvání fixace nebo počet přechodů.'
				}
			},
			{
				q: {
					en: 'Why is traditional RQA limited for analyzing gaze behavior over time?',
					cs: 'Proč je tradiční RQA omezená pro analýzu chování pohledu v čase?'
				},
				a: {
					en: 'Traditional RQA aggregates recurrence metrics across an entire fixation sequence, producing single summary values per trial or task. Such aggregation masks mid-task changes in viewing strategy, attentional shifts, or decision phases that unfold during interaction.',
					cs: 'Tradiční RQA agreguje metriky rekurence v rámci celé sekvence fixací, čímž vytváří jediné souhrnné hodnoty pro pokus nebo úkol. Taková agregace maskuje změny ve strategii prohlížení, posuny pozornosti nebo rozhodovací fáze, které se odvíjejí v průběhu interakce.'
				}
			},
			{
				q: {
					en: 'How does running recurrence quantification analysis differ from sliding-window approaches?',
					cs: 'Jak se liší running recurrence quantification analysis (RRQA) od přístupů s klouzavým oknem?'
				},
				a: {
					en: 'Running recurrence quantification analysis updates recurrence metrics at every fixation by progressively expanding the reference sequence rather than using a fixed-size window. Sliding-window approaches can miss long-span re-fixations or short strategic returns when window size is poorly matched to gaze dynamics.',
					cs: 'Running recurrence quantification analysis aktualizuje metriky rekurence při každé fixaci postupným rozšiřováním referenční sekvence namísto použití okna o pevné velikosti. Přístupy s klouzavým oknem mohou přehlédnout dlouhodobé re-fixace nebo krátké strategické návraty, pokud velikost okna neodpovídá dynamice pohledu.'
				}
			},
			{
				q: {
					en: 'What recurrence metrics are typically tracked in a fixation-level RQA framework?',
					cs: 'Jaké metriky rekurence se typicky sledují v rámci RQA na úrovni fixací?'
				},
				a: {
					en: 'Commonly tracked metrics include Recurrence Rate (frequency of returns), Determinism (repetition of fixation sequences), Laminarity (sustained or repeated attention to locations), and Center of Recurrence Mass (temporal concentration of re-fixations). Tracking these metrics per fixation yields time-resolved profiles instead of single values.',
					cs: 'Běžně sledované metriky zahrnují míru rekurence (frekvence návratů), determinismus (opakování sekvencí fixací), laminaritu (setrvávající nebo opakovaná pozornost k daným místům) a těžiště rekurence (temporální koncentrace re-fixací). Sledování těchto metrik pro každou fixaci poskytuje časově rozlišené profily namísto jednotlivých hodnot.'
				}
			},
			{
				q: {
					en: 'How is spatial recurrence defined when applying RQA to gaze data?',
					cs: 'Jak je definována prostorová rekurence při aplikaci RQA na eye-tracking data?'
				},
				a: {
					en: 'Spatial recurrence can be defined either by fixed spatial distance between fixation coordinates or by shared membership in predefined areas of interest. Distance-based definitions capture fine-grained visual detail re-checking, while AOI-based definitions emphasize goal-driven revisits to semantically meaningful regions.',
					cs: 'Prostorová rekurence může být definována buď pevnou prostorovou vzdáleností mezi souřadnicemi fixací, nebo sdílenou příslušností k předem definovaným oblastem zájmu (AOI). Definice založené na vzdálenosti zachycují detailní kontrolu vizuálních detailů, zatímco definice založené na AOI zdůrazňují cílené návraty do sémanticky významných regionů.'
				}
			},
			{
				q: {
					en: 'What visualization strategies can support interpretation of dynamic RQA metrics in eye-tracking data?',
					cs: 'Jaké vizualizační strategie mohou podpořit interpretaci dynamických metrik RQA v datech sledování očí?'
				},
				a: {
					en: 'Dynamic RQA metrics can be visualized by aligning metric values to fixation indices, producing time-resolved profiles that unfold with the gaze sequence. Sequential and layered visual encodings allow inspection of how recurrence structures evolve, rather than collapsing behavior into aggregate summaries.',
					cs: 'Dynamické metriky RQA lze vizualizovat přiřazením hodnot metrik k indexům fixací, čímž vznikají časově rozlišené profily odvíjející se spolu s sekvencí pohledu. Sekvenční a vrstvené vizuální kódování umožňuje zkoumat vývoj struktur rekurence namísto redukce chování na agregované souhrny.'
				}
			}
		]
	},
	{
		id: 4,
		authors: ['Stanislav Popelka', 'Julie Dorusakova', 'Tomas Vanicek', 'Michaela Vojtechovska'],
		lang: 'en',
		title: {
			en: 'Mapping Democracy: An Eye-Tracking Analysis of Election Maps',
			cs: 'Mapování demokracie: Eye-trackingová analýza volebních map'
		},
		abstract: {
			en: 'In the digital era, election maps play a vital role in visualizing complex electoral data and shaping the public’s understanding of democratic outcomes. However, interpreting these maps can be challenging, particularly for non-experts, as comprehension is influenced by both cognitive styles and educational background. This study utilized eye-tracking technology to examine how users engage with interactive election maps. We conducted experiments with 20 high school students, categorizing them as either analytical or holistic thinkers based on post-session assessments. This classification provided insights into how different cognitive styles, along with prior education in geography and statistics, influence the perception and interpretation of election maps. Our findings highlight the value of integrating eye-tracking data into election map design to enhance usability and accessibility for a diverse audience. Moreover, the study underscores the need for stronger educational foundations in cartography and data literacy to improve users’ ability to critically assess election visualizations. By improving cartographic visualization and integrating better educational strategies, we strive to create more inclusive and empowering tools that support informed democratic participation.',
			cs: 'V digitální éře hrají volební mapy zásadní roli při vizualizaci složitých volebních dat a formování veřejného chápání demokratických výsledků. Jejich interpretace však může být obtížná, zejména pro laiky, protože porozumění ovlivňuje jak kognitivní styl, tak vzdělání. Tato studie využívá eye-trackingovou technologii ke zkoumání, jak uživatelé pracují s interaktivními volebními mapami. Experimenty byly provedeny s 20 středoškoláky, kteří byli na základě následného hodnocení klasifikováni jako analytici nebo holističtí myslitelé. Toto rozdělení odhalilo, jak různé kognitivní styly spolu s předchozím vzděláním v geografii a statistice ovlivňují vnímání a interpretaci volebních map. Výsledky poukazují na přínos integrace dat z eye-trackingu do návrhu volebních map za účelem zlepšení jejich použitelnosti a přístupnosti pro široké publikum. Studie rovněž zdůrazňuje potřebu lepšího vzdělávání v oblasti kartografie a datové gramotnosti, aby uživatelé byli schopni kriticky hodnotit volební vizualizace. Zlepšením vizualizace a zavedením vhodných vzdělávacích strategií lze vytvořit inkluzivnější nástroje podporující informovanou demokratickou participaci.'
		},
		description: {
			en: 'Study using eye-tracking to explore how cognitive style and education affect interpretation of interactive election maps by high school students.',
			cs: 'Studie využívající eye-tracking ke zkoumání, jak kognitivní styl a vzdělání ovlivňují interpretaci interaktivních volebních map u středoškoláků.'
		},
		year: 2025,
		journal: 'Proceedings of the 2025 Symposium on Eye Tracking Research and Applications',
		doi: '10.1145/3715669.3725865',
		citation: {
			bibtex:
				"@inproceedings{10.1145/3715669.3725865,\nauthor = {Popelka, Stanislav and Dorusakova, Julie and Vanicek, Tomas and Vojtechovska, Michaela},\ntitle = {Mapping Democracy: An Eye-Tracking Analysis of Election Maps},\nyear = {2025},\nisbn = {9798400714870},\npublisher = {Association for Computing Machinery},\naddress = {New York, NY, USA},\nurl = {https://doi.org/10.1145/3715669.3725865},\ndoi = {10.1145/3715669.3725865},\nabstract = {In the digital era, election maps play a vital role in visualizing complex electoral data and shaping the public’s understanding of democratic outcomes. However, interpreting these maps can be challenging, particularly for non-experts, as comprehension is influenced by both cognitive styles and educational background. This study utilized eye-tracking technology to examine how users engage with interactive election maps. We conducted experiments with 20 high school students, categorizing them as either analytical or holistic thinkers based on post-session assessments. This classification provided insights into how different cognitive styles, along with prior education in geography and statistics, influence the perception and interpretation of election maps. Our findings highlight the value of integrating eye-tracking data into election map design to enhance usability and accessibility for a diverse audience. Moreover, the study underscores the need for stronger educational foundations in cartography and data literacy to improve users’ ability to critically assess election visualizations. By improving cartographic visualization and integrating better educational strategies, we strive to create more inclusive and empowering tools that support informed democratic participation.},\nbooktitle = {Proceedings of the 2025 Symposium on Eye Tracking Research and Applications},\narticleno = {82},\nnumpages = {6},\nkeywords = {Election maps, Eye-tracking, Cartography, Cartographic Literacy},\nlocation = {\n},\nseries = {ETRA '25}\n}",
			apacite:
				'Popelka, S., Dorusakova, J., Vanicek, T., & Vojtechovska, M. (2025). Mapping Democracy: An Eye-Tracking Analysis of Election Maps. Proceedings of the 2025 Symposium on Eye Tracking Research and Applications, 6. https://doi.org/10.1145/3715669.3725865'
		},
		researchGate:
			'https://www.researchgate.net/publication/392080681_Mapping_Democracy_An_Eye-Tracking_Analysis_of_Election_Maps',
		contribution: [
			{
				en: 'Design and execution of a combined eye-tracking and think-aloud evaluation protocol tailored to interactive election maps, enabling synchronized analysis of visual attention and verbalized interpretation strategies.',
				cs: 'Návrh a realizace kombinovaného protokolu pro vyhodnocení pomocí eye-trackingu a metody think-aloud, přizpůsobeného pro interaktivní volební mapy, umožňující synchronizovanou analýzu vizuální pozornosti a verbalizovaných interpretačních strategií.'
			},
			{
				en: 'Application of the analytic–holistic cognitive style framework, operationalized via the Compound Figure Test (CFT), to differentiate patterns of map interaction and visual processing in an electoral visualization context.',
				cs: 'Aplikace rámce analyticko-holistického kognitivního stylu, operacionalizovaného prostřednictvím testu složených figur (CFT), k rozlišení vzorců interakce s mapou a vizuálního zpracování v kontextu volebních vizualizací.'
			},
			{
				en: 'Construction of a task-based experimental paradigm using a curated set of real-world election maps from multiple media sources to examine comprehension across heterogeneous interface designs.',
				cs: 'Konstrukce experimentálního paradigmatu založeného na úlohách s využitím vybraného souboru reálných volebních map z více mediálních zdrojů za účelem zkoumání porozumění napříč různorodými návrhy rozhraní.'
			},
			{
				en: 'Integration of region-of-interest (AOI) timelines and sequence visualizations with standard eye-tracking metrics to support comparative analysis between cognitive style groups.',
				cs: 'Integrace časových os oblastí zájmu (AOI) a sekvenčních vizualizací se standardními metrikami eye-trackingu pro podporu srovnávací analýzy mezi skupinami dle kognitivního stylu.'
			}
		],
		questions: [
			{
				q: {
					en: 'What role do election maps play in shaping public understanding of democratic outcomes?',
					cs: 'Jakou roli hrají volební mapy při formování veřejného chápání demokratických výsledků?'
				},
				a: {
					en: 'Election maps translate complex electoral data into spatial form, influencing how results, margins, and power distributions are perceived. Design choices such as aggregation level, symbolization, and interaction strongly affect interpretation, especially for non-expert audiences.',
					cs: 'Volební mapy převádějí složitá volební data do prostorové podoby a ovlivňují tak vnímání výsledků, volebních zisků a rozdělení moci. Designová rozhodnutí, jako je úroveň agregace, styl symbolizace a možnosti interakce, výrazně ovlivňují interpretaci, zejména u laické veřejnosti.'
				}
			},
			{
				q: {
					en: 'How can eye-tracking be used to evaluate the usability of interactive election maps?',
					cs: 'Jak lze využít eye-tracking k hodnocení použitelnosti interaktivních volebních map?'
				},
				a: {
					en: 'Eye-tracking reveals how users allocate visual attention across map elements such as legends, buttons, summaries, and data layers. Fixation sequences and timing provide evidence of which components attract attention, remain unnoticed, or cause confusion during interpretation tasks.',
					cs: 'Sledování očí (eye-tracking) odhaluje, jak uživatelé rozdělují vizuální pozornost mezi prvky mapy, jako jsou legendy, tlačítka, souhrny a datové vrstvy. Sekvence fixací a jejich časování poskytují důkazy o tom, které komponenty přitahují pozornost, zůstávají nepovšimnuty nebo způsobují zmatení během interpretačních úloh.'
				}
			},
			{
				q: {
					en: 'What are analytic and holistic cognitive styles in the context of map reading?',
					cs: 'Co jsou analytické a holistické kognitivní styly v kontextu čtení map?'
				},
				a: {
					en: 'Analytic cognitive style emphasizes detailed, component-focused processing, while holistic cognitive style prioritizes global structure and overall patterns. Differences in style can lead to distinct interaction strategies, such as varied reliance on legends, faster task completion, or differing exploration paths.',
					cs: 'Analytický kognitivní styl klade důraz na detailní zpracování zaměřené na jednotlivé komponenty, zatímco holistický styl upřednostňuje globální strukturu a celkové vzorce. Rozdíly v kognitivním stylu mohou vést k odlišným strategiím interakce, například k různé míře spoléhání se na legendu, rychlejšímu plnění úkolů nebo k rozdílným cestám průzkumu mapy.'
				}
			},
			{
				q: {
					en: 'Why are cartograms and correlation graphs frequently misinterpreted by map readers?',
					cs: 'Proč jsou kartogramy a korelační grafy často chybně interpretovány čtenáři map?'
				},
				a: {
					en: 'Cartograms distort geographic shape or area to encode non-spatial variables, which can conflict with learned expectations of geographic maps. Correlation graphs require statistical literacy to interpret axes and relationships, making both formats prone to misunderstanding without sufficient cartographic or data education.',
					cs: 'Kartogramy deformují geografický tvar nebo plochu za účelem kódování neprostorových proměnných, což může být v rozporu s naučeným očekáváním od geografických map. Korelační grafy vyžadují statistickou gramotnost pro interpretaci os a vztahů, což činí oba formáty náchylné k nepochopení bez dostatečného kartografického nebo datového vzdělání.'
				}
			},
			{
				q: {
					en: 'What methodological value does combining eye-tracking with think-aloud protocols provide?',
					cs: 'Jakou metodologickou hodnotu přináší kombinace sledování očí s protokoly hlasitého přemýšlení?'
				},
				a: {
					en: 'Eye-tracking captures where and when visual attention occurs, while think-aloud protocols reveal reasoning and interpretation strategies. The combination links observed gaze behavior with cognitive explanations, supporting deeper analysis of map comprehension processes.',
					cs: 'Sledování očí zachycuje, kde a kdy dochází k vizuální pozornosti, zatímco protokoly hlasitého přemýšlení (think-aloud protocols) odhalují uvažování a interpretační strategie. Tato kombinace propojuje pozorované chování pohledu s kognitivním vysvětlením, což umožňuje hlubší analýzu procesů porozumění mapám.'
				}
			},
			{
				q: {
					en: 'Which design factors most commonly hinder comprehension in interactive election maps?',
					cs: 'Které designové faktory nejčastěji brání porozumění u interaktivních volebních map?'
				},
				a: {
					en: 'Poorly labeled controls, visually inconspicuous interaction elements, and competing focal areas can prevent users from discovering key functionality. Inadequate prioritization of legends, summaries, or temporal controls further increases cognitive load and risk of misinterpretation.',
					cs: 'Nevhodně označené ovládací prvky, vizuálně nevýrazné interaktivní elementy a soupeřící ohniska pozornosti mohou uživatelům bránit v objevování klíčových funkcí. Nedostatečná prioritizace legend, souhrnů nebo časových ovládacích prvků dále zvyšuje kognitivní zátěž a riziko chybné interpretace.'
				}
			}
		]
	},
	{
		id: 1,
		lang: 'en',
		researchGate: `https://www.researchgate.net/publication/381154544_Exploring_Geological_Map_Usability_Through_Sequence_Chart_Visualization`,
		authors: ['Stanislav Popelka', 'Jiri Kominek', 'Michaela Vojtechovska'],
		title: {
			en: 'Exploring Geological Map Usability Through Sequence Chart Visualization',
			cs: 'Zkoumání použitelnosti geologických map prostřednictvím sekvenčních grafů'
		},
		abstract: {
			en: 'The paper presents a detailed analysis of how geological maps are read and interpreted differently by experts in geology and those new to the field. It primarily focuses on three eye-tracking experiments. The first experiment employs a remote eye-tracker to evaluate user reading of scans of geological maps presented on the screen. In the second experiment, the usability of the Czech Geological Survey’s (CGS) online map application was also evaluated using a remote eye-tracker. In the last experiment, paper geological maps were used as stimuli, and eye movement data were recorded using eye-tracking glasses. Participants in the study were categorized into three groups: geologists, geographers, and geoinformatics professionals. Recorded data were visualized using a newly developed open-source online tool called GazePlotter to visualize sequence charts. A variety of experiments helped us to showcase the possibilities of GazePlotter. Findings indicate that geologists tend to concentrate more on the map content than the other groups and generally spend less time completing tasks. The study also uncovers several usability issues within the CGS online map application.',
			cs: 'Článek představuje podrobnou analýzu toho, jak jsou geologické mapy čteny a interpretovány odlišně geology a osobami bez předchozí zkušenosti v oboru. Hlavním zaměřením jsou tři experimenty s eye-trackingem. První experiment využívá stacionární eye-tracker k hodnocení čtení skenů geologických map na obrazovce. Druhý experiment zkoumá použitelnost online mapové aplikace České geologické služby (ČGS) také pomocí vzdáleného eye-trackingu. Třetí experiment využívá jako podnět papírové geologické mapy, přičemž pohyb očí je zaznamenán pomocí eye-tracking brýlí. Účastníci studie byli rozděleni do tří skupin: geologové, geografové a geoinformatici. Zaznamenaná data byla vizualizována pomocí nově vyvinutého open-source online nástroje GazePlotter k zobrazení sekvenčních diagramů. Různé experimenty nám pomohly ukázat možnosti GazePlotteru. Zjištění ukazují, že geologové více zaměřují pohled na samotný obsah map než ostatní skupiny a obecně jim trvá méně času dokončit úkoly. Studie také odhaluje několik problémů s použitelností online mapové aplikace ČGS.'
		},
		description: {
			en: 'The paper analyzes geological map usability through eye-tracking experiments with geologists, geographers, and geoinformaticians, using the GazePlotter tool for sequence chart visualization.',
			cs: 'Článek analyzuje použitelnost geologických map pomocí eye-tracking experimentů s geology, geografy a geoinformatiky. K vizualizaci distribuce pohledů využívá nástroj GazePlotter.'
		},
		year: 2024,
		journal: 'Proceedings of the 2024 Symposium on Eye Tracking Research and Applications',
		doi: '10.1145/3649902.3653520',
		citation: {
			bibtex: `
@inproceedings{10.1145/3649902.3653520,
author = {Popelka, Stanislav and Kominek, Jiri and Vojtechovska, Michaela},
title = {Exploring Geological Map Usability Through Sequence Chart Visualization},
year = {2024},
isbn = {9798400706073},
publisher = {Association for Computing Machinery},
address = {New York, NY, USA},
doi = {10.1145/3649902.3653520},
abstract = {The paper presents a detailed analysis of how geological maps are read and interpreted differently by experts in geology and those new to the field. It primarily focuses on three eye-tracking experiments. The first experiment employs a remote eye-tracker to evaluate user reading of scans of geological maps presented on the screen. In the second experiment, the usability of the Czech Geological Survey’s (CGS) online map application was also evaluated using a remote eye-tracker. In the last experiment, paper geological maps were used as stimuli, and eye movement data were recorded using eye-tracking glasses. Participants in the study were categorized into three groups: geologists, geographers, and geoinformatics professionals. Recorded data were visualized using a newly developed open-source online tool called GazePlotter to visualize sequence charts. A variety of experiments helped us to showcase the possibilities of GazePlotter. Findings indicate that geologists tend to concentrate more on the map content than the other groups and generally spend less time completing tasks. The study also uncovers several usability issues within the CGS online map application.},
keywords = {eye-tracking, geological maps, map usability, user experience},
location = {Glasgow, United Kingdom},
series = {ETRA '24}
}`,
			apacite:
				'Popelka, S., Kominek, J., & Vojtechovska, M. (2024). Exploring Geological Map Usability Through Sequence Chart Visualization. In *Proceedings of the 2024 Symposium on Eye Tracking Research and Applications* (pp. 7). ACM. https://doi.org/10.1145/3649902.3653520'
		},
		questions: [
			{
				q: {
					en: 'Why are geological maps cognitively demanding compared to many other thematic maps?',
					cs: 'Proč jsou geologické mapy kognitivně náročnější ve srovnání s mnoha jinými tematickými mapami?'
				},
				a: {
					en: 'Geological maps integrate dense symbol systems, stratigraphic conventions, and multiple auxiliary elements such as legends, cross-sections, and schemas. Interpreting relationships between surface patterns and geological processes typically requires prior domain knowledge and familiarity with geological notation.',
					cs: 'Geologické mapy integrují husté systémy symbolů, stratigrafické konvence a řadu doplňkových prvků, jako jsou legendy, řezy a schémata. Interpretace vztahů mezi povrchovými jevy a geologickými procesy obvykle vyžaduje předchozí odborné znalosti a znalost geologické notace.'
				}
			},
			{
				q: {
					en: 'How does geological training influence visual attention during geological map reading?',
					cs: 'Jak ovlivňuje geologické vzdělání vizuální pozornost při čtení geologických map?'
				},
				a: {
					en: 'Participants with geological education tend to allocate a larger share of visual attention to map content and task-relevant geological features, while spending relatively less time on legends and explanatory elements. Participants without such training rely more on supportive components to interpret symbols and structures.',
					cs: 'Účastníci s geologickým vzděláním mají tendenci věnovat větší část vizuální pozornosti obsahu mapy a úkolově relevantním geologickým prvkům, zatímco tráví relativně méně času nad legendami a vysvětlujícími prvky. Účastníci bez tohoto vzdělání se při interpretaci symbolů a struktur více spoléhají na podpůrné komponenty.'
				}
			},
			{
				q: {
					en: 'What function do geological cross-sections serve in geological map interpretation?',
					cs: 'Jakou funkci plní geologické řezy při interpretaci geologických map?'
				},
				a: {
					en: 'Geological cross-sections provide vertical information about subsurface structure that complements the plan-view map representation. Effective use of cross-sections depends on understanding geological conventions, which affects how quickly users identify and interpret these elements.',
					cs: 'Geologické řezy poskytují vertikální informace o podpovrchové struktuře, které doplňují půdorysné zobrazení mapy. Efektivní využití řezů závisí na pochopení geologických konvencí, což ovlivňuje rychlost, s jakou uživatelé tyto prvky identifikují a interpretují.'
				}
			},
			{
				q: {
					en: 'Which usability issues commonly affect web-based geological map applications?',
					cs: 'Které problémy s použitelností běžně ovlivňoují webové aplikace geologických map?'
				},
				a: {
					en: 'Difficulties include non-obvious placement of core functions, ambiguous icons for base-map switching, and complex layer management interfaces. Such design choices increase visual search time and interaction effort across user groups.',
					cs: 'Mezi obtíže patří neintuitivní umístění základních funkcí, nejednoznačné ikony pro přepínání podkladových map a složitá rozhraní pro správu vrstev. Taková designová rozhodnutí zvyšují čas vizuálního vyhledávání a úsilí při interakci napříč skupinami uživatelů.'
				}
			},
			{
				q: {
					en: 'How does professional background shape interaction patterns with paper geological maps?',
					cs: 'Jak profesní zázemí ovlivňuje vzorce interakce s papírovými geologickými mapami?'
				},
				a: {
					en: 'Participants with geology or geography backgrounds spend a greater proportion of viewing time on geological units and spatial structures, whereas geoinformatics-trained participants attend more to legends and schematic elements. These differences align with variations in disciplinary training and map-use experience.',
					cs: 'Účastníci s geologickým nebo geografickým vzděláním tráví větší část času prohlížením geologických jednotek a prostorových struktur, zatímco účastníci s geoinformatickým vzděláním se více věnují legendám a schématickým prvkům. Tyto rozdíly odpovídají odlišnostem v oborovém vzdělání a zkušenostech s používáním map.'
				}
			},
			{
				q: {
					en: 'What methodological constraints arise when analyzing eye movements on paper geological maps?',
					cs: 'Jaká metodologická omezení vyvstávají při analýze očních pohybů na papírových geologických mapách?'
				},
				a: {
					en: 'Large physical map formats limit automated area-of-interest detection and often require manual or semi-manual gaze assignment. Such procedures increase processing effort and introduce potential observer-dependent variability into the analysis.',
					cs: 'Velké fyzické formáty map omezují automatickou detekci oblastí zájmu a často vyžadují manuální nebo poloautomatické přiřazování pohledů. Takové postupy zvyšují úsilí při zpracování a vnášejí do analýzy potenciální variabilitu závislou na pozorovateli.'
				}
			}
		]
	},
	{
		id: 2,
		researchGate: `https://www.researchgate.net/publication/381254322_Beyond_Evaluation_Utilizing_Gaze-Based_Interactions_for_Digital_Cartography`,
		authors: ['Michaela Vojtechovska'],
		lang: 'en',
		title: {
			en: 'Beyond Evaluation: Utilizing Gaze-Based Interactions for Digital Cartography',
			cs: 'Ovládání pohledem: Využití eye-tracking interakcí v digitální kartografii'
		},
		abstract: {
			en: 'Despite the established use of eye-tracking in cartographic evaluation, its potential for interactive purposes is underutilized. The described dissertation aims to bridge the existing gap by developing a framework that incorporates gaze-based interactions within digital cartography. Next, we aim to empirically test their effectiveness in improving task completion speed, accuracy, information recall, and user satisfaction compared to traditional controls. Preliminary results using the GazePoint HD 3 eye-tracker within a Leaflet.js map application demonstrate this approach’s technical feasibility and potential benefits. The research methodology includes a PRISMA systematic review of current gaze-based interactions in cartography, the development of a web-based technological framework, and comprehensive empirical testing of hypotheses. Gaze-based interactions in cartography could benefit sectors with intensive map reliance, such as emergency response, by enabling faster task execution or education by simplifying the teaching of complex natural or social processes through gaze-adaptive map applications. By moving eye-tracking use from evaluation to interaction, the dissertation could offer a path for enhancing decision-making, learning, and operational efficiency in a world increasingly dependent on digital mapping solutions.',
			cs: 'Přestože je eye-tracking běžně využíván při hodnocení map, jeho potenciál pro interaktivní účely je stále málo využit. Disertační práce si klade za cíl překlenout tuto mezeru vývojem rámce, který zahrnuje interakce založené na pohledu v digitální kartografii. Následně plánujeme empiricky testovat jejich účinnost při zlepšování rychlosti plnění úkolů, přesnosti, zapamatování informací a uživatelské spokojenosti v porovnání s tradičními ovládacími prvky. Předběžné výsledky s využitím eye-trackingu GazePoint HD 3 v mapové aplikaci Leaflet.js ukazují technickou proveditelnost tohoto přístupu a jeho potenciální přínosy. Výzkumná metodologie zahrnuje systematický přehled současných interakcí založených na pohledu v kartografii podle PRISMA, vývoj technologického rámce založeného na webu a komplexní empirické testování hypotéz. Interakce založené na pohledu v kartografii mohou přinést výhody sektorům, které intenzivně spoléhají na mapy, jako je krizové řízení, nebo vzdělávání, kde mohou zjednodušit výuku složitých přírodních či sociálních procesů prostřednictvím map adaptovaných na pohled uživatele. Přesunutím využití eye-trackingu z hodnocení na interakci by disertační práce mohla nabídnout cestu ke zlepšení rozhodování, učení a provozní efektivity ve světě, který se stále více spoléhá na digitální mapová řešení.'
		},
		description: {
			en: 'The dissertation proposes a framework for gaze-based interactions in digital cartography and empirical testing of their effectiveness. It aims to improve task execution and user experience through innovative interactive methods.',
			cs: 'Disertační práce navrhuje rámec pro interakce založené na pohledu v digitální kartografii a jejich empirické testování. Cílem je zlepšit plnění úkolů a uživatelskou zkušenost prostřednictvím inovativních interaktivních metod.'
		},
		year: 2024,
		journal: 'Proceedings of the 2024 Symposium on Eye Tracking Research and Applications',
		doi: '10.1145/3649902.3655102',
		citation: {
			bibtex: `
      @inproceedings{10.1145/3649902.3655102,
        author = {Vojtechovska, Michaela},
        title = {Beyond Evaluation: Utilizing Gaze-Based Interactions for Digital Cartography},
        year = {2024},
        isbn = {9798400706073},
        publisher = {Association for Computing Machinery},
        address = {New York, NY, USA},
        doi = {10.1145/3649902.3655102},
        abstract = {Despite the established use of eye-tracking in cartographic evaluation, its potential for interactive purposes is underutilized. The described dissertation aims to bridge the existing gap by developing a framework that incorporates gaze-based interactions within digital cartography. Next, we aim to empirically test their effectiveness in improving task completion speed, accuracy, information recall, and user satisfaction compared to traditional controls. Preliminary results using the GazePoint HD 3 eye-tracker within a Leaflet.js map application demonstrate this approach’s technical feasibility and potential benefits. The research methodology includes a PRISMA systematic review of current gaze-based interactions in cartography, the development of a web-based technological framework, and comprehensive empirical testing of hypotheses. Gaze-based interactions in cartography could benefit sectors with intensive map reliance, such as emergency response, by enabling faster task execution or education by simplifying the teaching of complex natural or social processes through gaze-adaptive map applications. By moving eye-tracking use from evaluation to interaction, the dissertation could offer a path for enhancing decision-making, learning, and operational efficiency in a world increasingly dependent on digital mapping solutions.},
        booktitle = {Proceedings of the 2024 Symposium on Eye Tracking Research and Applications},
        articleno = {24},
        numpages = {3},
        keywords = {Cartography, Eye-Tracking, Gaze-Based Interaction, Geoinformatics},
        location = {Glasgow, United Kingdom},
        series = {ETRA '24}
      }
    `,
			apacite:
				'Vojtechovska, M. (2024). Beyond evaluation: Utilizing gaze-based interactions for digital cartography. In *Proceedings of the 2024 Symposium on Eye Tracking Research and Applications* (p. 24). Association for Computing Machinery. https://doi.org/10.1145/3649902.3655102'
		}
	},
	{
		id: 3,
		researchGate: `https://www.researchgate.net/publication/381154508_Towards_the_Intervention_of_Dyslexia_a_Complex_Concept_of_Dyslexia_Intervention_System_using_Eye-Tracking`,
		authors: [
			'Nicol Dostálová',
			'Petra Pátková Daňsová',
			'Stanislav Ježek',
			'Michaela Vojtechovska',
			'Čeněk Šašinka'
		],
		lang: 'en',
		title: {
			en: 'Towards the Intervention of Dyslexia: a Complex Concept of Dyslexia Intervention System using Eye-Tracking',
			cs: 'Směrem k intervenci dyslexie: Komplexní koncept systému intervence dyslexie pomocí eye-trackingu'
		},
		abstract: {
			en: `Dyslexia is a specific learning disability characterized by difficulties in decoding words and reading, which harms the reading process. A large amount of information is delivered in a text-based form, and therefore stable reading development is crucial. For these reasons, it is necessary to focus on intensive dyslexia intervention based regularly and concerning the individual needs and deficiencies of the dyslexic reader. This paper presents a concept of a comprehensive system for dyslexia intervention based on gaze interactions with a detailed introduction of a paired reading approach. The paper includes a description of this approach, its background, and a proposal for the gaze-based implementation of the paired reading approach. The development of an intervention system based on innovative cognitive models of reading approach would lead to the targeted dyslexia intervention and subsequent development of reading skills for dyslexics whose reading literacy does not meet the standards.`,
			cs: `Dyslexie je specifická porucha učení charakterizovaná obtížemi při dekódování slov a čtení, což negativně ovlivňuje celý proces čtení. Velké množství informací je předáváno v textové podobě, a proto je stabilní vývoj čtení klíčový. Z těchto důvodů je nutné se zaměřit na intenzivní intervenci zaměřenou na dyslexii s ohledem na individuální potřeby a nedostatky dyslektických čtenářů. Tento článek představuje koncept komplexního systému pro intervenci dyslexie na základě interakcí založených na pohledu, s detailním představením metody párového čtení. Článek obsahuje popis tohoto přístupu, jeho pozadí a návrh implementace párového čtení založeného na sledování pohledu. Vývoj intervenčního systému založeného na inovativních kognitivních modelech čtení by vedl k cílené intervenci dyslexie a následnému rozvoji čtenářských dovedností u dyslektiků, jejichž čtenářská gramotnost nesplňuje standardy.`
		},
		description: {
			en: 'This paper introduces a gaze-based dyslexia intervention system, focusing on paired reading. It discusses the cognitive models behind the approach and how this system could improve reading literacy for dyslexic readers.',
			cs: 'Tento článek představuje systém intervence dyslexie založený na očních pohledech a úloze párového čtení. Diskutuje o využití kognitivních modelů a jak by v tomto systému mohly zlepšit čtenářskou gramotnost dyslektických čtenářů.'
		},
		year: 2024,
		journal: 'Proceedings of the 2024 Symposium on Eye Tracking Research and Applications',
		doi: '10.1145/3649902.3656490',
		citation: {
			bibtex: `
      @inproceedings{10.1145/3649902.3656490,
        author = {Dostálová, Nicol and Pátková Daňsová, Petra and Ježek, Stanislav and Vojtechovska, Michaela and Šašinka, Čeněk},
        title = {Towards the Intervention of Dyslexia: a Complex Concept of Dyslexia Intervention System using Eye-Tracking},
        year = {2024},
        isbn = {9798400706073},
        publisher = {Association for Computing Machinery},
        address = {New York, NY, USA},
        doi = {10.1145/3649902.3656490},
        abstract = {Dyslexia is a specific learning disability characterized by difficulties in decoding words and reading, which harms the reading process. A large amount of information is delivered in a text-based form, and therefore stable reading development is crucial. For these reasons, it is necessary to focus on intensive dyslexia intervention based regularly and concerning the individual needs and deficiencies of the dyslexic reader. This paper presents a concept of a comprehensive system for dyslexia intervention based on gaze interactions with a detailed introduction of a paired reading approach. The paper includes a description of this approach, its background, and a proposal for the gaze-based implementation of the paired reading approach. The development of an intervention system based on innovative cognitive models of reading approach would lead to the targeted dyslexia intervention and subsequent development of reading skills for dyslexics whose reading literacy does not meet the standards.},
        booktitle = {Proceedings of the 2024 Symposium on Eye Tracking Research and Applications},
        articleno = {84},
        numpages = {6},
        keywords = {dyslexia, eye-tracking, intervention, paired reading},
        location = {Glasgow, United Kingdom},
        series = {ETRA '24}
      }
    `,
			apacite:
				'Dostálová, N., Pátková Daňsová, P., Ježek, S., Vojtechovska, M., & Šašinka, Č. (2024). Towards the intervention of dyslexia: A complex concept of dyslexia intervention system using eye-tracking. In *Proceedings of the 2024 Symposium on Eye Tracking Research and Applications* (p. 84). Association for Computing Machinery. https://doi.org/10.1145/3649902.3656490'
		}
	}
];
