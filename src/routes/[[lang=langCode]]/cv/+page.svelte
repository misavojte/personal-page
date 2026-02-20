<script lang="ts">
	import LL, { locale as localeStore } from '../../../i18n/i18n-svelte';
	import Button from '$lib/Button.svelte';

	export let data;
	const { publications, projects } = data;

	$: locale = $localeStore as 'en' | 'cs';

	// Education entries
	$: educationItems = [
		{
			dates: '2023 – ' + $LL.education.present(),
			degree: $LL.education.phd.degree(),
			field: $LL.education.phd.field(),
			institution: $LL.education.phd.at(),
			location: $LL.education.phd.location(),
			thesis: $LL.education.phd.title()
		},
		{
			dates: '2021 – 2023',
			degree: $LL.education.msc.degree(),
			field: $LL.education.msc.field(),
			institution: $LL.education.msc.at(),
			location: $LL.education.msc.location(),
			thesis: $LL.education.msc.title()
		},
		{
			dates: '2019',
			degree: $LL.education.erasmus.degree(),
			field: $LL.education.erasmus.field(),
			institution: $LL.education.erasmus.at(),
			location: $LL.education.erasmus.location(),
			thesis: $LL.education.erasmus.title()
		},
		{
			dates: '2017 – 2021',
			degree: $LL.education.bsc.degree(),
			field: $LL.education.bsc.field(),
			institution: $LL.education.bsc.at(),
			location: $LL.education.bsc.location(),
			thesis: $LL.education.bsc.title()
		}
	];

	// Format project date range
	function formatProjectDates(start: string, end: string | 'present'): string {
		const startYear = start.substring(0, 4);
		const endYear = end === 'present' ? $LL.education.present() : end.substring(0, 4);
		return `${startYear} – ${endYear}`;
	}

	function handlePrint() {
		window.print();
	}
</script>

