<script lang="ts">
	import { onMount, tick } from 'svelte';
	import LL, { locale as localeStore } from '../../../i18n/i18n-svelte';
	import CvSection from '$lib/CvSection.svelte';
	import CvEntry from '$lib/CvEntry.svelte';
	import CvKv from '$lib/CvKv.svelte';
	import Button from '$lib/Button.svelte';

	export let data;
	const {
		publications,
		projects,
		email,
		orcid,
		educationItems,
		mobilityItems,
		focusAreas,
		skills,
		workshops,
		awards,
		teaching
	} = data;

	const orcidShort = orcid.replace('https://orcid.org/', '');
	const website = 'vojtechovska.com';

	$: locale = $localeStore as 'en' | 'cs';

	function formatProjectDates(start: string, end: string | 'present'): string {
		const startYear = start.substring(0, 4);
		const endYear = end === 'present' ? $LL.education.present() : end.substring(0, 4);
		return `${startYear} – ${endYear}`;
	}

	function formatWorkshopDates(from: string, to: string, lang: 'en' | 'cs'): string {
		const f = new Date(from);
		const t = new Date(to);
		const localeStr = lang === 'cs' ? 'cs-CZ' : 'en-US';
		const monthYear = (d: Date) =>
			d.toLocaleDateString(localeStr, { month: 'short', year: 'numeric' });
		if (f.getFullYear() === t.getFullYear() && f.getMonth() === t.getMonth()) {
			return monthYear(f);
		}
		return `${monthYear(f)} – ${monthYear(t)}`;
	}

	function handlePrint() {
		window.print();
	}

	/* ── Dynamic pagination ── */

	/** A4 printable height: 29.7cm minus top (1.6cm) and bottom (2cm) padding.
	 *  Keep in sync with --cv-pad-* in the style block. */
	const PAGE_CONTENT_HEIGHT_CM = 26.1;
	/** The page footer sits inside the bottom padding, so only a small safety margin */
	const FOOTER_RESERVE_CM = 0.2;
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
		// Wait for web fonts so measured heights match the final rendering
		const ready = document.fonts?.ready ?? Promise.resolve();
		ready.then(tick).then(() => {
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

<!-- CV: the print button, then the sheets -->
<div class="cv-wrapper">
	<!-- Toolbar above the sheet, right-aligned to the sheet width -->
	<div class="print-hidden cv-toolbar">
		<Button size="sm" variant="secondary" on:click={handlePrint}>
			<span class="flex items-center gap-2">
				<svg
					xmlns="http://www.w3.org/2000/svg"
					width="14"
					height="14"
					fill="none"
					stroke="currentColor"
					stroke-width="1.5"
					stroke-linecap="round"
					stroke-linejoin="round"
					viewBox="0 0 16 16"
					aria-hidden="true"
				>
					<path d="M4.5 6V1.5h7V6M4.5 12H2.5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-2" />
					<path d="M4.5 9.5h7v5h-7z" />
				</svg>
				{$LL.about.printCV()}
			</span>
		</Button>
	</div>

	<div class="cv-document">
		<!--
			Source-of-truth content: always rendered so we can measure it.
			Hidden on desktop when paginated; visible on mobile / print fallback.
		-->
		<div class="cv-sheet cv-content-source" class:measured-hidden={paginated} bind:this={contentEl}>
			<header class="cv-header-block">
				<div>
					<h1 class="cv-name">{$LL.hero.title()}</h1>
					<p class="cv-role">
						{$LL.hero.subtitle()}<span class="cv-sep" aria-hidden="true">·</span>{$LL.hero.affiliation()}
					</p>
				</div>
				<ul class="cv-contacts">
					<li><a href="mailto:{email}">{email}</a></li>
					<li><a href={orcid} target="_blank" rel="noopener">ORCID {orcidShort}</a></li>
					<li><a href="https://{website}" target="_blank" rel="noopener">{website}</a></li>
				</ul>
			</header>

			<CvSection title={$LL.landing.aboutme.focus.title()}>
				<div class="cv-kv-grid">
					{#each focusAreas as focus}
						<CvKv label={focus.title}>
							{focus.content}
						</CvKv>
					{/each}
				</div>
			</CvSection>

			<CvSection title={$LL.education.title()}>
				{#each educationItems as item}
					<CvEntry dates={item.dates}>
						<p class="cv-title">{item.degree} {item.field}</p>
						<p class="cv-meta">{item.institution}, {item.location}</p>
						{#if item.thesis}
							<p class="cv-note">{item.thesis}</p>
						{/if}
					</CvEntry>
				{/each}
			</CvSection>

			<CvSection title={$LL.teaching.title()}>
				{#each teaching as t}
					<CvEntry dates={t.schedule[locale]}>
						<p class="cv-title">{t.course[locale]}</p>
						<p class="cv-meta">{t.institution[locale]}</p>
						<p class="cv-note">{t.role[locale]}</p>
					</CvEntry>
				{/each}
			</CvSection>

			<CvSection
				title={locale === 'cs'
					? 'Mezinárodní mobility a akademické pobyty'
					: 'International mobility and academic stays'}
			>
				{#each mobilityItems as mob}
					<CvEntry dates={mob.date}>
						<p class="cv-title">{mob.label}</p>
						<p class="cv-meta">{mob.institution}, {mob.location}</p>
						<p class="cv-note">{mob.title}</p>
					</CvEntry>
				{/each}
			</CvSection>

			<CvSection title={$LL.workshops.title()}>
				{#each workshops as ws}
					<CvEntry dates={formatWorkshopDates(ws.dateFrom, ws.dateTo, locale)}>
						<p class="cv-title">{ws.title[locale]}</p>
						<p class="cv-meta">
							{ws.location[locale]}{ws.organizer
								? ` · ${ws.organizer[locale]}`
								: ''}{ws.parentShortTitle
								? ` · ${$LL.workshops.item.heldAt()}: ${ws.parentShortTitle[locale]}`
								: ''}
						</p>
						<p class="cv-note">{$LL.events.item.role[ws.role]()}</p>
					</CvEntry>
				{/each}
			</CvSection>

			<CvSection title={$LL.awards.title()}>
				{#each awards as award}
					<CvEntry dates={award.year}>
						<p class="cv-title">
							{award.name[locale]}, {award.position[locale]}{award.category
								? ` · ${award.category[locale]}`
								: ''}
						</p>
						<p class="cv-meta">{award.awardingBody[locale]}</p>
						<p class="cv-note">
							{award.forWork[locale]}{award.coRecipients && award.coRecipients.length > 0
								? ` · ${$LL.awards.item.with()}: ${award.coRecipients.join(', ')}`
								: ''}
						</p>
					</CvEntry>
				{/each}
			</CvSection>

			<CvSection
				title={locale === 'cs' ? 'Zapojení do výzkumných projektů' : 'Research project involvement'}
			>
				{#each projects as project}
					<CvEntry dates={formatProjectDates(project.myRole.startDate, project.myRole.endDate)}>
						<p class="cv-title">{project.name[locale]}</p>
						<p class="cv-meta">
							{project.fundingAgency[locale]} · {project.organizationName[locale]}
						</p>
						<p class="cv-note">{project.myRole.title[locale]}</p>
					</CvEntry>
				{/each}
			</CvSection>

			<CvSection title={$LL.bibliography.title()}>
				<ol class="cv-pub-list">
					{#each publications as pub}
						<li class="cv-pub-item">
							<span class="cv-pub-authors"
								>{#each pub.shortAuthors as author, i}<span class={author.isMe ? 'cv-me' : ''}
										>{author.name}</span
									>{i < pub.shortAuthors.length - 1 ? ', ' : ''}{/each}</span
							>
							({pub.year}). <span class="cv-pub-title">{pub.title.en}</span>.
							<em class="cv-pub-venue">{pub.journal}</em>.
							{#if pub.doi}
								<a
									href="https://doi.org/{pub.doi}"
									class="cv-doi"
									target="_blank"
									rel="noopener">doi:{pub.doi}</a
								>
							{/if}
						</li>
					{/each}
				</ol>
			</CvSection>

			<CvSection title={locale === 'cs' ? 'Technické dovednosti' : 'Technical skills'}>
				<div class="cv-kv-grid">
					{#each skills as skill}
						<CvKv label={skill.label}>
							{skill.content}
						</CvKv>
					{/each}
				</div>
			</CvSection>
		</div>

		<!-- Paginated view: only rendered on desktop after measurement -->
		{#if paginated}
			{#each pagesHTML as pageHTML, pageIndex}
				<div class="cv-sheet cv-page cv-page-dynamic">
					{@html pageHTML}
					<div class="cv-page-footer">
						<span>{$LL.hero.title()}<span class="cv-footer-sep" aria-hidden="true">·</span>Curriculum Vitae</span>
						<span class="cv-page-num">{pageIndex + 1} / {totalPages}</span>
					</div>
				</div>
			{/each}
		{/if}
	</div>
</div>

<style>
	/*
	 * THE CV SHEET
	 *
	 * The CV is a paper document: white A4 sheets on the paper-coloured page. It is the
	 * one place where a box is allowed. Everything else follows the book: the inherited
	 * typeface (EB Garamond), one ink, one red, hairlines.
	 *
	 * Base:     15px / 1.4 on every sheet, inherited everywhere.
	 *           Exceptions: name (30px), role (16px), headings (17px), contacts (13px),
	 *           page footer (12px).
	 * Columns:  dates/labels column of --cv-col, then content.
	 * Colours:  ink --ink, meta --ink-soft, accent --red, hairline --line.
	 *
	 * Rules are written against `.cv-sheet` (the source container and each page) so the
	 * HTML injected into paginated pages, which has no Svelte scope class, is styled too.
	 */

	.cv-document,
	.cv-toolbar {
		--cv-col: 7.25rem;
		--cv-gap: 0.875rem;
		--cv-pad-top: 1.6cm;
		--cv-pad-x: 1.7cm;
		--cv-pad-bottom: 2cm;
		--cv-ink: var(--ink);
		--cv-meta: var(--ink-soft);
		--cv-accent: var(--red);
		--cv-line: var(--line);
	}

	/* ── Neutralise app.css base styles inside the sheet ── */
	.cv-sheet :global(:is(h1, h2, h3, p, span, div, li, ol, ul, a, em, section, header)) {
		font-size: inherit;
		line-height: inherit;
		letter-spacing: inherit;
	}

	.cv-sheet {
		position: relative;
		box-sizing: border-box;
		font-size: 15px;
		line-height: 1.4;
		letter-spacing: 0;
		color: var(--cv-ink);
		background: #fff;
		font-variant-numeric: lining-nums;
	}

	.cv-document {
		-webkit-print-color-adjust: exact;
		print-color-adjust: exact;
		counter-reset: pub;
	}

	/* The sheets may use the full width: step out of the 20px side padding of .book-page */
	.cv-wrapper {
		margin-inline: -20px;
	}

	/* When paginated on desktop, hide the source and show the pages */
	.measured-hidden {
		display: none !important;
	}

	/* ── Toolbar ── */
	.cv-toolbar {
		display: flex;
		justify-content: flex-end;
		margin: 0 auto 1.25rem;
		padding: 0 20px;
	}

	/* ── Desktop (≥ 52rem / 832px): A4 sheets ── */
	@media (min-width: 52rem) {
		.cv-wrapper {
			display: flex;
			flex-direction: column;
			align-items: center;
		}

		.cv-toolbar {
			width: 21cm;
			padding: 0;
		}

		.cv-content-source:not(.measured-hidden),
		.cv-page {
			width: 21cm;
			padding: var(--cv-pad-top) var(--cv-pad-x) var(--cv-pad-bottom);
			border: 1px solid var(--cv-line);
		}

		.cv-page {
			height: 29.7cm;
			overflow: hidden;
			margin-bottom: 1.5rem;
		}

		.cv-page:last-child {
			margin-bottom: 0;
		}
	}

	/* ── Header ── */
	.cv-sheet :global(.cv-header-block) {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 24px;
		margin-bottom: 26px;
	}

	.cv-sheet :global(.cv-name) {
		font-size: 30px;
		line-height: 1.1;
		font-weight: 400;
		color: var(--cv-ink);
		margin: 0;
	}

	.cv-sheet :global(.cv-role) {
		margin-top: 6px;
		font-size: 16px;
		color: var(--cv-accent);
	}

	.cv-sheet :global(.cv-sep) {
		margin: 0 0.5em;
		color: var(--cv-meta);
	}

	.cv-sheet :global(.cv-contacts) {
		list-style: none;
		margin: 0;
		padding: 0;
		font-size: 13px;
		line-height: 1.5;
		text-align: right;
		color: var(--cv-meta);
		white-space: nowrap;
	}

	.cv-sheet :global(.cv-contacts a) {
		color: inherit;
		text-decoration: none;
	}

	.cv-sheet :global(.cv-contacts a:hover) {
		color: var(--cv-accent);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 2px;
	}

	/* ── Sections ── */
	.cv-sheet :global(.cv-section) {
		margin-bottom: 22px;
	}

	.cv-sheet :global(.cv-section:last-child) {
		margin-bottom: 0;
	}

	.cv-sheet :global(.cv-heading) {
		font-size: 17px;
		line-height: 1.25;
		font-weight: 400;
		color: var(--cv-accent);
		margin: 0 0 4px;
	}

	.cv-sheet :global(.cv-rule) {
		border: none;
		border-top: 1px solid var(--cv-line);
		margin: 0 0 9px;
	}

	/* ── Entry: dates | content ── */
	.cv-sheet :global(.cv-entry) {
		display: grid;
		grid-template-columns: var(--cv-col) 1fr;
		gap: var(--cv-gap);
		margin-bottom: 10px;
	}

	.cv-sheet :global(.cv-entry:last-child) {
		margin-bottom: 0;
	}

	.cv-sheet :global(.cv-dates) {
		color: var(--cv-meta);
		font-variant-numeric: lining-nums tabular-nums;
		white-space: nowrap;
	}

	.cv-sheet :global(.cv-title) {
		font-weight: 500;
		color: var(--cv-ink);
	}

	.cv-sheet :global(.cv-meta) {
		color: var(--cv-meta);
	}

	.cv-sheet :global(.cv-note) {
		color: var(--cv-meta);
		font-style: italic;
	}

	/* ── Key/value: label | value ── */
	.cv-sheet :global(.cv-kv-grid) {
		display: grid;
		gap: 4px;
	}

	.cv-sheet :global(.cv-kv) {
		display: grid;
		grid-template-columns: var(--cv-col) 1fr;
		gap: var(--cv-gap);
	}

	.cv-sheet :global(.cv-label) {
		font-weight: 500;
		color: var(--cv-ink);
	}

	.cv-sheet :global(.cv-value) {
		color: var(--cv-meta);
	}

	/* ── Publications ── */
	.cv-sheet :global(.cv-pub-list) {
		list-style: none;
		padding: 0;
		margin: 0;
	}

	.cv-sheet :global(.cv-pub-item) {
		position: relative;
		counter-increment: pub;
		padding-left: calc(var(--cv-col) + var(--cv-gap));
		margin-bottom: 6px;
		color: var(--cv-meta);
	}

	.cv-sheet :global(.cv-pub-item:last-child) {
		margin-bottom: 0;
	}

	.cv-sheet :global(.cv-pub-item::before) {
		content: '[' counter(pub) ']';
		position: absolute;
		left: 0;
		color: var(--cv-meta);
		font-variant-numeric: lining-nums tabular-nums;
	}

	.cv-sheet :global(.cv-pub-authors) {
		color: var(--cv-ink);
	}

	.cv-sheet :global(.cv-me) {
		font-weight: 500;
		color: var(--cv-accent);
	}

	.cv-sheet :global(.cv-pub-title) {
		color: var(--cv-ink);
	}

	.cv-sheet :global(.cv-doi) {
		color: var(--cv-meta);
		text-decoration: none;
		word-break: break-all;
	}

	.cv-sheet :global(.cv-doi:hover) {
		color: var(--cv-accent);
		text-decoration: underline;
		text-decoration-thickness: 1px;
		text-underline-offset: 2px;
	}

	/* ── Mobile (< 52rem): one fluid sheet, single column ──
	   Placed after the base rules so it wins at equal specificity.
	   Screen only: a printed A4 page is narrower than 52rem, and print must use the
	   same sizes and spacing the pages were measured with. */
	@media screen and (max-width: 51.99rem) {
		.cv-content-source {
			width: 100%;
			padding: 1.75rem 20px 2rem;
			border-top: 1px solid var(--cv-line);
			border-bottom: 1px solid var(--cv-line);
			font-size: 17px;
		}

		.cv-page-dynamic,
		.cv-page-footer {
			display: none;
		}

		.cv-sheet :global(.cv-header-block) {
			flex-direction: column;
			align-items: flex-start;
			gap: 10px;
		}

		.cv-sheet :global(.cv-role) {
			font-size: 18px;
		}

		.cv-sheet :global(.cv-contacts) {
			font-size: 17px;
			text-align: left;
			white-space: normal;
		}

		.cv-sheet :global(.cv-heading) {
			font-size: 20px;
		}

		.cv-sheet :global(.cv-entry),
		.cv-sheet :global(.cv-kv) {
			grid-template-columns: 1fr;
			gap: 1px;
		}

		.cv-sheet :global(.cv-entry) {
			margin-bottom: 14px;
		}

		.cv-sheet :global(.cv-kv-grid) {
			gap: 10px;
		}

		.cv-sheet :global(.cv-pub-item) {
			padding-left: 2rem;
		}
	}

	/* ── Page footer ── */
	.cv-page-footer {
		position: absolute;
		left: var(--cv-pad-x);
		right: var(--cv-pad-x);
		bottom: 0.9cm;
		display: flex;
		justify-content: space-between;
		font-size: 12px;
		line-height: 1;
		color: var(--cv-meta);
	}

	.cv-page-num {
		font-variant-numeric: lining-nums tabular-nums;
	}

	.cv-footer-sep {
		margin: 0 0.6em;
	}

	/* ══════════════════════════════════════════════ */
	/* PRINT: only the sheets, each exactly one A4    */
	/* ══════════════════════════════════════════════ */
	@media print {
		@page {
			size: A4;
			margin: 0;
		}

		/* The site header and footer hide themselves in print (Header.svelte, Footer.svelte).
		   Here: the page title above the CV and the print button. */
		:global(main > .page-head),
		.print-hidden {
			display: none !important;
		}

		:global(html),
		:global(body) {
			margin: 0 !important;
			padding: 0 !important;
			background: #fff !important;
			width: 21cm;
		}

		/* No margins or padding from the layout containers (.book-page, .page-body) */
		:global(main),
		:global(main > .page-body) {
			width: 21cm;
			max-width: none !important;
			margin: 0 !important;
			padding: 0 !important;
		}

		.cv-wrapper {
			display: block !important;
			max-width: 100% !important;
			padding: 0 !important;
			margin: 0 !important;
		}

		.cv-page {
			width: 21cm;
			height: 29.7cm;
			padding: var(--cv-pad-top) var(--cv-pad-x) var(--cv-pad-bottom);
			overflow: hidden;
			border: none !important;
			box-shadow: none !important;
			margin: 0 !important;
			page-break-after: always;
			break-after: page;
			display: block !important;
		}

		.cv-page:last-child {
			page-break-after: auto;
			break-after: auto;
		}

		.measured-hidden {
			display: none !important;
		}

		/* If not paginated (fallback), show the source as one long sheet */
		.cv-content-source:not(.measured-hidden) {
			width: 21cm;
			padding: var(--cv-pad-top) var(--cv-pad-x) var(--cv-pad-bottom);
			border: none !important;
			box-shadow: none !important;
		}

		.cv-page-footer {
			display: flex !important;
		}

		.cv-sheet :global(.cv-entry),
		.cv-sheet :global(.cv-pub-item) {
			page-break-inside: avoid;
			break-inside: avoid;
		}
	}
</style>
