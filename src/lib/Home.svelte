<script lang="ts">
	import LL, { locale } from '../i18n/i18n-svelte';
	import { base } from '$app/paths';
	import Crow from './book/Crow.svelte';
	import ChapterHead from './book/ChapterHead.svelte';
	import Tally from './book/Tally.svelte';
	import Arrow from './book/Arrow.svelte';
	import PenRule from './book/PenRule.svelte';
	import { scrollLinkedRow } from './book/scrollLinkedRow';
	import { fadeOnScroll } from './book/fadeOnScroll';
	import { getLatestPublications } from './service/bibliographyService';
	import { eventsArray } from './data/events';
	import { workshopsArray } from './data/workshops';
	import { software } from './data/software';
	import { researchProjects } from './data/researchProjects';
	import { awardsArray } from './data/awards';
	import { researchPaths } from '$lib/utils/researchPaths';
	import { email } from './data/socials';
	import Button from './Button.svelte';

	$: l = $locale as 'en' | 'cs';
	$: cs = l === 'cs';

	// Counts are always computed from the data, never written by hand
	const peerReviewedTypes = ['journal-article', 'conference-paper'];
	const publications = getLatestPublications().filter((p) => peerReviewedTypes.includes(p.type));
	const contributions = eventsArray.flatMap((e) => e.contributions);

	// Three papers to show: the featured one first, then the two newest others
	const featured = publications.find((p) => p.featured);
	const papers = [featured, ...publications.filter((p) => p !== featured)]
		.filter((p): p is (typeof publications)[number] => !!p)
		.slice(0, 3);

	// The GazePlotter paper in Behavior Research Methods, linked from the tools chapter
	const brmPaper = publications.find((p) => p.title.en.startsWith('GazePlotter:'));

	// Responsive images (generated into /static)
	const portraitSrcset = (format: 'avif' | 'webp') =>
		[192, 256, 320].map((w) => `${base}/portrait/vojtechovska-${w}w.${format} ${w}w`).join(', ');
	const gameSrcset = (format: 'avif' | 'webp') =>
		[640, 960, 1280].map((w) => `${base}/photos/gaze-game-${w}w.${format} ${w}w`).join(', ');
	const gameSizes = '(min-width: 900px) 640px, 100vw';

	// The six chapters. Their ids are the anchors the crows in the contents row lead to.
	$: chapters = cs
		? [
				{ id: 'eye-tracking', title: 'Co je eye-tracking', stop: 'co je eye-tracking' },
				{ id: 'steering', title: 'Ovládání pohledem', stop: 'ovládání pohledem' },
				{ id: 'tools', title: 'Nástroje, které tvořím', stop: 'nástroje, které tvořím' },
				{ id: 'written', title: 'Co jsem napsala a řekla', stop: 'napsáno a řečeno' },
				{ id: 'hills', title: 'Mimo pracovní stůl', stop: 'mimo pracovní stůl' },
				{ id: 'together', title: 'Spolupráce', stop: 'spolupráce' }
			]
		: [
				{ id: 'eye-tracking', title: 'What eye-tracking is', stop: 'what eye-tracking is' },
				{ id: 'steering', title: 'Steering by sight', stop: 'steering by sight' },
				{ id: 'tools', title: 'Tools I make', stop: 'tools I make' },
				{ id: 'written', title: 'What I have written and said', stop: 'written and said' },
				{ id: 'hills', title: 'Away from the desk', stop: 'away from the desk' },
				{ id: 'together', title: 'Working together', stop: 'working together' }
			];
	const crowNumbers = [1, 2, 3, 4, 5, 6] as const;

	// The tools shown on the home page: the featured one large, the next two beside it
	const leadTool = software.find((t) => t.featured) ?? software[0];
	const sideTools = software.filter((t) => t !== leadTool).slice(0, 2);
	// In the narrow columns of the shelf a compound must not break after its hyphen
	// ("eye-" / "trackingových"): a word joiner after the hyphen holds it together.
	const whole = (text: string) => text.replace(/-(?=\p{L})/gu, '-\u2060');

	// Czech nouns after a number: 1 / 2–4 / 5 and more
	const czech = (n: number, one: string, few: string, many: string) =>
		n === 1 ? one : n >= 2 && n <= 4 ? few : many;

	$: brmHref = brmPaper ? $LL.LINK(researchPaths.publication(brmPaper.slug)) : list('publications');
	$: list = (filter: string) => $LL.LINK(researchPaths.list(filter));
	// One small line of fact under each crow in the contents row
	$: facts = cs
		? [
				'kam se lidé dívají',
				'můj doktorský výzkum',
				`${leadTool.name}, open source`,
				`${publications.length} ${czech(publications.length, 'článek', 'články', 'článků')}, ${eventsArray.length} ${czech(eventsArray.length, 'konference', 'konference', 'konferencí')}`,
				'kopce, podzim',
				'výzkum, firmy, kampaně'
			]
		: [
				'where people look',
				'my doctoral research',
				`${leadTool.name}, open source`,
				`${publications.length} papers, ${eventsArray.length} conferences`,
				'hills, autumn',
				'research, companies, campaigns'
			];
	$: writtenTally = [
		{
			count: publications.length,
			label: cs
				? czech(publications.length, 'publikace', 'publikace', 'publikací')
				: 'publications',
			href: list('publications')
		},
		{
			count: eventsArray.length,
			label: cs
				? czech(eventsArray.length, 'konference', 'konference', 'konferencí')
				: 'conferences',
			href: list('conferences')
		},
		{
			count: contributions.length,
			label: cs
				? czech(
						contributions.length,
						'konferenční příspěvek',
						'konferenční příspěvky',
						'konferenčních příspěvků'
					)
				: 'conference contributions',
			href: list('contributions')
		}
	];
	$: writtenTallyLow = [
		{
			count: workshopsArray.length,
			label: cs ? czech(workshopsArray.length, 'workshop', 'workshopy', 'workshopů') : 'workshops',
			href: list('workshops')
		},
		{
			count: researchProjects.length,
			label: cs
				? czech(
						researchProjects.length,
						'výzkumný projekt',
						'výzkumné projekty',
						'výzkumných projektů'
					)
				: 'research projects',
			href: list('projects')
		},
		{ count: awardsArray.length, label: cs ? 'ocenění' : 'awards', href: list('awards') }
	];
