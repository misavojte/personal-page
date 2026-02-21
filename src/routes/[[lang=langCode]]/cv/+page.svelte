<script lang="ts">
	import { onMount, tick } from 'svelte';
	import LL, { locale as localeStore } from '../../../i18n/i18n-svelte';
	import Button from '$lib/Button.svelte';

	export let data;
	const { publications, projects, email, orcid } = data;

	const orcidShort = orcid.replace('https://orcid.org/', '');
	const website = 'vojtechovska.com';

	$: locale = $localeStore as 'en' | 'cs';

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
			dates: '2017 – 2021',
			degree: $LL.education.bsc.degree(),
			field: $LL.education.bsc.field(),
			institution: $LL.education.bsc.at(),
			location: $LL.education.bsc.location(),
			thesis: $LL.education.bsc.title()
		}
	];

	$: mobilityItems = [
		{
			date: '2025',
			label: $LL.education.lithuania.degree(),
			institution: $LL.education.lithuania.at(),
			location: $LL.education.lithuania.location(),
			title: $LL.education.lithuania.title()
		},
		{
			date: '2023',
			label: $LL.education.blendedMobility.degree(),
			institution: $LL.education.blendedMobility.at(),
			location: $LL.education.blendedMobility.location(),
			title: $LL.education.blendedMobility.title()
		},
		{
			date: '2019',
			label: $LL.education.erasmus.degree(),
			institution: $LL.education.erasmus.at(),
			location: $LL.education.erasmus.location(),
			title: $LL.education.erasmus.title()
		}
	];

	function formatProjectDates(start: string, end: string | 'present'): string {
		const startYear = start.substring(0, 4);
		const endYear = end === 'present' ? $LL.education.present() : end.substring(0, 4);
		return `${startYear} – ${endYear}`;
	}

	function handlePrint() {
		window.print();
	}

	/* ── Dynamic pagination ── */

	/** A4 printable area in px: 29.7cm - 1.2cm top - 1.8cm bottom = 26.7cm */
	const PAGE_CONTENT_HEIGHT_CM = 26.7;
	/** Reserve space for the page-number footer */
	const FOOTER_RESERVE_CM = 0.8;
	const USABLE_HEIGHT_CM = PAGE_CONTENT_HEIGHT_CM - FOOTER_RESERVE_CM;

	let contentEl: HTMLDivElement;
	let pagesHTML: string[] = [];
	let totalPages = 0;
	let paginated = false;

	function cmToPx(cm: number): number {
		// 1cm ≈ 37.7953px
		return cm * 37.7953;
	}

	function paginateContent() {
		if (!contentEl) return;

		const maxHeight = cmToPx(USABLE_HEIGHT_CM);
		const children = Array.from(contentEl.children) as HTMLElement[];

		const resultPages: string[] = [];
		let currentPageHTML = '';
		let currentHeight = 0;

		function getFullHeight(el: HTMLElement) {
			const rect = el.getBoundingClientRect();
			const style = getComputedStyle(el);
			return (
				rect.height + parseFloat(style.marginTop || '0') + parseFloat(style.marginBottom || '0')
			);
		}

		for (const child of children) {
			const totalHeight = getFullHeight(child);

			// 1. If it fits comfortably, or it's not a divisible section (like header block)
			if (currentHeight + totalHeight <= maxHeight && !child.classList.contains('cv-section')) {
				currentPageHTML += child.outerHTML;
				currentHeight += totalHeight;
				continue;
			}

			// 2. If it's a section, check if we can fit it whole
			if (child.classList.contains('cv-section')) {
				if (currentHeight + totalHeight <= maxHeight) {
					currentPageHTML += child.outerHTML;
					currentHeight += totalHeight;
					continue;
				}

				// 3. Split the section
				const header = child.querySelector('.cv-heading');
				const rule = child.querySelector('.cv-rule');
				const items = Array.from(
					child.querySelectorAll('.cv-entry, .cv-kv, .cv-pub-item')
				) as HTMLElement[];
				const container = child.querySelector('.cv-kv-grid, .cv-pub-list');

				let headerHeight = 0;
				let headerHTML = '';
				if (header) {
					headerHeight += getFullHeight(header as HTMLElement);
					headerHTML += header.outerHTML;
				}
				if (rule) {
					headerHeight += getFullHeight(rule as HTMLElement);
					headerHTML += rule.outerHTML;
				}

				let sectionStartedOnPage = false;

				for (let i = 0; i < items.length; i++) {
					const item = items[i];
					const itemHeight = getFullHeight(item);

					// If this is the start of the section on a NEW page, account for header
					const neededHeight =
						!sectionStartedOnPage && i === 0 ? headerHeight + itemHeight : itemHeight;

					if (currentHeight + neededHeight > maxHeight && currentPageHTML !== '') {
						// Close current section/container if open
						if (sectionStartedOnPage) {
							if (container) currentPageHTML += `</${container.tagName.toLowerCase()}>`;
							currentPageHTML += '</section>';
						}
						resultPages.push(currentPageHTML);
						currentPageHTML = '';
						currentHeight = 0;
						sectionStartedOnPage = false;
					}

					if (!sectionStartedOnPage) {
						currentPageHTML += `<section class="${child.className}">`;
						// ONLY add header if it's the very first part of the section
						if (i === 0) {
							currentPageHTML += headerHTML;
							currentHeight += headerHeight;
						}
						if (container) {
							currentPageHTML += `<${container.tagName.toLowerCase()} class="${container.className}">`;
						}
						sectionStartedOnPage = true;
					}

					currentPageHTML += item.outerHTML;
					currentHeight += itemHeight;
				}

				if (sectionStartedOnPage) {
					if (container) currentPageHTML += `</${container.tagName.toLowerCase()}>`;
					currentPageHTML += '</section>';
				}
			} else {
				// Fallback for non-section items (like header block) that don't fit current page
				if (currentHeight + totalHeight > maxHeight && currentPageHTML !== '') {
					resultPages.push(currentPageHTML);
					currentPageHTML = '';
					currentHeight = 0;
				}
				currentPageHTML += child.outerHTML;
				currentHeight += totalHeight;
			}
		}

		if (currentPageHTML !== '') {
			resultPages.push(currentPageHTML);
		}

		pagesHTML = resultPages;
		totalPages = resultPages.length;
		paginated = true;
	}

	function isDesktop(): boolean {
		return typeof window !== 'undefined' && window.innerWidth >= 832; // 52rem
	}

	onMount(() => {
		tick().then(() => {
			if (isDesktop()) {
				paginateContent();
			}
		});

		const onResize = () => {
			if (isDesktop()) {
				paginated = false;
				pagesHTML = [];
				// Force recalculation after Svelte re-renders the linear content
				tick().then(() => paginateContent());
			} else {
				paginated = false;
				pagesHTML = [];
				totalPages = 0;
			}
		};

		window.addEventListener('resize', onResize);
		return () => window.removeEventListener('resize', onResize);
	});
