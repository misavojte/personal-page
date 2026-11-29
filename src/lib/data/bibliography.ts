import { withCzechNbsp } from '../utils/czechTypography';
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
	type: 'journal-article' | 'conference-paper'; // work type (ORCID/CSL vocabulary); extend when a new kind of output appears
	featured?: boolean; // pin as the highlighted publication on the home page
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
};

export const bibliography: BibliographyItem[] = [
	{
		id: 10,
		authors: [
			'Stanislav Popelka',
			'Ondrej Ruzicka',
			'Tomáš Vaníček',
			'Kamila Fačevicová',
			'Markéta Beitlová',
			'Michaela Vojtechovska',
			'Pawel Cybulski',
			'Zdenek Stachon'
		],
		lang: 'en',
		title: {
			en: 'Evaluating User Interaction with Cartographic Visualizations on Mobile and Desktop Platforms',
			cs: 'Hodnocení interakce uživatelů s kartografickými vizualizacemi na mobilních zařízeních a stolních počítačích'
		},
		abstract: {
			en: 'This study examines how users interact with interactive cartographic visualizations on desktop computers and smartphones, focusing on differences in usability, interaction strategies, and visual attention when performing identical map-based tasks. A controlled within-subject experiment was conducted in a responsive web application that logged detailed user interactions. Interaction logs served as the primary dataset for cross-device comparisons. Visual attention was captured using a remote eye-tracker for desktop as well as for smartphone, with gaze recordings analyzed qualitatively to contextualize interaction behavior. Results show that answer accuracy was largely unaffected by device type. Task completion time exhibited only limited device effects, whereas the number of interactions was consistently higher on smartphones. Differences in interaction strategies were also observed: smartphones favored continuous navigation, while desktops supported more targeted information access. These findings highlight the importance of cross-device evaluation and support mixed-method approaches for advancing cartographic design and HCI research.',
			cs: 'Studie zkoumá, jak uživatelé pracují s interaktivními mapami na stolním počítači a na chytrém telefonu. Zaměřuje se na to, jak se při řešení stejných mapových úloh liší použitelnost, interakční strategie a vizuální pozornost. Každý účastník řešil úlohy na obou zařízeních v kontrolovaném experimentu, který probíhal v responzivní webové aplikaci podrobně zaznamenávající veškeré interakce. Tyto záznamy byly hlavním podkladem pro srovnání zařízení. Pohyby očí jsme na počítači i na telefonu zaznamenávali eye-trackerem a záznamy jsme vyhodnocovali kvalitativně, abychom lépe porozuměli zaznamenanému chování. Na přesnost odpovědí typ zařízení téměř neměl vliv. Čas řešení se mezi zařízeními lišil jen málo, počet interakcí byl ale na telefonu soustavně vyšší. Lišily se i strategie: na telefonu lidé mapou hlavně průběžně pohybovali, na počítači cíleněji vyhledávali konkrétní informace. Výsledky ukazují, že má smysl hodnotit mapy na více zařízeních a kombinovat různé metody, a to jak při návrhu map, tak ve výzkumu interakce člověka s počítačem.'
		},
		description: {
			en: 'Do people read interactive maps differently on a phone than on a computer? In a lab study, 41 cartography students solved the same nine map tasks on both devices while every click, zoom and pan was logged. Accuracy was largely unaffected by the device, but the phone took many more interactions: on phones they kept moving the map; on desktops they clicked straight to the information they needed.',
			cs: 'Čteme interaktivní mapy na telefonu jinak než na počítači? V laboratorní studii řešilo 41 studentů kartografie stejných devět mapových úloh na obou zařízeních a zaznamenávalo se každé kliknutí, přiblížení i posunutí mapy. Přesnost se mezi zařízeními významně nelišila. Na telefonu ale potřebovali mnohem víc kroků: mapou neustále posouvali, zatímco na počítači klikali rovnou tam, kde byla potřebná informace.'
		},
		year: 2026,
		journal: 'International Journal of Human–Computer Interaction',
		type: 'journal-article',
		doi: '10.1080/10447318.2026.2718631',
		contribution: [
			{
				en: 'Directly compares identical cartographic tasks on desktop and smartphone in a counterbalanced within-subject design (41 participants, nine tasks on choropleth and point symbol maps, two equivalent task variants), rather than studying one device in isolation as most prior work does.',
				cs: 'Přímo srovnává stejné mapové úlohy na počítači a na telefonu. Každý účastník řešil úlohy na obou zařízeních, přičemž pořadí zařízení i variant úloh bylo vyvážené (41 účastníků, devět úloh nad kartogramy a mapami s bodovými znaky, dvě rovnocenné varianty). Většina dosavadních studií se přitom zabývala vždy jen jedním zařízením.'
			},
			{
				en: 'Introduces MishPink, a responsive web platform built on Leaflet that runs the tasks and logs map interactions (pan, zoom, pop-ups, layer and legend actions) together with task events, buffering them locally so no data is lost on mobile devices.',
				cs: 'Představuje MishPink, responzivní webovou platformu postavenou na knihovně Leaflet. Platforma provádí účastníka úlohami a zaznamenává jeho práci s mapou (posouvání, přiblížení, pop-up okna, přepínání vrstev, legendu) i průběh jednotlivých úloh. Data si nejprve ukládá v zařízení, aby se na telefonech neztrácela.'
			},
			{
				en: 'Shows that accuracy was largely unaffected by the device (no significant differences) and that completion time differed significantly in only two of nine tasks (both faster on desktop), whereas smartphones required significantly more interactions in every task.',
				cs: 'Ukazuje, že zařízení přesnost téměř neovlivnilo (žádné statisticky významné rozdíly) a čas řešení se významně lišil jen u dvou z devíti úloh (v obou případech byl rychlejší počítač). Na telefonu však účastníci ve všech úlohách potřebovali výrazně více interakcí.'
			},
			{
				en: 'Goes beyond counts by analysing interaction types as proportions (compositional profiles, ternary diagrams): even after normalisation, smartphone use is dominated by continuous panning, while desktop use relies more on targeted pop-up queries. The difference is in strategy, not just in effort.',
				cs: 'Nezůstává jen u počtů interakcí, ale sleduje i jejich skladbu, tedy jaký podíl připadá na jednotlivé typy (kompoziční profily, ternární diagramy). I po tomto přepočtu na telefonu převládá posouvání mapy, kdežto na počítači cílené zobrazování hodnot v pop-up oknech. Liší se tedy samotná strategie, nejen množství vynaloženého úsilí.'
			},
			{
				en: 'Finds that the device effect depended on the map type (clear for choropleth maps, weak for point symbol maps) and that expertise mainly changed which elements people used (more legend and layer use among more advanced students), not how much they interacted.',
				cs: 'Zjišťuje, že vliv zařízení závisel na typu mapy: u kartogramů byl výrazný, u map s bodovými znaky slabý. Zkušenost s mapami měnila hlavně to, které ovládací prvky lidé používali (pokročilejší studenti častěji pracovali s legendou a vrstvami), a ne to, kolik toho na mapě udělali.'
			},
			{
				en: 'Uses eye-tracking on both devices as qualitative context for the logs rather than as a quantitative measure, and states openly why: dynamic, participant-specific map views made standard AOI analysis infeasible, and the recordings were inspected by a single researcher.',
				cs: 'Eye-tracking na obou zařízeních slouží jako kvalitativní doplněk, který pomáhá vysvětlit zaznamenané interakce; nejde o samostatné kvantitativní měření. Studie otevřeně uvádí proč: mapa se u každého účastníka pohybovala jinak, takže standardní analýza oblastí zájmu nebyla možná, a záznamy procházel jen jeden výzkumník.'
			}
		],
		questions: [
			{
				q: {
					en: 'Are people less accurate when reading interactive maps on a smartphone than on a desktop?',
					cs: 'Jsou lidé při čtení interaktivních map na telefonu méně přesní než na počítači?'
				},
				a: {
					en: 'Not in this study. Across nine tasks, the median accuracy difference between desktop and smartphone was zero, and no task showed a significant difference after correction for multiple comparisons. Errors seemed to come mainly from task difficulty and from participants misunderstanding what to compare. With 41 participants, this means no difference was detected, not that the device makes none. It also holds for a responsive map application, clearly defined tasks and cartography students.',
					cs: 'V této studii ne. Medián rozdílu v přesnosti mezi počítačem a telefonem byl napříč devíti úlohami nulový a po korekci na vícenásobné testování se žádná úloha významně nelišila. Chyby souvisely spíš s obtížností úlohy a s tím, že účastníci někdy nepochopili, co mají porovnávat. Při 41 účastnících to znamená, že se rozdíl nepodařilo prokázat, ne že žádný není. Platí to navíc pro responzivní mapovou aplikaci, jasně zadané úlohy a studenty kartografie.'
				}
			},
			{
				q: {
					en: 'Why do people need more interactions on a phone, and does that make them slower?',
					cs: 'Proč lidé na telefonu potřebují víc interakcí a zdržuje je to?'
				},
				a: {
					en: 'On a small screen people lose the overview, so they compensate with many short pan and zoom steps and repeated “inspect–adjust–inspect” cycles around pop-up windows. Smartphones required significantly more actions in every task (median differences of roughly 7–33 actions per task). Yet completion time was mostly comparable: these extra actions are short and cheap, so interaction count and time measure different things.',
					cs: 'Na malé obrazovce lidé ztrácejí přehled o celé mapě, a tak si pomáhají mnoha drobnými posuny a přiblíženími. Opakovaně si něco prohlédnou, upraví výřez mapy a prohlížejí dál, typicky kolem pop-up oken. Na telefonu proto ve všech úlohách potřebovali výrazně více akcí (medián rozdílu zhruba 7–33 akcí na úlohu). Čas řešení byl přesto většinou srovnatelný, protože tyto akce jsou krátké a nenáročné. Počet interakcí a čas tedy vypovídají o různých věcech.'
				}
			},
			{
				q: {
					en: 'Do people use different strategies on each device, or do they just do more of the same on the phone?',
					cs: 'Postupují lidé na každém zařízení jinak, nebo na telefonu jen dělají víc toho samého?'
				},
				a: {
					en: 'Different strategies. When each participant’s actions were converted to proportions, so that the higher totals on phones no longer mattered, phone profiles were still dominated by panning (often over half of all actions), while desktop profiles on choropleth maps leaned towards pop-up queries. The same participants shifted their mix when they switched devices. The order in which they used the devices did not appear to explain the shift, although some learning transfer between devices cannot be fully excluded.',
					cs: 'Liší se samotná strategie. Když se akce každého účastníka přepočítaly na podíly, aby vyšší celkový počet na telefonu nehrál roli, na telefonu stále převládalo posouvání mapy (často přes polovinu všech akcí). Na počítači naopak u kartogramů převažovalo zobrazování hodnot v pop-up oknech. Titíž účastníci tak po přechodu na druhé zařízení změnili způsob práce s mapou. Pořadí, v jakém zařízení používali, to podle všeho nevysvětluje, i když určitý přenos naučeného mezi zařízeními nelze zcela vyloučit.'
				}
			},
			{
				q: {
					en: 'Does the device matter equally for all kinds of maps?',
					cs: 'Záleží na zařízení u všech typů map stejně?'
				},
				a: {
					en: 'No. For choropleth maps, where values had to be read from pop-ups or compared across layers, desktop and smartphone strategies separated clearly. For point symbol maps, both devices converged on scanning the map by panning, with only subtle differences. Task and map type therefore shape interaction at least as much as the device.',
					cs: 'Ne. U kartogramů, kde bylo potřeba číst hodnoty z pop-up oken nebo porovnávat vrstvy, se strategie na počítači a na telefonu zřetelně lišily. U map s bodovými znaky vypadala práce na obou zařízeních podobně: lidé mapu prohledávali hlavně posouváním a rozdíly byly jen drobné. Úloha a typ mapy tedy ovlivňují práci s mapou minimálně stejně jako zařízení.'
				}
			},
			{
				q: {
					en: 'How does map expertise change the way people use interactive map controls?',
					cs: 'Jak zkušenost s mapami ovlivňuje používání ovládacích prvků mapy?'
				},
				a: {
					en: 'All participants were cartography students. The more advanced students used the legend and layer controls more purposefully, while the less advanced ones often skipped the legend after training and relied on clicking features for pop-up values. Expertise changed which tools were used rather than how often people interacted. Strategies still varied a lot within every group: some advanced students never opened the legend in point symbol tasks.',
					cs: 'Všichni účastníci byli studenti kartografie. Pokročilejší studenti používali legendu a přepínání vrstev cíleněji. Méně pokročilí po úvodní cvičné úloze legendu často vůbec neotevírali a hodnoty zjišťovali klikáním na jednotlivé prvky mapy. Zkušenost tedy ovlivňovala spíš to, které nástroje lidé používají, než jak často s mapou pracují. Strategie se přitom výrazně lišily i uvnitř každé skupiny: někteří pokročilí studenti v úlohách s bodovými znaky legendu neotevřeli ani jednou.'
				}
			},
			{
				q: {
					en: 'What does this mean for designing mobile-first web maps?',
					cs: 'Co z toho plyne pro návrh webových map pro mobilní telefony?'
				},
				a: {
					en: 'Phone users reached the same answers through many more navigation steps, which suggests that mobile map interfaces should cut unnecessary interactions: keep the legend visible or one tap away without covering the map, simplify layer management, reduce the steps needed to retrieve attribute values, and make pop-ups compact and touch-friendly.',
					cs: 'Uživatelé telefonu se ke stejným odpovědím dostávali přes mnohem víc kroků. To naznačuje, že by mobilní mapy měly zbytečné interakce omezovat. Legenda by měla být stále viditelná nebo dostupná jedním dotykem, aniž by zakrývala mapu. Přepínání vrstev by mělo být jednoduché, cesta k hodnotám co nejkratší a pop-up okna stručná a snadno ovladatelná prstem.'
				}
			},
			{
				q: {
					en: 'What are the main limitations of the study?',
					cs: 'Jaká jsou hlavní omezení studie?'
				},
				a: {
					en: 'It was a controlled lab study with cartography students from one university, so it may not reflect everyday map use or less experienced users. Eye-tracking on the two devices used different hardware and could not be analysed quantitatively; it was inspected by one researcher without independent coding. Despite counterbalancing, some learning transfer between devices cannot be fully excluded.',
					cs: 'Šlo o laboratorní studii se studenty kartografie z jedné univerzity, takže výsledky nemusí platit pro běžné používání map ani pro méně zkušené uživatele. Eye-tracking běžel na každém zařízení na jiném hardwaru a nešlo ho vyhodnotit kvantitativně; záznamy navíc procházel jen jeden výzkumník a nikdo je nezávisle neověřoval. Přestože bylo pořadí zařízení vyvážené, nelze zcela vyloučit, že si účastníci něco z prvního zařízení přenesli na druhé.'
				}
			}
		],
		citation: {
			bibtex: `@article{Popelka2026CrossDeviceMaps,
  title   = {Evaluating User Interaction with Cartographic Visualizations on Mobile and Desktop Platforms},
  author  = {Popelka, Stanislav and Ruzicka, Ondrej and Vanicek, Tomas and Facevicova, Kamila and Beitlova, Marketa and Vojtechovska, Michaela and Cybulski, Pawel and Stachon, Zdenek},
  journal = {International Journal of Human--Computer Interaction},
  year    = {2026},
  doi     = {10.1080/10447318.2026.2718631}
}`,
			apacite:
				'Popelka, S., Ruzicka, O., Vanicek, T., Facevicova, K., Beitlova, M., Vojtechovska, M., Cybulski, P., & Stachon, Z. (2026). Evaluating user interaction with cartographic visualizations on mobile and desktop platforms. *International Journal of Human–Computer Interaction*. https://doi.org/10.1080/10447318.2026.2718631'
		}
	},
	{
		id: 9,
		authors: ['Michaela Vojtechovska', 'Markéta Beitlová', 'Stanislav Popelka'],
		lang: 'en',
		title: {
			en: 'Visualization Lenses for Time-Binned AOI Occupancy in Eye-Tracking Analysis',
			cs: 'Vizualizační pohledy na časově členěnou obsazenost oblastí zájmu (AOI) v analýze eye-trackingu'
		},
		abstract: {
			en: 'Eye-tracking researchers can inspect individual Area of Interest (AOI) sequences with familiar views such as scarf plots, but cohort-level AOI dynamics remain harder to interpret. To address this gap, we transform AOI-assigned fixations into a shared cohort-level data signal, the time-binned AOI occupancy matrix p_t(a), which represents how participants’ attention is distributed across AOIs over time. Rather than proposing a single aggregate chart, we present four visualization lenses—Stream, Ridgeline, Distribution, and Heatmap—that project this signal with different perceptual trade-offs, foregrounding aspects such as macro-level allocation shifts, tracing AOI-specific peaks, detecting dominance changes, and screening for sparse or synchronous patterns. Integrated into <a href="https://doi.org/10.3758/s13428-026-02959-5" target="_blank" rel="noopener noreferrer" class="text-primary-dark hover:text-primary underline decoration-primary/30 hover:decoration-primary transition-all font-medium">GazePlotter</a>, an open-source eye-tracking analysis tool, these lenses support a coordinated workflow from aggregate screening to participant-level verification against scarf plots within the same environment.',
			cs: 'Sekvenci oblastí zájmu (AOI) u jednotlivého účastníka lze v eye-trackingu snadno přečíst ze scarf plotu. Obtížnější je postihnout, jak se pozornost vyvíjí napříč celou skupinou účastníků. Fixace přiřazené k oblastem zájmu proto shrnujeme do jediné veličiny, která popisuje celou skupinu, totiž do časově členěné obsazenosti AOI p_t(a). Ta udává, jak velký podíl účastníků danou oblast sleduje v každém časovém intervalu. Tuto jednoduchou veličinu následně zobrazujeme čtyřmi doplňujícími se způsoby (Stream, Ridgeline, Distribution a Heatmap) a u každého z nich uvádíme, na kterou otázku odpovídá spolehlivě a kde naopak svádí k chybnému čtení. Stream zachytí celkové přesuny pozornosti, Ridgeline průběh a vrchol jedné oblasti, Distribution to, která oblast právě převažuje, a Heatmap řídké či souběžné vzorce napříč mnoha oblastmi. Všechny pohledy jsou součástí nástroje <a href="https://doi.org/10.3758/s13428-026-02959-5" target="_blank" rel="noopener noreferrer" class="text-primary-dark hover:text-primary underline decoration-primary/30 hover:decoration-primary transition-all font-medium">GazePlotter</a>, open-source aplikace pro analýzu eye-trackingu, a lze je průběžně porovnávat se scarf ploty jednotlivých účastníků, takže analýza plynule přechází od souhrnného přehledu k ověření na úrovni jednotlivce.'
		},
		description: {
			en: 'Aggregating eye-tracking data across a whole group is easy to get wrong: one stacked chart hides as much as it shows. This paper sets out a small design space for visualising how a cohort’s attention moves between areas of interest over time. It pairs four complementary charts (stream, ridgeline, ranked distribution, heatmap) with the questions each answers well and the ones it answers badly. All of them can be cross-checked against individual scarf plots in one open-source tool.',
			cs: 'Agregace eye-trackingových dat za celou skupinu je náchylná k chybné interpretaci, neboť jediný skládaný graf řadu jevů spíše zakrývá, než odhaluje. Článek proto vymezuje malý návrhový prostor pro zobrazení toho, jak se pozornost skupiny v čase přesouvá mezi oblastmi zájmu. Ke čtyřem doplňujícím se grafům (proudový graf, hřebenový graf, seřazená distribuce a heatmapa) přiřazuje analytické otázky, na něž každý z nich odpovídá spolehlivě, i ty, u nichž selhává. Všechna zobrazení lze v jednom open-source nástroji konfrontovat se scarf ploty jednotlivých účastníků.'
		},
		year: 2026,
		journal: 'Proceedings of the 2026 Symposium on Eye Tracking Research and Applications',
		type: 'conference-paper',
		doi: '10.1145/3797246.3805723',
		contribution: [
			{
				en: 'Frames aggregate AOI analysis as a small design space: the questions asked of cohort gaze data reduce to three task families (reading magnitude, judging which AOI leads in each bin, and spotting matrix-level structure such as sparsity or synchrony), which, according to graphical-perception research, no single chart serves well.',
				cs: 'Pojímá souhrnnou analýzu oblastí zájmu jako malý návrhový prostor. Otázky nad daty o pohledu skupiny se dělí do tří typů: odečtení velikosti, posouzení převahy v daném intervalu a identifikace struktury matice (řídkost, souběžnost). Podle poznatků o vnímání grafů přitom žádné jediné zobrazení neobslouží všechny tři.'
			},
			{
				en: 'Characterises four established chart types (Stream, Ridgeline, Distribution, Heatmap) by their trade-offs for AOI data rather than as novelties, naming where each misleads: the streamgraph’s moving baseline, the lost part-to-whole sense of separated ridgelines, the broken object permanence of per-bin reordering, and colour’s weak channel for magnitude.',
				cs: 'Čtyři zavedené typy grafů (Stream, Ridgeline, Distribution, Heatmap) nevydává za nové, ale charakterizuje jejich přednosti a meze pro data o oblastech zájmu a u každého pojmenuje, kde svádí k omylu: kolísavá osa proudového grafu, ztráta podílu na celku u oddělených křivek, nemožnost sledovat oblast v čase při přerovnávání podle velikosti a slabá rozlišovací schopnost barvy u heatmapy.'
			},
			{
				en: 'Keeps one deliberately simple quantity behind all four views (the share of the cohort fixating each AOI per time bin), so changing the chart never changes the numbers.',
				cs: 'Všechny čtyři pohledy vycházejí z jediné, záměrně jednoduché veličiny: podílu účastníků sledujících danou oblast v daném intervalu. Změna grafu proto nemění samotná čísla.'
			},
			{
				en: 'Couples the aggregate views with participant-level scarf plots in one workspace, so an analyst moves from a cohort pattern straight to the individuals behind it, from overview to detail, without re-exporting data or switching tools.',
				cs: 'Souhrnné pohledy propojuje v jednom prostředí se scarf ploty jednotlivých účastníků, takže analytik přejde od vzorce za celou skupinu rovnou k jednotlivcům za ním, tedy od přehledu k detailu, bez nového exportu dat či přepínání nástrojů.'
			},
			{
				en: 'Supports reproducible exploration by exporting the full analytic state (data, layout, filters, parameters, tool version), so a configuration can be reopened and shared. This helps with the documentation gap that can make results from no-code tools hard to reproduce.',
				cs: 'Umožňuje reprodukovatelnou exploraci: exportuje úplný stav analýzy (data, rozvržení, filtry, parametry, verzi nástroje), takže konfiguraci lze znovu otevřít a sdílet. Pomáhá tím zmenšit mezeru v dokumentaci, kvůli níž bývají výsledky z nástrojů bez programování obtížně reprodukovatelné.'
			}
		],
		questions: [
			{
				q: {
					en: 'How do you summarise where a whole group looked over time, when a scarf plot only shows one person?',
					cs: 'Jak shrnout, kam se v čase dívala celá skupina, když scarf plot ukazuje vždy jen jednoho člověka?'
				},
				a: {
					en: 'You move from individual traces to a cohort summary: divide the recording into equal time bins and record what share of the group fixated each area of interest in each bin. Plotting that share over time shows how collective attention shifts: shared phases and hand-offs between elements. The price is the loss of each person’s exact scanpath; order and transitions stay in the individual scarf plots, so the two are meant to be read together.',
					cs: 'Postupuje se od jednotlivých stop k souhrnu za skupinu: záznam se rozdělí na stejně dlouhé intervaly a u každé oblasti zájmu se zaznamená, jaká část skupiny ji v daném intervalu sledovala. Vynesením podílu v čase vznikne přehled o přesunech společné pozornosti, včetně společných fází a předávání pozornosti mezi prvky. Cenou je ztráta přesné trajektorie jednotlivce; pořadí a přechody zůstávají ve scarf plotech, a obojí je proto vhodné posuzovat společně.'
				}
			},
			{
				q: {
					en: 'Why use several different charts for the same aggregated eye-tracking data instead of one?',
					cs: 'Proč pro stejná souhrnná data o pohledu používat několik různých grafů místo jednoho?'
				},
				a: {
					en: 'Because the questions differ and, according to graphical-perception research, no single encoding answers them all well. A stacked silhouette captures overall engagement but reads one AOI’s values poorly; separated curves read precisely but hide the part-to-whole picture; rank, dominance, and sparsity need yet other layouts. Several views of the same numbers let the analyst match the encoding to the question instead of forcing one chart to do everything.',
					cs: 'Protože otázky jsou odlišné a podle výzkumu vnímání grafů na ně žádné jediné zobrazení neodpovídá stejně dobře. Skládaná silueta vystihuje celkovou míru zaujetí, ale přesné hodnoty jedné oblasti se z ní čtou obtížně; oddělené křivky se čtou přesně, ale zakrývají podíl na celku; pořadí, převaha a řídkost vyžadují opět jiné rozvržení. Několik zobrazení týchž čísel dovolí analytikovi zvolit to, které odpovídá jeho otázce, místo aby vše pokrýval jediný graf.'
				}
			},
			{
				q: {
					en: 'Stream, Ridgeline, Distribution, Heatmap: which question does each one answer best?',
					cs: 'Stream, Ridgeline, Distribution, Heatmap – na kterou otázku každý odpovídá nejlépe?'
				},
				a: {
					en: 'Stream (a centred streamgraph) is the overview: overall engagement and big shifts in how attention is split. Ridgeline (separate curves on a shared scale) follows one AOI and shows when it peaks. Distribution (bars re-sorted by size in each bin) shows which AOI leads and when the lead changes. Heatmap (a colour grid of AOI × time) handles many AOIs at once, such as empty stretches or moments when several light up together, where height- or area-based charts get too crowded.',
					cs: 'Stream (centrovaný proudový graf) dává přehled o celkové míře zaujetí a o výrazných přesunech pozornosti. Ridgeline (samostatné křivky na společné škále) slouží ke sledování jedné oblasti a určení jejího vrcholu. Distribution (sloupce v každém intervalu řazené podle velikosti) ukazuje, která oblast převažuje a kdy se převaha mění. Heatmap (barevná mřížka oblasti × čas) zvládne mnoho oblastí naráz: odhalí prázdná místa i souběžnou aktivaci více oblastí, tam, kde by zobrazení podle výšky či plochy byla nepřehledná.'
				}
			},
			{
				q: {
					en: 'What does aggregate AOI visualisation throw away, and when does that matter?',
					cs: 'O co souhrnná vizualizace oblastí zájmu přichází a kdy na tom záleží?'
				},
				a: {
					en: 'Summing across people discards scanpath order and transitions, and, most importantly, averages away individual differences: a cohort split into two strategies (half fixate an element intensely, half ignore it) can look like moderate, uniform interest. Results also depend on choices made beforehand: bin width and how the AOIs were drawn. So treat these views as a way to generate hypotheses, then check them against individual data and alternative settings.',
					cs: 'Sečtením přes účastníky se ztrácí pořadí pohledů i přechody a, což je nejpodstatnější, průměrují se individuální rozdíly: skupina rozdělená na dvě strategie (polovina prvek intenzivně sleduje, polovina jej míjí) může vypadat jako mírný, jednolitý zájem. Výsledek navíc závisí na rozhodnutích učiněných předem, na šířce intervalů a vymezení oblastí. Tato zobrazení proto slouží k formulaci hypotéz, které je třeba ověřit na individuálních datech a při jiném nastavení.'
				}
			},
			{
				q: {
					en: 'Why can a cohort’s attention add up to less than 100% at a given moment?',
					cs: 'Proč může pozornost skupiny v daném okamžiku dávat dohromady méně než 100 %?'
				},
				a: {
					en: 'Only fixations inside a defined AOI count toward the total. Saccades, blinks, lost tracking, looks at unmapped regions, and participants who have already finished contribute nothing, so a bin can sum to well under 100%. The views keep this visible rather than hiding it (in the Stream, the silhouette thins and tapers towards the end), because it carries real information about saccadic phases, data quality, and who is still on task.',
					cs: 'Do součtu vstupují jen fixace náležející některé z vymezených oblastí. Sakády, mrkání, výpadky záznamu, pohledy mimo oblasti i účastníci, kteří úkol již dokončili, nepřispívají ničím, a souhrn za interval tak může být výrazně pod 100 %. Tato skutečnost se neskrývá: ve Streamu se silueta ztenčuje a ke konci zužuje. Nese totiž věcnou informaci o sakadických fázích, kvalitě dat i o tom, kdo dosud úkol zpracovává.'
				}
			},
			{
				q: {
					en: 'If streamgraphs and heatmaps already exist, what is actually new here?',
					cs: 'Když proudové grafy i heatmapy už existují, co je tu vlastně nového?'
				},
				a: {
					en: 'Not the charts, and not the underlying number: the share of a group fixating each AOI per bin is deliberately simple. What the paper adds is the reasoning around them: a clear map from question to encoding, an honest account of where each encoding misleads, and the integration of all four with individual scarf plots and exportable, reproducible state in one open-source tool. The value is the design knowledge and the workflow, not the novelty of the visual forms.',
					cs: 'Nové nejsou ani samotné grafy, ani veličina, na níž stojí; podíl účastníků sledujících danou oblast v daném intervalu je záměrně jednoduchý. Přínos spočívá až v tom, co je spojuje: ve srozumitelném přiřazení otázky ke vhodnému zobrazení, v poctivém popisu situací, kdy zobrazení svádí k omylu, a v propojení všech čtyř pohledů s individuálními scarf ploty i s exportovatelným, reprodukovatelným stavem v jednom open-source nástroji. Hodnota je tedy v návrhové znalosti a v pracovním postupu, ne v novosti vizuálních forem.'
				}
			}
		],
		citation: {
			bibtex: `@inproceedings{Vojtechovska2026VisualizationLenses,
  author    = {Vojtechovska, Michaela and Beitlova, Marketa and Popelka, Stanislav},
  title     = {Visualization Lenses for Time-Binned AOI Occupancy in Eye-Tracking Analysis},
  year      = {2026},
  isbn      = {979-8-4007-2519-7},
  publisher = {Association for Computing Machinery},
  address   = {New York, NY, USA},
  url       = {https://doi.org/10.1145/3797246.3805723},
  doi       = {10.1145/3797246.3805723},
  booktitle = {2026 Symposium on Eye Tracking Research and Applications (ETRA '26)},
  location  = {Marrakesh, Morocco},
  numpages  = {7},
  series    = {ETRA '26}
}`,
			apacite:
				'Vojtechovska, M., Beitlova, M., & Popelka, S. (2026). Visualization lenses for time-binned AOI occupancy in eye-tracking analysis. In *Proceedings of the 2026 Symposium on Eye Tracking Research and Applications (ETRA 2026)*. Association for Computing Machinery. https://doi.org/10.1145/3797246.3805723'
		}
	},
	{
		id: 8,
		authors: ['Michaela Vojtechovska', 'Stanislav Popelka'],
		lang: 'en',
		title: {
			en: 'GazePlotter: An open-source solution for the automatic generation of scarf plots from eye-tracking data',
			cs: 'GazePlotter: Open-source řešení pro automatické generování scarf plotů z dat eye-trackingu'
		},
		abstract: {
			en: 'Eye-tracking is widely used to study perception, learning, and decision-making, yet visualising temporally structured gaze behaviour remains challenging. Scarf plots (also known as sequence charts) help illustrate when and where participants focus attention, but existing tools are often proprietary, static, or require programming expertise. GazePlotter is an open-source, browser-based application designed to lower these barriers. GazePlotter automatically processes raw exports from six eye-tracking software tools, including Tobii Pro Lab and GazePoint Analysis, and generates interactive, customisable scarf plots. It supports dynamic areas of interest (AOIs), multiple timeline modes (absolute, relative, ordinal), and enables side-by-side comparisons across participants, groups, or stimuli. Complementary visualisations—such as bar charts and transition matrices—can be combined within interactive dashboards. The application runs entirely in the browser (available at https://gazeplotter.com), preserving data privacy and requiring no installation or registration. Its data pipeline—from import through parsing, AOI aggregation, and export—was validated against proprietary software outputs, with high agreement across key metrics. Parsing is memory-efficient and tested on multi-gigabyte datasets, with consistent functionality across Chrome, Firefox, Safari, and Edge. A task-based usability evaluation demonstrated successful task completion and positive perceived pragmatic and hedonic quality among participants with prior experience in eye-tracking methodology. By enabling non-programmers to create exploratory visualisations directly from raw exports, GazePlotter makes temporally structured gaze data accessible for reproducible, shareable visual analysis. Beyond eye-tracking, the same workflow generalises to any temporally ordered categorical sequence from a compatible CSV input.',
			cs: 'Eye-tracking je široce využíván ke studiu vnímání, učení a rozhodování, avšak vizualizace časově strukturovaného chování pohledu zůstává náročná. Scarf ploty (označované také jako sekvenční grafy) pomáhají ilustrovat, kdy a kde účastníci soustředí pozornost, ale existující nástroje jsou často proprietární, statické nebo vyžadují programátorské znalosti. GazePlotter je open-source, prohlížečová aplikace navržená ke snižování těchto bariér. GazePlotter automaticky zpracovává surové exporty ze šesti softwarových nástrojů pro eye-tracking, včetně Tobii Pro Lab a Gazepoint Analysis, a generuje interaktivní, přizpůsobitelné scarf ploty. Podporuje dynamické oblasti zájmu (AOI), více režimů časové osy (absolutní, relativní, ordinální) a umožňuje srovnávání účastníků, skupin nebo stimulů vedle sebe. Doplňkové vizualizace, jako sloupcové grafy a přechodové matice, lze kombinovat v interaktivních dashboardech. Aplikace běží zcela v prohlížeči (dostupná na https://gazeplotter.com), zachovává soukromí dat a nevyžaduje instalaci ani registraci. Zpracovatelský řetězec od importu přes parsování a agregaci AOI až po export byl validován vůči výstupům proprietárního softwaru s vysokou shodou klíčových metrik. Parsování je paměťově efektivní a testováno na vícegigabajtových datasetech s konzistentní funkčností napříč prohlížeči Chrome, Firefox, Safari a Edge. Uživatelské hodnocení prokázalo úspěšné splnění úloh a pozitivní vnímanou pragmatickou a hedonickou kvalitu mezi účastníky se zkušenostmi v metodologii eye-trackingu. Tím, že umožňuje neprogramátorům vytvářet průzkumné vizualizace přímo ze surových exportů, GazePlotter zpřístupňuje časově strukturovaná data pohledu pro reprodukovatelnou, sdílitelnou vizuální analýzu.'
		},
		description: {
			en: 'GazePlotter is a free, browser-based tool that turns raw eye-tracking exports into interactive scarf plots without any programming. It reads exports from six eye-tracking programs, handles moving areas of interest in videos and other dynamic stimuli, and processes everything locally, so no data are uploaded. Its AOI metrics matched SMI BeGaze and Tobii Pro Lab: within ±1 ms for durations, exactly for fixation counts.',
			cs: 'GazePlotter je bezplatný nástroj v prohlížeči, který bez programování převede surové exporty z eye-trackeru na interaktivní scarf ploty. Načte exporty ze šesti programů pro eye-tracking, pracuje s pohyblivými oblastmi zájmu ve videích a dalších dynamických podnětech a vše zpracovává lokálně, takže se data nikam nenahrávají. Jeho metriky pro oblasti zájmu se shodovaly s programy SMI BeGaze a Tobii Pro Lab: časové údaje v toleranci ±1 ms, počty fixací přesně.'
		},
		year: 2026,
		journal: 'Behavior Research Methods',
		type: 'journal-article',
		featured: true,
		doi: '10.3758/s13428-026-02959-5',
		contribution: [
			{
				en: 'Introduces a browser-based tool that needs no installation and automatically recognises and parses raw exports from six eye-tracking software tools, so no custom preprocessing scripts or programming are needed. All processing happens locally in the browser.',
				cs: 'Představuje nástroj v prohlížeči, který nevyžaduje instalaci a automaticky rozpozná a načte surové exporty ze šesti programů pro eye-tracking. Odpadá tak potřeba vlastních skriptů pro předzpracování i programování. Data se zpracovávají jen lokálně v prohlížeči.'
			},
			{
				en: 'Supports dynamic AOIs that change position or visibility over time, with visibility layers for each participant, and three timeline modes (absolute, relative, ordinal) that can be switched without re-exporting data.',
				cs: 'Podporuje dynamické oblasti zájmu (AOI), které v čase mění polohu nebo viditelnost, včetně vrstev viditelnosti pro jednotlivé účastníky, a tři režimy časové osy (absolutní, relativní, ordinální), mezi nimiž lze přepínat bez nového exportu dat.'
			},
			{
				en: 'Validates AOI-level metrics against SMI BeGaze and Tobii Pro Lab: temporal measures matched within a ±1 ms tolerance and fixation counts matched exactly.',
				cs: 'Ověřuje metriky pro oblasti zájmu proti programům SMI BeGaze a Tobii Pro Lab: časové míry se shodovaly v toleranci ±1 ms, počty fixací přesně.'
			},
			{
				en: 'Reports a usability evaluation with 35 participants: the UEQ-S overall score fell in the “Excellent” category, and hedonic quality placed GazePlotter in the top 10% of the UEQ-S benchmark dataset.',
				cs: 'Uvádí hodnocení použitelnosti s 35 účastníky: celkové skóre UEQ-S spadá do kategorie „Vynikající“ a hedonická kvalita řadí GazePlotter mezi 10 % nejlepších v referenčním souboru dat UEQ-S.'
			}
		],
		questions: [
			{
				q: {
					en: 'What is a scarf plot, and why not just use a heatmap?',
					cs: 'Co je scarf plot a proč nestačí heatmapa?'
				},
				a: {
					en: 'A scarf plot shows, for each participant, which area of interest they were looking at over time: one horizontal strip per person, coloured by AOI. The format goes back to Richardson and Dale (2005). A heatmap squeezes all gaze into one static picture, so the order is lost and one person’s intense focus can look like group consensus. A scarf plot keeps the order, so you can see when people looked at something, who did, and in what sequence.',
					cs: 'Scarf plot ukazuje u každého účastníka, na kterou oblast zájmu se v čase díval: každý člověk má jeden vodorovný pruh obarvený podle oblastí. Tento typ grafu sahá k práci Richardsona a Dalea (2005). Heatmapa slije celý záznam pohledu do jednoho statického obrázku, takže se ztratí pořadí a soustředěný pohled jediného člověka může vypadat jako shoda celé skupiny. Scarf plot pořadí zachovává: je vidět, kdy se lidé na něco dívali, kdo to byl a v jakém sledu.'
				}
			},
			{
				q: {
					en: 'Do I need to program, or upload my data anywhere?',
					cs: 'Musím programovat nebo někam nahrávat svá data?'
				},
				a: {
					en: 'No to both. GazePlotter reads raw exports from six eye-tracking software tools, including Tobii Pro Lab and Gazepoint Analysis, and runs entirely in the browser at gazeplotter.com. There is nothing to install and no account to create, and the data stay on your computer. The whole dashboard can be saved as a small file, so a colleague can reopen exactly the same view.',
					cs: 'Ani jedno. GazePlotter načte surové exporty ze šesti programů pro eye-tracking, mimo jiné z Tobii Pro Lab a Gazepoint Analysis, a běží celý v prohlížeči na gazeplotter.com. Nic se neinstaluje, není potřeba účet a data zůstávají ve vašem počítači. Celý dashboard lze uložit do malého souboru, takže kolega otevře přesně stejný pohled.'
				}
			},
			{
				q: {
					en: 'Can it handle large recordings?',
					cs: 'Zvládne i velké záznamy?'
				},
				a: {
					en: 'It reads files piece by piece, so memory use stays low. The largest test was a single 12.76 GB file (38 participants, 1,320 AOIs), parsed in under four minutes on a mid-range laptop while memory use stayed below 30 MB. That is one file on one machine, not a systematic test of scaling.',
					cs: 'Soubory načítá po částech, takže spotřeba paměti zůstává nízká. Největší test proběhl na jediném souboru o velikosti 12,76 GB (38 účastníků, 1 320 oblastí zájmu): na běžném notebooku se zpracoval za necelé čtyři minuty a paměť nepřekročila 30 MB. Jde ale o jeden soubor na jednom počítači, ne o systematický test škálování.'
				}
			},
			{
				q: {
					en: 'Do its numbers match commercial software?',
					cs: 'Shodují se jeho výsledky s komerčním softwarem?'
				},
				a: {
					en: 'In our validation, yes. AOI metrics were compared with SMI BeGaze and Tobii Pro Lab: temporal measures matched within ±1 ms and fixation counts matched exactly. The parsing was also checked with unit tests for edge cases found during development and with end-to-end tests in Chrome, Firefox, Safari and Edge.',
					cs: 'V našem ověření ano. Metriky pro oblasti zájmu jsme porovnali s programy SMI BeGaze a Tobii Pro Lab: časové míry se shodovaly v toleranci ±1 ms a počty fixací přesně. Načítání dat jsme navíc ověřili jednotkovými testy pro hraniční případy, na které jsme narazili při vývoji, a end-to-end testy (celé aplikace) v prohlížečích Chrome, Firefox, Safari a Edge.'
				}
			},
			{
				q: {
					en: 'Did people find it usable?',
					cs: 'Jak se s ním lidem pracovalo?'
				},
				a: {
					en: 'In a remote evaluation built into the app, 35 participants worked through ten tasks and filled in the UEQ-S questionnaire. They completed the tasks successfully, the overall score fell in the “Excellent” category, and hedonic quality was in the top 10% of the UEQ-S benchmark.',
					cs: 'V hodnocení na dálku, které bylo přímo součástí aplikace, prošlo 35 účastníků deseti úkoly a vyplnilo dotazník UEQ-S. Úkoly úspěšně splnili, celkové skóre spadá do kategorie „Vynikající“ a hedonická kvalita patří mezi 10 % nejlepších v referenčním souboru UEQ-S.'
				}
			},
			{
				q: {
					en: 'What are the limitations?',
					cs: 'Jaká jsou omezení?'
				},
				a: {
					en: 'All participants in the usability study already had experience with eye-tracking methods, so it does not show how complete newcomers would manage. The large-file test was a single file. And the reproducibility features only help if researchers actually share their dashboard files or report their settings, which the article recommends.',
					cs: 'Všichni účastníci hodnocení použitelnosti už měli zkušenosti s metodami eye-trackingu, takže výsledek neukazuje, jak by si poradili úplní nováčci. Test velkých souborů proběhl jen na jednom souboru. A funkce pro reprodukovatelnost pomohou jen tehdy, když výzkumníci soubory dashboardu opravdu sdílejí nebo uvádějí své nastavení, jak článek doporučuje.'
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
		authors: ['Tomáš Vaníček', 'Michaela Vojtechovska', 'Stanislav Popelka'],
		lang: 'en',
		title: {
			en: 'A Scoping Review of Eye-Tracking Studies on the Usability Evaluation of Interactive Geovisualisations',
			cs: 'Scoping review eye-tracking studií hodnotících použitelnost interaktivních geovizualizací'
		},
		abstract: {
			en: 'This scoping review synthesizes how eye-tracking has been used to evaluate the usability of interactive geovisualisations, addressing the lack of structured overviews in this field. Following the PRISMA-ScR framework, a systematic search was conducted in Web of Science, Scopus and the ACM Digital Library for publications from 2005 to early 2025. The search yielded 727 records; after removing duplicates, 685 entries were screened, and 87 studies met all eligibility criteria. The review analyses visualization types, usability task categories, participant characteristics, study designs and applied eye-tracking metrics. Results show a dominant focus on interactive 2D maps, widespread use of fixation-based measures and persistent methodological challenges linked to dynamic content, changing map scales and limited ecological validity. Most studies rely on small, homogeneous samples and lack standardized usability metrics. The review identifies key research gaps and provides methodological recommendations to support more robust, comparable and user-centred evaluations of interactive cartographic interfaces.',
			cs: 'Tento scoping review shrnuje, jak se eye-tracking používá k hodnocení použitelnosti interaktivních geovizualizací, a reaguje na chybějící strukturované přehledy v této oblasti. Podle rámce PRISMA-ScR proběhlo systematické vyhledávání ve Web of Science, Scopus a ACM Digital Library pro publikace z let 2005 až začátku 2025. Vyhledávání přineslo 727 záznamů; po odstranění duplicit bylo prověřeno 685 položek a 87 studií splnilo kritéria. Review analyzuje typy vizualizací, kategorie úloh použitelnosti, charakteristiky účastníků, design studií a použité eye-trackingové metriky. Výsledky ukazují dominanci interaktivních 2D map, časté používání metrik založených na fixacích a přetrvávající metodické problémy spojené s dynamickým obsahem, změnami měřítka a omezenou ekologickou validitou. Většina studií pracuje s malými, homogenními vzorky a postrádá standardizované metriky použitelnosti. Review identifikuje klíčové mezery a nabízí metodická doporučení pro robustnější, lépe porovnatelné a uživatelsky orientované evaluace interaktivních kartografických rozhraní.'
		},
		description: {
			en: 'Interactive maps change while people use them, which makes usability testing harder than for static graphics. This paper reviews 87 eye-tracking studies (2005–early 2025) that evaluated interactive geovisualisations. It shows what map types and tasks were tested, what gaze metrics were used, and where methods fall short, especially with dynamic content, zoom changes, small samples and little standardisation.',
			cs: 'Interaktivní mapy se během používání mění, takže jejich testování použitelnosti je složitější než u statické grafiky. Článek shrnuje 87 eye-trackingových studií (2005–začátek 2025), které hodnotily interaktivní geovizualizace. Ukazuje, jaké typy map a úloh se testovaly, jaké metriky pohledu se používaly a kde jsou slabiny metod – hlavně u dynamického obsahu, změn přiblížení, malých vzorků a nízké míry standardizace.'
		},
		year: 2026,
		journal: 'International Journal of Human–Computer Interaction',
		type: 'journal-article',
		doi: '10.1080/10447318.2026.2618556',
		contribution: [
			{
				en: 'Maps 87 eye-tracking studies (2005–early 2025) that evaluated the usability of interactive geovisualisations, following the PRISMA-ScR framework.',
				cs: 'Podle rámce PRISMA-ScR mapuje 87 eye-trackingových studií (2005–začátek 2025), které hodnotily použitelnost interaktivních geovizualizací.'
			},
			{
				en: 'Sorts the studies by type of visualisation (2D maps, 3D environments, GIS platforms, mobile interfaces, immersive VR) and by task (navigation, search, exploration, analysis, comparison, planning, memory, scenario-based work). No augmented reality (AR) studies appeared among them.',
				cs: 'Třídí studie podle typu vizualizace (2D mapy, 3D prostředí, platformy GIS, mobilní rozhraní, imerzivní VR) a podle typu úlohy (navigace, vyhledávání, explorace, analýza, srovnání, plánování, paměť, úlohy podle scénáře). Studie s rozšířenou realitou (AR) se mezi nimi nevyskytly.'
			},
			{
				en: 'Shows that the studies relied mostly on fixation-based metrics, static areas of interest (AOIs) and heatmaps, while scanpath analysis, dynamic AOIs and multimodal data were rare.',
				cs: 'Ukazuje, že studie pracovaly hlavně s metrikami založenými na fixacích, se statickými oblastmi zájmu (AOI) a s heatmapami, zatímco analýza trajektorií pohledu, dynamické oblasti zájmu a multimodální data byly vzácné.'
			},
			{
				en: 'Identifies recurring methodological problems (small, homogeneous samples, short lab sessions, inconsistent reporting of demographics, few standardised usability measures) and gives methodological recommendations.',
				cs: 'Pojmenovává opakující se metodické slabiny (malé a homogenní vzorky, krátká laboratorní sezení, nejednotné uvádění demografických údajů, málo standardizovaných měřítek použitelnosti) a nabízí metodická doporučení.'
			}
		],
		questions: [
			{
				q: {
					en: 'What counts as an interactive geovisualisation here?',
					cs: 'Co se tu považuje za interaktivní geovizualizaci?'
				},
				a: {
					en: 'A digital map or other spatial display that people can change while using it: zoom, pan, filter, switch layers or select objects.',
					cs: 'Digitální mapa nebo jiné prostorové zobrazení, které člověk během práce mění: přibližuje, posouvá, filtruje, přepíná vrstvy nebo vybírá objekty.'
				}
			},
			{
				q: {
					en: 'Which eye-tracking measures do these studies use most?',
					cs: 'Které eye-trackingové metriky tyto studie používají nejčastěji?'
				},
				a: {
					en: 'Fixation count and duration, scanpaths, time to first fixation and saccade measures, often calculated for areas of interest (AOIs). Heatmaps are the usual way to summarise where people looked.',
					cs: 'Počet a délku fixací, trajektorie pohledu (scanpaths), čas do první fixace a sakadické metriky, často počítané pro oblasti zájmu (AOI). Kam se lidé dívali, se obvykle shrnuje heatmapou.'
				}
			},
			{
				q: {
					en: 'Why is eye-tracking harder on interactive maps than on static ones?',
					cs: 'Proč je eye-tracking na interaktivních mapách obtížnější než na statických?'
				},
				a: {
					en: 'Because the map keeps changing scale, content and layout, so an area of interest cannot simply be drawn once. Each participant moves through the map differently, and the recordings often have to be aligned and annotated by hand.',
					cs: 'Mapa neustále mění měřítko, obsah i rozvržení, takže oblast zájmu nejde jednoduše vymezit jednou provždy. Každý účastník se mapou pohybuje jinak a záznamy je často nutné ručně sladit a označit.'
				}
			},
			{
				q: {
					en: 'Who takes part in these studies?',
					cs: 'Kdo se těchto studií účastní?'
				},
				a: {
					en: 'Mostly small to medium lab samples of university students or domain specialists. Demographics are reported inconsistently, and long-term participation is rare.',
					cs: 'Většinou malé až středně velké laboratorní vzorky vysokoškolských studentů nebo odborníků z oboru. Demografické údaje se uvádějí nejednotně a dlouhodobá účast je vzácná.'
				}
			},
			{
				q: {
					en: 'Is eye-tracking combined with other methods?',
					cs: 'Kombinuje se eye-tracking s jinými metodami?'
				},
				a: {
					en: 'Often with interaction logs and task performance, such as completion time and success rate. Standardised questionnaires such as SUS (usability) or NASA-TLX (workload) appeared in only a small minority of the studies.',
					cs: 'Často se záznamem interakcí a s výkonem v úloze, například časem řešení a úspěšností. Standardizované dotazníky jako SUS (použitelnost) nebo NASA-TLX (pracovní zátěž) se objevily jen v malé menšině studií.'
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
			en: 'Gaze-based interactions (GBIs) allow hands-free control and richer user experiences across domains. Yet, despite eye-tracking’s diagnostic use in geospatial visualisations, its potential for interactive spatial data exploration is underexplored. By providing a scoping review of the integration of GBIs into geospatial visualisations, we aim to lay the foundation for further research, as no comprehensive review has yet been carried out. Using the PRISMA-ScR framework, we assessed 26 studies employing 54 GBIs. We developed an open-source web dashboard to simplify the interpretation of multiple data items across GBIs. Most GBIs (74.1%) relied solely on gaze, with 68.5% using remote eye-trackers. Active interactions dominated (64.2%), primarily for discrete commands concerning zooming, panning, or selecting map elements. Meanwhile, passive interactions focused on gaze-informed adaptations, such as automatically updating legend content based on in-map attention. Although there were accuracy and unintended activation issues, GBIs often improved the hedonic and pragmatic quality of geovisualisations. Studies would benefit from robust user evaluations that use standardised questionnaires. Broader GBI research solutions, such as combining gaze with other modalities in extended reality, could transform how we interact with geospatial data.',
			cs: 'Interakce pohledem (gaze-based interactions, GBI) umožňují bezdotykové ovládání a obohacují uživatelskou zkušenost napříč doménami. Přestože se sledování pohybu očí běžně využívá k diagnostice v geovizualizacích, jeho interaktivní potenciál pro průzkum prostorových dat zůstává málo prozkoumán. Tato přehledová studie (scoping review) poskytuje přehled o integraci GBI do geovizualizací a připravuje půdu pro další výzkum, neboť dosud chyběl ucelený přehled. Na základě rámce PRISMA-ScR bylo hodnoceno 26 studií využívajících 54 typů GBI. Vytvořili jsme open-source webový dashboard, který usnadňuje interpretaci více údajů napříč GBI. Většina interakcí (74,1 %) byla založena čistě na pohledu, 68,5 % využívalo stacionární eye-trackery. Aktivní interakce převažovaly (64,2 %), zejména pro diskrétní příkazy jako přiblížení, posun nebo výběr prvků mapy. Pasivní interakce se zaměřovaly na adaptace řízené pozorností, například automatickou aktualizaci legendy podle sledovaných oblastí. Ačkoliv se objevily problémy s přesností a nechtěnou aktivací, GBI často zvyšovaly hedonickou i pragmatickou kvalitu vizualizací. Studie by měly více využívat robustní uživatelská hodnocení a standardizované dotazníky. Kombinace pohledu s dalšími modalitami v prostředích rozšířené reality (XR), tedy AR i VR, může zásadně proměnit způsob interakce s prostorovými daty.'
		},
		description: {
			en: 'The study reviews 26 papers on gaze-based interactions (GBIs) in maps and other geovisualisations, that is, ways of controlling a map with your eyes. It classifies 54 GBIs: most used gaze alone and a remote eye-tracker, and most were active commands such as zooming, panning or selecting. They often improved the user experience, though mostly in informal evaluations.',
			cs: 'Studie shrnuje 26 prací o interakcích pohledem (gaze-based interactions, GBI) v mapách a dalších geovizualizacích, tedy o tom, jak ovládat mapu očima. Třídí 54 takových interakcí: většina využívala jen pohled a stacionární eye-tracker a většinou šlo o aktivní příkazy, jako je přiblížení, posun nebo výběr. Uživatelský dojem často zlepšily, opírá se to ale hlavně o neformální hodnocení.'
		},
		year: 2025,
		journal: 'International Journal of Digital Earth',
		type: 'journal-article',
		doi: '10.1080/17538947.2025.2510563',
		citation: {
			bibtex:
				'@article{Vojtechovska31122025,\nauthor = {Michaela Vojtechovska and Stanislav Popelka and Petr Kubíček},\ntitle = {Gaze controlled maps: scoping review of gaze-based interactions in geovisualisations},\njournal = {International Journal of Digital Earth},\nvolume = {18},\nnumber = {1},\npages = {2510563},\nyear = {2025},\npublisher = {Taylor \\& Francis},\ndoi = {10.1080/17538947.2025.2510563},\n\n\nURL = { \n    \n        https://doi.org/10.1080/17538947.2025.2510563\n    \n    \n\n},\neprint = { \n    \n        https://doi.org/10.1080/17538947.2025.2510563\n    \n    \n\n}\n,\n    abstract = { Gaze-based interactions (GBIs) allow hands-free control and richer user experiences across domains. Yet, despite eye-tracking’s diagnostic use in geospatial visualisations, its potential for interactive spatial data exploration is underexplored. By providing a scoping review of the integration of GBIs into geospatial visualisations, we aim to lay the foundation for further research, as no comprehensive review has yet been carried out. Using the PRISMA-ScR framework, we assessed 26 studies employing 54 GBIs. We developed an open-source web dashboard to simplify the interpretation of multiple data items across GBIs. Most GBIs (74.1\\%) relied solely on gaze, with 68.5\\% using remote eye-trackers. Active interactions dominated (64.2\\%), primarily for discrete commands concerning zooming, panning, or selecting map elements. Meanwhile, passive interactions focused on gaze-informed adaptations, such as automatically updating legend content based on in-map attention. Although there were accuracy and unintended activation issues, GBIs often improved the hedonic and pragmatic quality of geovisualisations. Studies would benefit from robust user evaluations that use standardised questionnaires. Broader GBI research solutions, such as combining gaze with other modalities in extended reality, could transform how we interact with geospatial data. }\n}',
			apacite:
				'Vojtechovska, M., Popelka, S., & Kubíček, P. (2025). Gaze controlled maps: Scoping review of gaze-based interactions in geovisualisations. *International Journal of Digital Earth*, *18*(1), Article 2510563. https://doi.org/10.1080/17538947.2025.2510563'
		},
		contribution: [
			{
				en: 'Classifies 54 gaze-based interactions from 26 studies along two axes: input (gaze alone or gaze combined with another input) and intent (active commands or passive adaptations).',
				cs: 'Třídí 54 interakcí pohledem z 26 studií podle dvou hledisek: vstupu (jen pohled, nebo pohled spolu s jiným ovládáním) a záměru (aktivní příkazy, nebo pasivní přizpůsobení rozhraní).'
			},
			{
				en: 'Shows that most of these interactions relied on gaze alone (74.1%) and on remote eye-trackers (68.5%), and that active interactions dominated (64.2%), mainly for zooming, panning and selecting map elements.',
				cs: 'Ukazuje, že většina těchto interakcí využívala jen pohled (74,1 %) a stacionární eye-tracker (68,5 %) a že převažovaly aktivní interakce (64,2 %), hlavně pro přiblížení, posun a výběr prvků mapy.'
			},
			{
				en: 'Introduces an open-source web dashboard for exploring the coded interactions and their attributes.',
				cs: 'Představuje open-source webový dashboard, ve kterém lze zakódované interakce a jejich vlastnosti procházet.'
			},
			{
				en: 'Lists recurring problems (tracking inaccuracy, calibration drift, unintended activation known as the Midas touch, visual fatigue, disruption of natural gaze flow) and notes that many evaluations were informal, without standardised questionnaires.',
				cs: 'Shrnuje opakující se problémy (nepřesné sledování, posun kalibrace, nechtěná aktivace známá jako Midas touch, únava očí, narušení přirozeného pohybu pohledu) a upozorňuje, že řada hodnocení byla jen neformální, bez standardizovaných dotazníků.'
			}
		],
		questions: [
			{
				q: {
					en: 'What is a gaze-based interaction?',
					cs: 'Co je interakce pohledem?'
				},
				a: {
					en: 'Using where you look as input. The map zooms, pans, selects something or changes its content based on your gaze, without a mouse or touch.',
					cs: 'Ovládání, při kterém slouží jako vstup to, kam se díváte (anglicky gaze-based interaction). Mapa se podle pohledu přiblíží, posune, něco vybere nebo změní obsah, bez myši či dotyku.'
				}
			},
			{
				q: {
					en: 'What is the difference between active and passive interactions?',
					cs: 'Jaký je rozdíl mezi aktivní a pasivní interakcí?'
				},
				a: {
					en: 'Active ones are deliberate commands: you look at something to zoom in or select it. Passive ones watch where you look and adapt the map on their own, for example by updating the legend for the part of the map you are looking at.',
					cs: 'Aktivní interakce jsou záměrné příkazy: podíváte se na něco, abyste to přiblížili nebo vybrali. Pasivní interakce sledují, kam se díváte, a mapu přizpůsobují samy, například upraví legendu podle části mapy, kterou si právě prohlížíte.'
				}
			},
			{
				q: {
					en: 'How does the system tell a deliberate look from a casual one?',
					cs: 'Jak systém pozná záměrný pohled od náhodného?'
				},
				a: {
					en: 'Often with a dwell-time threshold: gaze has to stay on a target for a set time, which may span several fixations, before the action fires. This reduces unintended activations, but a badly chosen threshold slows interaction down and can tire the eyes.',
					cs: 'Často pomocí prahu doby setrvání (dwell time): pohled musí na cíli zůstat určitou dobu, i přes několik fixací, než se akce spustí. To omezuje nechtěné aktivace, při špatně zvoleném prahu ale interakce zpomalí a oči se mohou rychleji unavit.'
				}
			},
			{
				q: {
					en: 'What hardware do these systems use?',
					cs: 'Jaký hardware tyto systémy používají?'
				},
				a: {
					en: 'In the reviewed studies, mostly remote eye-trackers (68.5% of interactions), and most interactions used gaze alone (74.1%). Fewer used head-mounted or extended reality (XR) devices. Combined setups paired gaze with a mouse, touch, foot input or speech.',
					cs: 'V zahrnutých studiích hlavně stacionární eye-trackery (68,5 % interakcí) a většina interakcí využívala jen pohled (74,1 %). Méně často šlo o zařízení nesená na hlavě nebo o rozšířenou realitu (XR). Kombinované systémy spojovaly pohled s myší, dotykem, ovládáním nohou nebo řečí.'
				}
			},
			{
				q: {
					en: 'Do people actually like controlling maps with their eyes?',
					cs: 'Líbí se lidem ovládat mapu očima?'
				},
				a: {
					en: 'Often yes: the reviewed studies frequently reported better pragmatic and hedonic quality. But many of these evaluations were informal, few used standardised questionnaires, and accuracy problems and unintended activations were common. The picture is promising rather than proven.',
					cs: 'Často ano: studie běžně uváděly lepší pragmatickou i hedonickou kvalitu. Řada hodnocení ale byla jen neformální, standardizované dotazníky použilo málo studií a časté byly potíže s přesností a nechtěnou aktivací. Výsledky jsou tedy spíš slibné než prokázané.'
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
			cs: 'Chování pohledu poskytuje klíčové poznatky o kognitivních procesech, jako je pozornost, vnímání a rozhodování. Tradiční metriky eye-trackingu – například délka fixací – zachycují významné vzorce, ale přehlížejí dynamiku opětovného prohlížení, která signalizuje změny ve strategiích pohledu. Rekurenční kvantifikační analýza (RQA) takové vzorce detekuje, ale agreguje data napříč celým úkolem, čímž skrytě potlačuje časové změny. RQA s posuvným oknem (SWRQA) sice sleduje rekurence v čase, ale pevná velikost okna si obtížně poradí s krátkými fixacemi a dlouhými návraty, což omezuje využití u dat o pohybu očí. Pro překonání těchto omezení představujeme běžící RQA (RRQA). Tento proof-of-concept počítá standardní RQA metriky při každé fixaci, což umožňuje detailní časové sledování Recurrence Rate (REC), Determinismu (DET), Laminarity (LAM) a těžiště rekurencí (CORM). Zavádíme tři vizualizační techniky pro zobrazení změn RRQA metrik při porovnání více účastníků na úrovni jednotlivých fixací. Open-source webová aplikace umožňuje výzkumníkům nahrávat, analyzovat a interaktivně zkoumat data o pohybu očí pomocí RRQA vizualizací a usnadňuje tak detailní studium opětovného prohlížení: https://osf.io/ptfe7/.'
		},
		description: {
			en: 'The paper introduces Running RQA (RRQA), a proof-of-concept method that recomputes recurrence metrics after every fixation, over a window that keeps growing from the first fixation. Instead of one number per task, you get a curve showing how gaze returns to places it has already visited. An open-source web app lets you try it on your own data.',
			cs: 'Článek představuje běžící RQA (RRQA), ověřovací koncept metody, která po každé fixaci znovu spočítá metriky rekurence. Okno se přitom neposouvá, ale od první fixace postupně roste. Místo jednoho čísla za celou úlohu tak vznikne křivka, která ukazuje, jak se pohled vrací na už prohlížená místa. Vyzkoušet si ji můžete ve volně dostupné webové aplikaci.'
		},
		year: 2025,
		journal: 'Proceedings of the 2025 Symposium on Eye Tracking Research and Applications',
		type: 'conference-paper',
		doi: '10.1145/3715669.3725875',
		citation: {
			bibtex:
				"@inproceedings{10.1145/3715669.3725875,\nauthor = {Vojtechovska, Michaela and Muczková, Markéta and Popelka, Stanislav},\ntitle = {Exploring Gaze Re-Inspection Dynamics with Running Recurrence Quantification Analysis (RRQA)},\nyear = {2025},\nisbn = {9798400714870},\npublisher = {Association for Computing Machinery},\naddress = {New York, NY, USA},\nurl = {https://doi.org/10.1145/3715669.3725875},\ndoi = {10.1145/3715669.3725875},\nabstract = {Gaze behavior provides key insights into cognitive processes such as attention, perception, and decision-making. Traditional eye-tracking metrics—such as fixation durations—capture meaningful patterns but overlook re-fixation dynamics, which signal shifts in gaze strategies. Recurrence Quantification Analysis (RQA) detects such patterns but aggregates data across entire tasks, obscuring temporal variations. Sliding Window RQA (SWRQA) tracks recurrence over time, yet fixed window sizes struggle with short fixation sequences and long-span recurrences, limiting suitability for gaze data. To address these limitations, we present Running RQA (RRQA). This proof-of-concept computes standard RQA metrics at each fixation, enabling fine-grained temporal tracking of Recurrence Rate (REC), Determinism (DET), Laminarity (LAM), and Center of Recurrence Mass (CORM). We introduce three visualization techniques to map changes in RRQA metrics for per-fixation, multi-participant comparisons. An open-source web application enables researchers to upload, analyze, and explore gaze data with RRQA visualizations interactively, facilitating detailed investigations of re-examination behavior: https://osf.io/ptfe7/.},\nbooktitle = {Proceedings of the 2025 Symposium on Eye Tracking Research and Applications},\narticleno = {97},\nnumpages = {7},\nkeywords = {Recurrence Quantification Analysis, Recurrence Plot, Eye-tracking, Visualization},\nlocation = {\n},\nseries = {ETRA '25}\n}",
			apacite:
				'Vojtechovska, M., Muczková, M., & Popelka, S. (2025). Exploring gaze re-inspection dynamics with running recurrence quantification analysis (RRQA). In *Proceedings of the 2025 Symposium on Eye Tracking Research and Applications* (Article 97). Association for Computing Machinery. https://doi.org/10.1145/3715669.3725875'
		},
		contribution: [
			{
				en: 'Introduces Running RQA (RRQA), a proof-of-concept that computes the standard RQA metrics (REC, DET, LAM, CORM) at every fixation over a cumulative, expanding window, instead of once per task.',
				cs: 'Představuje běžící RQA (RRQA), ověřovací koncept (proof-of-concept), který počítá standardní metriky RQA (REC, DET, LAM, CORM) po každé fixaci v kumulativním, postupně se rozšiřujícím okně, a ne jen jednou za celou úlohu.'
			},
			{
				en: 'Supports two definitions of recurrence: a fixed spatial distance between fixations, or a return to the same area of interest (AOI).',
				cs: 'Podporuje dvě definice rekurence: pevnou prostorovou vzdálenost mezi fixacemi, nebo návrat do stejné oblasti zájmu (AOI).'
			},
			{
				en: 'Introduces three visualisations (Worm, Fence and Horizon plots) for comparing, fixation by fixation, how the metrics develop across participants and stimuli.',
				cs: 'Zavádí tři vizualizace (Worm, Fence a Horizon plot), které umožňují fixaci po fixaci porovnat vývoj metrik mezi účastníky i podněty.'
			},
			{
				en: 'Provides an open-source web application that computes RRQA locally in the browser and lets researchers adjust parameters and explore their own gaze data.',
				cs: 'Nabízí open-source webovou aplikaci, která RRQA počítá přímo v prohlížeči a umožňuje měnit parametry a zkoumat vlastní data o pohledu.'
			}
		],
		questions: [
			{
				q: {
					en: 'What is recurrence quantification analysis (RQA)?',
					cs: 'Co je rekurenční kvantifikační analýza (RQA)?'
				},
				a: {
					en: 'A method that measures how often, and in what patterns, gaze returns to places it has already visited. Standard metrics such as fixation duration or transition counts do not show these returns.',
					cs: 'Metoda, která měří, jak často a v jakých vzorcích se pohled vrací na místa, kde už byl. Běžné metriky, jako je délka fixací nebo počet přechodů, tyto návraty nezachytí.'
				}
			},
			{
				q: {
					en: 'What is wrong with ordinary RQA for gaze data?',
					cs: 'Co je na běžné RQA u dat o pohledu špatně?'
				},
				a: {
					en: 'It gives one value per trial or task, so if someone changes strategy halfway through, the change is averaged away. Sliding-window RQA follows change over time, but a window of fixed size struggles with short fixation sequences and with returns that span a long time.',
					cs: 'Dává jednu hodnotu za celý pokus nebo úlohu, takže když člověk v polovině změní strategii, změna se zprůměruje. RQA s posuvným oknem sice sleduje vývoj v čase, ale okno pevné velikosti si špatně poradí s krátkými sekvencemi fixací i s návraty po delší době.'
				}
			},
			{
				q: {
					en: 'How does RRQA work?',
					cs: 'Jak RRQA funguje?'
				},
				a: {
					en: 'It recomputes the RQA metrics after every fixation. The window is cumulative: it starts at the first fixation and grows with each new one, so a return to a place seen much earlier still counts. Each metric becomes a curve instead of a single number.',
					cs: 'Po každé fixaci znovu spočítá metriky RQA. Okno je kumulativní: začíná první fixací a s každou další roste, takže se započítá i návrat na místo, které člověk viděl mnohem dřív. Z každé metriky se tak místo jednoho čísla stane křivka.'
				}
			},
			{
				q: {
					en: 'Which metrics does it track?',
					cs: 'Které metriky sleduje?'
				},
				a: {
					en: 'Recurrence rate (REC, how often gaze returns), determinism (DET, repeated sequences of fixations), laminarity (LAM, repeated or sustained attention to the same places) and centre of recurrence mass (CORM, how the returns are concentrated in time).',
					cs: 'Míru rekurence (REC, jak často se pohled vrací), determinismus (DET, opakující se sekvence fixací), laminaritu (LAM, opakovaná nebo setrvalá pozornost k týmž místům) a těžiště rekurencí (CORM, jak jsou návraty rozložené v čase).'
				}
			},
			{
				q: {
					en: 'What are the limitations?',
					cs: 'Jaká jsou omezení?'
				},
				a: {
					en: 'It is a proof-of-concept: the paper presents the method, three visualisations and a tool, not a systematic validation. The results also depend on how recurrence is defined, since a fixed distance and AOI membership capture different kinds of return.',
					cs: 'Jde o ověřovací koncept: článek představuje metodu, tři vizualizace a nástroj, nikoli systematické ověření. Výsledky navíc závisí na tom, jak se rekurence definuje, protože pevná vzdálenost a příslušnost k oblasti zájmu zachycují různé druhy návratů.'
				}
			}
		]
	},
	{
		id: 4,
		authors: ['Stanislav Popelka', 'Julie Dorusakova', 'Tomáš Vaníček', 'Michaela Vojtechovska'],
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
			en: 'How do high-school students read interactive election maps? We recorded the gaze of 20 students while they worked with real election maps from media websites, and sorted them into analytic and holistic thinkers. The study looks at how cognitive style and prior education in geography and statistics shape what they notice and where the maps confuse them.',
			cs: 'Jak čtou středoškoláci interaktivní volební mapy? Zaznamenávali jsme pohled 20 studentů při práci se skutečnými volebními mapami z médií a rozdělili je na analyticky a holisticky uvažující. Studie zkoumá, jak kognitivní styl a předchozí vzdělání v geografii a statistice ovlivňují, čeho si všimnou a kde jim mapy dělají potíže.'
		},
		year: 2025,
		journal: 'Proceedings of the 2025 Symposium on Eye Tracking Research and Applications',
		type: 'conference-paper',
		doi: '10.1145/3715669.3725865',
		citation: {
			bibtex:
				"@inproceedings{10.1145/3715669.3725865,\nauthor = {Popelka, Stanislav and Dorusakova, Julie and Vanicek, Tomas and Vojtechovska, Michaela},\ntitle = {Mapping Democracy: An Eye-Tracking Analysis of Election Maps},\nyear = {2025},\nisbn = {9798400714870},\npublisher = {Association for Computing Machinery},\naddress = {New York, NY, USA},\nurl = {https://doi.org/10.1145/3715669.3725865},\ndoi = {10.1145/3715669.3725865},\nabstract = {In the digital era, election maps play a vital role in visualizing complex electoral data and shaping the public’s understanding of democratic outcomes. However, interpreting these maps can be challenging, particularly for non-experts, as comprehension is influenced by both cognitive styles and educational background. This study utilized eye-tracking technology to examine how users engage with interactive election maps. We conducted experiments with 20 high school students, categorizing them as either analytical or holistic thinkers based on post-session assessments. This classification provided insights into how different cognitive styles, along with prior education in geography and statistics, influence the perception and interpretation of election maps. Our findings highlight the value of integrating eye-tracking data into election map design to enhance usability and accessibility for a diverse audience. Moreover, the study underscores the need for stronger educational foundations in cartography and data literacy to improve users’ ability to critically assess election visualizations. By improving cartographic visualization and integrating better educational strategies, we strive to create more inclusive and empowering tools that support informed democratic participation.},\nbooktitle = {Proceedings of the 2025 Symposium on Eye Tracking Research and Applications},\narticleno = {82},\nnumpages = {6},\nkeywords = {Election maps, Eye-tracking, Cartography, Cartographic Literacy},\nlocation = {\n},\nseries = {ETRA '25}\n}",
			apacite:
				'Popelka, S., Dorusakova, J., Vanicek, T., & Vojtechovska, M. (2025). Mapping democracy: An eye-tracking analysis of election maps. In *Proceedings of the 2025 Symposium on Eye Tracking Research and Applications* (Article 82). Association for Computing Machinery. https://doi.org/10.1145/3715669.3725865'
		},
		contribution: [
			{
				en: 'Combines eye-tracking with thinking aloud to evaluate real interactive election maps from several media sources, so gaze can be read alongside what participants said.',
				cs: 'Kombinuje eye-tracking s metodou hlasitého přemýšlení (think-aloud) při hodnocení skutečných interaktivních volebních map z několika médií, takže pohled lze vykládat spolu s tím, co účastníci říkali.'
			},
			{
				en: 'Compares two cognitive-style groups among 20 high-school students, analytic and holistic thinkers, classified with the Compound Figure Test (CFT).',
				cs: 'Porovnává dvě skupiny 20 středoškoláků podle kognitivního stylu, analyticky a holisticky uvažující, určené testem složených figur (Compound Figure Test, CFT).'
			},
			{
				en: 'Uses area-of-interest (AOI) timelines and sequence charts alongside standard eye-tracking metrics to compare the two groups.',
				cs: 'Ke srovnání obou skupin používá časové osy oblastí zájmu (AOI) a sekvenční grafy spolu se standardními eye-trackingovými metrikami.'
			},
			{
				en: 'Points out design problems in the maps and argues for more education in cartography and data literacy.',
				cs: 'Upozorňuje na problémy v návrhu map a na potřebu lepšího vzdělávání v kartografii a datové gramotnosti.'
			}
		],
		questions: [
			{
				q: {
					en: 'Who took part, and what did they do?',
					cs: 'Kdo se studie účastnil a co dělal?'
				},
				a: {
					en: 'Twenty high-school students worked with interactive election maps taken from media websites while an eye-tracker recorded their gaze and they thought aloud. Afterwards, the Compound Figure Test sorted them into analytic and holistic thinkers.',
					cs: 'Dvacet středoškoláků pracovalo s interaktivními volebními mapami z webů médií. Eye-tracker přitom zaznamenával jejich pohled a oni nahlas komentovali, co dělají a proč. Test složených figur je poté rozdělil na analyticky a holisticky uvažující.'
				}
			},
			{
				q: {
					en: 'What are analytic and holistic thinkers?',
					cs: 'Co znamená analytické a holistické uvažování?'
				},
				a: {
					en: 'Analytic thinkers focus on details and individual parts; holistic thinkers look first at the overall structure and patterns. The study asked whether these styles, together with prior education in geography and statistics, lead to different ways of reading election maps, for example in how much people rely on the legend.',
					cs: 'Analyticky uvažující lidé se soustředí na detaily a jednotlivé části, holisticky uvažující nejdřív vnímají celkovou strukturu a vzorce. Studie zkoumala, zda tyto styly spolu s předchozím vzděláním v geografii a statistice vedou k odlišnému čtení volebních map, například v tom, jak moc se lidé spoléhají na legendu.'
				}
			},
			{
				q: {
					en: 'Why are cartograms and correlation graphs easy to misread?',
					cs: 'Proč se anamorfózy a korelační grafy snadno špatně přečtou?'
				},
				a: {
					en: 'A cartogram distorts the shape or area of regions to show a value, which clashes with what readers expect a map to look like. A correlation graph needs some statistical literacy to read the axes and the relationship. Without enough cartographic or data education, both are easy to misunderstand.',
					cs: 'Anamorfóza (anglicky cartogram) mění tvar nebo plochu území podle zobrazované hodnoty, což odporuje tomu, jak čtenáři od mapy očekávají, že bude vypadat. Korelační graf zase vyžaduje určitou statistickou gramotnost, aby člověk správně přečetl osy a vztah mezi nimi. Bez dostatečného kartografického nebo datového vzdělání se oba snadno špatně pochopí.'
				}
			},
			{
				q: {
					en: 'What in the map interfaces gets in the way?',
					cs: 'Co v rozhraní map čtenářům překáží?'
				},
				a: {
					en: 'Unclear labels on controls, interactive elements that do not stand out, and several parts of the screen competing for attention can stop people from finding key functions. When the legend, summaries or time controls are hard to find, misreading becomes more likely.',
					cs: 'Nejasně popsané ovládací prvky, nenápadné interaktivní prvky a několik částí obrazovky, které si konkurují o pozornost, mohou lidem bránit najít klíčové funkce. Když se legenda, souhrny nebo ovládání času hledají obtížně, roste riziko chybného čtení.'
				}
			},
			{
				q: {
					en: 'Why combine eye-tracking with thinking aloud?',
					cs: 'Proč kombinovat eye-tracking s hlasitým přemýšlením?'
				},
				a: {
					en: 'Eye-tracking shows where and when people look; thinking aloud tells you why. Together they connect a glance at, say, the legend with the reasoning behind it.',
					cs: 'Eye-tracking ukazuje, kam a kdy se lidé dívají, hlasité přemýšlení napovídá proč. Dohromady propojí třeba pohled na legendu s úvahou, která za ním stojí.'
				}
			},
			{
				q: {
					en: 'What are the limitations?',
					cs: 'Jaká jsou omezení?'
				},
				a: {
					en: 'Twenty high-school students split into two groups is a small sample, so differences between analytic and holistic thinkers are indications rather than firm conclusions. The maps came from real media sites, which makes them realistic but also means they differ from each other in many ways at once.',
					cs: 'Dvacet středoškoláků rozdělených do dvou skupin je malý vzorek, takže rozdíly mezi analyticky a holisticky uvažujícími jsou spíš náznaky než pevné závěry. Mapy pocházely ze skutečných webů médií, což je realistické, ale znamená to také, že se mezi sebou liší v mnoha ohledech najednou.'
				}
			}
		]
	},
	{
		id: 1,
		lang: 'en',
		authors: ['Stanislav Popelka', 'Jiří Komínek', 'Michaela Vojtechovska'],
		title: {
			en: 'Exploring Geological Map Usability Through Sequence Chart Visualization',
			cs: 'Zkoumání použitelnosti geologických map prostřednictvím sekvenčních grafů'
		},
		abstract: {
			en: 'The paper presents a detailed analysis of how geological maps are read and interpreted differently by experts in geology and those new to the field. It primarily focuses on three eye-tracking experiments. The first experiment employs a remote eye-tracker to evaluate user reading of scans of geological maps presented on the screen. In the second experiment, the usability of the Czech Geological Survey’s (CGS) online map application was also evaluated using a remote eye-tracker. In the last experiment, paper geological maps were used as stimuli, and eye movement data were recorded using eye-tracking glasses. Participants in the study were categorized into three groups: geologists, geographers, and geoinformatics professionals. Recorded data were visualized using a newly developed open-source online tool called GazePlotter to visualize sequence charts. A variety of experiments helped us to showcase the possibilities of GazePlotter. Findings indicate that geologists tend to concentrate more on the map content than the other groups and generally spend less time completing tasks. The study also uncovers several usability issues within the CGS online map application.',
			cs: 'Článek představuje podrobnou analýzu toho, jak jsou geologické mapy čteny a interpretovány odlišně geology a osobami bez předchozí zkušenosti v oboru. Hlavním zaměřením jsou tři experimenty s eye-trackingem. První experiment využívá stacionární eye-tracker k hodnocení čtení skenů geologických map na obrazovce. Druhý experiment zkoumá použitelnost online mapové aplikace České geologické služby (ČGS) také pomocí stacionárního (remote) eye-trackeru. Třetí experiment využívá jako podnět papírové geologické mapy, přičemž pohyb očí je zaznamenán pomocí eye-tracking brýlí. Účastníci studie byli rozděleni do tří skupin: geologové, geografové a geoinformatici. Zaznamenaná data byla vizualizována pomocí nově vyvinutého open-source online nástroje GazePlotter k zobrazení sekvenčních grafů. Různé experimenty nám pomohly ukázat možnosti GazePlotteru. Zjištění ukazují, že geologové více zaměřují pohled na samotný obsah map než ostatní skupiny a obecně jim trvá méně času dokončit úkoly. Studie také odhaluje několik problémů s použitelností online mapové aplikace ČGS.'
		},
		description: {
			en: 'Do geologists read geological maps differently from geographers and geoinformatics professionals? Three eye-tracking experiments used scanned maps on screen, the Czech Geological Survey’s web map application, and paper maps with eye-tracking glasses. Geologists concentrated more on the map content and were generally faster. We visualised the gaze sequences in GazePlotter, and the web application showed several usability problems.',
			cs: 'Čtou geologové geologické mapy jinak než geografové a geoinformatici? Ve třech eye-trackingových experimentech jsme použili naskenované mapy na obrazovce, webovou mapovou aplikaci České geologické služby a papírové mapy s eye-tracking brýlemi. Geologové se víc soustředili na obsah mapy a úlohy obvykle zvládli rychleji. Sekvence pohledů jsme zobrazili v nástroji GazePlotter a ve webové aplikaci jsme našli několik problémů s použitelností.'
		},
		year: 2024,
		journal: 'Proceedings of the 2024 Symposium on Eye Tracking Research and Applications',
		type: 'conference-paper',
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
				'Popelka, S., Kominek, J., & Vojtechovska, M. (2024). Exploring geological map usability through sequence chart visualization. In *Proceedings of the 2024 Symposium on Eye Tracking Research and Applications*. Association for Computing Machinery. https://doi.org/10.1145/3649902.3653520'
		},
		questions: [
			{
				q: {
					en: 'Why are geological maps hard to read?',
					cs: 'Proč se geologické mapy čtou obtížně?'
				},
				a: {
					en: 'They pack a dense system of symbols and stratigraphic conventions together with legends, cross-sections and diagrams. Making sense of them usually takes some geological training.',
					cs: 'Spojují hustý systém značek a stratigrafických konvencí s legendami, řezy a schématy. Porozumět jim obvykle vyžaduje určité geologické vzdělání.'
				}
			},
			{
				q: {
					en: 'Did geologists read the maps differently from the other groups?',
					cs: 'Četli geologové mapy jinak než ostatní skupiny?'
				},
				a: {
					en: 'Yes. In this study, geologists concentrated more on the map content than geographers and geoinformatics professionals did, and they generally completed the tasks faster. Participants without geological training relied more on supporting elements such as the legend.',
					cs: 'Ano. Geologové se v této studii soustředili na obsah mapy víc než geografové a geoinformatici a úlohy obvykle zvládli rychleji. Účastníci bez geologického vzdělání se víc opírali o pomocné prvky, jako je legenda.'
				}
			},
			{
				q: {
					en: 'What problems did the online map application have?',
					cs: 'Jaké problémy měla online mapová aplikace?'
				},
				a: {
					en: 'In the Czech Geological Survey’s web application, core functions were placed where people did not expect them, the icons for switching base maps were ambiguous, and layer management was complicated. This added searching and clicking for all groups.',
					cs: 'Ve webové aplikaci České geologické služby byly základní funkce tam, kde je lidé nečekali, ikony pro přepínání podkladových map byly nejednoznačné a správa vrstev složitá. Všem skupinám to přidalo hledání a klikání navíc.'
				}
			},
			{
				q: {
					en: 'How were the gaze data visualised?',
					cs: 'Jak se data o pohledu zobrazila?'
				},
				a: {
					en: 'As sequence charts (scarf plots) in GazePlotter, an open-source tool we developed. Each participant’s gaze becomes a strip coloured by the area of interest they were looking at, so the groups can be compared over time. The three different experiments also served to show what GazePlotter can do.',
					cs: 'Jako sekvenční grafy (scarf ploty) v nástroji GazePlotter, který jsme vyvinuli jako open-source. Pohled každého účastníka se zobrazí jako pruh obarvený podle oblasti zájmu, na kterou se zrovna díval, takže lze skupiny porovnat v čase. Tři různé experimenty zároveň ukázaly, co GazePlotter umí.'
				}
			},
			{
				q: {
					en: 'What are the limitations?',
					cs: 'Jaká jsou omezení?'
				},
				a: {
					en: 'The paper-map experiment was hard to analyse. With large paper maps and eye-tracking glasses, gaze cannot be mapped onto areas of interest automatically, so much of it had to be assigned by hand or semi-automatically. That takes time and the result can depend on who does the assigning.',
					cs: 'Experiment s papírovými mapami se vyhodnocoval obtížně. U velkých papírových map a eye-tracking brýlí nejde pohled automaticky přiřadit k oblastem zájmu, takže se z velké části přiřazoval ručně nebo poloautomaticky. To je časově náročné a výsledek může záviset na tom, kdo přiřazování dělá.'
				}
			}
		]
	},
	{
		id: 2,
		authors: ['Michaela Vojtechovska'],
		lang: 'en',
		title: {
			en: 'Beyond Evaluation: Utilizing Gaze-Based Interactions for Digital Cartography',
			cs: 'Ovládání pohledem: Využití eye-tracking interakcí v digitální kartografii'
		},
		abstract: {
			en: 'Despite the established use of eye-tracking in cartographic evaluation, its potential for interactive purposes is underutilized. The described dissertation aims to bridge the existing gap by developing a framework that incorporates gaze-based interactions within digital cartography. Next, we aim to empirically test their effectiveness in improving task completion speed, accuracy, information recall, and user satisfaction compared to traditional controls. Preliminary results using the GazePoint HD 3 eye-tracker within a Leaflet.js map application demonstrate this approach’s technical feasibility and potential benefits. The research methodology includes a PRISMA systematic review of current gaze-based interactions in cartography, the development of a web-based technological framework, and comprehensive empirical testing of hypotheses. Gaze-based interactions in cartography could benefit sectors with intensive map reliance, such as emergency response, by enabling faster task execution or education by simplifying the teaching of complex natural or social processes through gaze-adaptive map applications. By moving eye-tracking use from evaluation to interaction, the dissertation could offer a path for enhancing decision-making, learning, and operational efficiency in a world increasingly dependent on digital mapping solutions.',
			cs: 'Přestože je eye-tracking běžně využíván při hodnocení map, jeho potenciál pro interaktivní účely je stále málo využit. Disertační práce si klade za cíl překlenout tuto mezeru vývojem rámce, který zahrnuje interakce pohledem v digitální kartografii. Následně plánujeme empiricky testovat jejich účinnost při zlepšování rychlosti plnění úkolů, přesnosti, zapamatování informací a uživatelské spokojenosti v porovnání s tradičními ovládacími prvky. Předběžné výsledky s využitím eye-trackeru GazePoint HD 3 v mapové aplikaci postavené na Leaflet.js ukazují technickou proveditelnost tohoto přístupu a jeho potenciální přínosy. Výzkumná metodologie zahrnuje systematický přehled současných interakcí pohledem v kartografii podle PRISMA, vývoj webového technologického rámce a komplexní empirické testování hypotéz. Interakce pohledem v kartografii mohou přinést výhody sektorům, které intenzivně spoléhají na mapy, jako je krizové řízení, nebo vzdělávání, kde mohou zjednodušit výuku složitých přírodních či sociálních procesů prostřednictvím map adaptovaných na pohled uživatele. Přesunutím využití eye-trackingu z hodnocení na interakci by disertační práce mohla nabídnout cestu ke zlepšení rozhodování, učení a provozní efektivity ve světě, který se stále více spoléhá na digitální mapová řešení.'
		},
		description: {
			en: 'My dissertation proposes a framework for gaze-based interactions in digital cartography: maps you can partly control with your eyes. I plan to test whether, compared with traditional controls, they make map tasks faster and more accurate and improve recall and user satisfaction. Early results with an eye-tracker in a Leaflet.js map application show that the approach is technically feasible.',
			cs: 'V disertaci navrhuji rámec pro interakce pohledem v digitální kartografii, tedy pro mapy, které lze zčásti ovládat očima. Chci ověřit, zda oproti běžnému ovládání zrychlí práci s mapou, zvýší přesnost a zlepší zapamatování i spokojenost uživatelů. První výsledky s eye-trackerem v mapové aplikaci postavené na Leaflet.js ukazují, že je přístup technicky proveditelný.'
		},
		year: 2024,
		journal: 'Proceedings of the 2024 Symposium on Eye Tracking Research and Applications',
		type: 'conference-paper',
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
				'Vojtechovska, M. (2024). Beyond evaluation: Utilizing gaze-based interactions for digital cartography. In *Proceedings of the 2024 Symposium on Eye Tracking Research and Applications* (Article 24). Association for Computing Machinery. https://doi.org/10.1145/3649902.3655102'
		}
	},
	{
		id: 3,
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
			cs: `Dyslexie je specifická porucha učení charakterizovaná obtížemi při dekódování slov a čtení, což negativně ovlivňuje celý proces čtení. Velké množství informací je předáváno v textové podobě, a proto je stabilní vývoj čtení klíčový. Z těchto důvodů je nutné se zaměřit na intenzivní intervenci zaměřenou na dyslexii s ohledem na individuální potřeby a nedostatky dyslektických čtenářů. Tento článek představuje koncept komplexního systému pro intervenci u dyslexie na základě interakce pohledem, s detailním představením metody párového čtení. Článek obsahuje popis tohoto přístupu, jeho pozadí a návrh implementace párového čtení založeného na sledování pohledu. Vývoj intervenčního systému založeného na inovativních kognitivních modelech čtení by vedl k cílené intervenci u dyslexie a následnému rozvoji čtenářských dovedností u dyslektiků, jejichž čtenářská gramotnost nesplňuje standardy.`
		},
		description: {
			en: 'This paper introduces a concept of a gaze-based system for dyslexia intervention, focusing on paired reading. It describes the approach and its background and proposes how paired reading could work with eye-tracking. The aim is targeted reading support based on cognitive models of reading and on the needs of individual dyslexic readers.',
			cs: 'Článek představuje koncept systému pro intervenci u dyslexie založeného na sledování pohledu, se zaměřením na párové čtení. Popisuje tento přístup a jeho východiska a navrhuje, jak by párové čtení mohlo fungovat s eye-trackingem. Cílem je podpora čtení, která vychází z kognitivních modelů čtení a odpovídá potřebám jednotlivých čtenářů s dyslexií.'
		},
		year: 2024,
		journal: 'Proceedings of the 2024 Symposium on Eye Tracking Research and Applications',
		type: 'conference-paper',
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
				'Dostálová, N., Pátková Daňsová, P., Ježek, S., Vojtechovska, M., & Šašinka, Č. (2024). Towards the intervention of dyslexia: A complex concept of dyslexia intervention system using eye-tracking. In *Proceedings of the 2024 Symposium on Eye Tracking Research and Applications* (Article 84). Association for Computing Machinery. https://doi.org/10.1145/3649902.3656490'
		}
	}
];

// Czech typesetting: one-letter words bind to the next word
withCzechNbsp(bibliography);
