<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { goto } from '$app/navigation';
	import { page } from '$app/stores';
	import LL, { locale } from '../i18n/i18n-svelte';
	import ResearchRow from './ResearchRow.svelte';
	import Arrow from './book/Arrow.svelte';
	import {
		getResearchItems,
		researchItemTypes,
		subFilters,
		matchesSubFilters,
		subFilterKey,
		type ResearchItem,
		type ResearchItemType,
		type SubFilterOption
	} from './service/researchItemsService';

	export let pageSize = 10;

	$: l = $locale as 'en' | 'cs';
	$: items = getResearchItems(l);

	// Active filters; none = everything. Several can be active at once.
	let active: ResearchItemType[] = [];
	let currentPage = 1;
	let listTop: HTMLElement;

	// Selected sub-filter options (e.g. first-author publications) and the open ⋮ menu
	let sub: string[] = []; // `${type}.${option}` keys
	let openMenu: ResearchItemType | null = null;
	const subOptionsOf = (type: ResearchItemType) =>
		(subFilters[type] ?? []).flatMap((g) => g.options.map((o) => subFilterKey(type, o)));
	const allSubKeys = researchItemTypes.flatMap(subOptionsOf);
	$: hasSub = (type: ResearchItemType) => subOptionsOf(type).some((o) => sub.includes(o));

	// With a sub-filter on, the count shows how many items of that category match it
	$: counts = Object.fromEntries(
		researchItemTypes.map((t) => [
			t,
			items.filter((i) => i.type === t && matchesSubFilters(i, sub)).length
		])
	) as Record<ResearchItemType, number>;
	$: types = researchItemTypes.filter((t) => items.some((i) => i.type === t));

	$: filtered = items.filter(
		(i) => (active.length === 0 || active.includes(i.type)) && matchesSubFilters(i, sub)
	);

	// Within a year, items of one type sit together (types in the order of the filter);
	// newest first inside each group.
	const groupByType = (list: ResearchItem[]) => {
		const byYear = new Map<string, ResearchItem[]>();
		for (const item of list) byYear.set(item.year, [...(byYear.get(item.year) ?? []), item]);
		return [...byYear.values()].flatMap((year) =>
			researchItemTypes.flatMap((t) => year.filter((i) => i.type === t))
		);
	};
	$: ordered = groupByType(filtered);
	$: totalPages = Math.max(1, Math.ceil(ordered.length / pageSize));
	$: pageItems = ordered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

	// The type is named once at the start of each group, and only in a year that has several types
	$: typesInYear = new Map(
		[...new Set(ordered.map((i) => i.year))].map((y) => [
			y,
			new Set(ordered.filter((i) => i.year === y).map((i) => i.type)).size
		])
	);
	$: typeStart = pageItems.map((item, i) => {
		if ((typesInYear.get(item.year) ?? 1) < 2) return false;
		const prev = pageItems[i - 1];
		return !prev || prev.year !== item.year || prev.type !== item.type;
	});

	// Timeline: show a year only where it changes; items without a year don't break the run
	$: yearShown = pageItems.map((item, i) => {
		if (!item.year) return false;
		const previous = pageItems
			.slice(0, i)
			.reverse()
			.find((p) => p.year);
		return previous?.year !== item.year;
	});

	// Filters and page live in the URL (?filter=publications,software&page=2) so a filtered list can be shared.
	// Pages are prerendered, so the URL is read only in the browser.
	onMount(() => {
		const params = $page.url.searchParams;
		active = (params.get('filter') ?? '')
			.split(',')
			.filter((t): t is ResearchItemType => researchItemTypes.includes(t as ResearchItemType));
		sub = (params.get('sub') ?? '').split(',').filter((key) => allSubKeys.includes(key));
		currentPage = Math.min(Math.max(1, parseInt(params.get('page') ?? '1', 10) || 1), totalPages);
	});

	function syncUrl() {
		const params: string[] = [];
		if (active.length) params.push(`filter=${active.join(',')}`);
		if (sub.length) params.push(`sub=${sub.join(',')}`);
		if (currentPage > 1) params.push(`page=${currentPage}`);
		const query = params.join('&');
		goto(`${$page.url.pathname}${query ? `?${query}` : ''}`, {
			replaceState: true,
			noScroll: true,
			keepFocus: true
		});
	}

	function toggle(type: ResearchItemType) {
		if (active.includes(type)) {
			active = active.filter((t) => t !== type);
			// Turning a category off also clears its sub-filters
			sub = sub.filter((o) => !subOptionsOf(type).includes(o));
		} else {
			active = [...active, type];
		}
		currentPage = 1;
		syncUrl();
	}

	function toggleSub(type: ResearchItemType, option: SubFilterOption) {
		const key = subFilterKey(type, option);
		sub = sub.includes(key) ? sub.filter((k) => k !== key) : [...sub, key];
		// Choosing a sub-filter switches its category on
		if (hasSub(type) && !active.includes(type)) active = [...active, type];
		currentPage = 1;
		syncUrl();
	}

	function showAll() {
		active = [];
		sub = [];
		openMenu = null;
		currentPage = 1;
		syncUrl();
	}

	// Close the ⋮ menu on outside click or Escape
	function onWindowClick(e: MouseEvent) {
		if (openMenu && !(e.target as HTMLElement).closest('[data-subfilter]')) openMenu = null;
	}

	async function goToPage(p: number) {
		currentPage = p;
		syncUrl();
		await tick();
		listTop?.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}

	$: visiblePages = calculateVisiblePages(currentPage, totalPages);

	function calculateVisiblePages(current: number, total: number): (number | '...')[] {
		if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
		if (current <= 3) return [1, 2, 3, 4, '...', total];
		if (current >= total - 2) return [1, '...', total - 3, total - 2, total - 1, total];
		return [1, '...', current - 1, current, current + 1, '...', total];
	}