</script>

<!-- CV -->
<div class="cv-wrapper">
	<div class="cv-document">
		<!--
			Source-of-truth content: always rendered so we can measure it.
			Hidden on desktop when paginated; visible on mobile / print fallback.
		-->
		<div
			class="cv-content-source text-gray-800"
			class:measured-hidden={paginated}
			bind:this={contentEl}
		>
			<div class="cv-header-block text-center mb-8">
				<h1 class="cv-name text-primary font-bold mb-1">{$LL.hero.title()}</h1>
				<p class="cv-contacts text-gray-500">
					<a href="mailto:{email}" class="text-gray-700 no-underline hover:underline">{email}</a>
					<span class="mx-1 text-gray-400">·</span>
					<a
						href={orcid}
						class="text-gray-700 no-underline hover:underline"
						target="_blank"
						rel="noopener">ORCID {orcidShort}</a
					>
					<span class="mx-1 text-gray-400">·</span>
					<a
						href="https://{website}"
						class="text-gray-700 no-underline hover:underline"
						target="_blank"
						rel="noopener">{website}</a
					>
				</p>
			</div>

			<section class="cv-section">
				<h2 class="cv-heading text-primary font-bold">{$LL.landing.aboutme.focus.title()}</h2>
				<hr class="cv-rule" />
				<div class="cv-kv-grid">
					<div class="cv-kv">
						<span class="cv-label font-bold text-gray-800"
							>{$LL.landing.aboutme.focus[1].title()}</span
						>
						<span class="text-gray-500">{$LL.landing.aboutme.focus[1].content()}</span>
					</div>
					<div class="cv-kv">
						<span class="cv-label font-bold text-gray-800"
							>{$LL.landing.aboutme.focus[2].title()}</span
						>
						<span class="text-gray-500">{$LL.landing.aboutme.focus[2].content()}</span>
					</div>
					<div class="cv-kv">
						<span class="cv-label font-bold text-gray-800"
							>{$LL.landing.aboutme.focus[3].title()}</span
						>
						<span class="text-gray-500">{$LL.landing.aboutme.focus[3].content()}</span>
					</div>
				</div>
			</section>

			<section class="cv-section">
				<h2 class="cv-heading text-primary font-bold">{$LL.education.title()}</h2>
				<hr class="cv-rule" />
				{#each educationItems as item}
					<div class="cv-entry">
						<div class="cv-dates text-gray-500">{item.dates}</div>
						<div>
							<p class="font-bold text-gray-800">{item.degree} {item.field}</p>
							<p class="text-gray-500">{item.institution}, {item.location}</p>
							{#if item.thesis}
								<p class="text-gray-500 mt-px"><em>{item.thesis}</em></p>
							{/if}
						</div>
					</div>
				{/each}
			</section>

			<section class="cv-section">
				<h2 class="cv-heading text-primary font-bold">
					{locale === 'cs'
						? 'Mezinárodní mobility a akademické pobyty'
						: 'International Mobilities & Academic Stays'}
				</h2>
				<hr class="cv-rule" />
				{#each mobilityItems as mob}
					<div class="cv-entry">
						<div class="cv-dates text-gray-500">{mob.date}</div>
						<div>
							<p class="font-bold text-gray-800">{mob.label}</p>
							<p class="text-gray-500">{mob.institution}, {mob.location}</p>
							<p class="text-gray-500 mt-px"><em>{mob.title}</em></p>
						</div>
					</div>
				{/each}
			</section>

			<section class="cv-section">
				<h2 class="cv-heading text-primary font-bold">
					{locale === 'cs' ? 'Zapojení do výzkumných projektů' : 'Research Project Involvement'}
				</h2>
				<hr class="cv-rule" />
				{#each projects as project}
					<div class="cv-entry">
						<div class="cv-dates text-gray-500">
							{formatProjectDates(project.startDate, project.endDate)}
						</div>
						<div>
							<p class="font-bold text-gray-800">{project.name[locale]}</p>
							<p class="text-gray-500">
								{project.fundingAgency[locale]} · {project.organizationName[locale]}
							</p>
							<p class="text-gray-500 mt-px">
								<em>{project.myRole.title[locale]}</em>
							</p>
						</div>
					</div>
				{/each}
			</section>

			<section class="cv-section">
				<h2 class="cv-heading text-primary font-bold">{$LL.bibliography.title()}</h2>
				<hr class="cv-rule" />
				<ol class="cv-pub-list">
					{#each publications as pub}
						<li class="cv-pub-item relative text-gray-800">
							<span class="font-medium"
								>{#each pub.shortAuthors as author, i}<span
										class={author.isMe ? 'font-bold underline underline-offset-2' : ''}
										>{author.name}</span
									>{i < pub.shortAuthors.length - 1 ? ', ' : ''}{/each}</span
							>
							({pub.year}).
							<span class="text-gray-500">{pub.title.en}</span>.
							<em class="text-gray-500">{pub.journal}</em>.
							{#if pub.doi}
								<a
									href="https://doi.org/{pub.doi}"
									class="text-gray-500 underline underline-offset-2 hover:text-primary break-all"
									target="_blank"
									rel="noopener">doi:{pub.doi}</a
								>
							{/if}
						</li>
					{/each}
				</ol>
			</section>

			<section class="cv-section">
				<h2 class="cv-heading text-primary font-bold">
					{locale === 'cs' ? 'Technické dovednosti' : 'Technical Skills'}
				</h2>
				<hr class="cv-rule" />
				<div class="cv-kv-grid">
					<div class="cv-kv">
						<span class="cv-label font-bold text-gray-800"
							>{locale === 'cs' ? 'Programování' : 'Programming'}</span
						>
						<span class="text-gray-500">TypeScript, JavaScript, Python, R, HTML/CSS, SQL</span>
					</div>
					<div class="cv-kv">
						<span class="cv-label font-bold text-gray-800"
							>{locale === 'cs' ? 'Frameworky' : 'Frameworks'}</span
						>
						<span class="text-gray-500">SvelteKit, Svelte, Three.js</span>
					</div>
					<div class="cv-kv">
						<span class="cv-label font-bold text-gray-800">Eye-tracking</span>
						<span class="text-gray-500"
							>Tobii Pro, OGAMA, GazePoint, Pupil Labs, Custom tool development</span
						>
					</div>
					<div class="cv-kv">
						<span class="cv-label font-bold text-gray-800">GIS</span>
						<span class="text-gray-500">QGIS, ArcGIS, Leaflet, MapLibre</span>
					</div>
					<div class="cv-kv">
						<span class="cv-label font-bold text-gray-800"
							>{locale === 'cs' ? 'Jazyky' : 'Languages'}</span
						>
						<span class="text-gray-500"
							>{locale === 'cs'
								? 'Čeština (rodilá), Angličtina (C1)'
								: 'Czech (native), English (C1)'}</span
						>
					</div>
				</div>
			</section>
		</div>

		<!-- Paginated view: only rendered on desktop after measurement -->
		{#if paginated}
			{#each pagesHTML as pageHTML, pageIndex}
				<div class="cv-page cv-page-dynamic text-gray-800">
					{@html pageHTML}
					<div class="cv-page-footer">
						<span class="cv-page-num text-gray-400">{pageIndex + 1} / {totalPages}</span>
					</div>
				</div>
			{/each}
		{/if}
	</div>
</div>

<div class="print-hidden max-w-4xl mx-auto px-4 my-8">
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
	/*
	 * CV DESIGN SYSTEM
	 *
	 * Font size:  ONE size — 13px on .cv-page, inherited everywhere.
	 *             Exception: .cv-name (22px), .cv-page-num (11px).
	 * Colors:     All via Tailwind classes (text-primary, text-gray-800/500/400).
	 * Weights:    All via Tailwind classes (font-bold, font-medium).
	 * Layout:     Scoped CSS for A4 dims, grids, print, pub counter.
	 *
	 * This style block NEVER sets color or font-weight.
	 */

	/* ── Global reset within CV: neutralise app.css base styles ── */
	.cv-page :global(h1:not(.cv-name)),
	.cv-page :global(h2),
	.cv-page :global(p:not(.cv-contacts)),
	.cv-page :global(span:not(.cv-page-num)),
	.cv-page :global(div),
	.cv-page :global(li) {
		font-size: inherit;
		line-height: inherit;
		letter-spacing: inherit;
	}

	/* Same reset for the source container */
	.cv-content-source h1:not(.cv-name),
	.cv-content-source h2,
	.cv-content-source p:not(.cv-contacts),
	.cv-content-source span:not(.cv-page-num),
	.cv-content-source div,
	.cv-content-source li {
		font-size: inherit;
		line-height: inherit;
		letter-spacing: inherit;
	}

	/* ── Document ── */
	.cv-document {
		-webkit-print-color-adjust: exact;
		print-color-adjust: exact;
		counter-reset: pub;
	}

	/* ── Source content container: styled like a page for measurement ── */
	.cv-content-source {
		position: relative;
		box-sizing: border-box;
		font-size: 13px;
		line-height: 1.4;
		letter-spacing: 0;
	}

	/* When paginated on desktop, hide the source and show the pages */
	.measured-hidden {
		display: none !important;
	}

	/* ── Page: A4 on desktop, fluid on mobile ── */
	.cv-page {
		position: relative;
		box-sizing: border-box;

		/* THE font size. One number for the entire CV. */
		font-size: 13px;
		line-height: 1.4;
		letter-spacing: 0;
	}

	/* Desktop (≥ 52rem / 832px): simulate A4 paper */
	@media (min-width: 52rem) {
		.cv-wrapper {
			display: flex;
			flex-direction: column;
			align-items: center;
			padding: 0 1rem;
		}

		.cv-content-source:not(.measured-hidden) {
			/* If pagination hasn't happened yet, show source with page styling */
			width: 21cm;
			padding: 1.2cm 1.5cm 1.8cm;
			border: 1px solid rgba(74, 111, 165, 0.2);
			border-radius: 2px;
			box-shadow: 0 1px 12px rgba(74, 111, 165, 0.08);
		}

		.cv-page {
			width: 21cm;
			height: 29.7cm;
			padding: 1.2cm 1.5cm 1.8cm;
			overflow: hidden;
			border: 1px solid rgba(74, 111, 165, 0.2);
			border-radius: 2px;
			box-shadow: 0 1px 12px rgba(74, 111, 165, 0.08);
			margin-bottom: 2rem;
		}

		.cv-page:last-child {
			margin-bottom: 0;
		}
	}

	/* Mobile (< 52rem): fluid, no page chrome */
	@media (max-width: 51.99rem) {
		.cv-wrapper {
			padding: 0;
		}

		/* On mobile, source is the visible content — no pagination */
		.cv-content-source {
			width: 100%;
			padding: 1.5rem 1.25rem 2rem;
		}

		/* Hide paginated pages on mobile */
		.cv-page-dynamic {
			display: none;
		}

		.cv-page-footer {
			display: none;
		}

		/* Stack grids on narrow screens */
		.cv-content-source :global(.cv-entry),
		.cv-content-source :global(.cv-kv) {
			grid-template-columns: 1fr;
			gap: 4px;
		}
	}

	/* ── Name — the ONE size exception ── */
	:global(.cv-name) {
		font-size: 24px;
		line-height: 1.2;
		letter-spacing: 0.02em;
	}

	:global(.cv-contacts) {
		font-size: 11.5px;
		font-style: italic;
		line-height: 1.4;
	}

	/* ── Section heading — same 13px, just uppercase + tracked ── */
	.cv-heading,
	.cv-page :global(.cv-heading) {
		text-transform: uppercase;
		letter-spacing: 0.12em;
		margin-bottom: 3px;
	}

	/* ── Section rule ── */
	.cv-rule,
	.cv-page :global(.cv-rule) {
		border: none;
		border-top: 1.5px solid rgba(74, 111, 165, 0.2);
		margin: 0 0 8px;
	}

	/* ── Section spacing ── */
	.cv-section,
	.cv-page :global(.cv-section) {
		margin-bottom: 26px;
	}

	.cv-section:last-of-type,
	.cv-page :global(.cv-section:last-of-type) {
		margin-bottom: 0;
	}

	/* ── Two-column entry grid (dates | content) ── */
	.cv-entry,
	.cv-page :global(.cv-entry) {
		display: grid;
		grid-template-columns: 5.8rem 1fr;
		gap: 16px;
		margin-bottom: 14px;
	}

	.cv-dates,
	.cv-label,
	.cv-page :global(.cv-dates),
	.cv-page :global(.cv-label) {
		padding-top: 1px;
	}

	/* ── Two-column key/value grid (label | value) ── */
	.cv-kv-grid,
	.cv-page :global(.cv-kv-grid) {
		display: grid;
		gap: 10px;
	}

	.cv-kv,
	.cv-page :global(.cv-kv) {
		display: grid;
		grid-template-columns: 5.8rem 1fr;
		gap: 16px;
	}

	/* ── Publication list ── */
	.cv-pub-list,
	.cv-page :global(.cv-pub-list) {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.cv-pub-item,
	.cv-page :global(.cv-pub-item) {
		counter-increment: pub;
		padding-left: 1.5rem;
		margin-bottom: 7px;
		line-height: 1.45;
	}

	.cv-pub-item::before,
	.cv-page :global(.cv-pub-item::before) {
		content: '[' counter(pub) ']';
		position: absolute;
		left: 0;
		font-weight: 700;
		color: #4a6fa5;
	}

	/* ── Page footer ── */
	.cv-page-footer {
		position: absolute;
		bottom: 0.8cm;
		right: 1.5cm;
		text-align: right;
	}

	.cv-page-num {
		font-size: 11px;
	}

	/* ══════════════════════════════════════════════ */
	/* PRINT                                         */
	/* ══════════════════════════════════════════════ */
	@media print {
		@page {
			size: A4;
			margin: 0;
		}

		:global(header),
		:global(footer),
		:global(nav),
		.print-hidden {
			display: none !important;
		}

		:global(main > :first-child:not(.cv-wrapper)) {
			display: none !important;
		}

		:global(body) {
			margin: 0;
			padding: 0;
			background: #fff !important;
			width: 21cm;
		}

		:global(main) {
			margin: 0 !important;
			padding: 0 !important;
			width: 21cm;
		}

		:global(main > div) {
			margin: 0 !important;
			padding: 0 !important;
		}

		.cv-wrapper {
			max-width: 100% !important;
			padding: 0 !important;
			margin: 0 !important;
			display: block !important;
		}

		/* In print, show paginated pages if available */
		.cv-page {
			width: 21cm;
			height: 29.7cm;
			padding: 1.2cm 1.5cm 1.8cm;
			overflow: hidden;
			border: none !important;
			box-shadow: none !important;
			border-radius: 0 !important;
			margin: 0 !important;
			page-break-after: always;
			display: block !important;
		}

		.cv-page:last-child {
			page-break-after: auto;
		}

		/* Hide source content in print when paginated */
		.measured-hidden {
			display: none !important;
		}

		/* If not paginated (fallback), show the source */
		.cv-content-source:not(.measured-hidden) {
			width: 21cm;
			padding: 1.2cm 1.5cm 1.8cm;
		}

		.cv-page-footer {
			display: block !important;
		}

		/* Force 2-col grid in print (override mobile) */
		.cv-entry,
		.cv-kv,
		.cv-page :global(.cv-entry),
		.cv-page :global(.cv-kv) {
			grid-template-columns: 5.8rem 1fr !important;
			gap: 16px !important;
		}

		.cv-section,
		.cv-page :global(.cv-section) {
			page-break-inside: avoid;
		}

		.cv-entry,
		.cv-page :global(.cv-entry) {
			page-break-inside: avoid;
		}

		.cv-pub-item,
		.cv-page :global(.cv-pub-item) {
			page-break-inside: avoid;
		}

		:global(.dark) {
			color-scheme: light;
		}

		:global(.dark body) {
			background-color: #fff !important;
			color: #1a1a1a !important;
		}
	}
</style>