</script>

<div class="book-page">
	<!-- Opening: the person on the left, the work on the right -->
	<!-- The first screen: only the opening, with room to breathe; at its foot one small ring with
	     an arrow down. The contents (heading and crows) begin below the fold. -->
	<div class="first">
		<section class="opening">
			<div>
				<div class="hello">
					<picture>
						<source type="image/avif" srcset={portraitSrcset('avif')} sizes="84px" />
						<source type="image/webp" srcset={portraitSrcset('webp')} sizes="84px" />
						<img
							src="{base}/portrait/vojtechovska-192w.webp"
							alt={cs ? 'Portrét Michaely Vojtěchovské' : 'Portrait of Michaela Vojtechovska'}
							width="192"
							height="192"
							fetchpriority="high"
						/>
					</picture>
					<h1>{cs ? 'Ahoj, jsem Michaela.' : 'Hi, I’m Michaela.'}</h1>
				</div>
				<div class="intro">
					{#if cs}
						<p>
							Zkoumám eye-tracking na Univerzitě Palackého v Olomouci. Kam se lidé dívají a co
							z toho jde vyčíst. A jak jde věci ovládat pouhým pohledem.
						</p>
						<p>
							Chci, aby o eye-trackingu vědělo víc lidí, a chci, aby nástroje, které tvořím, zvládl
							i úplný začátečník.
						</p>
					{:else}
						<p>
							I research eye-tracking at Palacký University Olomouc. Where people look, and what
							that tells us. How the eyes alone can make things happen.
						</p>
						<p>
							I want more people to know about it, and I want the tools I make to work for complete
							beginners too.
						</p>
					{/if}
				</div>
			</div>
			<figure class="plate">
				<picture>
					<source type="image/avif" srcset={gameSrcset('avif')} sizes={gameSizes} />
					<source type="image/webp" srcset={gameSrcset('webp')} sizes={gameSizes} />
					<img
						src="{base}/photos/gaze-game-960w.webp"
						alt={$LL.landing.eyeTracking.photoAlt()}
						width="1920"
						height="1280"
						fetchpriority="high"
					/>
				</picture>
				<figcaption>{$LL.landing.eyeTracking.photoCaption()}</figcaption>
			</figure>
		</section>
		<!-- gone, in step with the scroll, by the time the crows under the fold are revealed -->
		<a
			class="cue"
			href="#contents"
			aria-label={cs ? 'Dolů na obsah' : 'Down to the contents'}
			use:fadeOnScroll={{ from: 24, to: 200 }}><Arrow dir="down" /></a
		>
	</div>

	<!-- Contents: one crow for each chapter, with one line of fact -->
	<nav class="toc" id="contents" aria-labelledby="contents-title">
		<div class="toc-head">
			<span id="contents-title">{cs ? 'Obsah' : 'Contents'}</span>
			<PenRule short />
		</div>
		<ul class="crows" use:scrollLinkedRow>
			{#each chapters as chapter, i}
				{@const k = chapter.stop.lastIndexOf(' ')}
				<li>
					<a href="#{chapter.id}">
						<Crow n={crowNumbers[i]} />
						<span class="n"
							>{chapter.stop.slice(0, k + 1)}<span class="nowrap"
								>{chapter.stop.slice(k + 1)}<Arrow /></span
							></span
						>
						<span class="f">{facts[i]}</span>
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<!-- I. What eye-tracking is -->
	<section class="chapter" id={chapters[0].id}>
		<div class="book-col">
			<ChapterHead crow={1}>{chapters[0].title}</ChapterHead>
			<div class="book-prose dropcap">
				{#if cs}
					<p>
						Eye-tracking měří, kam se člověk dívá, jak dlouho a v jakém pořadí. Kamera pořídí
						desítky až tisíce snímků očí za sekundu.
					</p>
					<p>
						Když se díváme na nehybný obraz, oko neklouže plynule. Zastaví se, skočí a znovu se
						zastaví. Zastavení se říká fixace, skoku sakáda a celé trase scanpath.
					</p>
					<p>
						Z takové trasy se dá poznat, na co se lidé podívají, co minou a kde váhají. Pomáhá to
						dělat srozumitelnější mapy a weby. Zkoumáme, jak by mohl pomáhat dětem s dyslexií.
						A dají se jím věci i ovládat.
					</p>
				{:else}
					<p>
						Eye-tracking measures where a person looks, for how long and in what order. A camera
						watches the eyes tens to thousands of times a second.
					</p>
					<p>
						Looking at a still picture, the eye does not glide. It rests, jumps, and rests again. A
						rest is called a fixation, a jump is a saccade, and the whole route is a scanpath.
					</p>
					<p>
						From such a route you can tell what people look at, what they pass over and where they
						hesitate. It helps make maps and websites clearer. We are exploring how it could help
						children with dyslexia. And it lets you control things just by looking at them.
					</p>
				{/if}
			</div>
		</div>
	</section>

	<!-- II. Steering by sight -->
	<section class="chapter" id={chapters[1].id}>
		<div class="book-col">
			<ChapterHead crow={2}>{chapters[1].title}</ChapterHead>
			<div class="book-prose dropcap">
				{#if cs}
					<p>Vidět, kam se dívám, mi připadalo jako kouzlo. Ovládat něco očima ještě víc.</p>
					<p>
						Na fotografii v úvodu stránky dítě sestřeluje asteroidy jen tím, že se na ně podívá. Ve
						svém doktorském výzkumu zkouším totéž s mapami. Pohledem je přibližujete, posouváte
						a ukazujete na místa v nich.
					</p>
					<p>
						<a href={$LL.LINK(researchPaths.software('gazedeck'))}>GazeDeck</a> to dostane z obrazovky
						dál, na jakoukoli plochu. Pohání i hru s asteroidy z fotografie nahoře. Teď na něm stavím
						sdílení pohledu: několik lidí s eye-tracking brýlemi stojí nad jednou velkou mapou. Každý
						vidí, kam se dívají ostatní, pohledem si ukazují místa a mapu společně ovládají. Tak, jak
						se nad mapou plánuje v týmu.
					</p>
				{:else}
					<p>Seeing where I look felt like magic. Controlling something with my eyes, even more.</p>
					<p>
						In the photograph at the top of this page a child shoots down asteroids just by looking
						at them. My doctoral research does the same with maps: you zoom, move and point with
						your gaze.
					</p>
					<p>
						<a href={$LL.LINK(researchPaths.software('gazedeck'))}>GazeDeck</a> takes it beyond the screen,
						onto any surface. It also runs the asteroid game in the photograph above. Now I am building
						gaze sharing into it: several people with eye-tracking glasses stand over one large map.
						Each sees where the others look, they point things out with their eyes and control the map
						together. The way a team plans over a map.
					</p>
				{/if}
			</div>
		</div>
	</section>

	<!-- III. Tools I make -->
	<section class="chapter" id={chapters[2].id}>
		<div class="book-col">
			<ChapterHead crow={3}>{chapters[2].title}</ChapterHead>
			<div class="book-prose dropcap">
				{#if cs}
					<p>
						Nástroje dělám tak, aby s nimi mohl začít kdokoli a nemusel si napřed kupovat licenci.
					</p>
					<p>
						<a href="https://gazeplotter.com" target="_blank" rel="noopener noreferrer"
							>GazePlotter</a
						>
						je zdarma a open source. Načte data ze šesti eye-trackingových programů, výsledky sedí s komerčním
						softwarem na milisekundu a všechno běží v prohlížeči, takže data neopustí váš počítač. Popsala
						jsem ho v časopise <a href={brmHref}>Behavior Research Methods</a>.
					</p>
					<p>
						Další nástroje stavím pro konkrétní lidi. Památkáři s nimi pečují o sloup Nejsvětější
						Trojice v Olomouci, historici v nich zakreslují zámecká panství.
					</p>
				{:else}
					<p>I build my tools so that anyone can start with them, with no licence to buy first.</p>
					<p>
						<a href="https://gazeplotter.com" target="_blank" rel="noopener noreferrer"
							>GazePlotter</a
						>
						is free and open source. It reads data from six eye-tracking programs, its results match
						commercial software to the millisecond, and everything runs in the browser, so your data
						never leave your computer. I described it in
						<a href={brmHref}>Behavior Research Methods</a>.
					</p>
					<p>
						Other tools I build for particular people. Heritage conservators use them to care for
						the Holy Trinity Column in Olomouc, historians to map castle estates.
					</p>
				{/if}
				<ul class="shelf block">
					<li class="lead">
						<a href={$LL.LINK(researchPaths.software(leadTool.slug))}>
							<span class="shot">
								<img
									src="{base}/photos/gazeplotter-loop.webp"
									alt={$LL.landing.tools.loopAlt()}
									width="860"
									height="637"
									loading="lazy"
									decoding="async"
								/>
							</span>
							<span class="name">{leadTool.name}<Arrow /></span>
						</a>
						<p>{whole(leadTool.description[l])}</p>
					</li>
					{#each sideTools as tool}
						<li>
							<a href={$LL.LINK(researchPaths.software(tool.slug))}>
								<span class="shot">
									{#if tool.images?.[0]}
										<img
											src="{base}{tool.images[0].src}"
											alt={tool.images[0].alt[l]}
											width={tool.images[0].width}
											height={tool.images[0].height}
											loading="lazy"
											decoding="async"
										/>
									{/if}
								</span>
								<span class="name">{tool.name}<Arrow /></span>
							</a>
							<p>{whole(tool.description[l])}</p>
						</li>
					{/each}
				</ul>
				<p class="all">
					<Button href={list('software')} variant="rubric">
						{cs ? 'Všechen můj software' : 'All my software'}
					</Button>
				</p>
			</div>
		</div>
	</section>

	<!-- IV. What I have written and said -->
	<section class="chapter" id={chapters[3].id}>
		<div class="book-col">
			<ChapterHead crow={4}>{chapters[3].title}</ChapterHead>
			<div class="book-prose dropcap">
				<p>
					{cs
						? 'Vše, co jsem publikovala a přednesla, najdete v úplném přehledu na jedno kliknutí.'
						: 'Everything I have published and presented is listed in full, one click away.'}
				</p>
				<Tally items={writtenTally} />
				<Tally items={writtenTallyLow} />
				<p>{cs ? 'Tři nedávné články:' : 'Three recent papers:'}</p>
				<ol class="pubs block">
					{#each papers as paper}
						<li>
							<a href={$LL.LINK(researchPaths.publication(paper.slug))}>{paper.title[l]}</a>.
							<i>{paper.journal}, {paper.year}.</i>
						</li>
					{/each}
				</ol>
				{#if cs}
					<p>
						Na Katedře geoinformatiky taky učím: použitelnost a eye-tracking, k tomu programové
						zpracování dat. Zbytek najdete v <a href={$LL.LINK('/cv/')}>životopise</a>.
					</p>
				{:else}
					<p>
						I also teach at the Department of Geoinformatics: usability and eye-tracking, and
						programmatic data processing. The rest is in my
						<a href={$LL.LINK('/cv/')}>curriculum vitae</a>.
					</p>
				{/if}
			</div>
		</div>
	</section>

	<!-- V. Away from the desk -->
	<section class="chapter" id={chapters[4].id}>
		<div class="book-col">
			<ChapterHead crow={5}>{chapters[4].title}</ChapterHead>
			<div class="book-prose dropcap">
				{#if cs}
					<p>
						Když nepracuji, chodím do kopců. Mám ráda ticho a čas na přemýšlení a tam nacházím
						obojí, nejvíc na podzim.
					</p>
					<p>
						I moje práce začala daleko od laboratoře. Jako dítě jsem milovala mapy nakreslené ve
						fantasy knížkách, hlavně v Hobitovi, kde se celý kouzelný svět vejde na jedinou stránku.
						Kvůli nim jsem začala studovat mapy a později i oči, které je čtou.
					</p>
				{:else}
					<p>
						When I am not working, I go to the hills. I like silence and time to think, and that is
						where I find both, most of all in autumn.
					</p>
					<p>
						My work actually started far from any laboratory. As a child I loved the maps drawn
						inside fantasy books, The Hobbit most of all, where a whole magical world fits on a
						single page. They are the reason I went on to study maps, and later the eyes that read
						them.
					</p>
				{/if}
				<figure class="plate plate-small">
					<img
						src="{base}/vojtechovska_michaela_tourist.png"
						alt={cs ? 'Michaela venku v kopcích' : 'Michaela outdoors in the hills'}
						width="669"
						height="894"
						loading="lazy"
						decoding="async"
					/>
				</figure>
			</div>
		</div>
	</section>

	<!-- VI. Working together -->
	<section class="chapter" id={chapters[5].id}>
		<div class="book-col">
			<ChapterHead crow={6}>{chapters[5].title}</ChapterHead>
			<div class="book-prose dropcap">
				{#if cs}
					<p>
						Ráda pracuji na výzkumných projektech s dalšími lidmi. Pokud nějaký chystáte, určitě mi
						napište. Nemohu slíbit, že budu mít čas, ale zeptejte se i tak.
					</p>
					<p>
						Vítaná je i komerční práce. Ta jde přes <a
							href="https://etebor.com"
							target="_blank"
							rel="noopener noreferrer">ETEBOR</a
						>, kompetenční centrum Univerzity Palackého, které jsem spoluzakládala. Dělá
						eye-trackingové studie pro firmy: jak lidé doopravdy vnímají web, reklamu, produkt nebo
						prostor. Já tam analyzuji data a vykládám, co znamenají.
					</p>
					<p>
						V <a href="https://mkmv.cz" target="_blank" rel="noopener noreferrer">MKMV</a> dělám prostorové
						analýzy k volebním kampaním a k hodnocení volebních výsledků.
					</p>
				{:else}
					<p>
						I like working on research projects with other people. If you are planning one, do write
						to me. I cannot promise that I will have the time, but please ask anyway.
					</p>
					<p>
						Commercial work is welcome too. It goes through <a
							href="https://etebor.com"
							target="_blank"
							rel="noopener noreferrer">ETEBOR</a
						>, a competence centre of Palacký University that I co-founded. It runs eye-tracking
						studies for companies: how people really see a website, an advert, a product or a space.
						There I analyse the data and work out what they mean.
					</p>
					<p>
						At <a href="https://mkmv.cz" target="_blank" rel="noopener noreferrer">MKMV</a> I do spatial
						analyses for election campaigns and for evaluating election results.
					</p>
				{/if}
				<p class="all write">
					<Button href="mailto:{email}" variant="rubric">
						{cs ? 'Napište mi' : 'Write to me'}
					</Button>
				</p>
			</div>
		</div>
	</section>
</div>

<style>
	.first {
		display: flex;
		flex-direction: column;
	}
	.opening {
		display: grid;
		grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		gap: 56px;
		align-items: center;
		padding-top: 72px;
	}
	/* the ring at the foot of the first screen: the gaze ring of the crows with an arrow down.
	   Only where the opening fills the screen (below); elsewhere the contents simply follow. */
	.cue {
		display: none;
	}
	/*
	 * Laptops and larger, on screens wider than tall only (a monitor turned upright or a tall
	 * narrow window gets the plain flow, without the ring). Vertical rhythm in steps of 24px:
	 *   the opening fills the first screen (less the 49px header, at most 960px), centred between
	 *   the top and bottom edges of the screen; the ring rests 24px above the fold;
	 *   fold, 16, contents heading, 24, crows, 240, crow of chapter one;
	 *   between chapters 144.
	 */
	@media (min-width: 901px) and (min-height: 640px) and (min-aspect-ratio: 5 / 4) {
		.first {
			position: relative;
			min-height: min(calc(100svh - 49px), 960px);
		}
		/* as much paper under the opening as the header takes above it, so the picture with its
		   caption sits exactly midway between the top and bottom edges of the screen;
		   the ring is laid over that bottom margin and takes no room of its own */
		.opening {
			flex: 1;
			padding-block: 0 49px;
		}
		.cue {
			position: absolute;
			left: calc(50% - 17px);
			bottom: 24px;
			display: flex;
			align-items: center;
			justify-content: center;
			width: 34px;
			height: 34px;
			border: 1.2px solid var(--red);
			border-radius: 50%;
			font-size: 19px;
			--arrow-gap: 0;
		}
		.cue:hover,
		.cue:focus-visible {
			background: var(--red);
			--arrow-color: var(--paper);
		}
		nav.toc {
			margin-top: 16px;
			scroll-margin-top: 40px;
		}
		.toc-head {
			margin-bottom: 24px;
		}
		.chapter {
			padding-top: 144px;
		}
		.toc + .chapter {
			padding-top: 240px;
		}
	}
	.hello {
		display: flex;
		align-items: center;
		gap: 20px;
	}
	.hello picture {
		flex: none;
		position: relative;
		width: 84px;
		height: 84px;
	}
	/* the portrait sits in the red ring the crows look through: the one being looked at */
	.hello picture::after {
		content: '';
		position: absolute;
		inset: -6px;
		border: 1.5px solid var(--red);
		border-radius: 50%;
		pointer-events: none;
	}
	.hello img {
		width: 84px;
		height: 84px;
		border-radius: 50%;
		object-fit: cover;
		max-width: none;
		display: block;
	}
	.hello h1 {
		font-size: 46px;
		line-height: 1.08;
		text-wrap: balance;
	}
	/* laptops: the greeting stays on one line beside the portrait. Its size follows the width of
	   the text column: the Czech greeting is about 8 times as wide as its font size, and the
	   portrait with its gap takes 104px; the English one is shorter and gets the same size */
	@media (min-width: 901px) {
		.opening {
			grid-template-columns: minmax(0, 11fr) minmax(0, 13fr);
		}
		.opening > div:first-child {
			container-type: inline-size;
		}
		.hello h1 {
			white-space: nowrap;
			font-size: min(46px, calc((100cqi - 104px) / 8.2));
		}
	}
	.intro {
		text-wrap: pretty;
		margin-top: 24px;
		display: flex;
		flex-direction: column;
		gap: 12px;
		font-size: 24px;
		line-height: 1.45;
	}
	.plate-small {
		max-width: 340px;
		margin: 48px auto 0;
	}
	/* the list belongs to the sentence above it that ends with a colon */
	.pubs {
		margin-block: 14px 36px;
		list-style: none;
		padding: 0;
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	.pubs li {
		padding-left: 1.5em;
		text-indent: -1.5em;
	}
	.pubs i {
		color: var(--ink-soft);
	}
	@media (max-width: 560px) {
		.pubs li {
			padding-left: 0.75em;
			text-indent: -0.75em;
		}
	}
	/* contents: a small heading in spaced small capitals over a short pen rule */
	.toc {
		margin-top: 70px;
	}
	.toc-head {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		font-size: 15px;
		line-height: 1;
		letter-spacing: 0.32em;
		text-transform: uppercase;
		color: var(--ink-soft);
	}
	.toc-head span {
		padding-left: 0.32em;
	}
	.toc-head :global(.rule) {
		width: 64px;
	}
	.crows .nowrap {
		white-space: nowrap;
	}
	/* contents: one crow for each chapter */
	.crows {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(6, minmax(0, 1fr));
		gap: 28px 20px;
	}
	.crows a {
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		text-decoration: none;
		color: var(--ink);
		font-size: 18px;
		line-height: 1.25;
	}
	.crows :global(.crow) {
		width: 100%;
		max-width: 100px;
	}
	.crows .n {
		margin-top: 12px;
	}
	.crows .f {
		margin-top: 3px;
		font-size: 15px;
		line-height: 1.3;
		color: var(--ink-soft);
	}
	.crows a:hover .n,
	.crows a:focus-visible .n {
		color: var(--red);
	}

	/* the tools: one grid, the first entry twice as wide and as tall as the two beside it */
	.shelf {
		list-style: none;
		padding: 0;
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 32px 28px;
		width: min(880px, 100vw - 40px);
		margin: 48px calc((640px - min(880px, 100vw - 40px)) / 2) 0;
	}
	.shelf li {
		display: flex;
		flex-direction: column;
	}
	.shelf .lead {
		grid-column: span 2;
		grid-row: span 2;
	}
	.shelf a {
		display: flex;
		flex-direction: column;
		text-decoration: none;
		color: var(--ink);
	}
	.shelf .lead a {
		flex: 1;
		min-height: 0;
	}
	.shelf .shot {
		display: block;
		aspect-ratio: 3 / 2;
		border: 1px solid var(--line);
		background: #fff;
		overflow: hidden;
		transition: border-color 150ms ease;
	}
	.shelf .lead .shot {
		aspect-ratio: auto;
		flex: 1;
		min-height: 0;
	}
	/* the GazePlotter dashboard is cropped around its centre */
	.shelf .lead .shot img {
		object-position: center;
	}
	.shelf .shot img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: left top;
	}
	.shelf a:hover .shot,
	.shelf a:focus-visible .shot {
		border-color: var(--red);
	}
	.shelf .name {
		display: block;
		margin-top: 14px;
		font-size: 23px;
		line-height: 1.25;
	}
	.shelf .lead .name {
		font-size: 27px;
	}
	.shelf a:hover .name {
		color: var(--red);
	}
	.shelf p {
		margin-top: 4px;
		font-size: 19px;
		line-height: 1.4;
		color: var(--ink-soft);
		text-align: left;
		text-indent: 0;
		hyphens: manual;
		text-wrap: pretty;
	}
	/*
	 * Laptops and larger: the three entries share one set of rows (picture, name, description,
	 * twice over), so the large entry's name and description sit on exactly the same lines as
	 * those of the entry beside them, and its picture ends level with that entry's picture.
	 * All three names are one size; the large picture is distinction enough.
	 */
	@media (min-width: 901px) {
		.shelf {
			grid-template-rows: repeat(6, auto);
			row-gap: 0;
		}
		.shelf li {
			display: grid;
			grid-template-rows: subgrid;
			grid-column: 3;
			grid-row: 1 / span 3;
		}
		.shelf li:last-child {
			grid-row: 4 / span 3;
			padding-top: 32px;
		}
		.shelf li.lead {
			grid-column: 1 / span 2;
			grid-row: 1 / span 6;
		}
		/* the link's picture and name take their own rows; the picture shows the focus instead */
		.shelf a {
			display: contents;
		}
		.shelf a:focus-visible .shot {
			outline: 2px solid var(--red);
			outline-offset: 3px;
		}
		.shelf .lead .shot {
			grid-row: span 4;
			position: relative;
		}
		/* out of the flow, so the screenshot's own height never stretches the shared rows */
		.shelf .lead .shot img {
			position: absolute;
			inset: 0;
		}
		.shelf .lead .name {
			font-size: 23px;
		}
	}
	.all {
		margin-top: 28px;
		text-align: center;
		text-indent: 0;
		font-size: 23px;
	}
	.write {
		margin-top: 28px;
	}
	@media (prefers-reduced-motion: reduce) {
		.shelf .shot {
			transition: none;
		}
	}

	@media (max-width: 900px) {
		/* one column: the opening (greeting and photo) keeps to the width of the text column,
		   so on tablets the photo does not fill the whole screen */
		.opening {
			grid-template-columns: 1fr;
			gap: 30px;
			padding-top: 44px;
			max-width: 640px;
			margin-inline: auto;
		}
		.hello h1 {
			font-size: 38px;
		}
		.intro {
			font-size: 21px;
		}
		/* where the six crows do not fit side by side, they stay one row that slides sideways,
		   edge to edge; the next crow peeks in at the right so it is clear there is more */
		.crows {
			display: flex;
			gap: 36px;
			margin: 16px -20px 24px;
			padding: 4px 20px 8px;
			overflow-x: auto;
			overscroll-behavior-x: contain;
			scroll-snap-type: x mandatory;
			scroll-padding-inline: 20px;
			scrollbar-width: none;
			-webkit-overflow-scrolling: touch;
		}
		.crows::-webkit-scrollbar {
			display: none;
		}
		/* travelling with the page (scrollLinkedRow): no snapping, it would pull against the glide */
		.crows:global(.linked) {
			scroll-snap-type: none;
		}
		.crows li {
			flex: 0 0 auto;
			min-width: 116px;
			scroll-snap-align: start;
		}
		.crows .n,
		.crows .f {
			white-space: nowrap;
		}
		.crows a {
			font-size: 17px;
		}
		.crows .f {
			font-size: 15px;
		}
		.crows :global(.crow) {
			max-width: 100px;
		}
		/* tablets: the lead tool across the column, the other two side by side under it */
		.shelf {
			grid-template-columns: repeat(2, minmax(0, 1fr));
			width: 100%;
			margin: 30px 0 0;
			gap: 36px 24px;
		}
		.shelf .lead {
			grid-column: 1 / -1;
			grid-row: auto;
		}
		.shelf .lead .shot {
			aspect-ratio: 860 / 637;
			flex: none;
		}
		.shelf .name,
		.all {
			font-size: 22px;
		}
		.shelf .lead .name {
			font-size: 24px;
		}
	}
	/* phones: the crows two by two (after the tablet rules, so it wins) */
	@media (max-width: 560px) {
		.crows {
			margin-top: 8px;
		}
		/* the portrait above the greeting, so the greeting has the full width and stays on one line */
		.hello {
			flex-direction: column;
			align-items: center;
			gap: 22px;
		}
		/* room for the ring above the photo */
		.hello picture {
			margin-top: 6px;
		}
		.hello h1 {
			text-align: center;
			font-size: 34px;
		}
		.intro {
			margin-top: 20px;
			font-size: 20px;
		}
		/* phones: the lead tool large; the other two as small rows, picture left, words right */
		.shelf {
			grid-template-columns: 1fr;
			gap: 26px;
		}
		.shelf li:not(.lead) {
			display: grid;
			grid-template-columns: 112px minmax(0, 1fr);
			grid-template-rows: auto 1fr;
			column-gap: 16px;
		}
		.shelf li:not(.lead) a {
			display: contents;
		}
		.shelf li:not(.lead) .shot {
			grid-row: 1 / span 2;
			align-self: start;
		}
		.shelf li:not(.lead) .name {
			margin-top: -4px;
			font-size: 21px;
		}
		.shelf li:not(.lead) p {
			font-size: 17px;
			line-height: 1.35;
		}
		.shelf li.lead + li {
			margin-top: 6px;
		}
	}
</style>
