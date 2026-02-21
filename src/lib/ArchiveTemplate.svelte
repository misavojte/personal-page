<script lang="ts">
	import ArchiveControlsCard from './ArchiveControlsCard.svelte';
	import ArchivePagination from './ArchivePagination.svelte';
	import { page } from '$app/stores';

	export let items: any[] = [];
	export let pageSize: number = 10;
	// Optional flag to hide pagination if not desired, though default is true
	export let showPagination: boolean = true;
	// Option to only show nav or hide nav
	export let showNav: boolean = true;

	$: totalPages = Math.max(1, Math.ceil(items.length / pageSize));

	// Reactively bind currentPage to the 'page' search param from the URL
	$: currentPage = Math.min(
		Math.max(1, parseInt($page.url.searchParams.get('page') || '1', 10)),
		totalPages
	);

	$: paginatedItems = items.slice((currentPage - 1) * pageSize, currentPage * pageSize);
</script>

<section class="mb-16 md:mb-24 last:mb-0">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		<div class="relative">
			<div class="mb-5 sm:mb-6">
				<slot name="header" {currentPage} {totalPages} />
			</div>

			<!-- Unified Controls Card holding Nav and Top Pagination -->
			{#if showNav || (showPagination && items.length > 0)}
				<ArchiveControlsCard
					{currentPage}
					{totalPages}
					{showNav}
					showPagination={showPagination && items.length > 0}
				/>
			{/if}

			<div class="archive-items-container">
				<slot {paginatedItems} {currentPage} {totalPages} />
			</div>

			{#if showPagination && totalPages > 1}
				<div
					class="mt-8 w-full bg-transparent rounded-xl overflow-hidden flex flex-col gap-[2px] sm:gap-1"
				>
					<div
						class="bg-neutral-200 dark:bg-neutral-800 p-4 sm:p-5 md:p-6 w-full flex justify-center items-center"
					>
						<ArchivePagination {currentPage} {totalPages} />
					</div>
				</div>
			{/if}
		</div>
	</div>
</section>
