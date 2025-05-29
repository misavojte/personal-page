export type LangEntry = {
	en: string; // English
	cs: string; // Czech
};

type BibliographyItemFirst = {
	authors: string[]; // ["First Name Family Name", "First Name Family Name", ...]
	lang: 'en' | 'cs';
	title: LangEntry;
	abstract: LangEntry;
	description: LangEntry; // description of the publication in circa 50 words in accessible language for general public, ideally teen-friendly
	year: number;
	journal: string;
	doi: string;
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
		id: 6,
		authors: ['Michaela Vojtechovska', 'Stanislav Popelka', 'Petr Kubíček'],
		lang: 'en',
		title: {
			en: 'Gaze controlled maps: scoping review of gaze-based interactions in geovisualisations',
			cs: 'Mapy ovládané pohledem: scoping review očních interakcí v geovizualizacích'
		},
		abstract: {
			en: 'Gaze-based interactions (GBIs) allow hands-free control and richer user experiences across domains. Yet, despite eye-tracking’s diagnostic use in geospatial visualisations, its potential for interactive spatial data exploration is underexplored. By providing a scoping review of the integration of GBIs into geospatial visualisations, we aim to lay the foundation for further research, as no comprehensive review has yet been carried out. Using the PRISMA-ScR framework, we assessed 26 studies employing 54 GBIs. We developed an open-source web dashboard to simplify the interpretation of multiple data items across GBIs. Most GBIs (74.1\\%) relied solely on gaze, with 68.5\\% using remote eye-trackers. Active interactions dominated (64.2\\%), primarily for discrete commands concerning zooming, panning, or selecting map elements. Meanwhile, passive interactions focused on gaze-informed adaptations, such as automatically updating legend content based on in-map attention. Although there were accuracy and unintended activation issues, GBIs often improved the hedonic and pragmatic quality of geovisualisations. Studies would benefit from robust user evaluations that use standardised questionnaires. Broader GBI research solutions, such as combining gaze with other modalities in extended reality, could transform how we interact with geospatial data.',
			cs: 'Oční interakce (GBI) umožňují bezdotykové ovládání a obohacují uživatelskou zkušenost napříč doménami. Přestože se sledování očí běžně využívá k diagnostice v geovizualizacích, jeho interaktivní potenciál pro průzkum prostorových dat zůstává málo prozkoumán. Tento scoping review poskytuje přehled o integraci GBI do geovizualizací a zakládá půdu pro další výzkum, neboť dosud chyběl ucelený přehled. Na základě rámce PRISMA-ScR bylo hodnoceno 26 studií využívajících 54 typů GBI. Vytvořili jsme open-source webový dashboard pro zjednodušení interpretace vícero datových položek napříč GBI. Většina interakcí (74,1 %) byla čistě očních, 68,5 % využívalo stolní eye-trackery. Aktivní interakce převažovaly (64,2 %), zejména pro diskrétní příkazy jako přiblížení, posun nebo výběr prvků mapy. Pasivní interakce se zaměřovaly na adaptace řízené pozorností, například automatickou aktualizaci legendy podle sledovaných oblastí. Ačkoliv se objevily problémy s přesností a nechtěnou aktivací, GBI často zvyšovaly hedonickou i pragmatickou kvalitu vizualizací. Studie by měly více využívat robustní uživatelská hodnocení a standardizované dotazníky. Kombinace pohledu s dalšími modalitami v prostředích rozšířené reality může zásadně proměnit způsob interakce s prostorovými daty.'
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
			'https://www.researchgate.net/publication/392165410_Gaze_controlled_maps_scoping_review_of_gaze-based_interactions_in_geovisualisations'
	},
	{
		id: 5,
		authors: ['Michaela Vojtechovska', 'Markéta Muczková', 'Stanislav Popelka'],
		lang: 'en',
		title: {
			en: 'Exploring Gaze Re-Inspection Dynamics with Running Recurrence Quantification Analysis (RRQA)',
			cs: 'Zkoumání dynamiky opětovného pohledu pomocí běžící rekurentní kvantifikační analýzy (RRQA)'
		},
		abstract: {
			en: 'Gaze behavior provides key insights into cognitive processes such as attention, perception, and decision-making. Traditional eye-tracking metrics—such as fixation durations—capture meaningful patterns but overlook re-fixation dynamics, which signal shifts in gaze strategies. Recurrence Quantification Analysis (RQA) detects such patterns but aggregates data across entire tasks, obscuring temporal variations. Sliding Window RQA (SWRQA) tracks recurrence over time, yet fixed window sizes struggle with short fixation sequences and long-span recurrences, limiting suitability for gaze data. To address these limitations, we present Running RQA (RRQA). This proof-of-concept computes standard RQA metrics at each fixation, enabling fine-grained temporal tracking of Recurrence Rate (REC), Determinism (DET), Laminarity (LAM), and Center of Recurrence Mass (CORM). We introduce three visualization techniques to map changes in RRQA metrics for per-fixation, multi-participant comparisons. An open-source web application enables researchers to upload, analyze, and explore gaze data with RRQA visualizations interactively, facilitating detailed investigations of re-examination behavior: https://osf.io/ptfe7/.',
			cs: 'Chování pohledu poskytuje klíčové poznatky o kognitivních procesech, jako je pozornost, vnímání a rozhodování. Tradiční metriky eye-trackingu – například délka fixací – zachycují významné vzorce, ale přehlížejí dynamiku opětovných pohledů, které signalizují změny ve strategiích pohledu. Rekurentní kvantifikační analýza (RQA) takové vzorce detekuje, ale agreguje data napříč celým úkolem, čímž skrytě potlačuje časové změny. RQA s posuvným oknem (SWRQA) sice sleduje rekurence v čase, ale pevná velikost okna si obtížně poradí s krátkými fixacemi a dlouhými návraty, což omezuje využití u zrakových dat. Pro překonání těchto omezení představujeme běžící RQA (RRQA). Tento proof-of-concept počítá standardní RQA metriky při každé fixaci, což umožňuje detailní časové sledování Recurrence Rate (REC), Determinismu (DET), Laminarity (LAM) a Centra rekurentní hmoty (CORM). Zavádíme tři vizualizační techniky pro zobrazení změn RRQA metrik při porovnání více účastníků na úrovni jednotlivých fixací. Open-source webová aplikace umožňuje výzkumníkům nahrávat, analyzovat a interaktivně zkoumat zraková data pomocí RRQA vizualizací a usnadňuje tak detailní studium opětovného pohledu: https://osf.io/ptfe7/.'
		},
		description: {
			en: 'Paper introduces RRQA to track gaze re-inspection dynamics per fixation, improving temporal resolution of RQA for complex gaze behavior analysis.',
			cs: 'Studie představuje RRQA pro sledování dynamiky opětovného pohledu při každé fixaci a zvyšuje časové rozlišení analýzy zrakového chování.'
		},
		year: 2025,
		journal: 'Proceedings of the 2025 Symposium on Eye Tracking Research and Applications',
		doi: '10.1145/3715669.3725875',
		citation: {
			bibtex:
				"@inproceedings{10.1145/3715669.3725875,\nauthor = {Vojtechovska, Michaela and Muczkov\\'{a}, Mark\\'{e}ta and Popelka, Stanislav},\ntitle = {Exploring Gaze Re-Inspection Dynamics with Running Recurrence Quantification Analysis (RRQA)},\nyear = {2025},\nisbn = {9798400714870},\npublisher = {Association for Computing Machinery},\naddress = {New York, NY, USA},\nurl = {https://doi.org/10.1145/3715669.3725875},\ndoi = {10.1145/3715669.3725875},\nabstract = {Gaze behavior provides key insights into cognitive processes such as attention, perception, and decision-making. Traditional eye-tracking metrics—such as fixation durations—capture meaningful patterns but overlook re-fixation dynamics, which signal shifts in gaze strategies. Recurrence Quantification Analysis (RQA) detects such patterns but aggregates data across entire tasks, obscuring temporal variations. Sliding Window RQA (SWRQA) tracks recurrence over time, yet fixed window sizes struggle with short fixation sequences and long-span recurrences, limiting suitability for gaze data. To address these limitations, we present Running RQA (RRQA). This proof-of-concept computes standard RQA metrics at each fixation, enabling fine-grained temporal tracking of Recurrence Rate (REC), Determinism (DET), Laminarity (LAM), and Center of Recurrence Mass (CORM). We introduce three visualization techniques to map changes in RRQA metrics for per-fixation, multi-participant comparisons. An open-source web application enables researchers to upload, analyze, and explore gaze data with RRQA visualizations interactively, facilitating detailed investigations of re-examination behavior: https://osf.io/ptfe7/.},\nbooktitle = {Proceedings of the 2025 Symposium on Eye Tracking Research and Applications},\narticleno = {97},\nnumpages = {7},\nkeywords = {Recurrence Quantification Analysis, Recurrence Plot, Eye-tracking, Visualization},\nlocation = {\n},\nseries = {ETRA '25}\n}",
			apacite:
				'Vojtechovska, M., Muczková, M., & Popelka, S. (2025). Exploring Gaze Re-Inspection Dynamics with Running Recurrence Quantification Analysis (RRQA). Proceedings of the 2025 Symposium on Eye Tracking Research and Applications, 7. https://doi.org/10.1145/3715669.3725875'
		},
		researchGate:
			'https://www.researchgate.net/publication/392080584_Exploring_Gaze_Re-Inspection_Dynamics_with_Running_Recurrence_Quantification_Analysis_RRQA'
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
			'https://www.researchgate.net/publication/392080681_Mapping_Democracy_An_Eye-Tracking_Analysis_of_Election_Maps'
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
			cs: 'Článek představuje podrobnou analýzu toho, jak jsou geologické mapy čteny a interpretovány odlišně geology a osobami novými v tomto oboru. Hlavním zaměřením jsou tři experimenty s eye-trackingem. První experiment využívá stacionární eye-tracker k hodnocení čtení skenů geologických map na obrazovce. Druhý experiment zkoumá použitelnost online mapové aplikace České geologické služby (ČGS) také pomocí vzdáleného eye-trackingu. Třetí experiment využívá jako podnět papírové geologické mapy, přičemž pohyb očí je zaznamenán pomocí eye-tracking brýlí. Účastníci studie byli rozděleni do tří skupin: geologové, geografové a geoinformatici. Zaznamenaná data byla vizualizována pomocí nově vyvinutého open-source online nástroje GazePlotter k zobrazení sekvenčních diagramů. Různé experimenty nám pomohly ukázat možnosti GazePlotteru. Zjištění ukazují, že geologové více zaměřují pohled na samotný obsah map než ostatní skupiny a obecně jim tvá méně času dokončit úkoly. Studie také odhaluje několik problémů s použitelností online mapové aplikace ČGS.'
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
		}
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
			cs: 'Intervence dyslexie: Komplexní koncept systému intervence dyslexie pomocí eye-trackingu'
		},
		abstract: {
			en: `Dyslexia is a specific learning disability characterized by difficulties in decoding words and reading, which harms the reading process. A large amount of information is delivered in a text-based form, and therefore stable reading development is crucial. For these reasons, it is necessary to focus on intensive dyslexia intervention based regularly and concerning the individual needs and deficiencies of the dyslexic reader. This paper presents a concept of a comprehensive system for dyslexia intervention based on gaze interactions with a detailed introduction of a paired reading approach. The paper includes a description of this approach, its background, and a proposal for the gaze-based implementation of the paired reading approach. The development of an intervention system based on innovative cognitive models of reading approach would lead to the targeted dyslexia intervention and subsequent development of reading skills for dyslexics whose reading literacy does not meet the standards.`,
			cs: `Dyslexie je specifická porucha učení charakterizovaná obtížemi při dekódování slov a čtení, což negativně ovlivňuje celý proces čtení. Velké množství informací je předáváno v textové podobě, a proto je stabilní vývoj čtení klíčový. Z těchto důvodů je nutné se zaměřit na intenzivní intervenci zaměřenou na dyslexii s ohledem na individuální potřeby a nedostatky dyslektických čtenářů. Tento článek představuje koncept komplexního systému pro intervenci dyslexie na základě interakcí založených na pohledu, s detailním představením metody párového čtení. Článek obsahuje popis tohoto přístupu, jeho pozadí a návrh implementace párového čtení založeného na sledování pohledu. Vývoj intervenčního systému založeného na inovativních kognitivních modelech čtení by vedl k cílené intervenci dyslexie a následnému rozvoji čtenářských dovedností u dyslektiků, jejichž čtenářská gramotnost nesplňuje standardy.`
		},
		description: {
			en: 'This paper introduces a gaze-based dyslexia intervention system, focusing on paired reading. It discusses the cognitive models behind the approach and how this system could improve reading literacy for dyslexic readers.',
			cs: 'Tento článek představuje systém intervence dyslexie založený na očních pohledech a úloze dublovaného čtení. Diskutuje o využití kognitivních modelů a jak by v tomto systému mohly zlepšit čtenářskou gramotnost dyslektických čtenářů.'
		},
		year: 2024,
		journal: 'Proceedings of the 2024 Symposium on Eye Tracking Research and Applications',
		doi: '10.1145/3649902.3656490',
		citation: {
			bibtex: `
      @inproceedings{10.1145/3649902.3656490,
        author = {Dost\'{a}lov\'{a}, Nicol and P\'{a}tkov\'{a} Da\v{n}sov\'{a}, Petra and Je\v{z}ek, Stanislav and Vojtechovska, Michaela and \v{S}a\v{s}inka, \v{C}en\v{e}k},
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