</script>

<svelte:window
	on:click={onWindowClick}
	on:keydown={(e) => e.key === 'Escape' && (openMenu = null)}
/>

<section class="book-col">
	<!-- Filters: each category is a count in a small ring with its label underneath -->
	<div role="group" aria-label={$LL.research.filters.label()} class="filter">
		<div class="item">
			<button type="button" aria-pressed={active.length === 0} on:click={showAll} class="pick">
				<span class="stop-ring stop-ring-sm">{items.length}</span>
				<span class="t">{$LL.research.filters.all()}</span>
			</button>
		</div>
		{#each types as type}
			{@const on = active.includes(type)}
			{@const groups = subFilters[type]}
			<div class="item" data-subfilter={groups ? '' : undefined}>
				<button type="button" aria-pressed={on} on:click={() => toggle(type)} class="pick">
					<span class="stop-ring stop-ring-sm">{counts[type]}</span>
					<span class="t">{$LL.research.filters[type]()}</span>
				</button>

				{#if groups}
					<!-- ⋮ beside the ring: opens sub-filters for this category -->
					<button
						type="button"
						aria-haspopup="true"
						aria-expanded={openMenu === type}
						aria-label={$LL.research.subFilters.open($LL.research.filters[type]())}
						on:click={() => (openMenu = openMenu === type ? null : type)}
						class="more"
						class:has-sub={hasSub(type)}
					>
						<svg viewBox="0 0 18 18" aria-hidden="true">
							<circle cx="9" cy="3.5" r="1.5" />
							<circle cx="9" cy="9" r="1.5" />
							<circle cx="9" cy="14.5" r="1.5" />
						</svg>
						<!-- Filled dot while a sub-filter is on -->
						{#if hasSub(type)}
							<span class="dot" aria-hidden="true"></span>
						{/if}
					</button>

					{#if openMenu === type}
						<div class="menu">
							{#each groups as g}
								<fieldset>
									<legend>{$LL.research.subFilters[g.group]()}</legend>
									{#each g.options as option}
										<label>
											<input
												type="checkbox"
												checked={sub.includes(subFilterKey(type, option))}
												on:change={() => toggleSub(type, option)}
											/>
											{$LL.research.subFilters[option]()}
										</label>
									{/each}
								</fieldset>
							{/each}
						</div>
					{/if}
				{/if}
			</div>
		{/each}
	</div>

	<!-- List: rows separated by whitespace, a larger gap where the year changes -->
	<div bind:this={listTop} class="list-wrap">
		{#if pageItems.length > 0}
			<ul class="list">
				{#each pageItems as item, i (item.type + item.href + item.title)}
					<li
						class:new-year={yearShown[i]}
						class:new-type={typeStart[i] && !yearShown[i]}
					>
						<ResearchRow {item} showYear={yearShown[i]} showType={typeStart[i]} />
					</li>
				{/each}
			</ul>
		{:else}
			<p class="empty">{$LL.research.empty()}</p>
		{/if}
	</div>

	<!-- Pagination: plain text; the current page sits in a ring -->
	{#if totalPages > 1}
		<nav aria-label={$LL.pagination.label()} class="pager">
			<button type="button" disabled={currentPage === 1} on:click={() => goToPage(currentPage - 1)}>
				<Arrow dir="back" />{$LL.pagination.previous()}
			</button>

			<div class="compact">
				<span class="now">{currentPage}</span> / {totalPages}
			</div>

			<div class="pages">
				{#each visiblePages as p}
					{#if p === '...'}
						<span class="gap">…</span>
					{:else}
						<button
							type="button"
							on:click={() => goToPage(p)}
							aria-current={p === currentPage ? 'page' : undefined}
							class="num"
						>
							{p}
						</button>
					{/if}
				{/each}
			</div>

			<button
				type="button"
				disabled={currentPage === totalPages}
				on:click={() => goToPage(currentPage + 1)}
			>
				{$LL.pagination.next()}<Arrow />
			</button>
		</nav>
	{/if}
</section>

<style>
	/* ---------- filter: counts in rings, like the tally on the home page ---------- */
	.filter {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 26px 16px;
	}
	.item {
		position: relative;
	}
	.pick {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10px;
		text-align: center;
		color: var(--ink-soft);
	}
	.pick .stop-ring {
		font-variant-numeric: lining-nums;
		transition:
			background-color 150ms ease,
			color 150ms ease;
	}
	.pick .t {
		font-size: 1.25rem;
		line-height: 1.25;
		text-wrap: balance;
	}
	.pick:hover .t {
		color: var(--red);
	}
	/* selected: filled ring, ink label */
	.pick[aria-pressed='true'] {
		color: var(--ink);
	}
	.pick[aria-pressed='true'] .stop-ring {
		background: var(--red);
		color: var(--paper);
	}

	/* ⋮ beside the ring */
	.more {
		position: absolute;
		top: 4px;
		left: calc(50% + 22px);
		width: 32px;
		height: 32px;
		display: flex;
		align-items: center;
		justify-content: center;
		color: var(--ink-soft);
	}
	.more svg {
		width: 18px;
		height: 18px;
		fill: currentColor;
	}
	.more:hover,
	.more[aria-expanded='true'],
	.more.has-sub {
		color: var(--red);
	}
	.more .dot {
		position: absolute;
		top: 3px;
		right: 3px;
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--red);
	}

	/* the menu floats above the list, so it keeps one hairline on paper */
	.menu {
		position: absolute;
		z-index: 30;
		top: calc(100% + 10px);
		left: 50%;
		transform: translateX(-50%);
		width: 250px;
		max-width: calc(100vw - 40px);
		padding: 14px 18px 16px;
		background: var(--paper);
		border: 1px solid var(--line);
		display: flex;
		flex-direction: column;
		gap: 14px;
		text-align: left;
	}
	.menu fieldset {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}
	.menu legend {
		margin-bottom: 4px;
		font-size: 1.0625rem;
		font-style: italic;
		line-height: 1.3;
		color: var(--ink-soft);
	}
	.menu label {
		display: flex;
		align-items: baseline;
		gap: 10px;
		font-size: 1.1875rem;
		line-height: 1.35;
		cursor: pointer;
	}
	.menu label:hover {
		color: var(--red);
	}
	.menu input {
		width: 15px;
		height: 15px;
		flex: none;
		accent-color: var(--red);
	}

	/* keep the menu inside the column at both ends of a row */
	@media (min-width: 561px) {
		.item:nth-child(4n + 1) .menu {
			left: 0;
			transform: none;
		}
		.item:nth-child(4n) .menu {
			left: auto;
			right: 0;
			transform: none;
		}
	}
	@media (max-width: 560px) {
		.filter {
			grid-template-columns: repeat(3, minmax(0, 1fr));
			gap: 22px 8px;
		}
		.pick .t {
			font-size: 1.0625rem;
		}
		.item:nth-child(3n + 1) .menu {
			left: 0;
			transform: none;
		}
		.item:nth-child(3n) .menu {
			left: auto;
			right: 0;
			transform: none;
		}
	}

	/* ---------- list ---------- */
	.list-wrap {
		margin-top: 56px;
		scroll-margin-top: 96px;
	}
	.list {
		list-style: none;
		margin: 0;
		padding: 0;
	}
	.list > li + li {
		margin-top: 18px;
	}
	.list > li + li.new-type {
		margin-top: 32px;
	}
	.list > li + li.new-year {
		margin-top: 44px;
	}
	.empty {
		padding-block: 40px;
		text-align: center;
		color: var(--ink-soft);
	}

	/* ---------- pagination ---------- */
	.pager {
		margin-top: 56px;
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: center;
		gap: 10px 26px;
		font-variant-numeric: lining-nums;
	}
	.pager button {
		color: var(--ink);
		padding-block: 4px;
	}
	.pager button:hover:not(:disabled) {
		color: var(--red);
	}
	.pager button:disabled {
		color: var(--ink-soft);
		opacity: 0.6;
		cursor: not-allowed;
		--arrow-color: currentColor;
	}
	.pages {
		display: flex;
		align-items: center;
		gap: 4px;
	}
	.pager .num {
		min-width: 38px;
		height: 38px;
		padding: 0 6px 2px;
		border: 1.5px solid transparent;
		border-radius: 19px;
		line-height: 1;
	}
	.pager .num[aria-current='page'] {
		border-color: var(--red);
		color: var(--red);
	}
	.gap {
		padding-inline: 6px;
		color: var(--ink-soft);
	}
	.compact {
		display: none;
		color: var(--ink-soft);
	}
	.compact .now {
		color: var(--red);
	}
	@media (max-width: 560px) {
		.pager {
			gap: 10px 20px;
		}
		.pages {
			display: none;
		}
		.compact {
			display: block;
		}
	}
</style>