<!-- CV DOCUMENT -->
<div class="cv-document">
	<!-- ═══════════════════ PAGE 1 ═══════════════════ -->
	<div class="cv-page">
		<!-- CV HEADER -->
		<div class="cv-header">
			<h1 class="cv-name">{$LL.hero.title()}</h1>
			<p class="cv-subtitle">{$LL.hero.subtitle()}</p>
		</div>

		<!-- RESEARCH INTERESTS -->
		<section class="cv-section">
			<h2 class="cv-section-title">{$LL.landing.aboutme.focus.title()}</h2>
			<hr class="cv-rule" />
			<p class="cv-text">
				{$LL.landing.aboutme.focus[1].title()} ({$LL.landing.aboutme.focus[1].content()}) · {$LL.landing.aboutme.focus[2].title()}
				({$LL.landing.aboutme.focus[2].content()}) · {$LL.landing.aboutme.focus[3].title()} ({$LL.landing.aboutme.focus[3].content()})
			</p>
		</section>

		<!-- EDUCATION -->
		<section class="cv-section">
			<h2 class="cv-section-title">{$LL.education.title()}</h2>
			<hr class="cv-rule" />
			{#each educationItems as item}
				<div class="cv-entry">
					<div class="cv-entry-dates">{item.dates}</div>
					<div class="cv-entry-content">
						<p class="cv-entry-title">{item.degree} {item.field}</p>
						<p class="cv-entry-sub">{item.institution}, {item.location}</p>
						{#if item.thesis}
							<p class="cv-entry-detail">
								<em>{item.thesis}</em>
							</p>
						{/if}
					</div>
				</div>
			{/each}
		</section>

		<!-- RESEARCH PROJECT INVOLVEMENT -->
		<section class="cv-section">
			<h2 class="cv-section-title">
				{locale === 'cs' ? 'Zapojení do výzkumných projektů' : 'Research Project Involvement'}
			</h2>
			<hr class="cv-rule" />
			{#each projects as project}
				<div class="cv-entry">
					<div class="cv-entry-dates">{formatProjectDates(project.startDate, project.endDate)}</div>
					<div class="cv-entry-content">
						<p class="cv-entry-title">{project.name[locale]}</p>
						<p class="cv-entry-sub">
							{project.fundingAgency[locale]} · {project.organizationName[locale]}
						</p>
						<p class="cv-entry-detail">
							{project.myRole.title[locale]}
						</p>
					</div>
				</div>
			{/each}
		</section>

		<div class="cv-page-footer">
			<span class="cv-page-number">1 / 2</span>
		</div>
	</div>

	<!-- ═══════════════════ PAGE 2 ═══════════════════ -->
	<div class="cv-page">
		<!-- PUBLICATIONS -->
		<section class="cv-section">
			<h2 class="cv-section-title">{$LL.bibliography.title()}</h2>
			<hr class="cv-rule" />
			<ol class="cv-publications">
				{#each publications as pub}
					<li class="cv-pub-item">
						<span class="cv-pub-authors">{pub.shortAuthors}</span>
						({pub.year}).
						{pub.title[locale] || pub.title.en}.
						<em>{pub.journal}</em>.
						{#if pub.doi}
							<a
								href="https://doi.org/{pub.doi}"
								class="cv-link print:text-black"
								target="_blank"
								rel="noopener"
							>
								doi:{pub.doi}
							</a>
						{/if}
					</li>
				{/each}
			</ol>
		</section>

		<!-- TECHNICAL SKILLS -->
		<section class="cv-section">
			<h2 class="cv-section-title">
				{locale === 'cs' ? 'Technické dovednosti' : 'Technical Skills'}
			</h2>
			<hr class="cv-rule" />
			<div class="cv-skills">
				<div class="cv-skill-row">
					<span class="cv-skill-label">
						{locale === 'cs' ? 'Programování' : 'Programming'}
					</span>
					<span class="cv-skill-value">TypeScript, JavaScript, Python, R, HTML/CSS, SQL</span>
				</div>
				<div class="cv-skill-row">
					<span class="cv-skill-label">
						{locale === 'cs' ? 'Frameworky' : 'Frameworks'}
					</span>
					<span class="cv-skill-value">SvelteKit, Svelte, Three.js</span>
				</div>
				<div class="cv-skill-row">
					<span class="cv-skill-label">Eye-tracking</span>
					<span class="cv-skill-value"
						>Tobii Pro, OGAMA, GazePoint, Pupil Labs, Custom tool development</span
					>
				</div>
				<div class="cv-skill-row">
					<span class="cv-skill-label">GIS</span>
					<span class="cv-skill-value">QGIS, ArcGIS, Leaflet, MapLibre</span>
				</div>
				<div class="cv-skill-row">
					<span class="cv-skill-label">
						{locale === 'cs' ? 'Jazyky' : 'Languages'}
					</span>
					<span class="cv-skill-value">
						{locale === 'cs' ? 'Čeština (rodilá), Angličtina (C1)' : 'Czech (native), English (C1)'}
					</span>
				</div>
			</div>
		</section>

		<div class="cv-page-footer">
			<span class="cv-page-number">2 / 2</span>
		</div>
	</div>
</div>

<!-- Print button - below the CV document -->
<div class="cv-actions print:hidden">
	<div class="flex justify-end">
		<Button on:click={handlePrint}>
			<span class="flex items-center gap-2">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="16"
					height="16"
					fill="currentColor"
					viewBox="0 0 16 16"
				>
					<path d="M2.5 8a.5.5 0 1 0 0-1 .5.5 0 0 0 0 1" />
					<path
						d="M5 1a2 2 0 0 0-2 2v2H2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h1v1a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-1h1a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-1V3a2 2 0 0 0-2-2zM4 3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2H4zm1 10a1 1 0 0 1-1-1v-2h8v2a1 1 0 0 1-1 1z"
					/>
				</svg>
				{$LL.about.printCV()}
			</span>
		</Button>
	</div>
</div>

<style>
	/* ═══════════════════════════════════════════ */
	/* CV DOCUMENT STYLES                         */
	/* ═══════════════════════════════════════════ */

	.cv-actions {
		max-width: 48rem;
		margin: 3rem auto 2rem;
		padding: 0 1.25rem;
	}

	.cv-document {
		font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
		max-width: 48rem;
		margin: 0 auto;
		padding: 0 1.25rem;
	}

	/* A4 page simulation on wider screens */
	.cv-page {
		margin-bottom: 3rem;
		position: relative;
	}

	.cv-page-footer {
		display: none;
	}

	@media (min-width: 52rem) {
		.cv-document {
			padding: 0;
		}

		.cv-page {
			border: 1px solid rgba(74, 111, 165, 0.25);
			border-radius: 2px;
			padding: 3.5rem 4rem 5rem;
			box-shadow: 0 1px 12px rgba(74, 111, 165, 0.1);
			margin-bottom: 2rem;
			min-height: 67.5rem; /* A4 Ratio for 48rem width */
			display: flex;
			flex-direction: column;
			background: #fff;
		}

		.cv-page:last-child {
			margin-bottom: 0;
		}

		.cv-page-footer {
			display: block;
			position: absolute;
			bottom: 1.5rem;
			left: 0;
			right: 3rem;
			text-align: right;
		}

		.cv-page-number {
			font-size: 0.75rem;
			opacity: 0.4;
			color: #4a6fa5;
		}

		.cv-actions {
			max-width: 48rem;
			padding: 0;
		}
	}

	/* Header */
	.cv-header {
		text-align: left;
		margin-bottom: 1.5rem;
	}

	.cv-name {
		font-size: 1.75rem;
		font-weight: 700;
		letter-spacing: 0.02em;
		margin-bottom: 0.15rem;
		color: #4a6fa5;
	}

	.cv-subtitle {
		font-size: 0.95rem;
		opacity: 0.7;
		margin-bottom: 0.5rem;
	}

	/* Sections */
	.cv-section {
		margin-bottom: 1.25rem;
	}

	.cv-section:last-child {
		margin-bottom: 0;
	}

	.cv-section-title {
		font-size: 0.85rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.12em;
		margin-bottom: 0.15rem;
		color: #4a6fa5;
	}

	.cv-rule {
		border: none;
		border-top: 1px solid #4a6fa5;
		opacity: 0.3;
		margin-bottom: 0.6rem;
	}

	.cv-text {
		font-size: 0.875rem;
		line-height: 1.6;
		opacity: 0.85;
	}

	/* Date-aligned entries (Education, Grants) */
	.cv-entry {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.1rem;
		margin-bottom: 1.25rem;
	}

	@media (min-width: 40rem) {
		.cv-entry {
			grid-template-columns: 8.5rem 1fr;
			gap: 0.75rem;
			margin-bottom: 0.65rem;
		}
	}

	.cv-entry-dates {
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		opacity: 0.5;
		color: #4a6fa5;
	}

	@media (min-width: 40rem) {
		.cv-entry-dates {
			font-size: 0.8rem;
			font-weight: 400;
			text-transform: none;
			letter-spacing: normal;
			opacity: 0.6;
			color: inherit;
			padding-top: 0.1rem;
		}
	}

	.cv-entry-title {
		font-size: 0.875rem;
		font-weight: 600;
		line-height: 1.35;
	}

	.cv-entry-sub {
		font-size: 0.8rem;
		opacity: 0.7;
		line-height: 1.4;
	}

	.cv-entry-detail {
		font-size: 0.78rem;
		opacity: 0.6;
		line-height: 1.4;
		margin-top: 0.1rem;
	}

	/* Publications list */
	.cv-publications {
		list-style: none;
		padding: 0;
		margin: 0;
		counter-reset: pub-counter;
	}

	.cv-pub-item {
		counter-increment: pub-counter;
		font-size: 0.82rem;
		line-height: 1.55;
		margin-bottom: 0.45rem;
		padding-left: 1.8rem;
		position: relative;
	}

	.cv-pub-item::before {
		content: '[' counter(pub-counter) ']';
		position: absolute;
		left: 0;
		font-weight: 600;
		color: #4a6fa5;
		opacity: 0.7;
		font-size: 0.78rem;
	}

	.cv-pub-authors {
		font-weight: 500;
	}

	.cv-link {
		color: inherit;
		text-decoration: underline;
		text-underline-offset: 2px;
		opacity: 0.7;
		word-break: break-all;
	}

	.cv-link:hover {
		opacity: 1;
	}

	/* Skills grid */
	.cv-skills {
		display: grid;
		gap: 0.3rem;
	}

	.cv-skill-row {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.1rem;
		margin-bottom: 0.5rem;
		font-size: 0.84rem;
		line-height: 1.5;
	}

	@media (min-width: 40rem) {
		.cv-skill-row {
			grid-template-columns: 8.5rem 1fr;
			gap: 0.75rem;
			margin-bottom: 0;
		}
	}

	.cv-skill-label {
		font-weight: 600;
		opacity: 0.8;
	}

	.cv-skill-value {
		opacity: 0.75;
	}

	/* ═══════════════════════════════════════════ */
	/* PRINT STYLES                               */
	/* ═══════════════════════════════════════════ */
	@media print {
		@page {
			size: A4;
			margin: 0;
		}

		/* Hide everything that's not the CV */
		:global(header),
		:global(footer),
		:global(nav),
		:global(.print\:hidden) {
			display: none !important;
		}

		/* Hide the HeaderHero / breadcrumb / page-title bar */
		:global(main > :first-child:not(.cv-document)) {
			display: none !important;
		}

		:global(body) {
			font-size: 10pt;
			color: #000 !important;
			background: #fff !important;
			margin: 0;
			padding: 0;
			width: 21cm;
			height: auto;
		}

		/* Remove all layout spacing around the CV */
		:global(main) {
			margin: 0 !important;
			padding: 0 !important;
			width: 21cm;
		}

		:global(main > div) {
			margin: 0 !important;
			padding: 0 !important;
		}

		.cv-document {
			max-width: 100%;
			padding: 0;
			margin: 0;
		}

		.cv-page {
			border: none;
			box-shadow: none;
			border-radius: 0;
			padding: 2cm !important; /* Proper A4 margins */
			margin: 0;
			height: 29.7cm !important; /* Exact A4 height */
			width: 21cm;
			position: relative;
			box-sizing: border-box;
			overflow: hidden;
			page-break-after: always;
			display: block; /* Reset from flex if it was flex */
			background: white;
		}

		.cv-page-footer {
			display: block !important;
			position: absolute;
			bottom: 1.5cm;
			right: 2cm;
			text-align: right;
			width: auto;
		}

		.cv-page-number {
			font-size: 8pt;
			color: #4a6fa5 !important;
			opacity: 0.5 !important;
		}

		.cv-page:last-child {
			page-break-after: auto;
		}

		.cv-rule {
			border-top-color: #4a6fa5 !important;
			opacity: 0.3 !important;
		}

		.cv-name {
			font-size: 16pt;
			color: #4a6fa5 !important;
		}

		.cv-subtitle {
			font-size: 10pt;
		}

		.cv-section-title {
			font-size: 9pt;
			color: #4a6fa5 !important;
		}

		.cv-entry,
		.cv-skill-row {
			grid-template-columns: 7rem 1fr;
		}

		.cv-pub-item {
			font-size: 8.5pt;
		}

		/* Ensure blue accents are preserved and look like the web version */
		.cv-name,
		.cv-section-title,
		.cv-pub-item::before,
		.cv-page-number {
			color: #4a6fa5 !important;
			-webkit-print-color-adjust: exact;
			print-color-adjust: exact;
		}

		.cv-rule {
			border-top-color: #4a6fa5 !important;
			opacity: 0.3 !important;
			-webkit-print-color-adjust: exact;
			print-color-adjust: exact;
		}

		.cv-page-number {
			opacity: 0.5 !important;
		}

		.cv-pub-item::before {
			opacity: 0.7 !important;
		}

		/* Force light mode aesthetics and high-quality colors */
		:global(.dark) {
			color-scheme: light;
		}

		:global(.dark body) {
			background-color: #fff !important;
			color: #000 !important;
		}

		:global(.dark *) {
			border-color: #ddd !important;
		}
	}
</style>
