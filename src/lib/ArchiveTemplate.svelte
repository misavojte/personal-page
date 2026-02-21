<script lang="ts">
	import ArchiveRadioNav from './ArchiveRadioNav.svelte';
	import ArchivePagination from './ArchivePagination.svelte';

	export let items: any[] = [];
	export let pageSize: number = 10;
	// Optional flag to hide pagination if not desired, though default is true
	export let showPagination: boolean = true;
	// Option to only show nav or hide nav
	export let showNav: boolean = true;

	let currentPage = 1;

	$: totalPages = Math.max(1, Math.ceil(items.length / pageSize));

	// Make sure we valid currentPage on items change or pageSize change
	$: if (currentPage > totalPages) {
		currentPage = totalPages;
	}

	$: paginatedItems = items.slice((currentPage - 1) * pageSize, currentPage * pageSize);

	function handlePageChange(event: CustomEvent<number>) {
		currentPage = event.detail;
	}
</script>

<section class="mb-16 md:mb-24 last:mb-0">
	<div class="max-w-sm w-full mx-auto px-5 sm:px-6 md:px-8 sm:max-w-3xl flex-grow">
		{#if showNav}
			<ArchiveRadioNav />
		{/if}

		<div class="relative">
			<div class="mb-4">
				<slot name="header" />
			</div>

			<div class="archive-items-container">
				<slot {paginatedItems} {currentPage} {totalPages} />
			</div>

			{#if showPagination && items.length > 0}
				<ArchivePagination {currentPage} {totalPages} on:pageChange={handlePageChange} />
			{/if}
		</div>
	</div>
</section>
